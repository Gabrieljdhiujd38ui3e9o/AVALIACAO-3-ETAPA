import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { DadosFormularioTreino } from './src/components/formulariotreino';
import CadastroTreinoScreen from './src/screens/cadastrotreino';
import EvolucaoScreen from './src/screens/evolucao';
import ListaTreinosScreen from './src/screens/listatreinos';
import {
    carregarEvolucoes,
    carregarTreinos,
    salvarEvolucoes,
    salvarTreinos,
} from './src/storage/storage';
import { RegistroEvolucao, Treino } from './src/types/treino';

type RootTabParamList = {
    Treinos: undefined;
    Cadastrar: undefined;
    Evolucao: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App() {
    const [treinos, setTreinos] = useState<Treino[]>([]);
    const [evolucoes, setEvolucoes] = useState<RegistroEvolucao[]>([]);
    const [treinoEmEdicao, setTreinoEmEdicao] = useState<Treino | null>(null);

    useEffect(() => {
        const inicializarDados = async () => {
            const [treinosSalvos, evolucoesSalvas] = await Promise.all([
                carregarTreinos(),
                carregarEvolucoes(),
            ]);
            setTreinos(treinosSalvos);
            setEvolucoes(evolucoesSalvas);
        };

        inicializarDados();
    }, []);

    const salvarTreino = async (
        dados: DadosFormularioTreino,
        aoFinalizar: () => void
    ) => {
        let novaLista: Treino[];

        if (treinoEmEdicao) {
            novaLista = treinos.map((item) =>
                item.id === treinoEmEdicao.id
                    ? {
                        ...item,
                        nomeExercicio: dados.nomeExercicio,
                        series: dados.series,
                        repeticoes: dados.repeticoes,
                        carga: dados.carga,
                        grupoMuscular: dados.grupoMuscular,
                        fotoUri: dados.fotoUri,
                        videoUrl: dados.videoUrl,
                    }
                    : item
            );
            setTreinoEmEdicao(null);
            Alert.alert('Sucesso', 'Exercício atualizado com sucesso!');
        } else {
            const novoTreino: Treino = {
                id: Date.now().toString(),
                nomeExercicio: dados.nomeExercicio,
                series: dados.series,
                repeticoes: dados.repeticoes,
                carga: dados.carga,
                grupoMuscular: dados.grupoMuscular,
                concluido: false,
                fotoUri: dados.fotoUri,
                videoUrl: dados.videoUrl,
            };
            novaLista = [novoTreino, ...treinos];
            Alert.alert('Sucesso', 'Exercício cadastrado com sucesso!');
        }

        setTreinos(novaLista);
        await salvarTreinos(novaLista);
        aoFinalizar();
    };

    const alternarStatusTreino = async (id: string) => {
        const novaLista = treinos.map((item) =>
            item.id === id ? { ...item, concluido: !item.concluido } : item
        );
        setTreinos(novaLista);
        await salvarTreinos(novaLista);
    };

    const excluirTreino = async (id: string) => {
        const novaLista = treinos.filter((item) => item.id !== id);
        setTreinos(novaLista);
        await salvarTreinos(novaLista);
    };

    const adicionarEvolucao = async (
        data: string,
        observacao: string,
        fotoUri: string
    ) => {
        const novoRegistro: RegistroEvolucao = {
            id: Date.now().toString(),
            data,
            observacao,
            fotoUri,
        };
        const novaLista = [novoRegistro, ...evolucoes];
        setEvolucoes(novaLista);
        await salvarEvolucoes(novaLista);
        Alert.alert('Sucesso', 'Registro de evolução salvo com sucesso!');
    };

    const excluirEvolucao = async (id: string) => {
        const novaLista = evolucoes.filter((item) => item.id !== id);
        setEvolucoes(novaLista);
        await salvarEvolucoes(novaLista);
    };

    return (
        <SafeAreaProvider>
            <StatusBar style="light" />
            <NavigationContainer>
                <Tab.Navigator
                    screenOptions={{
                        headerStyle: {
                            backgroundColor: 'black',
                            shadowColor: 'transparent',
                            elevation: 0,
                            borderBottomWidth: 1,
                            borderBottomColor: 'dimgray',
                        },
                        headerTintColor: 'white',
                        headerTitleStyle: {
                            fontWeight: '800',
                            fontSize: 18,
                        },
                        tabBarStyle: {
                            backgroundColor: 'darkslategray',
                            borderTopColor: 'dimgray',
                            borderTopWidth: 1,
                            height: 64,
                            paddingBottom: 8,
                            paddingTop: 6,
                        },
                        tabBarLabelStyle: {
                            fontSize: 11,
                            fontWeight: '700',
                        },
                        tabBarActiveTintColor: 'limegreen',
                        tabBarInactiveTintColor: 'lightgray',
                    }}
                >
                    <Tab.Screen
                        name="Treinos"
                        options={{
                            title: 'GYM XTREMME',
                            tabBarLabel: 'Treinos',
                            headerTitleStyle: {
                                fontWeight: '900',
                                fontSize: 20,
                                color: 'limegreen',
                                letterSpacing: 1.5,
                            },
                            tabBarIcon: ({ color, size, focused }) => (
                                <Ionicons
                                    name={focused ? 'barbell' : 'barbell-outline'}
                                    size={size}
                                    color={color}
                                />
                            ),
                        }}
                    >
                        {({ navigation }) => (
                            <ListaTreinosScreen
                                treinos={treinos}
                                onAlternarStatus={alternarStatusTreino}
                                onExcluir={excluirTreino}
                                onEditar={(treino) => {
                                    setTreinoEmEdicao(treino);
                                    navigation.navigate('Cadastrar');
                                }}
                            />
                        )}
                    </Tab.Screen>

                    <Tab.Screen
                        name="Cadastrar"
                        options={{
                            title: treinoEmEdicao ? 'Editar Exercício' : 'Novo Exercício',
                            tabBarLabel: treinoEmEdicao ? 'Editar' : 'Cadastrar',
                            tabBarIcon: ({ color, size, focused }) => (
                                <Ionicons
                                    name={focused ? 'add-circle' : 'add-circle-outline'}
                                    size={size}
                                    color={color}
                                />
                            ),
                        }}
                    >
                        {({ navigation }) => (
                            <CadastroTreinoScreen
                                treinoEmEdicao={treinoEmEdicao}
                                onSalvar={(dados) =>
                                    salvarTreino(dados, () => navigation.navigate('Treinos'))
                                }
                                onCancelarEdicao={() => {
                                    setTreinoEmEdicao(null);
                                    navigation.navigate('Treinos');
                                }}
                            />
                        )}
                    </Tab.Screen>

                    <Tab.Screen
                        name="Evolucao"
                        options={{
                            title: 'Minha Evolução',
                            tabBarLabel: 'Evolução',
                            tabBarIcon: ({ color, size, focused }) => (
                                <Ionicons
                                    name={focused ? 'camera' : 'camera-outline'}
                                    size={size}
                                    color={color}
                                />
                            ),
                        }}
                    >
                        {() => (
                            <EvolucaoScreen
                                evolucoes={evolucoes}
                                onAdicionarEvolucao={adicionarEvolucao}
                                onExcluirEvolucao={excluirEvolucao}
                            />
                        )}
                    </Tab.Screen>
                </Tab.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}