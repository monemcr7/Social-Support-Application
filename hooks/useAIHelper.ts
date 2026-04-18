"use client";

import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  generateSuggestion,
  AIError,
  type AIErrorKind,
} from "@/services/api/openai";

interface UseAIHelperArgs {
  fieldLabel: string;
  fieldHint?: string;
}

interface State {
  loading: boolean;
  suggestion: string | null;
  errorKind: AIErrorKind | null;
}

// Calls /api/ai via generateSuggestion; tracks status + maps errors to t().
export function useAIHelper({ fieldLabel, fieldHint }: UseAIHelperArgs) {
  const { t, i18n } = useTranslation();
  const abortRef = useRef<AbortController | null>(null);
  const [state, setState] = useState<State>({
    loading: false,
    suggestion: null,
    errorKind: null,
  });

  const request = useCallback(
    async (existingText?: string) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setState({ loading: true, suggestion: null, errorKind: null });

      try {
        const text = await generateSuggestion({
          language: i18n.language?.split("-")[0] ?? "en",
          systemPrompt: t("ai.systemPrompt"),
          fieldLabel,
          fieldHint,
          existingText,
          fallbackHint: t("ai.userHardshipHint"),
          signal: controller.signal,
        });
        setState({ loading: false, suggestion: text, errorKind: null });
      } catch (err) {
        const kind = err instanceof AIError ? err.kind : "unknown";
        setState({ loading: false, suggestion: null, errorKind: kind });
      }
    },
    [fieldHint, fieldLabel, i18n.language, t],
  );

  const cancel = useCallback(() => {
    abortRef.current?.abort();
    setState({ loading: false, suggestion: null, errorKind: null });
  }, []);

  const errorMessage = state.errorKind
    ? t(`ai.errors.${state.errorKind}` as const)
    : null;

  return {
    ...state,
    errorMessage,
    request,
    cancel,
  };
}
