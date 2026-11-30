import { Redirect } from 'expo-router';
import { useAuth } from '../contexts/authContext';

export default function Index() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <Redirect
      href={isAuthenticated ? '/(app)/dashboard' : '/(auth)/login'}
    />
  );
}