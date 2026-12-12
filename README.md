# Marketplace (MVP frontend)

Aplicação de marketplace em React Native (Expo). Apenas frontend: os dados são simulados em memória (`src/data/mock.js`) e reiniciam ao fechar a app.

## Executar

```bash
npm install
npx expo start
```

Abra com a app Expo Go no telemóvel (ler o QR code), ou prima `a` (Android) / `w` (web).

## Funcionalidades

- Início: pesquisa, filtro por categoria, ordenação por preço/data
- Detalhe do produto: favoritos, contacto do vendedor, adicionar ao carrinho
- Carrinho com quantidades e total
- Checkout com validação, método de pagamento e confirmação
- Vender: publicar anúncio (requer sessão)
- Perfil: os meus anúncios, encomendas, terminar sessão
- Login / registo simulados (qualquer email e palavra-passe)

## Estrutura

```
App.js
src/
  theme.js              cores sólidas, espaçamentos, formatPrice
  data/mock.js          categorias e produtos de exemplo
  context/AppContext.js estado global (utilizador, carrinho, favoritos, anúncios, encomendas)
  components/           ProductCard, Button, Input, EmptyState, QtyStepper
  navigation/           tabs + stack
  screens/              todos os ecrãs
```

## Próximos passos

- Ligar a uma API (substituir as funções do AppContext por chamadas HTTP)
- Upload de imagens (expo-image-picker)
- Persistência local (AsyncStorage)
- Chat entre comprador e vendedor
