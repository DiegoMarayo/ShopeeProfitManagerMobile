import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
} from 'react-native';

import styles from './RegisterForm.styles';

const RegisterForm = () => {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [erro, setErro] = useState('');

    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

    const router = useRouter();

    const handleCadastro = () => {
        // Validar campos obrigatórios
        if (
        !nome.trim() ||
        !email.trim() ||
        !senha.trim() ||
        !confirmarSenha.trim()
        ) {
        setErro('Preencha todos os campos.');
        return;
        }

        // Validar e-mail
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

        if (!emailValido) {
        setErro('Digite um e-mail válido.');
        return;
        }

        // Validar tamanho da senha
        if (senha.length < 8) {
        setErro('A senha deve ter pelo menos 8 caracteres.');
        return;
        }

        // Validar confirmação de senha
        if (senha !== confirmarSenha) {
        setErro('As senhas não coincidem.');
        return;
        }

    setErro('');

    console.log('Nome:', nome);
    console.log('E-mail:', email);
    console.log('Cadastro validado!');
    };

    return (
        <View style={styles.container}>
        <Text style={styles.title}>ShopeeProfitManager</Text>

        <Text style={styles.subtitle}>Crie sua conta</Text>

        <TextInput
            style={styles.input}
            placeholder="Nome completo"
            value={nome}
            onChangeText={(nome) => {
            setNome(nome);
            setErro('');
            }}
            autoCapitalize="words"
        />

        <TextInput
            style={styles.input}
            placeholder="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(email) => {
            setEmail(email);
            setErro('');
            }}
        />

        <View style={styles.passwordContainer}>
        <TextInput
            style={styles.passwordInput}
            placeholder="Senha"
            secureTextEntry={!mostrarSenha}
            value={senha}
            onChangeText={(senha) => {
            setSenha(senha);
            setErro('');
            }}
        />

        <TouchableOpacity
            onPress={() => setMostrarSenha(!mostrarSenha)}
        >
            <Text style={styles.passwordToggle}>
            {mostrarSenha ? 'Ocultar' : 'Mostrar'}
            </Text>
        </TouchableOpacity>
        </View>

        <View style={styles.passwordContainer}>
        <TextInput
            style={styles.passwordInput}
            placeholder="Confirmar senha"
            secureTextEntry={!mostrarConfirmarSenha}
            value={confirmarSenha}
            onChangeText={(confirmarSenha) => {
            setConfirmarSenha(confirmarSenha);
            setErro('');
            }}
        />

        <TouchableOpacity
            onPress={() =>
            setMostrarConfirmarSenha(!mostrarConfirmarSenha)
            }
        >
            <Text style={styles.passwordToggle}>
            {mostrarConfirmarSenha ? 'Ocultar' : 'Mostrar'}
            </Text>
        </TouchableOpacity>
        </View>

        {erro !== '' && (
            <Text style={styles.errorText}>{erro}</Text>
        )}

        <TouchableOpacity
            style={styles.button}
            onPress={handleCadastro}
        >
            <Text style={styles.buttonText}>Criar conta</Text>
        </TouchableOpacity>

        <TouchableOpacity
        onPress={() => router.push('/(auth)/login')}
        >
        <Text style={styles.loginText}>
            Já possui uma conta? Entrar
        </Text>
        </TouchableOpacity>
        </View>
    );
};

export default RegisterForm;