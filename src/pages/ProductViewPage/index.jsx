import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../Layout';
import Gallery from '../../components/Gallery';
import BuyBox from '../../components/BuyBox';
import ProductOptions from '../../components/ProductOptions';
import Section from '../../components/Section';
import ProductListing from '../../components/ProductListing';
import { getProductById, getRelatedProducts } from '../../data/products';
import { useCart } from '../../context/CartContext';
import './ProductViewPage.css';

export default function ProductViewPage() {
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) {
    return (
      <Layout>
        <div className="container product-view__not-found">
          <h1>Produto não encontrado</h1>
          <Link to="/products">Ver todos os produtos</Link>
        </div>
      </Layout>
    );
  }

  // `key` remonta o conteúdo ao trocar de produto, resetando galeria e seleções.
  return (
    <Layout>
      <ProductView key={product.id} product={product} />
    </Layout>
  );
}

function ProductView({ product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const [message, setMessage] = useState(null);

  function handleBuy() {
    if (!size || !color) {
      setMessage({ type: 'error', text: 'Selecione um tamanho e uma cor antes de comprar.' });
      return;
    }
    addItem({ id: product.id, size, color });
    setMessage({ type: 'success', text: 'Produto adicionado ao carrinho!' });
  }

  return (
    <div className="container">
      <nav className="product-view__breadcrumb" aria-label="Você está em">
        <Link to="/">Home</Link> / <Link to="/products">Produtos</Link> /{' '}
        <Link to={`/products?filter=${encodeURIComponent(product.category)}`}>{product.category}</Link> /{' '}
        <span>{product.name}</span>
      </nav>

      <div className="product-view">
        <Gallery
          className="product-view__gallery"
          images={product.images}
          showThumbs
          width="700"
          height="570"
          radius="4px"
        />

        <BuyBox
          name={product.name}
          reference={product.reference}
          stars={product.stars}
          rating={product.rating}
          price={product.price}
          priceDiscount={product.priceDiscount}
          description={product.description}
          onBuy={handleBuy}
        >
          <div>
            <h3 className="buy-box__option-title">Tamanho</h3>
            <ProductOptions
              label="Tamanho"
              options={product.sizes}
              shape="square"
              radius="4px"
              type="text"
              onChange={setSize}
            />
          </div>
          <div>
            <h3 className="buy-box__option-title">Cor</h3>
            <ProductOptions label="Cor" options={product.colors} shape="circle" type="color" onChange={setColor} />
          </div>
          {message && (
            <p className={`product-view__message product-view__message--${message.type}`} role="status">
              {message.text}
            </p>
          )}
        </BuyBox>
      </div>

      <Section title="Produtos recomendados" titleAlign="left" link={{ text: 'Ver todos', href: '/products' }}>
        <ProductListing products={getRelatedProducts(product)} />
      </Section>
    </div>
  );
}
