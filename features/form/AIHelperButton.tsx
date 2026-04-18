"use client";

import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/Button";
import { useAIHelper } from "@/hooks/useAIHelper";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";

import { AISuggestionModal } from "./AISuggestionModal";

interface AIHelperButtonProps {
  fieldLabel: string;
  fieldHint?: string;
  currentValue: string;
  onAccept: (text: string) => void;
}

// Opens modal, runs useAIHelper; click debounced so we don't stack requests.
export function AIHelperButton({
  fieldLabel,
  fieldHint,
  currentValue,
  onAccept,
}: AIHelperButtonProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ai = useAIHelper({ fieldLabel, fieldHint });

  const startRequest = useCallback(() => {
    setOpen(true);
    ai.request(currentValue);
  }, [ai, currentValue]);

  const onClick = useDebouncedCallback(startRequest, 250);

  const handleClose = () => {
    setOpen(false);
    ai.cancel();
  };

  return (
    <>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={onClick}
        leftIcon={<SparkleIcon />}
      >
        {t("buttons.helpMeWrite")}
      </Button>
      <AISuggestionModal
        open={open}
        onClose={handleClose}
        loading={ai.loading}
        suggestion={ai.suggestion}
        errorMessage={ai.errorMessage}
        onAccept={onAccept}
        onRetry={() => ai.request(currentValue)}
      />
    </>
  );
}

function SparkleIcon() {
  return (
    <svg
      aria-hidden
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2l1.8 5.6L19 9l-5.2 1.4L12 16l-1.8-5.6L5 9l5.2-1.4L12 2z" />
      <path d="M19 14l.9 2.8L22 18l-2.1.9L19 22l-.9-3.1L16 18l2.1-1.2L19 14z" />
    </svg>
  );
}
