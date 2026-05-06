// app/(tabs)/progress.tsx
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { checkinService } from '../../services/plan.service';
import { colors } from '../../constants/colors';
import { typography, spacing, radius } from '../../constants/typography';

export default function ProgressScreen() {
  const { data: checkIns, isLoading } = useQuery({
    queryKey: ['my-checkins'],
    queryFn: checkinService.getMyHistory,
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Minha evolução</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {isLoading && <Text style={styles.loading}>Carregando...</Text>}

        {!isLoading && (!checkIns || checkIns.length === 0) && (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>📊</Text>
            <Text style={styles.emptyTitle}>Nenhum check-in ainda</Text>
            <Text style={styles.emptyText}>
              Faça seu primeiro check-in semanal para acompanhar sua evolução
            </Text>
          </View>
        )}

        {checkIns?.map((c: any) => (
          <View key={c.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardWeek}>Semana {c.weekNumber}/{c.year}</Text>
              {c.weightKg && (
                <Text style={styles.cardWeight}>{c.weightKg} kg</Text>
              )}
            </View>
            <View style={styles.cardStats}>
              <StatChip emoji="⚡" label="Energia" value={c.energyLevel} />
              <StatChip emoji="😴" label="Sono" value={c.sleepQuality} />
              <StatChip emoji="🏋️" label="Performance" value={c.performanceLevel} />
              <StatChip emoji="✅" label="Adesão" value={`${c.adherencePercent}%`} />
            </View>
            {c.notes && <Text style={styles.cardNotes}>{c.notes}</Text>}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function StatChip({ emoji, label, value }: { emoji: string; label: string; value: any }) {
  return (
    <View style={statStyles.chip}>
      <Text style={statStyles.emoji}>{emoji}</Text>
      <Text style={statStyles.value}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  chip: { alignItems: 'center', flex: 1 },
  emoji: { fontSize: 18, marginBottom: 2 },
  value: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.neutral[900] },
  label: { fontSize: typography.size.xs, color: colors.neutral[500] },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutral[50] },
  header: { paddingHorizontal: spacing[5], paddingVertical: spacing[4] },
  title: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.neutral[900] },
  scroll: { padding: spacing[5], gap: spacing[3] },
  loading: { textAlign: 'center', color: colors.neutral[500] },
  empty: { alignItems: 'center', paddingTop: spacing[16] },
  emptyEmoji: { fontSize: 48, marginBottom: spacing[4] },
  emptyTitle: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.neutral[900], marginBottom: spacing[2] },
  emptyText: { fontSize: typography.size.sm, color: colors.neutral[500], textAlign: 'center', lineHeight: 22 },
  card: {
    backgroundColor: colors.neutral[0], borderRadius: radius.lg, padding: spacing[4],
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing[3] },
  cardWeek: { fontSize: typography.size.sm, fontWeight: typography.weight.semibold, color: colors.neutral[700] },
  cardWeight: { fontSize: typography.size.sm, fontWeight: typography.weight.bold, color: colors.brand[500] },
  cardStats: { flexDirection: 'row', gap: spacing[2], marginBottom: spacing[2] },
  cardNotes: { fontSize: typography.size.sm, color: colors.neutral[500], marginTop: spacing[2], fontStyle: 'italic' },
});
