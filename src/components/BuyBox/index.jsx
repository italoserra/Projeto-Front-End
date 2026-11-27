import starIcon from '../../assets/star-icon.svg';
import { formatPrice } from '../../data/products';
import './BuyBox.css';

/**
 * Bloco de compra com as informações do produto.
 * Variações (ex.: <ProductOptions />) podem ser passadas como `children`.
 */
export default function BuyBox({
  name,
  reference,
  stars,
  rating,
  price,
  priceDiscount,
  description,
  children,
  onBuy,
}) {
  const hasDiscount = priceDiscount !== undefined && priceDiscount < price;

  return (
    <div className="buy-box">
      <h1 className="buy-box__name">{name}</h1>
      {reference && <p className="buy-box__reference">{reference}</p>}

      {(stars !== undefined || rating !== undefined) && (
        <div className="buy-box__rating">
          {stars !== undefined && (
            <span className="buy-box__stars" aria-label={`Nota ${stars} de 5`}>
              {stars}
              <img src={starIcon} alt="" />
            </span>
          )}
          {rating !== undefined && <span className="buy-box__reviews">({rating} avaliações)</span>}
        </div>
      )}

      <div className="buy-box__prices">
        {hasDiscount && <span className="buy-box__price-discount">{formatPrice(priceDiscount)}</span>}
        <span className={hasDiscount ? 'buy-box__price buy-box__price--old' : 'buy-box__price'}>
          {formatPrice(price)}
        </span>
      </div>

      {description && (
        <div className="buy-box__description">
          <h2>Descrição do produto</h2>
          <p>{description}</p>
        </div>
      )}

      {children}

      <button type="button" className="buy-box__buy" onClick={onBuy}>
        COMPRAR
      </button>
    </div>
  );
}
