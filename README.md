# GYM XTREMME

O **GYM XTREMME** é um aplicativo móvel desenvolvido em React Native, TypeScript e Expo com o objetivo de auxiliar praticantes de musculação na organização dos seus treinos diários e no acompanhamento privado da evolução física. A proposta do projeto é reunir, em uma interface escura moderna e intuitiva, o controle completo da ficha de exercícios e um diário visual de progresso protegido no próprio dispositivo.

A navegação do aplicativo foi estruturada em um menu inferior com três abas de finalidades distintas: **Treinos**, **Cadastrar** e **Evolução**. Na tela principal de treinos, o usuário visualiza um painel com a barra de progresso percentual e os contadores de exercícios totais, concluídos e pendentes, além de uma listagem dinâmica construída com `FlatList`. Para facilitar o uso durante o treino na academia, é possível consultar exercícios em tempo real pelo nome ou grupo muscular e aplicar filtros por status (todos, pendentes ou concluídos). Cada item da lista permite marcar o exercício como concluído ou reabri-lo, editar suas informações, excluí-lo mediante alerta de confirmação, ampliar a foto do aparelho em tela cheia por meio de um `Modal` e abrir links externos de vídeos para conferir a execução correta do movimento.

Na aba de cadastro e edição, o formulário conta com validação obrigatória dos campos de nome do exercício, séries e repetições, além de opções para escolher o grupo muscular, informar a carga em quilogramas, colar o link de um vídeo demonstrativo e anexar uma foto do equipamento. O aplicativo também trata situações de erro e estados vazios, exibindo avisos claros para campos não preenchidos, links inválidos, buscas sem resultado e listas vazias.

Para oferecer mais privacidade ao usuário, a aba **Evolução** funciona como um **Cofre de Evolução**, onde é possível registrar fotos do progresso físico com data automática editável e observações como peso ou fase do treino. Essa área utiliza recursos nativos do aparelho para segurança e captura de mídia: a biblioteca `expo-local-authentication` solicita a biometria configurada no celular (impressão digital, reconhecimento facial ou senha do aparelho) sempre que a aba é acessada, bloqueando o conteúdo automaticamente ao sair da tela e tratando casos em que o dispositivo não possui biometria ativa. Já a biblioteca `expo-image-picker` integra a câmera e a galeria de imagens tanto para fotografar os aparelhos quanto para registrar as fotos de evolução, solicitando permissões e exibindo mensagens adequadas caso o acesso seja negado ou o recurso esteja indisponível. Além disso, o recurso nativo `Linking`, do próprio React Native, é utilizado para abrir os vídeos externos de execução.

Para garantir que nenhuma informação seja perdida ao fechar e reabrir o aplicativo, toda a persistência local de dados foi implementada com **AsyncStorage** (`@react-native-async-storage/async-storage`), centralizada no arquivo `src/storage/storage.ts`, mantendo salvos no dispositivo tanto os exercícios da ficha quanto os registros do Cofre de Evolução. Além do React Native, TypeScript e Expo, o projeto utiliza as seguintes bibliotecas adicionais: `@react-native-async-storage/async-storage`, `expo-image-picker`, `expo-local-authentication`, `@react-navigation/native`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context` e `@expo/vector-icons`.

## Como instalar e executar o projeto

Para testar o aplicativo em outro computador, basta clonar o repositório `AVALIACAO-3-ETAPA`, acessar a pasta do projeto, instalar as dependências com o comando `npm install` e iniciar o servidor do Expo com `npx expo start`. Em seguida, basta escanear o QR Code gerado no terminal utilizando o aplicativo **Expo Go** instalado no celular.

```bash
git clone https://github.com/Gabrieljdhiujd38ui3e9o/AVALIACAO-3-ETAPA.git
cd AVALIACAO-3-ETAPA
npm install
npx expo start
```