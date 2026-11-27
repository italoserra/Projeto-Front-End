import { Link } from 'react-router-dom';
import './Section.css';

/**
 * Seção padronizada com título, link opcional e conteúdo livre.
 * @param {string} title
 * @param {'left'|'center'} [titleAlign='left']
 * @param {{text: string, href: string}} [link]
 */
export default function Section({ title, titleAlign = 'left', link, className = '', children }) {
  const isExternal = link?.href?.startsWith('http');

  return (
    <section className={`section ${className}`}>
      <div className={`section__header section__header--${titleAlign}`}>
        <h2 className="section__title">{title}</h2>
        {link &&
          (isExternal ? (
            <a href={link.href} className="section__link">
              {link.text} <span aria-hidden="true">→</span>
            </a>
          ) : (
            <Link to={link.href} className="section__link">
              {link.text} <span aria-hidden="true">→</span>
            </Link>
          ))}
      </div>
      {children}
    </section>
  );
}
