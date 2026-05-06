// stores/checkin.store.ts
import { create } from 'zustand';

interface CheckInDraft {
  weightKg?: number;
  energyLevel?: number;
  sleepQuality?: number;
  adherencePercent?: number;
  performanceLevel?: number;
  notes?: string;
  currentStep: number;
}

interface CheckInState {
  draft: CheckInDraft;
  isSubmitting: boolean;
  isSubmitted: boolean;

  updateDraft: (fields: Partial<CheckInDraft>) => void;
  nextStep: () => void;
  prevStep: () => void;
  setSubmitting: (v: boolean) => void;
  setSubmitted: (v: boolean) => void;
  reset: () => void;
  isComplete: () => boolean;
}

const INITIAL_DRAFT: CheckInDraft = { currentStep: 0 };

export const useCheckInStore = create<CheckInState>((set, get) => ({
  draft: INITIAL_DRAFT,
  isSubmitting: false,
  isSubmitted: false,

  updateDraft: (fields) =>
    set((state) => ({ draft: { ...state.draft, ...fields } })),

  nextStep: () =>
    set((state) => ({ draft: { ...state.draft, currentStep: state.draft.currentStep + 1 } })),

  prevStep: () =>
    set((state) => ({
      draft: { ...state.draft, currentStep: Math.max(0, state.draft.currentStep - 1) },
    })),

  setSubmitting: (v) => set({ isSubmitting: v }),
  setSubmitted: (v) => set({ isSubmitted: v }),
  reset: () => set({ draft: INITIAL_DRAFT, isSubmitting: false, isSubmitted: false }),

  isComplete: () => {
    const { draft } = get();
    return (
      draft.energyLevel !== undefined &&
      draft.sleepQuality !== undefined &&
      draft.adherencePercent !== undefined &&
      draft.performanceLevel !== undefined
    );
  },
}));
