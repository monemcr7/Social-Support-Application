"use client";

import axios, { AxiosError } from "axios";

import { AI_REQUEST_TIMEOUT_MS } from "@/utils/constants";

// Mapped to ai.errors.* in the UI; don't show raw axios text.
export type AIErrorKind =
  | "timeout"
  | "network"
  | "unauthorized"
  | "rate_limited"
  | "unknown";

export class AIError extends Error {
  kind: AIErrorKind;

  constructor(kind: AIErrorKind, message?: string) {
    super(message ?? kind);
    this.kind = kind;
    this.name = "AIError";
  }
}

export interface GenerateSuggestionParams {
  fieldLabel: string;
  fieldHint?: string;
  existingText?: string;
  fallbackHint?: string;
  language: string;
  systemPrompt: string;
  signal?: AbortSignal;
}

interface OpenAIResponse {
  choices: Array<{
    message?: { content?: string };
  }>;
}

// Client → POST /api/ai (server holds OPENAI_API_KEY).
export async function generateSuggestion(
  params: GenerateSuggestionParams,
): Promise<string> {
  const {
    fieldLabel,
    fieldHint,
    existingText,
    fallbackHint,
    language,
    systemPrompt,
    signal,
  } = params;

  try {
    const { data } = await axios.post<OpenAIResponse>(
      "/api/ai",
      {
        language,
        systemPrompt,
        fieldLabel,
        fieldHint,
        existingText,
        fallbackHint,
      },
      {
        timeout: AI_REQUEST_TIMEOUT_MS,
        signal,
        headers: { "Content-Type": "application/json" },
      },
    );

    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) throw new AIError("unknown", "Empty completion");
    return text;
  } catch (err) {
    throw mapAxiosError(err);
  }
}

function mapAxiosError(err: unknown): AIError {
  if (axios.isCancel(err) || (err as { name?: string })?.name === "CanceledError") {
    return new AIError("timeout", "Request cancelled");
  }
  if (err instanceof AIError) return err;

  const axiosErr = err as AxiosError;
  if (axiosErr?.code === "ECONNABORTED") return new AIError("timeout");
  if (!axiosErr?.response) return new AIError("network");

  const status = axiosErr.response.status;
  if (status === 401 || status === 403) return new AIError("unauthorized");
  if (status === 429) return new AIError("rate_limited");
  return new AIError("unknown", axiosErr.message);
}
