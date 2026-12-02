export interface Treino {
    id: string;
    nomeExercicio: string;
    series: string;
    repeticoes: string;
    carga?: string;
    grupoMuscular?: string;
    concluido: boolean;
    fotoUri?: string;
    videoUrl?: string;
}

export interface RegistroEvolucao {
    id: string;
    data: string;
    observacao: string;
    fotoUri: string;
}