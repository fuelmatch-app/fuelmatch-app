// app/(tabs)/checkin.tsx
import { View, Text, StyleSheet, TouchableOpacity, TextInput,
  Alert, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMutation } from '@tanstack/react-query';
import { useCheckInStore } from '../../stores/checkin.store';
import { checkinService } from '../../services/plan.service';
import { colors } from '../../constants/colors';
import { typography, spacing, radius } from '../../constants/typography';
import { RatingSelector } from '../../components/features/checkin/RatingSelector';

const STEPS = ['Peso', 'Energia & Sono', 'Treino & Adesão', 'Observações'];

export default function CheckInScreen() {
  const {
    draft, updateDraft, nextStep, prevStep,
    setSubmitting, setSubmitted, isSubmitted, isSubmitting, reset, isComplete,
  } = useCheckInStore();

  const step = draft.currentStep;

  const mutation = useMutation({
    mutationFn: checkinService.create,
    onSuccess: () => setSubmitted(true),
    onError: (err: any) => {
      const msg = err?.response?.data?.message ?? 'Erro ao enviar check-in';
      Alert.alert('Erro', Array.isArray(msg) ? msg.join('\n') : msg);
    },
    onSettled: () => setSubmitting(false),
  });

  const handleSubmit = () => {
    if (!isComplete()) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios');
      return;
    }
    setSubmitting(true);
    mutation.mutate({
      weightKg: draft.weightKg,
      energyLevel: draft.energyLevel!,
      sleepQuality: draft.sleepQuality!,
      adherencePercent: draft.adherencePercent!,
      performanceLevel: draft.performanceLevel!,
      notes: draft.notes,
    });
  };

  if (isSubmitted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.successContainer}>
          <Text style={styles.successEmoji}>✅</Text>
          <Text style={styles.successTitle}>Check-in enviado!</Text>
          <Text style={styles.successText}>
            Sua nutricionista foi notificada e já pode acompanhar sua evolução.
          </Text>
          <TouchableOpacity style={styles.resetBtn} onPress={reset}>
            <Text style={styles.resetBtnText}>Ver próxima semana</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Check-in semanal</Text>
        <Text style={styles.subtitle}>Step {step + 1} de {STEPS.length}</Text>
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${((step + 1) / STEPS.length) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Step 1 — Peso */}
        {step === 0 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Quanto você pesou essa semana?</Text>
            <Text style={styles.stepHint}>Opcional — pode pular se não tiver balança</Text>
            <View style={styles.weightInputRow}>
              <TextInput
                style={styles.weightInput}
                value={draft.weightKg?.toString() ?? ''}
                onChangeText={(v) => updateDraft({ weightKg: v ? parseFloat(v) : undefined })}
                keyboardType="decimal-pad"
                placeholder="00.0"
                placeholderTextColor={colors.neutral[300]}
              />
              <Text style={styles.weightUnit}>kg</Text>
            </View>
          </View>
        )}

        {/* Step 2 — Energia & Sono */}
        {step === 1 && (
          <View style={styles.stepContainer}>
            <RatingSelector
              label="Como estava sua energia essa semana?"
              value={draft.energyLevel}
              onChange={(v) => updateDraft({ energyLevel: v })}
            />
            <View style={styles.divider} />
            <RatingSelector
              label="Como foi a qualidade do seu sono?"
              value={draft.sleepQuality}
              onChange={(v) => updateDraft({ sleepQuality: v })}
            />
          </View>
        )}

        {/* Step 3 — Treino & Adesão */}
        {step === 2 && (
          <View style={styles.stepContainer}>
            <RatingSelector
              label="Como foi sua performance nos treinos?"
              value={draft.performanceLevel}
              onChange={(v) => updateDraft({ performanceLevel: v })}
            />
            <View style={styles.divider} />
            <Text style={styles.sliderLabel}>Qual % do plano alimentar você seguiu?</Text>
            <View style={styles.adherenceRow}>
              {[0, 25, 50, 75, 100].map((v) => (
                <TouchableOpacity
                  key={v}
                  style={[
                    styles.adherenceBtn,
                    draft.adherencePercent === v && styles.adherenceBtnActive,
                  ]}
                  onPress={() => updateDraft({ adherencePercent: v })}
                >
                  <Text style={[
                    styles.adherenceBtnText,
                    draft.adherencePercent === v && styles.adherenceBtnTextActive,
                  ]}>
                    {v}%
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.adherenceHint}>
              {draft.adherencePercent !== undefined
                ? `Você seguiu ${draft.adherencePercent}% do plano`
                : 'Selecione uma opção'}
            </Text>
          </View>
        )}

        {/* Step 4 — Observações */}
        {step === 3 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Algo para comentar? (opcional)</Text>
            <Text style={styles.stepHint}>
              Ex: tive viagem, comi fora, senti falta de energia no treino...
            </Text>
            <TextInput
              style={styles.notesInput}
              value={draft.notes ?? ''}
              onChangeText={(v) => updateDraft({ notes: v })}
              placeholder="Escreva aqui..."
              placeholderTextColor={colors.neutral[300]}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
          </View>
        )}
      </ScrollView>

      {/* Navegação */}
      <View style={styles.navRow}>
        {step > 0 && (
          <TouchableOpacity style={styles.backBtn} onPress={prevStep}>
            <Text style={styles.backBtnText}>← Voltar</Text>
          </TouchableOpacity>
        )}

        {step < STEPS.length - 1 ? (
          <TouchableOpacity
            style={[styles.nextBtn, step === 0 ? styles.nextBtnFull : null]}
            onPress={nextStep}
          >
            <Text style={styles.nextBtnText}>Próximo →</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.submitBtn, (!isComplete() || isSubmitting) && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={!isComplete() || isSubmitting}
          >
            {isSubmitting
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.submitBtnText}>Enviar check-in ✓</Text>
            }
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutral[50] },
  header: { paddingHorizontal: spacing[5], paddingTop: spacing[4], paddingBottom: spacing[2] },
  title: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.neutral[900] },
  subtitle: { fontSize: typography.size.sm, color: colors.neutral[500], marginTop: 2 },
  progressTrack: { height: 4, backgroundColor: colors.neutral[200], marginHorizontal: spacing[5], borderRadius: radius.full },
  progressFill: { height: 4, backgroundColor: colors.brand[500], borderRadius: radius.full },
  scroll: { padding: spacing[5], flexGrow: 1 },
  stepContainer: { gap: spacing[4] },
  stepTitle: { fontSize: typography.size.lg, fontWeight: typography.weight.semibold, color: colors.neutral[900] },
  stepHint: { fontSize: typography.size.sm, color: colors.neutral[500] },
  weightInputRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing[3],
    backgroundColor: colors.neutral[0], borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.neutral[200],
    paddingHorizontal: spacing[5], paddingVertical: spacing[4],
  },
  weightInput: { flex: 1, fontSize: 40, fontWeight: typography.weight.bold, color: colors.neutral[900] },
  weightUnit: { fontSize: typography.size.xl, color: colors.neutral[500] },
  divider: { height: 1, backgroundColor: colors.neutral[200], marginVertical: spacing[2] },
  sliderLabel: { fontSize: typography.size.base, fontWeight: typography.weight.medium, color: colors.neutral[900] },
  adherenceRow: { flexDirection: 'row', gap: spacing[2] },
  adherenceBtn: {
    flex: 1, paddingVertical: spacing[3], alignItems: 'center',
    backgroundColor: colors.neutral[0], borderRadius: radius.md,
    borderWidth: 1.5, borderColor: colors.neutral[200],
  },
  adherenceBtnActive: { borderColor: colors.brand[500], backgroundColor: colors.brand[50] },
  adherenceBtnText: { fontSize: typography.size.sm, fontWeight: typography.weight.medium, color: colors.neutral[500] },
  adherenceBtnTextActive: { color: colors.brand[700] },
  adherenceHint: { fontSize: typography.size.sm, color: colors.neutral[500], textAlign: 'center' },
  notesInput: {
    backgroundColor: colors.neutral[0], borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.neutral[200],
    padding: spacing[4], fontSize: typography.size.base,
    color: colors.neutral[900], minHeight: 120,
  },
  navRow: {
    flexDirection: 'row', gap: spacing[3],
    paddingHorizontal: spacing[5], paddingVertical: spacing[4],
    borderTopWidth: 0.5, borderTopColor: colors.neutral[200],
    backgroundColor: colors.neutral[0],
  },
  backBtn: {
    flex: 1, paddingVertical: spacing[4], alignItems: 'center',
    borderRadius: radius.lg, borderWidth: 1, borderColor: colors.neutral[200],
  },
  backBtnText: { fontSize: typography.size.base, color: colors.neutral[700], fontWeight: typography.weight.medium },
  nextBtn: { flex: 2, backgroundColor: colors.brand[500], borderRadius: radius.lg, paddingVertical: spacing[4], alignItems: 'center' },
  nextBtnFull: { flex: 1 },
  nextBtnText: { color: colors.neutral[0], fontSize: typography.size.base, fontWeight: typography.weight.semibold },
  submitBtn: { flex: 2, backgroundColor: colors.brand[500], borderRadius: radius.lg, paddingVertical: spacing[4], alignItems: 'center' },
  submitBtnDisabled: { opacity: 0.5 },
  submitBtnText: { color: colors.neutral[0], fontSize: typography.size.base, fontWeight: typography.weight.semibold },
  successContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing[8] },
  successEmoji: { fontSize: 64, marginBottom: spacing[4] },
  successTitle: { fontSize: typography.size['2xl'], fontWeight: typography.weight.bold, color: colors.neutral[900], marginBottom: spacing[3] },
  successText: { fontSize: typography.size.base, color: colors.neutral[500], textAlign: 'center', lineHeight: 24, marginBottom: spacing[8] },
  resetBtn: { backgroundColor: colors.brand[500], borderRadius: radius.lg, paddingVertical: spacing[4], paddingHorizontal: spacing[8] },
  resetBtnText: { color: colors.neutral[0], fontWeight: typography.weight.semibold, fontSize: typography.size.base },
});
