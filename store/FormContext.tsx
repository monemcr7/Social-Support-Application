"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";

import {
  APPLICATION_DEFAULTS,
  type ApplicationData,
  type Step1Data,
  type Step2Data,
  type Step3Data,
  type StepIndex,
} from "@/features/form/types";
import { STORAGE_KEY, TOTAL_STEPS } from "@/utils/constants";

// Wizard data + step index. Reducer + lazy init from localStorage; I18nProvider
// mounts children only on the client so the initializer never runs on SSR.

// types

interface FormState {
  currentStep: StepIndex;
  data: ApplicationData;
  wasRestored: boolean;
}

type Action =
  | { type: "SET_STEP"; step: StepIndex }
  | { type: "NEXT_STEP" }
  | { type: "PREV_STEP" }
  | { type: "UPDATE_STEP1"; patch: Partial<Step1Data> }
  | { type: "UPDATE_STEP2"; patch: Partial<Step2Data> }
  | { type: "UPDATE_STEP3"; patch: Partial<Step3Data> }
  | { type: "RESET" }
  | { type: "ACKNOWLEDGE_RESTORED" };

interface FormActions {
  setStep: (step: StepIndex) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateStep1: (patch: Partial<Step1Data>) => void;
  updateStep2: (patch: Partial<Step2Data>) => void;
  updateStep3: (patch: Partial<Step3Data>) => void;
  resetApplication: () => void;
  acknowledgeRestored: () => void;
}

interface FormContextValue {
  state: FormState;
  actions: FormActions;
}

// reducer

const initialState: FormState = {
  currentStep: 0,
  data: APPLICATION_DEFAULTS,
  wasRestored: false,
};

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, currentStep: action.step };

    case "NEXT_STEP": {
      const next = Math.min(state.currentStep + 1, TOTAL_STEPS - 1) as StepIndex;
      return { ...state, currentStep: next };
    }

    case "PREV_STEP": {
      const prev = Math.max(state.currentStep - 1, 0) as StepIndex;
      return { ...state, currentStep: prev };
    }

    case "UPDATE_STEP1":
      return {
        ...state,
        data: { ...state.data, step1: { ...state.data.step1, ...action.patch } },
      };

    case "UPDATE_STEP2":
      return {
        ...state,
        data: { ...state.data, step2: { ...state.data.step2, ...action.patch } },
      };

    case "UPDATE_STEP3":
      return {
        ...state,
        data: { ...state.data, step3: { ...state.data.step3, ...action.patch } },
      };

    case "RESET":
      return { ...initialState };

    case "ACKNOWLEDGE_RESTORED":
      return { ...state, wasRestored: false };

    default: {
      // exhaustiveness
      const _exhaustive: never = action;
      return _exhaustive ?? state;
    }
  }
}

// localStorage read/write

// useReducer init: hydrate from disk once, set wasRestored if anything non-empty
function readPersistedState(fallback: FormState): FormState {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<FormState> | null;
    if (!parsed?.data || typeof parsed.currentStep !== "number") return fallback;

    const data = parsed.data as ApplicationData;
    const hasAny =
      Object.values(data.step1 ?? {}).some((v) => v !== "" && v !== 0) ||
      Object.values(data.step2 ?? {}).some((v) => v !== "" && v !== 0) ||
      Object.values(data.step3 ?? {}).some((v) => v !== "");

    return {
      data: { ...APPLICATION_DEFAULTS, ...data },
      currentStep: parsed.currentStep as StepIndex,
      wasRestored: hasAny,
    };
  } catch {
    return fallback;
  }
}

function writePersistedState(state: FormState): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ data: state.data, currentStep: state.currentStep }),
    );
  } catch {
    // ignore quota / stringify issues
  }
}

// provider

const FormContext = createContext<FormContextValue | null>(null);

export function FormProvider({ children }: { children: ReactNode }) {
  const [state, dispatch]: [FormState, Dispatch<Action>] = useReducer(
    reducer,
    initialState,
    readPersistedState,
  );

  useEffect(() => {
    writePersistedState(state); // mirror to localStorage
  }, [state]);

  // stable action bag (dispatch identity is stable)
  const actions = useMemo<FormActions>(
    () => ({
      setStep: (step) => dispatch({ type: "SET_STEP", step }),
      nextStep: () => dispatch({ type: "NEXT_STEP" }),
      prevStep: () => dispatch({ type: "PREV_STEP" }),
      updateStep1: (patch) => dispatch({ type: "UPDATE_STEP1", patch }),
      updateStep2: (patch) => dispatch({ type: "UPDATE_STEP2", patch }),
      updateStep3: (patch) => dispatch({ type: "UPDATE_STEP3", patch }),
      resetApplication: () => dispatch({ type: "RESET" }),
      acknowledgeRestored: () => dispatch({ type: "ACKNOWLEDGE_RESTORED" }),
    }),
    [],
  );

  const value = useMemo<FormContextValue>(
    () => ({ state, actions }),
    [state, actions],
  );

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

// Not named useForm — clashes with react-hook-form.

export function useApplicationForm(): FormContextValue {
  const ctx = useContext(FormContext);
  if (!ctx) {
    throw new Error("useApplicationForm must be used inside <FormProvider>");
  }
  return ctx;
}
