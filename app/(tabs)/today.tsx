// app/(tabs)/today.tsx
import { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  RefreshControl, ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../stores/auth.store';
import { usePlanStore } from '../../stores/plan.store';
import { planService } from '../../services/plan.service';
import { colors } from '../../constants/colors';
import { typography, spacing, radius } from '../../constants/typography';
import { TrainingIntensity } from '../../types/api.types';
import { MacroRing } from '../../components/features/today/MacroRing';
import { MacroBar } from '../../components/ui/MacroBar';
import { TrainingLogger } from '../../components/features/today/TrainingLogger';

const DAYS_PT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS_PT = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];

export default function TodayScreen() {
  const { user } = useAuthStore();
  const { setTodayMacros, todayMacros, trainingLogged, setTrainingLogged, getProgress } = usePlanStore();
  const [showTrainingModal, setShowTrainingModal] = useState(false);
  const queryClient = useQueryClient();

  const athleteId = user?.athlete?.id;

  const now = new Date();
  const dayLabel = `${DAYS_PT[now.getDay()]}, ${now.getDate()} de ${MONTHS_PT[now.getMonth()]}`;

  // Buscar macros do dia
  const { data: macros, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['today-macros', athleteId],
    queryFn: () => planService.getTodayMacros(athleteId!),
    enabled: !!athleteId,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    if (macros) {
      setTodayMacros(macros);
      setTrainingLogged(macros.isTrainingDay);
    }
  }, [macros]);

  // Registrar treino
  const logTrainingMutation = useMutation({
    mutationFn: (intensity: TrainingIntensity) =>
      planService.logTraining(intensity),
    onSuccess: () => {
      setTrainingLogged(true);
      setShowTrainingModal(false);
      queryClient.invalidateQueries({ queryKey: ['today-macros'] });
    },
    onError: () => Alert.alert('Erro', 'Não foi possível registrar o treino'),
  });

  const progress = getProgress();

  if (!athleteId) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🏋️</Text>
          <Text style={styles.emptyTitle}>Complete seu perfil</Text>
          <Text style={styles.emptyText}>Finalize o cadastro para ver seu plano alimentar</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={colors.brand[500]}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bom dia, {user?.nutritionist?.fullName?.split(' ')[0] ?? user?.athlete?.fullName?.split(' ')[0]} 👋</Text>
            <Text style={styles.dateLabel}>{dayLabel}</Text>
          </View>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color={colors.brand[500]} size="large" />
          </View>
        ) : macros ? (
          <>
            {/* Card de macros do dia */}
            <View style={styles.macrosCard}>
              <View style={styles.macrosHeader}>
                <View>
                  <Text style={styles.calLabel}>kcal do dia</Text>
                  <Text style={styles.calValue}>{macros.calories.toLocaleString('pt-BR')}</Text>
                </View>
                <View style={[
                  styles.trainingBadge,
                  macros.isTrainingDay ? styles.trainingBadgeActive : styles.trainingBadgeRest,
                ]}>
                  <Text style={styles.trainingBadgeText}>
                    {macros.isTrainingDay
                      ? macros.intensity === 'HEAVY' ? '🔥 Treino pesado'
                        : macros.intensity === 'MODERATE' ? '💪 Treino moderado'
                        : '🚶 Treino leve'
                      : '😴 Descanso'}
                  </Text>
                </View>
              </View>

              {/* Anéis de macros */}
              <View style={styles.ringsRow}>
                <MacroRing
                  label="Proteína"
                  value={macros.proteinG}
                  unit="g"
                  progress={progress.protein}
                  color={colors.macro.protein}
                />
                <MacroRing
                  label="Carboidrato"
                  value={macros.carbsG}
                  unit="g"
                  progress={progress.carbs}
                  color={colors.macro.carbs}
                />
                <MacroRing
                  label="Gordura"
                  value={macros.fatG}
                  unit="g"
                  progress={progress.fat}
                  color={colors.macro.fat}
                />
              </View>

              {/* Barra de calorias */}
              <MacroBar
                consumed={0}
                target={macros.calories}
                color={colors.brand[500]}
                label="Calorias consumidas"
              />
            </View>

            {/* Botão de registrar treino */}
            {!trainingLogged && (
              <TouchableOpacity
                style={styles.logTrainingBtn}
                onPress={() => setShowTrainingModal(true)}
                activeOpacity={0.85}
              >
                <Text style={styles.logTrainingText}>+ Registrar treino de hoje</Text>
              </TouchableOpacity>
            )}

            {/* Seção de refeições (placeholder para Fase 2) */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Refeições</Text>
              <View style={styles.comingSoon}>
                <Text style={styles.comingSoonText}>
                  🍽️ Adicione alimentos às suas refeições{'\n'}
                  <Text style={styles.comingSoonSub}>Funcionalidade em breve</Text>
                </Text>
              </View>
            </View>
          </>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📋</Text>
            <Text style={styles.emptyTitle}>Sem plano ativo</Text>
            <Text style={styles.emptyText}>Sua nutricionista ainda não criou um plano para você</Text>
          </View>
        )}
      </ScrollView>

      {/* Modal de registrar treino */}
      <TrainingLogger
        visible={showTrainingModal}
        onClose={() => setShowTrainingModal(false)}
        onLog={(intensity) => logTrainingMutation.mutate(intensity)}
        isLoading={logTrainingMutation.isPending}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutral[50] },
  scroll: { paddingBottom: spacing[10] },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    paddingHorizontal: spacing[5], paddingVertical: spacing[4],
  },
  greeting: { fontSize: typography.size.lg, fontWeight: typography.weight.semibold, color: colors.neutral[900] },
  dateLabel: { fontSize: typography.size.sm, color: colors.neutral[500], marginTop: 2 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: spacing[16] },
  macrosCard: {
    margin: spacing[5], marginTop: 0,
    backgroundColor: colors.neutral[0],
    borderRadius: radius.xl,
    padding: spacing[5],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  macrosHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing[4] },
  calLabel: { fontSize: typography.size.xs, color: colors.neutral[500], textTransform: 'uppercase', letterSpacing: 0.8 },
  calValue: { fontSize: typography.size['3xl'], fontWeight: typography.weight.bold, color: colors.neutral[900] },
  trainingBadge: { paddingHorizontal: spacing[3], paddingVertical: spacing[1], borderRadius: radius.full },
  trainingBadgeActive: { backgroundColor: colors.brand[50] },
  trainingBadgeRest: { backgroundColor: colors.neutral[100] },
  trainingBadgeText: { fontSize: typography.size.xs, fontWeight: typography.weight.medium, color: colors.brand[700] },
  ringsRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: spacing[4] },
  logTrainingBtn: {
    marginHorizontal: spacing[5], marginBottom: spacing[4],
    backgroundColor: colors.brand[500], borderRadius: radius.lg,
    paddingVertical: spacing[4], alignItems: 'center',
  },
  logTrainingText: { color: colors.neutral[0], fontWeight: typography.weight.semibold, fontSize: typography.size.base },
  section: { paddingHorizontal: spacing[5] },
  sectionTitle: { fontSize: typography.size.lg, fontWeight: typography.weight.semibold, color: colors.neutral[900], marginBottom: spacing[3] },
  comingSoon: {
    backgroundColor: colors.neutral[0], borderRadius: radius.lg,
    padding: spacing[6], alignItems: 'center',
    borderWidth: 1, borderColor: colors.neutral[200], borderStyle: 'dashed',
  },
  comingSoonText: { textAlign: 'center', fontSize: typography.size.sm, color: colors.neutral[500], lineHeight: 22 },
  comingSoonSub: { fontSize: typography.size.xs, color: colors.neutral[300] },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing[8] },
  emptyEmoji: { fontSize: 48, marginBottom: spacing[4] },
  emptyTitle: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.neutral[900], marginBottom: spacing[2] },
  emptyText: { fontSize: typography.size.sm, color: colors.neutral[500], textAlign: 'center', lineHeight: 22 },
});
