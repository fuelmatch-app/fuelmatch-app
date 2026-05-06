// app/(auth)/register.tsx
import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../stores/auth.store';
import { colors } from '../../constants/colors';
import { typography, spacing } from '../../constants/typography';

type Role = 'ATHLETE' | 'NUTRITIONIST';

export default function RegisterScreen() {
  const [role, setRole] = useState<Role>('ATHLETE');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [crnNumber, setCrnNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);

  const handleRegister = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios');
      return;
    }
    if (role === 'NUTRITIONIST' && !crnNumber.trim()) {
      Alert.alert('Atenção', 'CRN é obrigatório para nutricionistas');
      return;
    }
    setLoading(true);
    try {
      await register({
        email: email.trim(),
        password,
        role,
        fullName: fullName.trim(),
        crnNumber: role === 'NUTRITIONIST' ? crnNumber.trim() : undefined,
      });
      router.replace('/(tabs)/today');
    } catch (err: any) {
      const message = err?.response?.data?.message ?? 'Erro ao cadastrar';
      Alert.alert('Erro', Array.isArray(message) ? message.join('\n') : message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Criar conta</Text>

      {/* Role selector */}
      <View style={styles.roleRow}>
        {(['ATHLETE', 'NUTRITIONIST'] as Role[]).map((r) => (
          <TouchableOpacity
            key={r}
            style={[styles.roleBtn, role === r && styles.roleBtnActive]}
            onPress={() => setRole(r)}
          >
            <Text style={[styles.roleBtnText, role === r && styles.roleBtnTextActive]}>
              {r === 'ATHLETE' ? '🏋️ Atleta' : '🥗 Nutricionista'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Nome completo *</Text>
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName}
        placeholder="Seu nome" placeholderTextColor={colors.neutral[300]}
        autoCapitalize="words" />

      <Text style={styles.label}>Email *</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail}
        placeholder="seu@email.com" placeholderTextColor={colors.neutral[300]}
        keyboardType="email-address" autoCapitalize="none" />

      <Text style={styles.label}>Senha *</Text>
      <TextInput style={styles.input} value={password} onChangeText={setPassword}
        placeholder="Mínimo 8 caracteres" placeholderTextColor={colors.neutral[300]}
        secureTextEntry />

      {role === 'NUTRITIONIST' && (
        <>
          <Text style={styles.label}>CRN *</Text>
          <TextInput style={styles.input} value={crnNumber} onChangeText={setCrnNumber}
            placeholder="ex: CRN-2/12345" placeholderTextColor={colors.neutral[300]}
            autoCapitalize="characters" />
        </>
      )}

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={loading}
        activeOpacity={0.85}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.buttonText}>Criar conta</Text>
        }
      </TouchableOpacity>

      <TouchableOpacity style={styles.link} onPress={() => router.back()}>
        <Text style={styles.linkText}>Já tem conta? <Text style={styles.linkBold}>Entrar</Text></Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutral[50] },
  content: { padding: spacing[6], paddingTop: spacing[12] },
  title: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    color: colors.neutral[900],
    marginBottom: spacing[6],
  },
  roleRow: { flexDirection: 'row', gap: spacing[3], marginBottom: spacing[4] },
  roleBtn: {
    flex: 1, borderWidth: 1.5, borderColor: colors.neutral[200],
    borderRadius: 10, paddingVertical: spacing[3], alignItems: 'center',
    backgroundColor: colors.neutral[0],
  },
  roleBtnActive: { borderColor: colors.brand[500], backgroundColor: colors.brand[50] },
  roleBtnText: { fontSize: typography.size.sm, color: colors.neutral[500], fontWeight: typography.weight.medium },
  roleBtnTextActive: { color: colors.brand[700] },
  label: {
    fontSize: typography.size.sm, fontWeight: typography.weight.medium,
    color: colors.neutral[700], marginBottom: spacing[1], marginTop: spacing[3],
  },
  input: {
    borderWidth: 1, borderColor: colors.neutral[200], borderRadius: 10,
    paddingHorizontal: spacing[4], paddingVertical: spacing[3],
    fontSize: typography.size.base, color: colors.neutral[900],
    backgroundColor: colors.neutral[0],
  },
  button: {
    backgroundColor: colors.brand[500], borderRadius: 12,
    paddingVertical: spacing[4], alignItems: 'center', marginTop: spacing[6],
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: colors.neutral[0], fontSize: typography.size.base, fontWeight: typography.weight.semibold },
  link: { alignItems: 'center', paddingVertical: spacing[4] },
  linkText: { color: colors.neutral[500], fontSize: typography.size.sm },
  linkBold: { color: colors.brand[500], fontWeight: typography.weight.semibold },
});
