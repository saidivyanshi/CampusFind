import Dashboard from '../components/Dashboard';
import ItemList from '../components/ItemList';
import './Home.css';

function Home({ items, onNavigate, onSelectItem }) {
  // Sort by newest first and show up to 3 recent items on the Home page
  const recentItems = [...items]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 3);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-brand-tag">CampusFind &bull; Student Portal</div>
          <h1>Lost Something? Let&apos;s Find It.</h1>
          <p className="hero-description">
            CampusFind connects college students to quickly report missing belongings,
            post found items on campus, and return items safely to their owners.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary hero-btn"
              onClick={() => onNavigate('report-lost')}
            >
              Report Lost Item
            </button>
            <button
              type="button"
              className="btn btn-secondary hero-btn"
              onClick={() => onNavigate('report-found')}
            >
              Report Found Item
            </button>
          </div>
        </div>
      </section>

      <Dashboard items={items} />

      <section className="recent-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Recently Reported Items</h2>
            <p className="section-subtitle">
              Latest lost and found reports across campus. Click any card for full details.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('browse')}
          >
            Browse All Items
          </button>
        </div>

        <ItemList
          items={recentItems}
          onSelectItem={onSelectItem}
          emptyMessage="No items have been reported yet. Use the buttons above to submit the first report."
        />
      </section>
    </div>
  );
}

export default Home;
