import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ReportForm from './components/ReportForm';
import SearchFilter from './components/SearchFilter';
import ItemList from './components/ItemList';
import ItemDetails from './components/ItemDetails';
import Footer from './components/Footer';
import {
  getItems,
  addItem,
  markItemAsReturned,
  deleteItem,
} from './utils/storage';
import './App.css';

function App() {
  // Application navigation and item state
  const [activePage, setActivePage] = useState('home');
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // Search and filter state for the Browse Items page
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  // Load saved items from LocalStorage when the app mounts
  useEffect(() => {
    const savedItems = getItems();
    setItems(savedItems);
  }, []);

  // Auto-hide feedback banner after 4 seconds
  useEffect(() => {
    if (!feedback) return undefined;

    const timer = setTimeout(() => {
      setFeedback(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [feedback]);

  function handleNavigate(page) {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAddItem(newItem) {
    const result = addItem(newItem);
    if (!result.success) {
      setFeedback({ type: 'error', message: result.error });
      return false;
    }

    setItems(result.items);
    setFeedback({
      type: 'success',
      message: `${
        newItem.status === 'lost' ? 'Lost' : 'Found'
      } item "${newItem.name}" has been reported successfully!`,
    });
    setActivePage('browse');
    return true;
  }

  function handleMarkReturned(itemId) {
    const result = markItemAsReturned(itemId);
    if (!result.success) {
      setFeedback({ type: 'error', message: result.error });
      return;
    }

    setItems(result.items);
    const updatedSelected = result.items.find((item) => item.id === itemId);
    setSelectedItem(updatedSelected || null);
    setFeedback({
      type: 'success',
      message: 'Item marked as successfully returned!',
    });
  }

  function handleDeleteItem(itemId) {
    const result = deleteItem(itemId);
    if (!result.success) {
      setFeedback({ type: 'error', message: result.error });
      return;
    }

    setItems(result.items);
    setSelectedItem(null);
    setFeedback({
      type: 'success',
      message: 'Report removed from CampusFind.',
    });
  }

  function handleResetFilters() {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedStatus('all');
    setSortOrder('newest');
  }

  // Filter and sort items for the Browse Items page
  const filteredItems = items
    .filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      const matchesStatus =
        selectedStatus === 'all' ||
        (selectedStatus === 'returned' && item.isReturned) ||
        (selectedStatus !== 'returned' && item.status === selectedStatus);

      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOrder === 'oldest') {
        return a.createdAt - b.createdAt;
      }
      return b.createdAt - a.createdAt;
    });

  return (
    <div className="app-layout">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="app-main">
        {feedback && (
          <div className={`status-banner ${feedback.type}`} role="alert">
            <span>{feedback.message}</span>
            <button
              type="button"
              className="status-banner-close"
              onClick={() => setFeedback(null)}
              aria-label="Dismiss notification"
            >
              &times;
            </button>
          </div>
        )}

        {activePage === 'home' && (
          <Home
            items={items}
            onNavigate={handleNavigate}
            onSelectItem={setSelectedItem}
          />
        )}

        {activePage === 'report-lost' && (
          <ReportForm
            reportType="lost"
            onAddItem={handleAddItem}
            onCancel={() => handleNavigate('home')}
          />
        )}

        {activePage === 'report-found' && (
          <ReportForm
            reportType="found"
            onAddItem={handleAddItem}
            onCancel={() => handleNavigate('home')}
          />
        )}

        {activePage === 'browse' && (
          <section className="browse-page">
            <div className="section-header">
              <div>
                <h1 className="section-title">Browse Lost &amp; Found Items</h1>
                <p className="section-subtitle">
                  Showing {filteredItems.length} of {items.length} reported items
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleNavigate('report-lost')}
              >
                + Report New Item
              </button>
            </div>

            <SearchFilter
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
              onResetFilters={handleResetFilters}
            />

            <ItemList
              items={filteredItems}
              onSelectItem={setSelectedItem}
              emptyMessage="No items match your search or filter criteria. Try resetting the filters."
            />
          </section>
        )}
      </main>

      <Footer />

      <ItemDetails
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onMarkReturned={handleMarkReturned}
        onDeleteItem={handleDeleteItem}
      />
    </div>
  );
}

export default App;
