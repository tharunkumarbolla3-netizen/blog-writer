import { useState } from 'react';
import SearchFilters from '../SearchFilters';

export default function SearchFiltersExample() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <SearchFilters
      onSearch={(query) => console.log('Search:', query)}
      onCategoryChange={setActiveCategory}
      activeCategory={activeCategory}
    />
  );
}
