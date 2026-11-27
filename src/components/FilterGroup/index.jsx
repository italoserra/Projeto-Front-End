import { useId } from 'react';
import './FilterGroup.css';

/**
 * Grupo de campos de filtro (checkbox ou radio).
 * @param {string} title
 * @param {'checkbox'|'radio'} [inputType='checkbox']
 * @param {{text: string, value?: string}[]} options - `value` é opcional; sem ele usa-se `text`.
 * @param {string[]} [selected] - valores marcados (componente controlado).
 * @param {(value: string, checked: boolean) => void} [onChange]
 */
export default function FilterGroup({ title, inputType = 'checkbox', options = [], selected = [], onChange }) {
  const groupId = useId();

  return (
    <fieldset className="filter-group">
      <legend className="filter-group__title">{title}</legend>
      {options.map((option, index) => {
        const value = option.value ?? option.text;
        const id = `${groupId}-${index}`;

        return (
          <div className="filter-group__option" key={value}>
            <input
              id={id}
              type={inputType}
              name={groupId}
              value={value}
              checked={selected.includes(value)}
              onChange={(event) => onChange?.(value, event.target.checked)}
            />
            <label htmlFor={id}>{option.text}</label>
          </div>
        );
      })}
    </fieldset>
  );
}
