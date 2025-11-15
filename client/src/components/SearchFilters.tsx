import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';

interface SearchFiltersProps {
  onSearch: (query: string) => void;
  onCategoryChange: (category: string) => void;
  activeCategory: string;
}

const categories = ['All', 'Technology', 'Design', 'Productivity', 'Business', 'Lifestyle'];

export default function SearchFilters({
  onSearch,
  onCategoryChange,
  activeCategory,
}: SearchFiltersProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    onSearch(searchQuery);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleReset = () => {
    setSearchQuery('');
    onSearch('');
    onCategoryChange('All');
  };

  return (
    <section className="bg-muted/30 border-b">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto mb-6">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
            <Button onClick={handleSearch} data-testid="button-search">
              Search
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm font-medium text-muted-foreground mr-2">
            Filter by:
          </span>
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => onCategoryChange(category)}
              data-testid={`button-category-${category.toLowerCase()}`}
              className={
                activeCategory === category
                  ? ''
                  : 'hover-elevate active-elevate-2'
              }
            >
              {category}
            </Button>
          ))}
          {(searchQuery || activeCategory !== 'All') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="gap-1"
              data-testid="button-reset-filters"
            >
              <X className="w-3 h-3" />
              Reset
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
