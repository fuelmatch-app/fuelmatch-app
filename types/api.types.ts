// types/api.types.ts

export type Role = 'NUTRITIONIST' | 'ATHLETE' | 'ADMIN';
export type Gender = 'MALE' | 'FEMALE' | 'OTHER';
export type Goal = 'HYPERTROPHY' | 'CUTTING' | 'BODY_RECOMPOSITION' | 'MAINTENANCE';
export type TrainingIntensity = 'HEAVY' | 'MODERATE' | 'LIGHT' | 'REST';
export type MealType = 'PRE_WORKOUT' | 'INTRA_WORKOUT' | 'POST_WORKOUT' | 'REGULAR';

export interface User {
  id: string;
  email: string;
  role: Role;
  createdAt: string;
  nutritionist?: NutritionistProfile | null;
  athlete?: AthleteProfile | null;
}

export interface NutritionistProfile {
  id: string;
  fullName: string;
  crnNumber: string;
  photoUrl?: string | null;
  bio?: string | null;
  specialties: string[];
  instagramUrl?: string | null;
}

export interface AthleteProfile {
  id: string;
  fullName: string;
  goal: Goal;
  weightKg: number;
  heightCm: number;
  bodyFatPercent?: number | null;
  trainingDaysPerWeek: number;
}

export interface Food {
  id: string;
  name: string;
  brand?: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG?: number;
}

export interface MealFood {
  id: string;
  food: Food;
  quantityG: number;
  // calculados
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface Meal {
  id: string;
  name: string;
  timeOfDay: string;
  mealType: MealType;
  order: number;
  foods: MealFood[];
  // totais calculados
  totalCalories: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
}

export interface MealPlan {
  id: string;
  name: string;
  isActive: boolean;
  baseCalories: number;
  baseProteinG: number;
  baseCarbsG: number;
  baseFatG: number;
  meals: Meal[];
}

export interface DailyMacros {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  isTrainingDay: boolean;
  intensity: TrainingIntensity;
}

export interface CheckIn {
  id: string;
  weekNumber: number;
  year: number;
  weightKg?: number | null;
  energyLevel: number;
  sleepQuality: number;
  adherencePercent: number;
  performanceLevel: number;
  notes?: string | null;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Wrapper padrão da API (TransformInterceptor)
export interface ApiResponse<T> {
  data: T;
  timestamp: string;
}
