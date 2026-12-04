# GYM XTREMME

 O **GYM XTREMME** é um aplicativo móvel desenvolvido em React Native, TypeScript e Expo para organizar treinos de musculação e acompanhar a evolução física de forma privada no próprio dispositivo.
 
 O aplicativo conta com navegação inferior em três abas: **Treinos**, **Cadastrar** e **Evolução**. Na aba **Treinos**, há um painel de progresso e uma listagem em `FlatList` com busca em tempo real e filtros por status, permitindo concluir, editar, excluir com confirmação, ampliar a foto do aparelho em um `Modal` e abrir vídeos externos usando `Linking`. Na aba **Cadastrar**, o formulário valida os campos obrigatórios (nome, séries e repetições) e permite adicionar grupo muscular, carga, link de vídeo e foto do equipamento, exibindo avisos claros para erros, links inválidos e listas vazias.

 Na aba **Evolução**, o usuário registra fotos de progresso com data editável e observações em um **Cofre de Evolução**. Os recursos nativos são implementados com `expo-local-authentication`, que solicita biometria ou senha do celular e bloqueia a aba ao sair, e `expo-image-picker`, que integra a câmera e a galeria para fotografar aparelhos e registros de evolução — ambos tratando permissões negadas ou recursos indisponíveis.
 
 Para manter os treinos e registros salvos mesmo após fechar e reabrir o aplicativo, a persistência local foi implementada com **AsyncStorage** em `src/storage/storage.ts`. Além de React Native, TypeScript e Expo, o projeto utiliza as bibliotecas adicionais `@react-native-async-storage/async-storage`, `expo-image-picker`, `expo-local-authentication`, `@react-navigation/native`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context` e `@expo/vector-icons`.
 
 ## Como executar

```bash
git clone https://github.com/Gabrieljdhiujd38ui3e9o/AVALIACAO-3-ETAPA.git
cd AVALIACAO-3-ETAPA
npm install
npx expo start
```
## Demonstração

Link do vídeo de demonstração: <https://drive.google.com/file/d/1yh1Snw173UwwX5Sy954MEeCro3V-36NJ/view?usp=sharing>
