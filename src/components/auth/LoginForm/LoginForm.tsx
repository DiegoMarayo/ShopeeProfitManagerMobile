import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from './LoginForm.style';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '../../../contexts/authContext';

const LoginForm = () => {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState(''); 
    const { login, loading } = useAuth();
    
    const router = useRouter(); 
    
    const handleLogin = async () => {
    if (!email.trim() || !senha.trim()) {
        setErro('Preencha o e-mail e a senha.');
        return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValido) {
        setErro('Digite um e-mail válido.');
        return;
    }

    setErro('');

    try {
        await login(email, senha);

        console.log('Login realizado com sucesso!');

    } catch (error: any) {

        if (error.response?.status === 401) {
            setErro('E-mail ou senha incorretos.');
        } else {
            setErro('Não foi possível realizar o login.');
        }

        console.log('Erro no login:', error);
    }
};

    return (
        <View style={styles.container}>
        <Text style={styles.title}>ShopeeProfitManager</Text>

        <Text style={styles.subtitle}>
            Entre na sua conta
        </Text>

        <TextInput
            style={styles.input}
            placeholder="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
        />

        <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
        />

        {erro !== '' && (
            <Text style={styles.errorText} >{erro}</Text>
        )}

        <TouchableOpacity
            style={styles.button}
            onPress={handleLogin}
            disabled={loading}
        >
            <Text style={styles.buttonText}>
                {loading ? 'Entrando...' : 'Entrar'}
            </Text>
        </TouchableOpacity>

        <TouchableOpacity
        onPress={() => router.push('/(auth)/register')}
        >
        <Text style={styles.registerText}>
        Não possui uma conta? Cadastre-se
        </Text>
        </TouchableOpacity>
        </View>

        
    );
};

export default LoginForm;