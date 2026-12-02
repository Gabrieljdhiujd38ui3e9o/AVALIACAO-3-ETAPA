import React from 'react';
import { StyleSheet, View } from 'react-native';
import FormularioTreino, { DadosFormularioTreino } from '../components/formulariotreino';
import { Treino } from '../types/treino';

interface CadastroTreinoScreenProps {
    treinoEmEdicao: Treino | null;
    onSalvar: (dados: DadosFormularioTreino) => void;
    onCancelarEdicao: () => void;
}

export default function CadastroTreinoScreen({
    treinoEmEdicao,
    onSalvar,
    onCancelarEdicao,
}: CadastroTreinoScreenProps) {
    return (
        <View style={styles.container}>
            <FormularioTreino
                treinoEmEdicao={treinoEmEdicao}
                onSalvar={onSalvar}
                onCancelarEdicao={onCancelarEdicao}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
});