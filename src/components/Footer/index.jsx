import Logo from '../Logo';
import FooterInformations from '../FooterInformations';
import facebookIcon from '../../assets/facebook.svg';
import instagramIcon from '../../assets/instagram.svg';
import twitterIcon from '../../assets/twitter.svg';
import './Footer.css';

const socialLinks = [
  { name: 'Facebook', href: 'https://www.facebook.com', icon: facebookIcon },
  { name: 'Instagram', href: 'https://www.instagram.com', icon: instagramIcon },
  { name: 'Twitter', href: 'https://twitter.com', icon: twitterIcon },
];

const informationGroups = [
  {
    title: 'Informação',
    informations: [
      { text: 'Sobre Drip Store', link: '/about' },
      { text: 'Segurança', link: '/security' },
      { text: 'Wishlist', link: '/wishlist' },
      { text: 'Blog', link: '/blog' },
      { text: 'Trabalhe conosco', link: '/careers' },
      { text: 'Meus Pedidos', link: '/orders' },
    ],
  },
  {
    title: 'Categorias',
    informations: [
      { text: 'Camisetas', link: '/products?filter=camisetas' },
      { text: 'Calças', link: '/products?filter=calças' },
      { text: 'Bonés', link: '/products?filter=bonés' },
      { text: 'Headphones', link: '/products?filter=headphones' },
      { text: 'Tênis', link: '/products' },
    ],
  },
  {
    title: 'Contato',
    informations: [
      { text: 'Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161', link: '/contact' },
      { text: '(85) 3051-3411', link: '/contact' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__content">
        <div className="footer__brand">
          <Logo variant="footer" />
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </p>
          <ul className="footer__social">
            {socialLinks.map(({ name, href, icon }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                  <img src={icon} alt="" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {informationGroups.map((group) => (
          <FooterInformations key={group.title} title={group.title} informations={group.informations} />
        ))}
      </div>

      <div className="container">
        <hr className="footer__divider" />
        <p className="footer__copyright">© {year} Digital Store</p>
      </div>
    </footer>
  );
}
