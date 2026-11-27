import { Link } from 'react-router-dom';
import { formatPrice, getDiscountPercent } from '../../data/products';
import './ProductCard.css';

/**
 * Cartão com as informações principais do produto.
 * @param {string} image - imagem do produto (292x321).
 * @param {string} name
 * @param {number} price - preço original.
 * @param {number} [priceDiscount] - preço com desconto; quando existe, `price` aparece riscado.
 * @param {string} [category]
 * @param {string} [to] - rota de destino ao clicar no cartão.
 */
export default function ProductCard({ image, name, price, priceDiscount, category, to }) {
  const discount = getDiscountPercent(price, priceDiscount);
  const hasDiscount = discount > 0;

  const content = (
    <>
      <div className="product-card__image">
        {hasDiscount && <span className="product-card__badge">{discount}% OFF</span>}
        <img src={image} alt={name} width={292} height={321} loading="lazy" />
      </div>
      {category && <span className="product-card__category">{category}</span>}
      <h3 className="product-card__name">{name}</h3>
      <div className="product-card__prices">
        <span className={hasDiscount ? 'product-card__price product-card__price--old' : 'product-card__price'}>
          {formatPrice(price)}
        </span>
        {hasDiscount && <span className="product-card__price">{formatPrice(priceDiscount)}</span>}
      </div>
    </>
  );

  return (
    <article className="product-card">
      {to ? (
        <Link to={to} className="product-card__link">
          {content}
        </Link>
      ) : (
        content
      )}
    </article>
  );
}
