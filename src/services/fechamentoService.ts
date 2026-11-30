import { api } from './api';

export interface FechamentoMensal {
    id: number;
    mes: number;
    ano: number;
    faturamentoBruto: number;
    custoProdutos: number;
    ads: number;
    despesasOperacionais: number;
    impostos: number;
    taxaMarketplaceFixa: number;
    taxaMarketplacePercentual: number;
    lucroLiquido: number;
    margemLiquida: number;
    unidadesVendidas: number;
}

export const fechamentoService = {
    async buscarHistorico(): Promise<FechamentoMensal[]> {
        const response = await api.get('/api/fechamentos');

        return response.data;
    },

    async buscarPorPeriodo(
        mes: number,
        ano: number
    ): Promise<FechamentoMensal> {
        const response = await api.get(
            `/api/fechamentos/${mes}/${ano}`
        );

        return response.data;
    },
};