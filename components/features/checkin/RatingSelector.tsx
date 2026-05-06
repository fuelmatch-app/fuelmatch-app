// components/features/checkin/RatingSelector.tsx
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../../constants/colors';
import { typography, spacing, radius } from '../../../constants/typography';

interface RatingSelectorProps {
  label: string;
  value?: number;
  onChange: (value: number) => void;
}

const RATINGS = [
  { value: 1, emoji: '😞', label: 'Péssimo' },
  { value: 2, emoji: '😕', label: 'Ruim' },
  { value: 3, emoji: '😐', label: 'Ok' },
  { value: 4, emoji: '🙂', label: 'Bom' },
  { value: 5, emoji: '😄', label: 'Ótimo' },
];

export function RatingSelector({ label, value, onChange }: RatingSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        {RATINGS.map(({ value: v, emoji, label: rLabel }) => (
          <TouchableOpacity
            key={v}
            style={[styles.btn, value === v && styles.btnActive]}
            onPress={() => onChange(v)}
            activeOpacity={0.75}
          >
            <Text style={styles.emoji}>{emoji}</Text>
            <Text style={[styles.ratingLabel, value === v && styles.ratingLabelActive]}>
              {rLabel}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing[3] },
  label: { fontSize: typography.size.base, fontWeight: typography.weight.medium, color: colors.neutral[900] },
  row: { flexDirection: 'row', gap: spacing[2] },
  btn: {
    flex: 1, alignItems: 'center', paddingVertical: spacing[3],
    backgroundColor: colors.neutral[0], borderRadius: radius.lg,
    borderWidth: 1.5, borderColor: colors.neutral[200], gap: spacing[1],
  },
  btnActive: { borderColor: colors.brand[500], backgroundColor: colors.brand[50] },
  emoji: { fontSize: 24 },
  ratingLabel: { fontSize: typography.size.xs, color: colors.neutral[500], fontWeight: typography.weight.medium },
  ratingLabelActive: { color: colors.brand[700] },
});
