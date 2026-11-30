import './SearchFilter.css';

const CATEGORIES = ['All', 'Electronics', 'Books', 'ID Cards', 'Accessories', 'Others'];

function SearchFilter({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  sortOrder,
  onSortChange,
  onResetFilters,
}) {
  return (
    <div className="search-filter-bar">
      <div className="filter-group filter-search">
        <label htmlFor="search-input">Search by Item Name</label>
        <input
          id="search-input"
          type="text"
          placeholder="e.g. ID Card, Wallet, Earphones..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category-select">Category</label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category === 'All' ? 'All Categories' : category}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="status-select">Status</label>
        <select
          id="status-select"
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
          <option value="returned">Returned</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-select">Sort By</label>
        <select
          id="sort-select"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      <div className="filter-actions">
        <button
          type="button"
          className="btn btn-secondary reset-btn"
          onClick={onResetFilters}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default SearchFilter;
