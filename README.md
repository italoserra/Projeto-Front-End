# Digital Store 👟

Loja virtual desenvolvida em **React** como projeto do curso Digital College, seguindo os requisitos da
[documentação oficial](https://github.com/digitalcollegebr/projeto-digital-store) e o
[layout no Figma](https://www.figma.com/design/nUk0ihM3x4u8JQtxUoAEJf/DRIP-STORE---DIGITAL-COLLEGE--Copy-?node-id=22-30&p=f).

## ✨ Funcionalidades

- **Home**: carrossel de imagens, coleções em destaque e 8 produtos em alta.
- **Listagem de produtos** (`/products`):
  - busca pelo cabeçalho (`/products?filter=nike`), sem diferenciar maiúsculas e acentos;
  - filtros por marca, categoria, gênero (checkbox) e estado (radio), com botão "Limpar";
  - ordenação por **menor** ou **maior preço**;
  - título com o total de produtos encontrados, atualizado em tempo real.
- **Página do produto** (`/product/:id`): galeria com miniaturas, buy box com avaliação, preços,
  descrição, seleção de tamanho e cor, botão **COMPRAR** (adiciona ao carrinho e atualiza o contador
  no cabeçalho) e produtos recomendados.
- Navegação principal com destaque no link ativo (`NavLink`), página 404 e layout responsivo.

## 🛠️ Tecnologias

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) para as rotas
- CSS puro com variáveis (tokens de cor da documentação), um arquivo de estilo por componente
- Context API para o estado do carrinho

## 🚀 Como rodar o projeto

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou superior.

```bash
# 1. Clone o repositório
git clone <url-do-seu-repositorio>
cd <pasta-do-projeto>

# 2. Instale as dependências
npm install

# 3. Rode em modo desenvolvimento
npm run dev
```

Acesse `http://localhost:5173`.

Outros comandos:

| Comando           | Descrição                                  |
| ----------------- | ------------------------------------------ |
| `npm run build`   | Gera a versão de produção na pasta `dist`  |
| `npm run preview` | Serve localmente a versão de produção      |

## 📁 Estrutura de pastas

```
src/
├── assets/                # SVGs (logo, ícones, setas, redes sociais)
├── components/
│   ├── BuyBox/            # Bloco de compra da página do produto
│   ├── FilterGroup/       # Grupo de filtros (checkbox/radio)
│   ├── Footer/            # Rodapé
│   ├── FooterInformations/# Bloco de links do rodapé (title + informations)
│   ├── Gallery/           # Carrossel com setas e miniaturas opcionais
│   ├── Header/            # Logo, busca, login/cadastro, carrinho e navegação
│   ├── Logo/
│   ├── ProductCard/
│   ├── ProductListing/    # Grade de ProductCard
│   ├── ProductOptions/    # Opções de tamanho/cor (square/circle, text/color)
│   ├── ScrollToTop/       # Volta ao topo ao trocar de rota
│   └── Section/           # Seção com título, alinhamento e link opcional
├── context/
│   └── CartContext.jsx    # Estado global do carrinho
├── data/
│   └── products.js        # Produtos mockados + funções de acesso (simula uma API)
├── pages/
│   ├── Layout/            # Header + children + Footer
│   ├── HomePage/
│   ├── ProductListingPage/
│   ├── ProductViewPage/
│   ├── PlaceholderPage/   # Categorias, Meus Pedidos, Entrar, Cadastre-se
│   └── NotFoundPage/
├── App.jsx                # Definição das rotas
├── main.jsx               # Ponto de entrada (BrowserRouter + CartProvider)
└── index.css              # Reset, tokens de cor e estilos globais
```

## 🧩 Componentes e props

| Componente         | Props                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------- |
| `<Section />`      | `title`, `titleAlign` (`left` \| `center`), `link` (`{ text, href }`), `children`           |
| `<ProductCard />`  | `image`, `name`, `price`, `priceDiscount`, `category`, `to`                                 |
| `<ProductListing />` | `products` (array de `{ name, image, price, priceDiscount }`), `columns`                  |
| `<Gallery />`      | `images` (`[{ src }]`), `width`, `height`, `radius`, `showThumbs`, `className`              |
| `<FilterGroup />`  | `title`, `inputType` (`checkbox` \| `radio`), `options` (`[{ text, value? }]`), `selected`, `onChange` |
| `<ProductOptions />` | `options`, `shape` (`square` \| `circle`), `radius`, `type` (`text` \| `color`), `onChange` |
| `<BuyBox />`       | `name`, `reference`, `stars`, `rating`, `price`, `priceDiscount`, `description`, `children`, `onBuy` |
| `<FooterInformations />` | `title`, `informations` (`[{ text, link }]`)                                          |

## 🌐 Deploy

O projeto já inclui configuração de rotas SPA para **Vercel** (`vercel.json`) e **Netlify**
(`public/_redirects`). Basta importar o repositório na plataforma:

- **Build command:** `npm run build`
- **Output directory:** `dist`

## 🎨 Paleta de cores

| Token       | Cor       | Token         | Cor       |
| ----------- | --------- | ------------- | --------- |
| primary     | `#C92071` | dark-gray     | `#1F1F1F` |
| secondary   | `#B5B6F2` | dark-gray-2   | `#474747` |
| tertiary    | `#991956` | dark-gray-3   | `#666666` |
| error       | `#EE4266` | light-gray    | `#8F8F8F` |
| success     | `#52CA76` | light-gray-2  | `#CCCCCC` |
| warning     | `#F6AA1C` | light-gray-3  | `#F5F5F5` |
