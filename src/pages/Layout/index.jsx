import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './Layout.css';

/** Estrutura comum a todas as páginas: cabeçalho, conteúdo e rodapé. */
export default function Layout({ children }) {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main">{children}</main>
      <Footer />
    </div>
  );
}
