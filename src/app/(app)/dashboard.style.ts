import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        paddingTop: 60,
        paddingBottom: 40,
        backgroundColor: '#F5F7FA',
    },

    header: {
        marginBottom: 25,
    },

    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    saudacao: {
        fontSize: 16,
        color: '#64748B',
        marginTop: 8,
    },

    periodoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
},

    periodoLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
        letterSpacing: 1,
    },

    periodoPicker: {
    width: 130,
    height: 45,
    justifyContent: 'center',
    },

    subtitulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    cardsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
    },

    card: {
        width: '47%',
        height: 100,
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#E2E8F0',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 6,

        elevation: 3,

    },

    cardFaturamento: {
        backgroundColor: '#EFF6FF',
        borderColor: '#BFDBFE',
    },

    cardLucro: {
        backgroundColor: '#ECFDF5',
        borderColor: '#A7F3D0',
    },

    cardLabel: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '500',
    },

    valor: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    valorLucro: {
        color: '#059669',
    },

    actions: {
        marginTop: 25,
        gap: 12,
    },

    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F7FA',
        gap: 12,
    },

    loadingText: {
        color: '#64748B',
        fontSize: 16,
    },

    erro: {
        color: '#DC2626',
        fontSize: 16,
        marginBottom: 20,
    },

    semDados: {
        color: '#64748B',
        fontSize: 16,
        textAlign: 'center',
        marginTop: 30,
    },

});