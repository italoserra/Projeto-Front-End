import { Link } from 'react-router-dom';
import Layout from '../Layout';
import Gallery from '../../components/Gallery';
import Section from '../../components/Section';
import ProductListing from '../../components/ProductListing';
import { products } from '../../data/products';
import './HomePage.css';

const slides = Array.from({ length: 8 }, (_, index) => ({ src: `/home-slide-${index + 1}.jpeg` }));

const collections = [
  { src: '/collection-1.png', alt: 'Novo drop Supreme', discount: '30% OFF' },
  { src: '/collection-2.png', alt: 'Coleção Adidas', discount: '30% OFF' },
  { src: '/collection-3.png', alt: 'Novo Beats Bass', discount: '30% OFF' },
];

const trendingProducts = products.slice(0, 8);

export default function HomePage() {
  return (
    <Layout>
      <div className="home__hero">
        <Gallery images={slides} width="1440" height="681" />
      </div>

      <div className="container">
        <Section title="Coleções em destaque" titleAlign="center">
          <ul className="home__collections">
            {collections.map(({ src, alt, discount }) => (
              <li key={src} className="home__collection">
                <img src={src} alt={alt} />
                <span className="home__collection-badge">{discount}</span>
                <Link to="/products" className="home__collection-button">
                  Comprar
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Produtos em alta" titleAlign="left" link={{ text: 'Ver todos', href: '/products' }}>
          <ProductListing products={trendingProducts} />
        </Section>
      </div>
    </Layout>
  );
}
