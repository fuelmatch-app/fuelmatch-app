// app/index.tsx
import { Redirect } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../stores/auth.store';
import { colors } from '../constants/colors';

export default function Index() {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.brand[900] }}>
        <ActivityIndicator color={colors.brand[500]} size="large" />
      </View>
    );
  }

  return <Redirect href={isAuthenticated ? '/(tabs)/today' : '/(auth)/login'} />;
}
