import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Treino } from '../types/treino';

const GRUPOS_MUSCULARES = [
    'Peito',
    'Costas',
    'Pernas',
    'Ombros',
    'Braços',
    'Abdômen',
    'Cardio',
];

export interface DadosFormularioTreino {
    nomeExercicio: string;
    series: string;
    repeticoes: string;
    carga?: string;
    grupoMuscular?: string;
    fotoUri?: string;
    videoUrl?: string;
}

interface FormularioTreinoProps {
    treinoEmEdicao: Treino | null;
    onSalvar: (dados: DadosFormularioTreino) => void;
    onCancelarEdicao: () => void;
}

export default function FormularioTreino({
    treinoEmEdicao,
    onSalvar,
    onCancelarEdicao,
}: FormularioTreinoProps) {
    const [nomeExercicio, setNomeExercicio] = useState('');
    const [series, setSeries] = useState('');
    const [repeticoes, setRepeticoes] = useState('');
    const [carga, setCarga] = useState('');
    const [grupoMuscular, setGrupoMuscular] = useState<string>('Peito');
    const [videoUrl, setVideoUrl] = useState('');
    const [fotoUri, setFotoUri] = useState<string | undefined>(undefined);

    useEffect(() => {
        if (treinoEmEdicao) {
            setNomeExercicio(treinoEmEdicao.nomeExercicio);
            setSeries(treinoEmEdicao.series);
            setRepeticoes(treinoEmEdicao.repeticoes);
            setCarga(treinoEmEdicao.carga ?? '');
            setGrupoMuscular(treinoEmEdicao.grupoMuscular ?? 'Peito');
            setVideoUrl(treinoEmEdicao.videoUrl ?? '');
            setFotoUri(treinoEmEdicao.fotoUri);
        } else {
            limparCampos();
        }
    }, [treinoEmEdicao]);

    const limparCampos = () => {
        setNomeExercicio('');
        setSeries('');
        setRepeticoes('');
        setCarga('');
        setGrupoMuscular('Peito');
        setVideoUrl('');
        setFotoUri(undefined);
    };

    const tirarFotoAparelho = async () => {
        try {
            const permissao = await ImagePicker.requestCameraPermissionsAsync();
            if (!permissao.granted) {
                Alert.alert(
                    'Permissão negada',
                    'Ative o acesso à câmera nas configurações do aparelho para fotografar o equipamento. Você pode continuar o cadastro sem foto.'
                );
                return;
            }

            const resultado = await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                allowsEditing: false,
                quality: 0.8,
            });

            if (!resultado.canceled && resultado.assets.length > 0) {
                setFotoUri(resultado.assets[0].uri);
            }
        } catch {
            Alert.alert(
                'Câmera indisponível',
                'Não foi possível abrir a câmera neste dispositivo. Tente escolher uma foto da galeria.'
            );
        }
    };

    const escolherDaGaleria = async () => {
        try {
            const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (!permissao.granted) {
                Alert.alert(
                    'Permissão negada',
                    'Ative o acesso à galeria nas configurações do aparelho para escolher uma imagem.'
                );
                return;
            }

            const resultado = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: false,
                quality: 0.8,
            });

            if (!resultado.canceled && resultado.assets.length > 0) {
                setFotoUri(resultado.assets[0].uri);
            }
        } catch {
            Alert.alert(
                'Galeria indisponível',
                'Não foi possível acessar a galeria de imagens neste dispositivo.'
            );
        }
    };

    const handleSalvar = () => {
        if (
            nomeExercicio.trim() === '' ||
            series.trim() === '' ||
            repeticoes.trim() === ''
        ) {
            Alert.alert(
                'Campos obrigatórios',
                'Preencha Nome do Exercício, Séries e Repetições antes de salvar.'
            );
            return;
        }

        let urlFormatada = videoUrl.trim();
        if (urlFormatada !== '' && !/^https?:\/\//i.test(urlFormatada)) {
            urlFormatada = `https://${urlFormatada}`;
        }

        onSalvar({
            nomeExercicio: nomeExercicio.trim(),
            series: series.trim(),
            repeticoes: repeticoes.trim(),
            carga: carga.trim() !== '' ? carga.trim() : undefined,
            grupoMuscular,
            fotoUri,
            videoUrl: urlFormatada !== '' ? urlFormatada : undefined,
        });

        limparCampos();
    };

    return (
        <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
            {treinoEmEdicao && (
                <View style={styles.bannerEdicao}>
                    <Ionicons name="create-outline" size={18} color="limegreen" />
                    <Text style={styles.textoBannerEdicao}>
                        Editando: {treinoEmEdicao.nomeExercicio}
                    </Text>
                </View>
            )}

            <View style={styles.secao}>
                <Text style={styles.tituloSecao}>INFORMAÇÕES DO EXERCÍCIO</Text>

                <Text style={styles.rotulo}>Nome do Exercício *</Text>
                <TextInput
                    style={styles.campoTexto}
                    placeholder="Ex: Supino Inclinado com Halteres"
                    placeholderTextColor="darkgray"
                    value={nomeExercicio}
                    onChangeText={setNomeExercicio}
                />

                <Text style={styles.rotulo}>Grupo Muscular</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.listaGrupos}
                >
                    {GRUPOS_MUSCULARES.map((grupo) => {
                        const ativo = grupoMuscular === grupo;
                        return (
                            <TouchableOpacity
                                key={grupo}
                                style={[styles.chipGrupo, ativo && styles.chipGrupoAtivo]}
                                onPress={() => setGrupoMuscular(grupo)}
                            >
                                <Text style={[styles.textoChipGrupo, ativo && styles.textoChipGrupoAtivo]}>
                                    {grupo}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                <View style={styles.linhaMetricas}>
                    <View style={styles.colunaMetrica}>
                        <Text style={styles.rotulo}>Séries *</Text>
                        <TextInput
                            style={styles.campoTexto}
                            placeholder="4"
                            placeholderTextColor="darkgray"
                            keyboardType="numeric"
                            value={series}
                            onChangeText={setSeries}
                        />
                    </View>

                    <View style={styles.colunaMetrica}>
                        <Text style={styles.rotulo}>Reps *</Text>
                        <TextInput
                            style={styles.campoTexto}
                            placeholder="12"
                            placeholderTextColor="darkgray"
                            value={repeticoes}
                            onChangeText={setRepeticoes}
                        />
                    </View>

                    <View style={styles.colunaMetrica}>
                        <Text style={styles.rotulo}>Carga (kg)</Text>
                        <TextInput
                            style={styles.campoTexto}
                            placeholder="20"
                            placeholderTextColor="darkgray"
                            keyboardType="numeric"
                            value={carga}
                            onChangeText={setCarga}
                        />
                    </View>
                </View>
            </View>

            <View style={styles.secao}>
                <Text style={styles.tituloSecao}>GUIA VISUAL E EXECUÇÃO</Text>

                <Text style={styles.rotulo}>Link do vídeo de execução (YouTube)</Text>
                <View style={styles.inputComIcone}>
                    <Ionicons name="logo-youtube" size={18} color="darkgray" />
                    <TextInput
                        style={styles.campoInterno}
                        placeholder="https://youtube.com/watch?v=..."
                        placeholderTextColor="darkgray"
                        autoCapitalize="none"
                        keyboardType="url"
                        value={videoUrl}
                        onChangeText={setVideoUrl}
                    />
                </View>

                <Text style={styles.rotulo}>Foto do aparelho ou exercício</Text>

                {fotoUri ? (
                    <View style={styles.previewContainer}>
                        <Image
                            source={{ uri: fotoUri }}
                            style={styles.previewImagem}
                            resizeMode="contain"
                        />
                        <TouchableOpacity
                            style={styles.botaoRemoverFoto}
                            onPress={() => setFotoUri(undefined)}
                        >
                            <Ionicons name="trash-outline" size={16} color="crimson" />
                            <Text style={styles.textoRemoverFoto}>Remover imagem</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.areaUploadVazia}>
                        <Ionicons name="image-outline" size={28} color="darkgray" />
                        <Text style={styles.textoUploadVazio}>
                            Adicione uma foto do equipamento ou referência
                        </Text>
                    </View>
                )}

                <View style={styles.areaBotoesFoto}>
                    <TouchableOpacity style={styles.botaoMidia} onPress={tirarFotoAparelho}>
                        <Ionicons name="camera-outline" size={18} color="white" />
                        <Text style={styles.textoBotaoMidia}>Câmera</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.botaoMidia} onPress={escolherDaGaleria}>
                        <Ionicons name="images-outline" size={18} color="white" />
                        <Text style={styles.textoBotaoMidia}>Galeria</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar}>
                <Ionicons
                    name={treinoEmEdicao ? 'checkmark-done-outline' : 'add-circle-outline'}
                    size={20}
                    color="black"
                />
                <Text style={styles.textoBotaoSalvar}>
                    {treinoEmEdicao ? 'Salvar Alterações' : 'Cadastrar Exercício'}
                </Text>
            </TouchableOpacity>

            {treinoEmEdicao && (
                <TouchableOpacity
                    style={styles.botaoCancelar}
                    onPress={() => {
                        limparCampos();
                        onCancelarEdicao();
                    }}
                >
                    <Text style={styles.textoBotaoCancelar}>Cancelar Edição</Text>
                </TouchableOpacity>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flex: 1,
        backgroundColor: 'black',
    },
    container: {
        padding: 16,
        paddingBottom: 36,
    },
    bannerEdicao: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'limegreen',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
        marginBottom: 14,
    },
    textoBannerEdicao: {
        color: 'limegreen',
        fontSize: 13,
        fontWeight: '700',
        flex: 1,
    },
    secao: {
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
    },
    tituloSecao: {
        color: 'limegreen',
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1.2,
        marginBottom: 10,
    },
    rotulo: {
        color: 'lightgray',
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 6,
        marginTop: 8,
    },
    campoTexto: {
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        color: 'white',
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
    },
    inputComIcone: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        paddingHorizontal: 14,
    },
    campoInterno: {
        flex: 1,
        color: 'white',
        paddingVertical: 12,
        fontSize: 14,
    },
    listaGrupos: {
        gap: 8,
        paddingVertical: 4,
    },
    chipGrupo: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
    },
    chipGrupoAtivo: {
        backgroundColor: 'limegreen',
        borderColor: 'limegreen',
    },
    textoChipGrupo: {
        color: 'lightgray',
        fontSize: 13,
        fontWeight: '600',
    },
    textoChipGrupoAtivo: {
        color: 'black',
        fontWeight: '700',
    },
    linhaMetricas: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 4,
    },
    colunaMetrica: {
        flex: 1,
    },
    areaUploadVazia: {
        borderWidth: 1.5,
        borderStyle: 'dashed',
        borderColor: 'dimgray',
        borderRadius: 12,
        paddingVertical: 22,
        paddingHorizontal: 16,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'black',
        marginBottom: 12,
        gap: 6,
    },
    textoUploadVazio: {
        color: 'darkgray',
        fontSize: 13,
        textAlign: 'center',
    },
    previewContainer: {
        marginBottom: 12,
    },
    previewImagem: {
        width: '100%',
        height: 220,
        borderRadius: 12,
        backgroundColor: 'black',
    },
    botaoRemoverFoto: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginTop: 8,
        paddingVertical: 6,
    },
    textoRemoverFoto: {
        color: 'crimson',
        fontSize: 13,
        fontWeight: '600',
    },
    areaBotoesFoto: {
        flexDirection: 'row',
        gap: 10,
    },
    botaoMidia: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        paddingVertical: 12,
    },
    textoBotaoMidia: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
    botaoSalvar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: 'limegreen',
        borderRadius: 14,
        paddingVertical: 15,
        marginTop: 4,
    },
    textoBotaoSalvar: {
        color: 'black',
        fontWeight: '800',
        fontSize: 16,
    },
    botaoCancelar: {
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 14,
        paddingVertical: 13,
        alignItems: 'center',
        marginTop: 10,
    },
    textoBotaoCancelar: {
        color: 'lightgray',
        fontWeight: '600',
        fontSize: 14,
    },
});