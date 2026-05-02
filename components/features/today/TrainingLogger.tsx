// components/features/today/TrainingLogger.tsx
import { View, Text, StyleSheet, Modal, TouchableOpacity,
  TouchableWithoutFeedback, ActivityIndicator } from 'react-native';
import { colors } from '../../../constants/colors';
import { typography, spacing, radius } from '../../../constants/typography';
import { TrainingIntensity } from '../../../types/api.types';

interface TrainingLoggerProps {
  visible: boolean;
  onClose: () => void;
  onLog: (intensity: TrainingIntensity) => void;
  isLoading?: boolean;
}

const OPTIONS: { intensity: TrainingIntensity; emoji: string; label: string; desc: string; color: string }[] = [
  { intensity: 'HEAVY',    emoji: '🔥', label: 'Treino pesado',   desc: 'Leg day, costas, peito — alta intensidade', color: '#E24B4A' },
  { intensity: 'MODERATE', emoji: '💪', label: 'Treino moderado', desc: 'Ombros, braços — intensidade média',         color: '#EF9F27' },
  { intensity: 'LIGHT',    emoji: '🚶', label: 'Treino leve',     desc: 'Cardio, mobilidade, caminhada',              color: '#185FA5' },
  { intensity: 'REST',     emoji: '😴', label: 'Dia de descanso', desc: 'Sem treino hoje',                            color: '#888780' },
];

export function TrainingLogger({ visible, onClose, onLog, isLoading }: TrainingLoggerProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.title}>Como foi o treino hoje?</Text>
        <Text style={styles.subtitle}>As macros do dia serão ajustadas automaticamente</Text>

        <View style={styles.options}>
          {OPTIONS.map(({ intensity, emoji, label, desc, color }) => (
            <TouchableOpacity
              key={intensity}
              style={styles.option}
              onPress={() => onLog(intensity)}
              disabled={isLoading}
              activeOpacity={0.75}
            >
              <View style={[styles.optionIcon, { backgroundColor: color + '18' }]}>
                <Text style={styles.optionEmoji}>{emoji}</Text>
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionLabel}>{label}</Text>
                <Text style={styles.optionDesc}>{desc}</Text>
              </View>
              {isLoading
                ? <ActivityIndicator color={colors.neutral[300]} size="small" />
                : <Text style={styles.chevron}>›</Text>
              }
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: {
    backgroundColor: colors.neutral[0],
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: spacing[5], paddingBottom: spacing[8],
  },
  handle: {
    width: 40, height: 4, backgroundColor: colors.neutral[200],
    borderRadius: radius.full, alignSelf: 'center', marginBottom: spacing[4],
  },
  title: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.neutral[900] },
  subtitle: { fontSize: typography.size.sm, color: colors.neutral[500], marginTop: spacing[1], marginBottom: spacing[4] },
  options: { gap: spacing[2] },
  option: {
    flexDirection: 'row', alignItems: 'center', gap: spacing[3],
    backgroundColor: colors.neutral[50], borderRadius: radius.lg,
    padding: spacing[4],
  },
  optionIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  optionEmoji: { fontSize: 22 },
  optionText: { flex: 1 },
  optionLabel: { fontSize: typography.size.base, fontWeight: typography.weight.semibold, color: colors.neutral[900] },
  optionDesc: { fontSize: typography.size.xs, color: colors.neutral[500], marginTop: 2 },
  chevron: { fontSize: 22, color: colors.neutral[300], fontWeight: typography.weight.bold },
  cancelBtn: { marginTop: spacing[4], paddingVertical: spacing[3], alignItems: 'center' },
  cancelText: { fontSize: typography.size.base, color: colors.neutral[500] },
});
