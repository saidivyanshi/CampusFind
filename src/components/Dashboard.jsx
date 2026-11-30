import './Dashboard.css';

function Dashboard({ items }) {
  // Calculate dashboard statistics from the items array
  const totalItems = items.length;
  const lostItems = items.filter((item) => item.status === 'lost').length;
  const foundItems = items.filter((item) => item.status === 'found').length;
  const returnedItems = items.filter((item) => item.isReturned).length;

  const stats = [
    {
      label: 'Total Items Reported',
      value: totalItems,
      tone: 'total',
      note: 'All campus reports',
    },
    {
      label: 'Lost Items',
      value: lostItems,
      tone: 'lost',
      note: 'Reported missing',
    },
    {
      label: 'Found Items',
      value: foundItems,
      tone: 'found',
      note: 'Reported found',
    },
    {
      label: 'Successfully Returned',
      value: returnedItems,
      tone: 'returned',
      note: 'Reunited with owners',
    },
  ];

  return (
    <section className="dashboard" aria-label="Portal statistics">
      <div className="dashboard-grid">
        {stats.map((stat) => (
          <div key={stat.label} className={`stat-card stat-${stat.tone}`}>
            <span className="stat-label">{stat.label}</span>
            <strong className="stat-value">{stat.value}</strong>
            <span className="stat-note">{stat.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
