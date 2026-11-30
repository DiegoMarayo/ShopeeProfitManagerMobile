import { Stack } from 'expo-router';
import { AuthProvider } from '../contexts/authContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(app)/dashboard" />
        <Stack.Screen name="(auth)/register" />
      </Stack>
    </AuthProvider>
  );
}
