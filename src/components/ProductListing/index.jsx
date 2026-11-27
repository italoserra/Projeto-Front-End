import ProductCard from '../ProductCard';
import './ProductListing.css';

/**
 * Encapsula uma lista de <ProductCard />.
 * @param {Array<{id?: number, name: string, image: string, price: number, priceDiscount?: number, category?: string}>} products
 * @param {number} [columns=4] - número de colunas no desktop.
 */
export default function ProductListing({ products = [], columns = 4 }) {
  if (products.length === 0) {
    return <p className="product-listing__empty">Nenhum produto encontrado.</p>;
  }

  return (
    <div className="product-listing" style={{ '--columns': columns }}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id ?? index}
          image={product.image}
          name={product.name}
          price={product.price}
          priceDiscount={product.priceDiscount}
          category={product.category}
          to={product.id ? `/product/${product.id}` : undefined}
        />
      ))}
    </div>
  );
}
