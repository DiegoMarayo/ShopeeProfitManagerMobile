import {
    createContext,
    useContext,
    useState,
    ReactNode,
    useEffect
} from 'react';

import { authService, Usuario } from '../services/authService';
import { tokenStorage } from '../services/tokenStorage';

interface AuthContextData {
    usuario: Usuario | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (email: string, senha: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {

    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [loading, setLoading] = useState(true);

    const isAuthenticated = usuario !== null;

    const login = async (email: string, senha: string) => {
        setLoading(true);

        try {
            const resultado = await authService.login(email, senha);

            setUsuario(resultado.usuario);

        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        await tokenStorage.removerToken();
        await tokenStorage.removerUsuario();

        setUsuario(null);
    };

    const restaurarSessao = async () => {
        try {
            const token = await tokenStorage.obterToken();
            const usuarioSalvo = await tokenStorage.obterUsuario();

            if (token && usuarioSalvo) {
                const usuarioRestaurado: Usuario = JSON.parse(usuarioSalvo);

                setUsuario(usuarioRestaurado);
            } else {
                await tokenStorage.removerToken();
                await tokenStorage.removerUsuario();
            }

        } catch (error) {
            console.error('Erro ao restaurar sessão:', error);

            await tokenStorage.removerToken();
            await tokenStorage.removerUsuario();

            setUsuario(null);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        restaurarSessao();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                usuario,
                isAuthenticated,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth deve ser utilizado dentro de um AuthProvider.'
        );
    }

    return context;
};