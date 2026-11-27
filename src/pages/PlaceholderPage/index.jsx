import { Link } from 'react-router-dom';
import Layout from '../Layout';
import '../NotFoundPage/NotFoundPage.css';

/** Página provisória para seções ainda não implementadas (fora do escopo do projeto). */
export default function PlaceholderPage({ title }) {
  return (
    <Layout>
      <div className="container message-page">
        <h1>{title}</h1>
        <p>Esta página estará disponível em breve.</p>
        <Link to="/products">Ver produtos</Link>
      </div>
    </Layout>
  );
}
