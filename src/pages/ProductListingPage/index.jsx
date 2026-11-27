import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../Layout';
import Section from '../../components/Section';
import ProductListing from '../../components/ProductListing';
import FilterGroup from '../../components/FilterGroup';
import { filterFields, finalPrice, getFilterOptions, products } from '../../data/products';
import './ProductListingPage.css';

const sortOptions = [
  { value: 'relevance', text: 'Mais relevantes' },
  { value: 'lowest', text: 'Menor preço' },
  { value: 'highest', text: 'Maior preço' },
];

const sorters = {
  relevance: () => 0,
  lowest: (a, b) => finalPrice(a) - finalPrice(b),
  highest: (a, b) => finalPrice(b) - finalPrice(a),
};

const emptyFilters = Object.fromEntries(filterFields.map(({ key }) => [key, []]));

/** Normaliza texto para busca sem diferenciar maiúsculas e acentos. */
const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export default function ProductListingPage() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('filter') ?? '';
  const [sort, setSort] = useState('relevance');
  const [filters, setFilters] = useState(emptyFilters);

  const filterGroups = useMemo(
    () => filterFields.map((field) => ({ ...field, options: getFilterOptions(field.key) })),
    [],
  );

  const visibleProducts = useMemo(() => {
    const term = normalize(search.trim());

    return products
      .filter((product) => !term || normalize(`${product.name} ${product.category} ${product.brand}`).includes(term))
      .filter((product) =>
        filterFields.every(({ key }) => filters[key].length === 0 || filters[key].includes(product[key])),
      )
      .sort(sorters[sort]);
  }, [search, filters, sort]);

  const hasActiveFilters = Object.values(filters).some((values) => values.length > 0);

  function handleFilterChange(field, inputType, value, checked) {
    setFilters((current) => {
      let next;
      if (inputType === 'radio') next = [value];
      else if (checked) next = [...current[field], value];
      else next = current[field].filter((item) => item !== value);
      return { ...current, [field]: next };
    });
  }

  const count = visibleProducts.length;
  const countLabel = `${count} ${count === 1 ? 'produto' : 'produtos'}`;
  const title = search ? `Resultados para "${search}" - ${countLabel}` : countLabel;

  return (
    <Layout>
      <div className="container listing">
        <aside className="listing__sidebar">
          <div className="listing__sort">
            <label htmlFor="sort">Ordenar por</label>
            <select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}>
              {sortOptions.map(({ value, text }) => (
                <option key={value} value={value}>
                  {text}
                </option>
              ))}
            </select>
          </div>

          <div className="listing__filters">
            <div className="listing__filters-header">
              <h2>Filtrar por</h2>
              {hasActiveFilters && (
                <button type="button" onClick={() => setFilters(emptyFilters)}>
                  Limpar
                </button>
              )}
            </div>
            <hr />
            {filterGroups.map(({ key, title: groupTitle, inputType = 'checkbox', options }) => (
              <FilterGroup
                key={key}
                title={groupTitle}
                inputType={inputType}
                options={options}
                selected={filters[key]}
                onChange={(value, checked) => handleFilterChange(key, inputType, value, checked)}
              />
            ))}
          </div>
        </aside>

        <Section title={title} titleAlign="left" className="listing__results">
          <ProductListing products={visibleProducts} columns={3} />
        </Section>
      </div>
    </Layout>
  );
}
