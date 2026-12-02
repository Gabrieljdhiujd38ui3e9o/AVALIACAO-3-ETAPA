import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import * as LocalAuthentication from 'expo-local-authentication';
import ItemEvolucao from '../components/itemevolucao';
import { RegistroEvolucao } from '../types/treino';

interface EvolucaoScreenProps {
    evolucoes: RegistroEvolucao[];
    onAdicionarEvolucao: (data: string, observacao: string, fotoUri: string) => void;
    onExcluirEvolucao: (id: string) => void;
}

function obterDataAtual(): string {
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const ano = hoje.getFullYear();
    return `${dia}/${mes}/${ano}`;
}

export default function EvolucaoScreen({
    evolucoes,
    onAdicionarEvolucao,
    onExcluirEvolucao,
}: EvolucaoScreenProps) {
    const isFocused = useIsFocused();
    const autenticandoRef = useRef(false);

    const [desbloqueado, setDesbloqueado] = useState(false);
    const [mensagemErro, setMensagemErro] = useState('');

    const [mostrandoFormulario, setMostrandoFormulario] = useState(false);
    const [data, setData] = useState(obterDataAtual());
    const [observacao, setObservacao] = useState('');
    const [fotoUri, setFotoUri] = useState<string | undefined>(undefined);

    const autenticarCofre = async () => {
        if (autenticandoRef.current) return;
        autenticandoRef.current = true;
        setMensagemErro('');

        try {
            const temHardware = await LocalAuthentication.hasHardwareAsync();
            const temBiometria = await LocalAuthentication.isEnrolledAsync();

            if (!temHardware || !temBiometria) {
                const aviso = !temHardware
                    ? 'Este dispositivo não possui leitor biométrico.'
                    : 'Nenhuma digital ou reconhecimento facial está cadastrado neste aparelho.';

                setMensagemErro(aviso);
                Alert.alert(
                    'Biometria indisponível',
                    `${aviso} Deseja liberar o acesso mesmo assim?`,
                    [
                        { text: 'Manter bloqueado', style: 'cancel' },
                        {
                            text: 'Liberar acesso',
                            onPress: () => {
                                setDesbloqueado(true);
                                setMensagemErro('');
                            },
                        },
                    ]
                );
                return;
            }

            const resultado = await LocalAuthentication.authenticateAsync({
                promptMessage: 'Desbloquear Cofre de Evolução',
                cancelLabel: 'Cancelar',
                fallbackLabel: 'Usar senha do aparelho',
                disableDeviceFallback: false,
            });

            if (resultado.success) {
                setDesbloqueado(true);
                setMensagemErro('');
            } else {
                setDesbloqueado(false);
                setMensagemErro(
                    'Autenticação não aprovada. Suas fotos continuam protegidas.'
                );
            }
        } catch {
            setDesbloqueado(false);
            setMensagemErro(
                'Não foi possível iniciar a autenticação biométrica neste dispositivo.'
            );
            Alert.alert(
                'Erro na autenticação',
                'Ocorreu um problema ao verificar a biometria. Tente novamente.'
            );
        } finally {
            autenticandoRef.current = false;
        }
    };

    useEffect(() => {
        if (isFocused) {
            autenticarCofre();
        } else {
            setDesbloqueado(false);
            setMostrandoFormulario(false);
            setMensagemErro('');
        }
    }, [isFocused]);

    const bloquearCofre = () => {
        setDesbloqueado(false);
        setMostrandoFormulario(false);
        setMensagemErro('Cofre bloqueado manualmente.');
    };

    const abrirFormulario = () => {
        setData(obterDataAtual());
        setObservacao('');
        setFotoUri(undefined);
        setMostrandoFormulario(true);
    };

    const tirarFotoEvolucao = async () => {
        try {
            const permissao = await ImagePicker.requestCameraPermissionsAsync();
            if (!permissao.granted) {
                Alert.alert(
                    'Permissão negada',
                    'Ative o acesso à câmera nas configurações do celular para registrar sua foto de evolução.'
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
                'Não foi possível abrir a câmera neste dispositivo. Tente selecionar uma foto da galeria.'
            );
        }
    };

    const escolherFotoGaleria = async () => {
        try {
            const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (!permissao.granted) {
                Alert.alert(
                    'Permissão negada',
                    'Ative o acesso à galeria nas configurações do celular para escolher uma foto.'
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
        if (data.trim() === '') {
            Alert.alert('Data obrigatória', 'Informe a data do registro de evolução.');
            return;
        }

        if (!fotoUri) {
            Alert.alert(
                'Foto obrigatória',
                'Tire uma foto ou selecione uma imagem da galeria para salvar sua evolução.'
            );
            return;
        }

        onAdicionarEvolucao(data.trim(), observacao.trim(), fotoUri);
        setMostrandoFormulario(false);
        setObservacao('');
        setFotoUri(undefined);
    };

    if (!desbloqueado) {
        return (
            <View style={styles.telaBloqueio}>
                <View style={styles.cardBloqueio}>
                    <View style={styles.iconeCofreBox}>
                        <Ionicons name="lock-closed" size={38} color="limegreen" />
                    </View>

                    <Text style={styles.etiquetaCofre}>ÁREA PROTEGIDA</Text>
                    <Text style={styles.tituloCofre}>Cofre de Evolução</Text>
                    <Text style={styles.descricaoCofre}>
                        Suas fotos de progresso físico ficam protegidas por digital ou
                        reconhecimento facial para garantir total privacidade.
                    </Text>

                    {mensagemErro !== '' && (
                        <View style={styles.caixaAviso}>
                            <Ionicons name="shield-outline" size={16} color="orange" />
                            <Text style={styles.textoAviso}>{mensagemErro}</Text>
                        </View>
                    )}

                    <TouchableOpacity
                        style={styles.botaoDesbloquear}
                        onPress={autenticarCofre}
                    >
                        <Ionicons name="finger-print" size={22} color="black" />
                        <Text style={styles.textoBotaoDesbloquear}>
                            Desbloquear com Biometria
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={evolucoes}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.lista}
                ListHeaderComponent={
                    <View>
                        <View style={styles.cabecalhoCard}>
                            <View style={styles.cabecalhoTextos}>
                                <Text style={styles.etiqueta}>COFRE DESBLOQUEADO</Text>
                                <Text style={styles.tituloCabecalho}>Linha do Tempo</Text>
                                <Text style={styles.subtituloCabecalho}>
                                    {evolucoes.length}{' '}
                                    {evolucoes.length === 1
                                        ? 'foto registrada'
                                        : 'fotos registradas'}
                                </Text>
                            </View>

                            <View style={styles.acoesCabecalho}>
                                <TouchableOpacity
                                    style={styles.botaoBloquear}
                                    onPress={bloquearCofre}
                                    accessibilityLabel="Bloquear cofre"
                                >
                                    <Ionicons name="lock-closed-outline" size={18} color="white" />
                                </TouchableOpacity>

                                {!mostrandoFormulario && (
                                    <TouchableOpacity
                                        style={styles.botaoNovo}
                                        onPress={abrirFormulario}
                                    >
                                        <Ionicons name="camera" size={18} color="black" />
                                        <Text style={styles.textoBotaoNovo}>Nova Foto</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>

                        {mostrandoFormulario && (
                            <View style={styles.formulario}>
                                <Text style={styles.tituloForm}>NOVO REGISTRO DE EVOLUÇÃO</Text>

                                <Text style={styles.rotulo}>Data *</Text>
                                <TextInput
                                    style={styles.campoTexto}
                                    placeholder="DD/MM/AAAA"
                                    placeholderTextColor="darkgray"
                                    value={data}
                                    onChangeText={setData}
                                />

                                <Text style={styles.rotulo}>Peso ou observação (opcional)</Text>
                                <TextInput
                                    style={styles.campoTexto}
                                    placeholder="Ex: 74 kg • 1º mês de academia"
                                    placeholderTextColor="darkgray"
                                    value={observacao}
                                    onChangeText={setObservacao}
                                />

                                {fotoUri && (
                                    <Image
                                        source={{ uri: fotoUri }}
                                        style={styles.preview}
                                        resizeMode="contain"
                                    />
                                )}

                                <View style={styles.areaBotoesFoto}>
                                    <TouchableOpacity
                                        style={styles.botaoMidia}
                                        onPress={tirarFotoEvolucao}
                                    >
                                        <Ionicons name="camera-outline" size={18} color="white" />
                                        <Text style={styles.textoMidia}>Tirar Foto</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={styles.botaoMidia}
                                        onPress={escolherFotoGaleria}
                                    >
                                        <Ionicons name="images-outline" size={18} color="white" />
                                        <Text style={styles.textoMidia}>Galeria</Text>
                                    </TouchableOpacity>
                                </View>

                                <View style={styles.areaAcoesForm}>
                                    <TouchableOpacity
                                        style={styles.botaoCancelar}
                                        onPress={() => setMostrandoFormulario(false)}
                                    >
                                        <Text style={styles.textoCancelar}>Cancelar</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={styles.botaoSalvar}
                                        onPress={handleSalvar}
                                    >
                                        <Text style={styles.textoSalvar}>Salvar Foto</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}
                    </View>
                }
                renderItem={({ item }) => (
                    <ItemEvolucao registro={item} onExcluir={onExcluirEvolucao} />
                )}
                ListEmptyComponent={
                    <View style={styles.vazio}>
                        <View style={styles.iconeVazioBox}>
                            <Ionicons name="camera-outline" size={34} color="limegreen" />
                        </View>
                        <Text style={styles.tituloVazio}>Nenhuma foto de evolução ainda</Text>
                        <Text style={styles.textoVazio}>
                            Toque em "Nova Foto" acima para registrar seu progresso com data e
                            acompanhar sua evolução ao longo do tempo.
                        </Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    telaBloqueio: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
        padding: 20,
    },
    cardBloqueio: {
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 22,
        padding: 26,
        alignItems: 'center',
    },
    iconeCofreBox: {
        width: 82,
        height: 82,
        borderRadius: 41,
        backgroundColor: 'black',
        borderWidth: 1.5,
        borderColor: 'limegreen',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    etiquetaCofre: {
        color: 'limegreen',
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1.4,
        marginBottom: 6,
    },
    tituloCofre: {
        color: 'white',
        fontSize: 22,
        fontWeight: '800',
        marginBottom: 10,
        textAlign: 'center',
    },
    descricaoCofre: {
        color: 'lightgray',
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 18,
    },
    caixaAviso: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'orange',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 18,
        width: '100%',
    },
    textoAviso: {
        color: 'orange',
        fontSize: 13,
        flex: 1,
    },
    botaoDesbloquear: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: 'limegreen',
        borderRadius: 14,
        paddingVertical: 14,
        paddingHorizontal: 20,
        width: '100%',
    },
    textoBotaoDesbloquear: {
        color: 'black',
        fontWeight: '800',
        fontSize: 15,
    },
    container: {
        flex: 1,
        backgroundColor: 'black',
        paddingHorizontal: 16,
    },
    lista: {
        paddingTop: 14,
        paddingBottom: 28,
    },
    cabecalhoCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 20,
        padding: 18,
        marginBottom: 14,
        gap: 10,
    },
    cabecalhoTextos: {
        flex: 1,
    },
    acoesCabecalho: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    botaoBloquear: {
        width: 42,
        height: 42,
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    etiqueta: {
        color: 'limegreen',
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1.2,
        marginBottom: 3,
    },
    tituloCabecalho: {
        color: 'white',
        fontSize: 20,
        fontWeight: '800',
    },
    subtituloCabecalho: {
        color: 'lightgray',
        fontSize: 13,
        marginTop: 2,
    },
    botaoNovo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'limegreen',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 11,
    },
    textoBotaoNovo: {
        color: 'black',
        fontWeight: '800',
        fontSize: 14,
    },
    formulario: {
        backgroundColor: 'darkslategray',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 18,
        padding: 16,
        marginBottom: 16,
    },
    tituloForm: {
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
        marginTop: 4,
    },
    campoTexto: {
        backgroundColor: 'black',
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        color: 'white',
        paddingHorizontal: 14,
        paddingVertical: 11,
        fontSize: 14,
        marginBottom: 10,
    },
    preview: {
        width: '100%',
        height: 230,
        borderRadius: 12,
        marginBottom: 12,
        backgroundColor: 'black',
    },
    areaBotoesFoto: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 12,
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
        paddingVertical: 11,
    },
    textoMidia: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
    areaAcoesForm: {
        flexDirection: 'row',
        gap: 10,
    },
    botaoCancelar: {
        flex: 1,
        borderWidth: 1,
        borderColor: 'dimgray',
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
    },
    textoCancelar: {
        color: 'lightgray',
        fontWeight: '700',
    },
    botaoSalvar: {
        flex: 1,
        backgroundColor: 'limegreen',
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
    },
    textoSalvar: {
        color: 'black',
        fontWeight: '800',
    },
    vazio: {
        marginTop: 28,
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