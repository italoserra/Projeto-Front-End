// Base de dados mockada de produtos.
// Simula a resposta de uma API: as páginas consomem os dados
// apenas através das funções exportadas no fim do arquivo.

const productImages = [
  { src: '/produc-image-1.jpeg' },
  { src: '/produc-image-2.jpeg' },
  { src: '/produc-image-3.jpeg' },
  { src: '/produc-image-4.jpeg' },
  { src: '/produc-image-5.jpeg' },
];

const thumb = (n) => `/product-thumb-${n}.jpeg`;

const defaultDescription =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

export const products = [
  { id: 1, name: 'K-Swiss V8 - Masculino', category: 'Tênis', brand: 'K-Swiss', gender: 'Masculino', condition: 'Novo', price: 200, priceDiscount: 100, image: thumb(1), stars: 4.7, rating: 90 },
  { id: 2, name: 'Nike Air Max 270 - Feminino', category: 'Tênis', brand: 'Nike', gender: 'Feminino', condition: 'Novo', price: 899.9, priceDiscount: 699.9, image: thumb(2), stars: 4.9, rating: 214 },
  { id: 3, name: 'Adidas Ultraboost 22 - Unissex', category: 'Tênis', brand: 'Adidas', gender: 'Unissex', condition: 'Novo', price: 999.9, image: thumb(3), stars: 4.8, rating: 132 },
  { id: 4, name: 'Puma RS-X Reinvention - Masculino', category: 'Tênis', brand: 'Puma', gender: 'Masculino', condition: 'Usado', price: 549.9, priceDiscount: 399.9, image: thumb(4), stars: 4.3, rating: 58 },
  { id: 5, name: 'Calvin Klein Runner - Feminino', category: 'Tênis', brand: 'Calvin Klein', gender: 'Feminino', condition: 'Novo', price: 459.9, image: thumb(5), stars: 4.1, rating: 37 },
  { id: 6, name: 'Nike Revolution 6 - Masculino', category: 'Esporte e lazer', brand: 'Nike', gender: 'Masculino', condition: 'Novo', price: 349.9, priceDiscount: 279.9, image: thumb(1), stars: 4.5, rating: 301 },
  { id: 7, name: 'Adidas Grand Court - Feminino', category: 'Casual', brand: 'Adidas', gender: 'Feminino', condition: 'Novo', price: 399.9, image: thumb(2), stars: 4.4, rating: 76 },
  { id: 8, name: 'Puma Smash v2 - Unissex', category: 'Casual', brand: 'Puma', gender: 'Unissex', condition: 'Usado', price: 199.9, priceDiscount: 149.9, image: thumb(3), stars: 4.0, rating: 22 },
  { id: 9, name: 'K-Swiss Court Express - Masculino', category: 'Corrida', brand: 'K-Swiss', gender: 'Masculino', condition: 'Novo', price: 429.9, image: thumb(4), stars: 4.2, rating: 41 },
  { id: 10, name: 'Nike Pegasus 40 - Feminino', category: 'Corrida', brand: 'Nike', gender: 'Feminino', condition: 'Novo', price: 799.9, priceDiscount: 639.9, image: thumb(5), stars: 4.9, rating: 412 },
  { id: 11, name: 'Adidas Duramo SL - Masculino', category: 'Corrida', brand: 'Adidas', gender: 'Masculino', condition: 'Novo', price: 379.9, priceDiscount: 299.9, image: thumb(1), stars: 4.6, rating: 188 },
  { id: 12, name: 'Calvin Klein Retro - Unissex', category: 'Utilitário', brand: 'Calvin Klein', gender: 'Unissex', condition: 'Usado', price: 299.9, image: thumb(2), stars: 3.9, rating: 15 },
  { id: 13, name: 'Puma Cali Dream - Feminino', category: 'Casual', brand: 'Puma', gender: 'Feminino', condition: 'Novo', price: 599.9, priceDiscount: 449.9, image: thumb(3), stars: 4.7, rating: 96 },
  { id: 14, name: 'Nike Court Vision - Masculino', category: 'Esporte e lazer', brand: 'Nike', gender: 'Masculino', condition: 'Novo', price: 499.9, image: thumb(4), stars: 4.5, rating: 143 },
  { id: 15, name: 'K-Swiss Classic VN - Feminino', category: 'Utilitário', brand: 'K-Swiss', gender: 'Feminino', condition: 'Novo', price: 329.9, priceDiscount: 259.9, image: thumb(5), stars: 4.3, rating: 64 },
].map((product) => ({
  ...product,
  reference: `REF:${String(38416 + product.id * 7).padStart(6, '0')}`,
  description: defaultDescription,
  images: productImages,
  sizes: ['39', '40', '41', '42', '43'],
  colors: ['#6FEEFF', '#FF6969', '#5E5E5E', '#6D70B7'],
}));

/** Valores possíveis de cada campo filtrável, extraídos dos próprios produtos. */
export const filterFields = [
  { key: 'brand', title: 'Marca' },
  { key: 'category', title: 'Categoria' },
  { key: 'gender', title: 'Gênero' },
  { key: 'condition', title: 'Estado', inputType: 'radio' },
];

export function getFilterOptions(key) {
  const values = [...new Set(products.map((product) => product[key]))].sort();
  return values.map((value) => ({ text: value, value }));
}

export function getProductById(id) {
  return products.find((product) => product.id === Number(id));
}

export function getRelatedProducts(product, limit = 4) {
  return products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, limit);
}

/** Preço efetivo de venda (com desconto, quando houver). */
export const finalPrice = (product) => product.priceDiscount ?? product.price;

export function getDiscountPercent(price, priceDiscount) {
  if (!priceDiscount || priceDiscount >= price) return 0;
  return Math.round((1 - priceDiscount / price) * 100);
}

export function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
