// components/features/today/MacroRing.tsx
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '../../../constants/colors';
import { typography, spacing } from '../../../constants/typography';

interface MacroRingProps {
  label: string;
  value: number;
  unit: string;
  progress: number; // 0–100
  color: string;
  size?: number;
}

export function MacroRing({ label, value, unit, progress, color, size = 72 }: MacroRingProps) {
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.min(progress, 100) / 100) * circumference;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {/* Track */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.neutral[100]}
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      {/* Valor no centro */}
      <View style={[styles.center, { width: size, height: size }]}>
        <Text style={[styles.value, { color }]}>{value}</Text>
        <Text style={styles.unit}>{unit}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing[1] },
  center: { position: 'absolute', justifyContent: 'center', alignItems: 'center' },
  value: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, lineHeight: 20 },
  unit: { fontSize: typography.size.xs, color: colors.neutral[500] },
  label: { fontSize: typography.size.xs, color: colors.neutral[500], marginTop: spacing[1] },
});
