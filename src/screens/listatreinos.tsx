import React, { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ItemTreino from '../components/itemtreino';
import { Treino } from '../types/treino';

type FiltroStatus = 'todos' | 'pendentes' | 'concluidos';

interface ListaTreinosScreenProps {
    treinos: Treino[];
    onAlternarStatus: (id: string) => void;
    onEditar: (treino: Treino) => void;
    onExcluir: (id: string) => void;
}

export default function ListaTreinosScreen({
    treinos,
    onAlternarStatus,
    onEditar,
    onExcluir,
}: ListaTreinosScreenProps) {
    const [busca, setBusca] = useState('');
    const [filtro, setFiltro] = useState<FiltroStatus>('todos');

    const total = treinos.length;
    const totalConcluidos = treinos.filter((item) => item.concluido).length;
    const totalPendentes = total - totalConcluidos;
    const percentual = total > 0 ? Math.round((totalConcluidos / total) * 100) : 0;

    const treinosFiltrados = treinos.filter((item) => {
        const termo = busca.trim().toLowerCase();
        const combinaBusca =
            item.nomeExercicio.toLowerCase().includes(termo) ||
            (item.grupoMuscular ?? '').toLowerCase().includes(termo);

        if (filtro === 'pendentes') return combinaBusca && !item.concluido;
        if (filtro === 'concluidos') return combinaBusca && item.concluido;
        return combinaBusca;
    });

    return (
        <View style={styles.container}>
            <FlatList
                data={treinosFiltrados}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.lista}
                ListHeaderComponent={
                    <View>
                        <View style={styles.heroCard}>
                            <View style={styles.heroTopo}>
                                <View>
                                    <View style={styles.marcaLinha}>
                                        <Ionicons name="flame" size={16} color="limegreen" />
                                        <Text style={styles.marcaTexto}>GYM XTREMME</Text>
                                    </View>
                                    <Text style={styles.heroTitulo}>Progresso do Treino</Text>
                                </View>
                                <View style={styles.porcentagemBox}>
                                    <Text style={styles.porcentagemTexto}>{percentual}%</Text>
                                </View>
                            </View>

                            <View style={styles.barraFundo}>
                                <View style={[styles.barraPreenchida, { width: `${percentual}%` }]} />
                            </View>

                            <View style={styles.linhaEstatisticas}>
                                <View style={styles.estatistica}>
                                    <Text style={styles.estatisticaValor}>{total}</Text>
                                    <Text style={styles.estatisticaLabel}>Total</Text>
                                </View>
                                <View style={styles.divisorVertical} />
                                <View style={styles.estatistica}>
                                    <Text style={[styles.estatisticaValor, { color: 'limegreen' }]}>
                                        {totalConcluidos}
                                    </Text>
                                    <Text style={styles.estatisticaLabel}>Concluídos</Text>
                                </View>
                                <View style={styles.divisorVertical} />
                                <View style={styles.estatistica}>
                                    <Text style={[styles.estatisticaValor, { color: 'orange' }]}>
                                        {totalPendentes}
                                    </Text>
                                    <Text style={styles.estatisticaLabel}>Pendentes</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.caixaBusca}>
                            <Ionicons name="search-outline" size={18} color="darkgray" />
                            <TextInput
                                style={styles.inputBusca}
                                placeholder="Buscar por exercício ou músculo..."
                                placeholderTextColor="darkgray"
                                value={busca}
                                onChangeText={setBusca}
                            />
                            {busca !== '' && (
                                <TouchableOpacity onPress={() => setBusca('')}>
                                    <Ionicons name="close-circle" size={18} color="darkgray" />
                                </TouchableOpacity>
                            )}
                        </View>

                        <View style={styles.filtros}>
                            {(['todos', 'pendentes', 'concluidos'] as FiltroStatus[]).map((opcao) => {
                                const ativo = filtro === opcao;
                                return (
                                    <TouchableOpacity
                                        key={opcao}
                                        style={[styles.chip, ativo && styles.chipAtivo]}
                                        onPress={() => setFiltro(opcao)}
                                    >
                                        <Text style={[styles.textoChip, ativo && styles.textoChipAtivo]}>
                                            {opcao === 'todos'
                                                ? 'Todos'
                                                : opcao === 'pendentes'
                                                    ? 'Pendentes'
                                                    : 'Concluídos'}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>
                }
                renderItem={({ item }) => (
                    <ItemTreino
                        treino={item}
                        onAlternarStatus={onAlternarStatus}
                        onEditar={onEditar}
                        onExcluir={onExcluir}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.vazio}>
                        <View style={styles.iconeVazioBox}>
                            <Ionicons name="barbell-outline" size={34} color="limegreen" />
                        </View>
                        <Text style={styles.tituloVazio}>
                            {treinos.length === 0
                                ? 'Sua ficha está vazia'
                                : 'Nenhum exercício encontrado'}
                        </Text>
                        <Text style={styles.textoVazio}>
                            {treinos.length === 0
                                ? 'Toque na aba "Cadastrar" abaixo para adicionar seu primeiro exercício com foto e séries.'
                                : 'Tente limpar a busca ou selecionar outro filtro de status.'}
                        </Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        paddingHorizontal: 16,
    },
    lista: {
        paddingTop: 14,
        paddingBottom: 28,
    },
    heroCard: {
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 20,
        padding: 18,
        marginBottom: 14,
    },
    heroTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    marcaLinha: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 4,
    },
    marcaTexto: {
        color: 'limegreen',
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1.2,
    },
    heroTitulo: {
        color: 'white',
        fontSize: 20,
        fontWeight: '800',
    },
    porcentagemBox: {
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
    },
    porcentagemTexto: {
        color: 'limegreen',
        fontSize: 18,
        fontWeight: '900',
    },
    barraFundo: {
        height: 8,
        backgroundColor: 'black',
        borderRadius: 99,
        overflow: 'hidden',
        marginBottom: 16,
    },
    barraPreenchida: {
        height: '100%',
        backgroundColor: 'limegreen',
        borderRadius: 99,
    },
    linhaEstatisticas: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'black',
        borderRadius: 14,
        paddingVertical: 10,
    },
    estatistica: {
        flex: 1,
        alignItems: 'center',
    },
    estatisticaValor: {
        color: 'white',
        fontSize: 18,
        fontWeight: '800',
    },
    estatisticaLabel: {
        color: 'darkgray',
        fontSize: 11,
        fontWeight: '600',
        marginTop: 2,
    },
    divisorVertical: {
        width: 1,
        height: 26,
        backgroundColor: 'dimgray',
    },
    caixaBusca: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 14,
        paddingHorizontal: 14,
        marginBottom: 12,
    },
    inputBusca: {
        flex: 1,
        color: 'white',
        paddingVertical: 12,
        fontSize: 14,
    },
    filtros: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    chip: {
        flex: 1,
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        paddingVertical: 10,
        alignItems: 'center',
    },
    chipAtivo: {
        backgroundColor: 'limegreen',
        borderColor: 'limegreen',
    },
    textoChip: {
        color: 'lightgray',
        fontSize: 13,
        fontWeight: '700',
    },
    textoChipAtivo: {
        color: 'black',
    },
    vazio: {
        marginTop: 32,
        alignItems: 'center',
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 20,
        padding: 28,
    },
    iconeVazioBox: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'black',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
    },
    tituloVazio: {
        color: 'white',
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 6,
    },
    textoVazio: {
        color: 'lightgray',
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
    },
});