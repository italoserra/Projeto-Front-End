import { useState } from 'react';
import './ProductOptions.css';

/**
 * Variações do produto (tamanhos, cores...).
 * @param {string[]} options - ex.: ["39", "41"] ou ["#000", "#fff"].
 * @param {'square'|'circle'} [shape='square']
 * @param {string} [radius] - border-radius, usado apenas quando shape="square".
 * @param {'text'|'color'} [type='text']
 * @param {string} [label] - nome acessível do grupo.
 * @param {(option: string) => void} [onChange]
 */
export default function ProductOptions({ options = [], shape = 'square', radius, type = 'text', label, onChange }) {
  const [selected, setSelected] = useState(null);

  function handleSelect(option) {
    setSelected(option);
    onChange?.(option);
  }

  return (
    <div className="product-options" role="radiogroup" aria-label={label}>
      {options.map((option) => {
        const isSelected = option === selected;
        const style = {
          borderRadius: shape === 'square' ? radius : undefined,
          backgroundColor: type === 'color' ? option : undefined,
        };

        return (
          <button
            type="button"
            key={option}
            role="radio"
            aria-checked={isSelected}
            aria-label={type === 'color' ? `Cor ${option}` : option}
            className={[
              'product-options__item',
              `product-options__item--${shape}`,
              `product-options__item--${type}`,
              isSelected ? 'product-options__item--selected' : '',
            ].join(' ')}
            style={style}
            onClick={() => handleSelect(option)}
          >
            {type === 'text' && option}
          </button>
        );
      })}
    </div>
  );
}
