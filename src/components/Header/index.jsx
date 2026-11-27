import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import Logo from '../Logo';
import cartIcon from '../../assets/mini-cart.svg';
import { useCart } from '../../context/CartContext';
import './Header.css';

const navLinks = [
  { text: 'Home', to: '/' },
  { text: 'Produtos', to: '/products' },
  { text: 'Categorias', to: '/categories' },
  { text: 'Meus Pedidos', to: '/orders' },
];

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentFilter = searchParams.get('filter') ?? '';
  const [search, setSearch] = useState(currentFilter);
  const { count } = useCart();

  // Mantém o campo sincronizado quando a URL muda (ex.: botão voltar).
  useEffect(() => {
    setSearch(currentFilter);
  }, [currentFilter]);

  function handleSubmit(event) {
    event.preventDefault();
    const term = search.trim();
    navigate(term ? `/products?filter=${encodeURIComponent(term)}` : '/products');
  }

  return (
    <header className="header">
      <div className="container header__top">
        <Logo />

        <form className="header__search" role="search" onSubmit={handleSubmit}>
          <label htmlFor="search" className="visually-hidden">
            Pesquisar produto
          </label>
          <input
            id="search"
            type="search"
            placeholder="Pesquisar produto..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit" aria-label="Pesquisar">
            <SearchIcon />
          </button>
        </form>

        <div className="header__actions">
          <Link to="/register" className="header__register">
            Cadastre-se
          </Link>
          <Link to="/login" className="header__login">
            Entrar
          </Link>
          <span className="header__cart" aria-label={`Carrinho com ${count} itens`}>
            <img src={cartIcon} alt="" width={20} height={21} />
            {count > 0 && <span className="header__cart-badge">{count}</span>}
          </span>
        </div>
      </div>

      <nav className="container header__nav" aria-label="Navegação principal">
        <ul>
          {navLinks.map(({ text, to }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'}>
                {text}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
