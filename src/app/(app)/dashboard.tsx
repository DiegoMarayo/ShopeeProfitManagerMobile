import {
    View,
    Text,
    Button,
    ActivityIndicator,
    ScrollView,
} from 'react-native';

import { useAuth } from '../../contexts/authContext';
import { router } from 'expo-router';
import {
    fechamentoService,
    FechamentoMensal,
} from '../../services/fechamentoService';

import { styles } from './dashboard.style';

import { useEffect, useState } from 'react';

import FaturamentoChart from '@/components/FatuaramentoChart/FaturamentoChart';

export default function DashboardScreen() {
    const { usuario, logout } = useAuth();

    const [fechamento, setFechamento] =
        useState<FechamentoMensal | null>(null);

    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState('');

    const [historico, setHistorico] = useState<FechamentoMensal[]>([]);

    useEffect(() => {
        carregarFechamento();
    }, []);

    const carregarFechamento = async () => {
        try {
            setLoading(true);
            setErro('');

            const historico =
                await fechamentoService.buscarHistorico();

            if (historico.length === 0) {
                setFechamento(null);
                return;
            }

            setHistorico(historico);

            const fechamentoMaisRecente = [...historico].sort(
                (a, b) => {
                    const dataA = a.ano * 100 + a.mes;
                    const dataB = b.ano * 100 + b.mes;

                    return dataB - dataA;
                }
            )[0];

            setFechamento(fechamentoMaisRecente);

        } catch (error) {
            console.error('Erro ao buscar fechamentos:', error);
            setErro('Não foi possível carregar os dados.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await logout();
        router.replace('/(auth)/login');
    };

    const formatarMoeda = (valor: number) => {
        return valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });
    };

    const formatarPercentual = (valor: number) => {
        return valor.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }) + '%';
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
                <Text>Carregando dashboard...</Text>
            </View>
        );
    }

    if (erro) {
        return (
            <View style={styles.container}>
                <Text style={styles.erro}>{erro}</Text>

                <Button
                    title="Tentar novamente"
                    onPress={carregarFechamento}
                />

                <Button
                    title="Sair"
                    onPress={handleLogout}
                />
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            {/* Cabeçalho */}
            <View style={styles.header}>
                <Text style={styles.titulo}>
                    ShopeeProfitManager
                </Text>

                <Text style={styles.saudacao}>
                    Olá, {usuario?.nome}!
                </Text>
            </View>

            {fechamento ? (
                <>
                    {/* Período */}
                    <View style={styles.periodoContainer}>
                        <Text style={styles.periodoLabel}>
                            RESUMO FINANCEIRO
                        </Text>

                        <Text style={styles.subtitulo}>
                            Fechamento: {fechamento.mes}/{fechamento.ano}
                        </Text>
                    </View>

                    {/* Cards */}
                    <View style={styles.cardsContainer}>

                        <View style={[styles.card, styles.cardFaturamento]}>
                            <Text style={styles.cardLabel}>
                                Faturamento Bruto
                            </Text>

                            <Text style={styles.valor}>
                                {formatarMoeda(fechamento.faturamentoBruto)}
                            </Text>
                        </View>

                        <View style={[styles.card, styles.cardLucro]}>
                            <Text style={styles.cardLabel}>
                                Lucro Líquido
                            </Text>

                            <Text style={[styles.valor, styles.valorLucro]}>
                                {formatarMoeda(fechamento.lucroLiquido)}
                            </Text>
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.cardLabel}>
                                Margem Líquida
                            </Text>

                            <Text style={styles.valor}>
                                {formatarPercentual(fechamento.margemLiquida)}
                            </Text>
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.cardLabel}>
                                Unidades Vendidas
                            </Text>

                            <Text style={styles.valor}>
                                {fechamento.unidadesVendidas.toLocaleString('pt-BR')}
                            </Text>
                        </View>

                        <FaturamentoChart dados={historico} />

                    </View>

                    {/* Botões */}
                    <View style={styles.actions}>
                        <Button
                            title="Atualizar dados"
                            onPress={carregarFechamento}
                        />

                        <Button
                            title="Sair"
                            onPress={handleLogout}
                            color="#DC2626"
                        />
                    </View>

                </>
            ) : (
                <Text style={styles.semDados}>
                    Nenhum fechamento mensal encontrado.
                </Text>
            )}
        </ScrollView>
    );
}