# Marketplace (MVP frontend)

Aplicação de marketplace em React Native (Expo). Apenas frontend: os dados são simulados em memória (`src/data/mock.js`) e reiniciam ao fechar a app.

## Executar

```bash
npm install
npx expo start
```

Baixe o Aplicativo Expo GO e de seguida abra com a app Expo Go no telemóvel (ler o QR code), ou prima `a` (Android) / `w` (web).

### No navegador

```bash
npm run web
```

Abre em http://localhost:8081. Para ver como no telemóvel, use o modo de dispositivo do navegador (F12, depois Ctrl+Shift+M).

## Funcionalidades

- Início: pesquisa, filtro por categoria, ordenação por preço/data
- Detalhe do produto: favoritos, contacto do vendedor, adicionar ao carrinho
- Carrinho com quantidades e total
- Checkout: cidades moçambicanas, telefone +258 validado, M-Pesa / e-Mola / mKesh / entrega / transferência
- Vender: publicar anúncio (requer sessão)
- Perfil: os meus anúncios, encomendas, preferências, terminar sessão
- Login / registo simulados (qualquer email válido e palavra-passe com 6+ caracteres)
- Modais de status (sucesso, erro, confirmação) após cada acção importante
- Modo claro / escuro / sistema e idioma Português / English (guardados no dispositivo)
- Layout adaptável: telemóvel (abas em baixo), tablet e computador (barra lateral, mais colunas)
- Moeda: Metical (MZN), formato `12.500,00 MZN` em português e `MZN 12,500.00` em inglês

## Estrutura

```
App.js
src/
  theme.js                 paletas emerald (claro/escuro), espaçamentos, formatMZN, formatDate
  i18n/translations.js     textos em pt e en
  data/mock.js             categorias, cidades, métodos de pagamento, produtos de exemplo
  context/SettingsContext  tema, idioma, t(), formatPrice
  context/StatusContext    modais de status: success / error / confirm
  context/AppContext.js    utilizador, carrinho, favoritos, anúncios, encomendas
  hooks/useResponsive.js   pontos de quebra (640 / 1024 / 1280) e nº de colunas
  components/              ProductCard, StatusModal, Preferences, ui (Button, Input, Chip...)
  navigation/              abas + stack
  screens/                 todos os ecrãs
```

## Adicionar um texto traduzido

1. Acrescente a chave em `src/i18n/translations.js`, em `pt` e em `en`.
2. No ecrã: `const { t } = useSettings();` e depois `t('a.minha.chave')`.

## Próximos passos

- Ligar a uma API (substituir as funções do AppContext por chamadas HTTP)
- Upload de imagens (expo-image-picker)
- Guardar carrinho, favoritos e sessão no dispositivo
- Chat entre comprador e vendedor
