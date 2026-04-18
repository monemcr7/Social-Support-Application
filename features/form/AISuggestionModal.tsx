"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextArea } from "@/components/ui/TextArea";

interface AISuggestionModalProps {
  open: boolean;
  onClose: () => void;
  loading: boolean;
  suggestion: string | null;
  errorMessage: string | null;
  onAccept: (text: string) => void;
  onRetry: () => void;
}

// loading / error / editable result; onAccept pushes text back to the form.
export function AISuggestionModal({
  open,
  onClose,
  loading,
  suggestion,
  errorMessage,
  onAccept,
  onRetry,
}: AISuggestionModalProps) {
  const { t } = useTranslation();

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t("ai.modalTitle")}
      description={t("ai.modalDescription")}
      sizeClassName="max-w-xl"
    >
      {loading ? (
        <>
          <LoadingState />
          <div className="mt-5 flex justify-end">
            <Button variant="secondary" onClick={onClose}>
              {t("buttons.cancel")}
            </Button>
          </div>
        </>
      ) : errorMessage ? (
        <>
          <ErrorState message={errorMessage} />
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary" onClick={onClose}>
              {t("buttons.discard")}
            </Button>
            <Button variant="primary" onClick={onRetry}>
              {t("buttons.retry")}
            </Button>
          </div>
        </>
      ) : (
        // key= remounts editor when a new suggestion arrives (local draft resets)
        <SuggestionEditor
          key={suggestion ?? "empty"}
          initialValue={suggestion ?? ""}
          onAccept={(text) => {
            onAccept(text);
            onClose();
          }}
          onDiscard={onClose}
        />
      )}
    </Modal>
  );
}

function SuggestionEditor({
  initialValue,
  onAccept,
  onDiscard,
}: {
  initialValue: string;
  onAccept: (text: string) => void;
  onDiscard: () => void;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(initialValue);

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-slate-800" htmlFor="ai-draft">
        {t("buttons.edit")}
      </label>
      <TextArea
        id="ai-draft"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={7}
      />
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="ghost" onClick={onDiscard}>
          {t("buttons.discard")}
        </Button>
        <Button
          variant="primary"
          onClick={() => onAccept(draft.trim())}
          disabled={!draft.trim()}
        >
          {t("buttons.accept")}
        </Button>
      </div>
    </div>
  );
}

function LoadingState() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-stretch gap-3" role="status" aria-live="polite">
      <div className="flex items-center gap-3 text-sm text-slate-700">
        <span
          className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent"
          aria-hidden
        />
        <span>{t("ai.loading")}</span>
      </div>
      {/* skeleton */}
      <div className="space-y-2" aria-hidden>
        <div className="h-3 w-full rounded bg-slate-200 animate-pulse" />
        <div className="h-3 w-11/12 rounded bg-slate-200 animate-pulse" />
        <div className="h-3 w-10/12 rounded bg-slate-200 animate-pulse" />
        <div className="h-3 w-9/12 rounded bg-slate-200 animate-pulse" />
      </div>
      <p className="text-xs text-slate-500">{t("ai.loadingHint")}</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  const { t } = useTranslation();
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
    >
      <p className="font-medium">{t("ai.errorTitle")}</p>
      <p className="mt-1">{message}</p>
    </div>
  );
}
