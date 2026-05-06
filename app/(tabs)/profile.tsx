// app/(tabs)/profile.tsx
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuthStore } from '../../stores/auth.store';
import { colors } from '../../constants/colors';
import { typography, spacing, radius } from '../../constants/typography';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert('Sair', 'Tem certeza que deseja sair?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair', style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  const profile = user?.athlete ?? user?.nutritionist;
  const isNutri = user?.role === 'NUTRITIONIST';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Perfil</Text>
      </View>

      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>{isNutri ? '🥗' : '🏋️'}</Text>
        </View>
        <Text style={styles.name}>{profile?.fullName ?? user?.email}</Text>
        <Text style={styles.role}>{isNutri ? 'Nutricionista' : 'Atleta'}</Text>
        {isNutri && (user?.nutritionist as any)?.crnNumber && (
          <Text style={styles.crn}>{(user.nutritionist as any).crnNumber}</Text>
        )}
      </View>

      {/* Info */}
      {user?.athlete && (
        <View style={styles.infoCard}>
          <InfoRow label="Objetivo" value={goalLabel(user.athlete.goal)} />
          <InfoRow label="Treinos/semana" value={`${user.athlete.trainingDaysPerWeek}x`} />
          {user.athlete.weightKg && (
            <InfoRow label="Peso" value={`${user.athlete.weightKg} kg`} />
          )}
        </View>
      )}

      <View style={styles.infoCard}>
        <InfoRow label="Email" value={user?.email ?? ''} />
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={infoStyles.row}>
      <Text style={infoStyles.label}>{label}</Text>
      <Text style={infoStyles.value}>{value}</Text>
    </View>
  );
}

function goalLabel(goal: string) {
  const labels: Record<string, string> = {
    HYPERTROPHY: 'Hipertrofia',
    CUTTING: 'Cutting',
    BODY_RECOMPOSITION: 'Recomposição',
    MAINTENANCE: 'Manutenção',
  };
  return labels[goal] ?? goal;
}

const infoStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing[3], borderBottomWidth: 0.5, borderBottomColor: colors.neutral[100] },
  label: { fontSize: typography.size.sm, color: colors.neutral[500] },
  value: { fontSize: typography.size.sm, fontWeight: typography.weight.medium, color: colors.neutral[900] },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutral[50] },
  header: { paddingHorizontal: spacing[5], paddingVertical: spacing[4] },
  title: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.neutral[900] },
  avatarSection: { alignItems: 'center', paddingVertical: spacing[6] },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: colors.brand[50], justifyContent: 'center', alignItems: 'center',
    marginBottom: spacing[3],
  },
  avatarEmoji: { fontSize: 36 },
  name: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.neutral[900] },
  role: { fontSize: typography.size.sm, color: colors.neutral[500], marginTop: 2 },
  crn: { fontSize: typography.size.xs, color: colors.brand[500], marginTop: 2 },
  infoCard: {
    marginHorizontal: spacing[5], marginBottom: spacing[3],
    backgroundColor: colors.neutral[0], borderRadius: radius.lg,
    paddingHorizontal: spacing[4],
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  logoutBtn: {
    marginHorizontal: spacing[5], marginTop: spacing[4],
    borderRadius: radius.lg, paddingVertical: spacing[4], alignItems: 'center',
    borderWidth: 1.5, borderColor: colors.error,
  },
  logoutText: { color: colors.error, fontWeight: typography.weight.semibold, fontSize: typography.size.base },
});
