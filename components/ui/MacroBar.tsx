// components/ui/MacroBar.tsx
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { typography, spacing, radius } from '../../constants/typography';

interface MacroBarProps {
  consumed: number;
  target: number;
  color: string;
  label?: string;
  unit?: string;
}

export function MacroBar({ consumed, target, color, label, unit = 'kcal' }: MacroBarProps) {
  const progress = Math.min((consumed / target) * 100, 100);
  const remaining = Math.max(target - consumed, 0);

  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelRow}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.remaining}>{remaining} {unit} restantes</Text>
        </View>
      )}
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress}%`, backgroundColor: color }]} />
      </View>
      <View style={styles.valuesRow}>
        <Text style={[styles.consumed, { color }]}>{consumed} {unit}</Text>
        <Text style={styles.target}>/ {target} {unit}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing[1] },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: typography.size.xs, color: colors.neutral[500], textTransform: 'uppercase', letterSpacing: 0.6 },
  remaining: { fontSize: typography.size.xs, color: colors.neutral[500] },
  track: { height: 8, backgroundColor: colors.neutral[100], borderRadius: radius.full, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.full, minWidth: 4 },
  valuesRow: { flexDirection: 'row', gap: spacing[1] },
  consumed: { fontSize: typography.size.xs, fontWeight: typography.weight.semibold },
  target: { fontSize: typography.size.xs, color: colors.neutral[500] },
});
