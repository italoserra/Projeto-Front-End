import { Link } from 'react-router-dom';
import Layout from '../Layout';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <Layout>
      <div className="container message-page">
        <h1>404</h1>
        <p>Ops! A página que você procura não existe.</p>
        <Link to="/">Voltar para a Home</Link>
      </div>
    </Layout>
  );
}
