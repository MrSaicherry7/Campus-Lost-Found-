import { useState, useMemo } from 'react';
import { PackageSearch, RotateCcw } from 'lucide-react';
import { CATEGORIES } from '../data/sampleItems';
import { getItems } from '../services/storage';
import SearchBar from '../components/SearchBar';
import ItemCard from '../components/ItemCard';

export default function BrowseItems() {
  const [items] = useState(() => getItems());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return items.filter((item) => {
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      const matchesStatus =
        statusFilter === 'all' || item.status === statusFilter;

      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [items, searchQuery, selectedCategory, statusFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'All' || statusFilter !== 'all';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setStatusFilter('all');
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <h1>Browse Lost &amp; Found Items</h1>
        <p>Search reported belongings across campus or filter by category and status.</p>
      </div>

      <div className="filters-bar">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        <div className="filter-controls">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            <option value="lost">Lost Only</option>
            <option value="found">Found Only</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleResetFilters}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="results-count">
        Showing <strong>{filteredItems.length}</strong> of <strong>{items.length}</strong> items
      </p>

      {filteredItems.length > 0 ? (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <PackageSearch size={48} />
          <h2>No matching items found</h2>
          <p>
            Try adjusting your search keywords or clearing your active category and status filters.
          </p>
          <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  );
}