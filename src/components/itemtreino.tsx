import React, { useState } from 'react';
import {
    Alert,
    Image,
    Linking,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Treino } from '../types/treino';

interface ItemTreinoProps {
    treino: Treino;
    onAlternarStatus: (id: string) => void;
    onEditar: (treino: Treino) => void;
    onExcluir: (id: string) => void;
}

export default function ItemTreino({
    treino,
    onAlternarStatus,
    onEditar,
    onExcluir,
}: ItemTreinoProps) {
    const [fotoAberta, setFotoAberta] = useState(false);

    const abrirVideo = async () => {
        if (!treino.videoUrl) return;
        try {
            const suportado = await Linking.canOpenURL(treino.videoUrl);
            if (!suportado) {
                Alert.alert(
                    'Link inválido',
                    'Não foi possível abrir o endereço de vídeo informado.'
                );
                return;
            }
            await Linking.openURL(treino.videoUrl);
        } catch {
            Alert.alert('Erro ao abrir vídeo', 'Verifique se o link cadastrado é válido.');
        }
    };

    const confirmarExclusao = () => {
        Alert.alert(
            'Excluir exercício',
            `Deseja realmente excluir "${treino.nomeExercicio}" da sua ficha?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: () => onExcluir(treino.id),
                },
            ]
        );
    };

    return (
        <View style={[styles.card, treino.concluido && styles.cardConcluido]}>
            {treino.fotoUri && (
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={styles.containerImagem}
                    onPress={() => setFotoAberta(true)}
                >
                    <Image source={{ uri: treino.fotoUri }} style={styles.imagem} />
                    <View style={styles.badgesSobreImagem}>
                        {treino.grupoMuscular ? (
                            <View style={styles.badgeGrupoOverlay}>
                                <Text style={styles.textoBadgeGrupo}>
                                    {treino.grupoMuscular.toUpperCase()}
                                </Text>
                            </View>
                        ) : (
                            <View />
                        )}
                        <View
                            style={[
                                styles.badgeStatus,
                                treino.concluido ? styles.badgeConcluido : styles.badgePendente,
                            ]}
                        >
                            <Ionicons
                                name={treino.concluido ? 'checkmark-circle' : 'time-outline'}
                                size={13}
                                color={treino.concluido ? 'limegreen' : 'orange'}
                            />
                            <Text
                                style={[
                                    styles.textoBadgeStatus,
                                    { color: treino.concluido ? 'limegreen' : 'orange' },
                                ]}
                            >
                                {treino.concluido ? 'CONCLUÍDO' : 'PENDENTE'}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.badgeExpandir}>
                        <Ionicons name="expand-outline" size={15} color="white" />
                    </View>
                </TouchableOpacity>
            )}

            <View style={styles.conteudo}>
                {!treino.fotoUri && (
                    <View style={styles.linhaBadgesTopo}>
                        {treino.grupoMuscular ? (
                            <View style={styles.badgeGrupo}>
                                <Text style={styles.textoBadgeGrupo}>
                                    {treino.grupoMuscular.toUpperCase()}
                                </Text>
                            </View>
                        ) : (
                            <View />
                        )}
                        <View
                            style={[
                                styles.badgeStatus,
                                treino.concluido ? styles.badgeConcluido : styles.badgePendente,
                            ]}
                        >
                            <Ionicons
                                name={treino.concluido ? 'checkmark-circle' : 'time-outline'}
                                size={13}
                                color={treino.concluido ? 'limegreen' : 'orange'}
                            />
                            <Text
                                style={[
                                    styles.textoBadgeStatus,
                                    { color: treino.concluido ? 'limegreen' : 'orange' },
                                ]}
                            >
                                {treino.concluido ? 'CONCLUÍDO' : 'PENDENTE'}
                            </Text>
                        </View>
                    </View>
                )}

                <Text
                    style={[
                        styles.textoNome,
                        treino.concluido && styles.textoNomeConcluido,
                    ]}
                >
                    {treino.nomeExercicio}
                </Text>

                <View style={styles.gradeMetricas}>
                    <View style={styles.caixaMetrica}>
                        <Text style={styles.labelMetrica}>SÉRIES</Text>
                        <Text style={styles.valorMetrica}>{treino.series}</Text>
                    </View>

                    <View style={styles.caixaMetrica}>
                        <Text style={styles.labelMetrica}>REPETIÇÕES</Text>
                        <Text style={styles.valorMetrica}>{treino.repeticoes}</Text>
                    </View>

                    <View style={styles.caixaMetrica}>
                        <Text style={styles.labelMetrica}>CARGA</Text>
                        <Text style={styles.valorMetrica}>
                            {treino.carga ? `${treino.carga} kg` : '--'}
                        </Text>
                    </View>
                </View>

                {treino.videoUrl && (
                    <TouchableOpacity style={styles.botaoVideo} onPress={abrirVideo}>
                        <Ionicons name="play-circle" size={18} color="deepskyblue" />
                        <Text style={styles.textoBotaoVideo}>Assistir execução do movimento</Text>
                    </TouchableOpacity>
                )}

                <View style={styles.areaBotoes}>
                    <TouchableOpacity
                        style={[
                            styles.botaoAcao,
                            treino.concluido ? styles.botaoReabrir : styles.botaoConcluir,
                        ]}
                        onPress={() => onAlternarStatus(treino.id)}
                    >
                        <Ionicons
                            name={treino.concluido ? 'refresh-outline' : 'checkmark-outline'}
                            size={16}
                            color={treino.concluido ? 'white' : 'black'}
                        />
                        <Text
                            style={[
                                styles.textoBotaoAcao,
                                { color: treino.concluido ? 'white' : 'black' },
                            ]}
                        >
                            {treino.concluido ? 'Reabrir' : 'Concluir'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.botaoIcone}
                        onPress={() => onEditar(treino)}
                        accessibilityLabel="Editar exercício"
                    >
                        <Ionicons name="create-outline" size={18} color="white" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.botaoExcluir}
                        onPress={confirmarExclusao}
                        accessibilityLabel="Excluir exercício"
                    >
                        <Ionicons name="trash-outline" size={18} color="white" />
                    </TouchableOpacity>
                </View>
            </View>

            {treino.fotoUri && (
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
                            source={{ uri: treino.fotoUri }}
                            style={styles.imagemTelaCheia}
                            resizeMode="contain"
                        />

                        <View style={styles.rodapeModal}>
                            <Text style={styles.tituloModal}>{treino.nomeExercicio}</Text>
                        </View>
                    </View>
                </Modal>
            )}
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
        marginBottom: 14,
    },
    cardConcluido: {
        borderColor: 'limegreen',
    },
    containerImagem: {
        position: 'relative',
    },
    imagem: {
        width: '100%',
        height: 185,
        backgroundColor: 'black',
    },
    badgesSobreImagem: {
        position: 'absolute',
        top: 12,
        left: 12,
        right: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    badgeExpandir: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        padding: 7,
        borderRadius: 20,
    },
    badgeGrupoOverlay: {
        backgroundColor: 'black',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'dimgray',
    },
    conteudo: {
        padding: 16,
    },
    linhaBadgesTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    badgeGrupo: {
        backgroundColor: 'black',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'dimgray',
    },
    textoBadgeGrupo: {
        color: 'limegreen',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.8,
    },
    badgeStatus: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },
    badgeConcluido: {
        backgroundColor: 'darkgreen',
        borderWidth: 1,
        borderColor: 'limegreen',
    },
    badgePendente: {
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'orange',
    },
    textoBadgeStatus: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.6,
    },
    textoNome: {
        color: 'white',
        fontSize: 19,
        fontWeight: '800',
        marginBottom: 12,
    },
    textoNomeConcluido: {
        color: 'lightgray',
    },
    gradeMetricas: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
    },
    caixaMetrica: {
        flex: 1,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        paddingVertical: 10,
        alignItems: 'center',
    },
    labelMetrica: {
        color: 'darkgray',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.6,
        marginBottom: 3,
    },
    valorMetrica: {
        color: 'white',
        fontSize: 16,
        fontWeight: '800',
    },
    botaoVideo: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'deepskyblue',
        borderRadius: 12,
        paddingVertical: 10,
        marginBottom: 12,
    },
    textoBotaoVideo: {
        color: 'deepskyblue',
        fontWeight: '700',
        fontSize: 13,
    },
    areaBotoes: {
        flexDirection: 'row',
        gap: 8,
    },
    botaoAcao: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        borderRadius: 12,
        paddingVertical: 11,
    },
    botaoConcluir: {
        backgroundColor: 'limegreen',
    },
    botaoReabrir: {
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
    },
    textoBotaoAcao: {
        fontWeight: '800',
        fontSize: 14,
    },
    botaoIcone: {
        width: 44,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    botaoExcluir: {
        width: 44,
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
    tituloModal: {
        color: 'limegreen',
        fontSize: 17,
        fontWeight: '800',
        textAlign: 'center',
    },
});