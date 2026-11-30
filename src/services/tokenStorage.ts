import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export const tokenStorage = {

    async salvarToken(token: string): Promise<void> {
        await SecureStore.setItemAsync(TOKEN_KEY, token);
    },

    async obterToken(): Promise<string | null> {
        return await SecureStore.getItemAsync(TOKEN_KEY);
    },

    async salvarUsuario(usuario: string): Promise<void> {
        await SecureStore.setItemAsync(USER_KEY, usuario);
    },

    async obterUsuario(): Promise<string | null> {
        return await SecureStore.getItemAsync(USER_KEY);
    },

    async removerToken(): Promise<void> {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
    },

    async removerUsuario(): Promise<void> {
        await SecureStore.deleteItemAsync(USER_KEY);
    },

};