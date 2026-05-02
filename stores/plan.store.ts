// stores/plan.store.ts
import { create } from 'zustand';
import { DailyMacros, MealPlan } from '../types/api.types';

interface ConsumedMacros {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

interface PlanState {
  todayMacros: DailyMacros | null;
  activePlan: MealPlan | null;
  consumed: ConsumedMacros;
  trainingLogged: boolean;

  setTodayMacros: (macros: DailyMacros) => void;
  setActivePlan: (plan: MealPlan) => void;
  setTrainingLogged: (logged: boolean) => void;
  resetConsumed: () => void;

  // Progresso em % de cada macro
  getProgress: () => {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

const EMPTY_CONSUMED: ConsumedMacros = { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 };

export const usePlanStore = create<PlanState>((set, get) => ({
  todayMacros: null,
  activePlan: null,
  consumed: EMPTY_CONSUMED,
  trainingLogged: false,

  setTodayMacros: (macros) => set({ todayMacros: macros }),
  setActivePlan: (plan) => set({ activePlan: plan }),
  setTrainingLogged: (logged) => set({ trainingLogged: logged }),
  resetConsumed: () => set({ consumed: EMPTY_CONSUMED }),

  getProgress: () => {
    const { todayMacros, consumed } = get();
    if (!todayMacros) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
    return {
      calories: Math.min((consumed.calories / todayMacros.calories) * 100, 100),
      protein:  Math.min((consumed.proteinG / todayMacros.proteinG) * 100, 100),
      carbs:    Math.min((consumed.carbsG / todayMacros.carbsG) * 100, 100),
      fat:      Math.min((consumed.fatG / todayMacros.fatG) * 100, 100),
    };
  },
}));
