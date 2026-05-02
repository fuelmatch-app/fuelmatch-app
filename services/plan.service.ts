// services/plan.service.ts
import api from './api';
import { ApiResponse, DailyMacros, MealPlan, TrainingIntensity } from '../types/api.types';

export const planService = {
  async getActivePlan(athleteId: string): Promise<MealPlan> {
    const { data } = await api.get<ApiResponse<MealPlan>>(
      `/meal-plan/athlete/${athleteId}/active`,
    );
    return data.data;
  },

  async getTodayMacros(athleteId: string): Promise<DailyMacros> {
    const { data } = await api.get<ApiResponse<DailyMacros>>(
      `/periodization/today/${athleteId}`,
    );
    return data.data;
  },

  async logTraining(intensity: TrainingIntensity, notes?: string) {
    const { data } = await api.post('/periodization/log', { intensity, notes });
    return data.data;
  },

  async searchFood(query: string, limit = 20) {
    const { data } = await api.get('/food/search', { params: { q: query, limit } });
    return data.data;
  },
};

// services/checkin.service.ts
export interface CreateCheckInPayload {
  weightKg?: number;
  energyLevel: number;
  sleepQuality: number;
  adherencePercent: number;
  performanceLevel: number;
  notes?: string;
}

export const checkinService = {
  async create(payload: CreateCheckInPayload) {
    const { data } = await api.post('/check-in', payload);
    return data.data;
  },

  async getMyHistory() {
    const { data } = await api.get('/check-in/my');
    return data.data;
  },
};
