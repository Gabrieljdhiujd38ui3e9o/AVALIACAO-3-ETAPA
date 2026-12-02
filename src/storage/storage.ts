import AsyncStorage from '@react-native-async-storage/async-storage';
import { RegistroEvolucao, Treino } from '../types/treino';

const CHAVE_TREINOS = '@treinos_xtremme:treinos';
const CHAVE_EVOLUCOES = '@treinos_xtremme:evolucoes';

export async function carregarTreinos(): Promise<Treino[]> {
    try {
        const dados = await AsyncStorage.getItem(CHAVE_TREINOS);
        return dados ? (JSON.parse(dados) as Treino[]) : [];
    } catch (erro) {
        console.error('Erro ao carregar treinos:', erro);
        return [];
    }
}

export async function salvarTreinos(treinos: Treino[]): Promise<void> {
    try {
        await AsyncStorage.setItem(CHAVE_TREINOS, JSON.stringify(treinos));
    } catch (erro) {
        console.error('Erro ao salvar treinos:', erro);
    }
}

export async function carregarEvolucoes(): Promise<RegistroEvolucao[]> {
    try {
        const dados = await AsyncStorage.getItem(CHAVE_EVOLUCOES);
        return dados ? (JSON.parse(dados) as RegistroEvolucao[]) : [];
    } catch (erro) {
        console.error('Erro ao carregar evoluções:', erro);
        return [];
    }
}

export async function salvarEvolucoes(evolucoes: RegistroEvolucao[]): Promise<void> {
    try {
        await AsyncStorage.setItem(CHAVE_EVOLUCOES, JSON.stringify(evolucoes));
    } catch (erro) {
        console.error('Erro ao salvar evoluções:', erro);
    }
}