import { api } from './api';
import { tokenStorage } from './tokenStorage';

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    ativo: boolean;
    dataCadastro: string;
}

export interface LoginResponse {
    token: string;
    tipo: string;
    expiresIn: number;
    usuario: Usuario;
}

export const authService = {

    async login(email: string, senha: string): Promise<LoginResponse> {

        const response = await api.post<LoginResponse>(
            '/api/usuarios/login',
            {
                email,
                senha,
            }
        );

        await tokenStorage.salvarToken(response.data.token);

        await tokenStorage.salvarUsuario(
        JSON.stringify(response.data.usuario)
        );

        return response.data;
    }

};