import { View, Text, Dimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

import { FechamentoMensal } from '../../services/fechamentoService';
import { styles } from '../FatuaramentoChart/FaturamentoChart.style';

interface Props {
    dados: FechamentoMensal[];
}

const larguraTela = Dimensions.get('window').width;

export default function FaturamentoChart({ dados }: Props) {
    const dadosGrafico = [...dados]
        .sort((a, b) => {
            const dataA = a.ano * 100 + a.mes;
            const dataB = b.ano * 100 + b.mes;

            return dataA - dataB;
        })
        .map((item) => ({
            value: item.faturamentoBruto,
            label: `${item.mes.toString().padStart(2, '0')}/${item.ano.toString().slice(-2)}`,
            frontColor: '#3B82F6',
        }));

    const formatarEixo = (valor: string) => {
        const numero = Number(valor);

        if (numero >= 1000) {
            return `${Math.round(numero / 1000)} mil`;
        }

        return numero.toString();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>
                Faturamento mensal
            </Text>

            <BarChart
                data={dadosGrafico}
                width={larguraTela - 90}
                height={220}
                adjustToWidth
                parentWidth={larguraTela - 90}
                barWidth={28}
                spacing={20}
                initialSpacing={15}
                roundedTop
                hideRules
                yAxisThickness={0}
                xAxisThickness={1}
                xAxisColor="#CBD5E1"
                yAxisTextStyle={styles.textoEixo}
                xAxisLabelTextStyle={styles.textoEixo}
                yAxisLabelWidth={45}
                formatYLabel={formatarEixo}
                noOfSections={4}
                isAnimated
            />
        </View>
    );
}