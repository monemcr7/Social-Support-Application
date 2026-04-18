import { NextResponse } from "next/server";

// POST /api/ai — OpenAI proxy; key never leaves the server.

export const runtime = "nodejs"; // node for process.env + fetch body
export const dynamic = "force-dynamic";

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const MODEL = process.env.OPENAI_MODEL || "gpt-3.5-turbo";
const TIMEOUT_MS = 18_000;

interface IncomingBody {
  language?: string;
  systemPrompt?: string;
  fieldLabel?: string;
  fieldHint?: string;
  existingText?: string;
  fallbackHint?: string;
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "missing_api_key", message: "Server is missing OPENAI_API_KEY." },
      { status: 401 },
    );
  }

  let body: IncomingBody;
  try {
    body = (await req.json()) as IncomingBody;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const {
    language = "en",
    systemPrompt = "You are a helpful assistant that drafts short, clear, honest paragraphs for citizens applying for social support.",
    fieldLabel = "",
    fieldHint = "",
    existingText = "",
    fallbackHint = "",
  } = body;

  const userPrompt = buildUserPrompt({
    language,
    fieldLabel,
    fieldHint,
    existingText,
    fallbackHint,
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 350,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      // pass through upstream status
      const text = await safeReadText(response);
      return NextResponse.json(
        { error: "upstream_error", status: response.status, message: text },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    const aborted = (err as { name?: string })?.name === "AbortError";
    return NextResponse.json(
      {
        error: aborted ? "timeout" : "network",
        message: (err as Error)?.message ?? "unknown",
      },
      { status: aborted ? 504 : 502 },
    );
  } finally {
    clearTimeout(timer);
  }
}

function buildUserPrompt(args: {
  language: string;
  fieldLabel: string;
  fieldHint: string;
  existingText: string;
  fallbackHint: string;
}): string {
  const { language, fieldLabel, fieldHint, existingText, fallbackHint } = args;
  const lang = language === "ar" ? "Arabic" : "English";

  const lines: string[] = [
    `Language: write the response in ${lang}.`,
    `Tone: first person, respectful, honest, and concise (3–5 sentences).`,
  ];
  if (fieldLabel) lines.push(`Field: ${fieldLabel}.`);
  if (fieldHint) lines.push(`Intent: ${fieldHint}`);
  if (existingText?.trim()) {
    lines.push(
      `The applicant has already started writing. Improve and expand on the following text while keeping their voice:\n"""\n${existingText.trim()}\n"""`,
    );
  } else if (fallbackHint) {
    lines.push(`Situation hint from the applicant: ${fallbackHint}`);
  }
  lines.push(
    "Produce a single paragraph, no headings, no bullet points, no markdown.",
  );
  return lines.join("\n");
}

async function safeReadText(res: Response): Promise<string> {
  try {
    return await res.text();
  } catch {
    return "";
  }
}
