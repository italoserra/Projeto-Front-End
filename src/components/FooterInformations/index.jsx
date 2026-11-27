import { Link } from 'react-router-dom';
import './FooterInformations.css';

/**
 * Bloco de links do rodapé.
 * @param {string} title - título do bloco.
 * @param {{text: string, link: string}[]} informations - links renderizados dinamicamente.
 */
export default function FooterInformations({ title, informations = [] }) {
  return (
    <div className="footer-info">
      <h3 className="footer-info__title">{title}</h3>
      <ul className="footer-info__list">
        {informations.map(({ text, link }) => (
          <li key={text}>
            <Link to={link}>{text}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
