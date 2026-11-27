import { useState } from 'react';
import arrowLeft from '../../assets/arrow-left.svg';
import arrowRight from '../../assets/arrow-right.svg';
import './Gallery.css';

const toPixels = (value) => (value === undefined ? undefined : parseInt(value, 10));

/**
 * Carrossel de imagens com navegação por setas e miniaturas opcionais.
 * @param {{src: string}[]} images
 * @param {string|number} [width] - largura máxima do slide (ex.: "1440" ou "1440px").
 * @param {string|number} [height] - altura do slide; com `width`, define a proporção.
 * @param {string} [radius] - arredondamento das bordas (ex.: "4px").
 * @param {boolean} [showThumbs] - exibe miniaturas (117x95) abaixo do slide.
 * @param {string} [className]
 */
export default function Gallery({ images = [], width, height, radius, showThumbs = false, className = '' }) {
  const [current, setCurrent] = useState(0);
  const w = toPixels(width);
  const h = toPixels(height);

  const isFirst = current === 0;
  const isLast = current === images.length - 1;

  const goTo = (index) => setCurrent(Math.min(Math.max(index, 0), images.length - 1));

  if (images.length === 0) return null;

  return (
    <div className={`gallery ${className}`} style={{ maxWidth: w ? `${w}px` : undefined }}>
      <div
        className="gallery__viewport"
        style={{ aspectRatio: w && h ? `${w} / ${h}` : undefined, borderRadius: radius }}
        aria-roledescription="carrossel"
      >
        <div className="gallery__track" style={{ transform: `translateX(-${current * 100}%)` }}>
          {images.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={`Imagem ${index + 1} de ${images.length}`}
              className="gallery__slide"
              aria-hidden={index !== current}
              draggable={false}
            />
          ))}
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="gallery__arrow gallery__arrow--left"
              onClick={() => goTo(current - 1)}
              disabled={isFirst}
              aria-label="Imagem anterior"
            >
              <img src={arrowLeft} alt="" />
            </button>
            <button
              type="button"
              className="gallery__arrow gallery__arrow--right"
              onClick={() => goTo(current + 1)}
              disabled={isLast}
              aria-label="Próxima imagem"
            >
              <img src={arrowRight} alt="" />
            </button>
          </>
        )}
      </div>

      {showThumbs && (
        <div className="gallery__thumbs">
          {images.map((image, index) => (
            <button
              type="button"
              key={image.src}
              className={`gallery__thumb ${index === current ? 'gallery__thumb--active' : ''}`}
              style={{ borderRadius: radius }}
              onClick={() => goTo(index)}
              aria-label={`Ver imagem ${index + 1}`}
              aria-current={index === current}
            >
              <img src={image.src} alt="" style={{ borderRadius: radius }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
