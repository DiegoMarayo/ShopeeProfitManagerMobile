import { Stack, Redirect } from 'expo-router';
import { useAuth } from '../../contexts/authContext';

export default function AuthLayout() {

    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return null;
    }

    if (isAuthenticated) {
        return <Redirect href="/(app)/dashboard" />;
    }

    return (
        <Stack screenOptions={{ headerShown: false }} />
    );
}