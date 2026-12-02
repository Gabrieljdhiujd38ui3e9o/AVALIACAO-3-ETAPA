import React, { useState } from 'react';
import {
    Alert,
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RegistroEvolucao } from '../types/treino';

interface ItemEvolucaoProps {
    registro: RegistroEvolucao;
    onExcluir: (id: string) => void;
}

export default function ItemEvolucao({ registro, onExcluir }: ItemEvolucaoProps) {
    const [fotoAberta, setFotoAberta] = useState(false);

    const confirmarExclusao = () => {
        Alert.alert(
            'Excluir registro',
            `Deseja remover a foto de evolução do dia ${registro.data}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: () => onExcluir(registro.id),
                },
            ]
        );
    };

    return (
        <View style={styles.card}>
            <TouchableOpacity
                activeOpacity={0.9}
                style={styles.containerFoto}
                onPress={() => setFotoAberta(true)}
            >
                <Image source={{ uri: registro.fotoUri }} style={styles.imagem} />

                <View style={styles.badgeExpandir}>
                    <Ionicons name="expand-outline" size={16} color="white" />
                </View>

                <View style={styles.badgeData}>
                    <Ionicons name="calendar-outline" size={14} color="limegreen" />
                    <Text style={styles.textoData}>{registro.data}</Text>
                </View>
            </TouchableOpacity>

            <View style={styles.rodape}>
                <View style={styles.textos}>
                    <Text style={styles.labelObs}>REGISTRO DE PROGRESSO</Text>
                    <Text style={styles.observacao}>
                        {registro.observacao !== ''
                            ? registro.observacao
                            : 'Sem observações registradas'}
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.botaoExcluir}
                    onPress={confirmarExclusao}
                    accessibilityLabel="Excluir foto de evolução"
                >
                    <Ionicons name="trash-outline" size={18} color="white" />
                </TouchableOpacity>
            </View>

            <Modal
                visible={fotoAberta}
                animationType="fade"
                onRequestClose={() => setFotoAberta(false)}
            >
                <View style={styles.modalFundo}>
                    <TouchableOpacity
                        style={styles.botaoFecharModal}
                        onPress={() => setFotoAberta(false)}
                    >
                        <Ionicons name="close" size={24} color="white" />
                        <Text style={styles.textoFecharModal}>Fechar</Text>
                    </TouchableOpacity>

                    <Image
                        source={{ uri: registro.fotoUri }}
                        style={styles.imagemTelaCheia}
                        resizeMode="contain"
                    />

                    <View style={styles.rodapeModal}>
                        <Text style={styles.dataModal}>{registro.data}</Text>
                        {registro.observacao !== '' && (
                            <Text style={styles.obsModal}>{registro.observacao}</Text>
                        )}
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 18,
        overflow: 'hidden',
        marginBottom: 16,
    },
    containerFoto: {
        position: 'relative',
    },
    imagem: {
        width: '100%',
        height: 310,
        backgroundColor: 'black',
    },
    badgeExpandir: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        padding: 8,
        borderRadius: 20,
    },
    badgeData: {
        position: 'absolute',
        bottom: 12,
        left: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    textoData: {
        color: 'white',
        fontSize: 13,
        fontWeight: '700',
    },
    rodape: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 14,
        gap: 12,
    },
    textos: {
        flex: 1,
    },
    labelObs: {
        color: 'darkgray',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.8,
        marginBottom: 3,
    },
    observacao: {
        color: 'white',
        fontSize: 14,
        fontWeight: '500',
    },
    botaoExcluir: {
        width: 42,
        height: 42,
        backgroundColor: 'darkred',
        borderWidth: 1,
        borderColor: 'crimson',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalFundo: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    botaoFecharModal: {
        position: 'absolute',
        top: 48,
        right: 20,
        zIndex: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    textoFecharModal: {
        color: 'white',
        fontWeight: '700',
        fontSize: 14,
    },
    imagemTelaCheia: {
        width: '100%',
        height: '75%',
    },
    rodapeModal: {
        position: 'absolute',
        bottom: 36,
        left: 20,
        right: 20,
        alignItems: 'center',
    },
    dataModal: {
        color: 'limegreen',
        fontSize: 16,
        fontWeight: '800',
    },
    obsModal: {
        color: 'white',
        fontSize: 14,
        marginTop: 4,
        textAlign: 'center',
    },
});