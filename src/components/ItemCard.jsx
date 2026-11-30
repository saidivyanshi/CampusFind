import './ItemCard.css';

function ItemCard({ item, onSelectItem }) {
  const statusLabel = item.status === 'lost' ? 'Lost' : 'Found';

  return (
    <article
      className="item-card"
      onClick={() => onSelectItem(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectItem(item);
        }
      }}
      aria-label={`View details for ${item.name}`}
    >
      <div className="item-card-image-wrap">
        <img
          src={item.image}
          alt={item.name}
          className="item-card-image"
        />
        <div className="item-card-badges">
          <span className={`badge badge-${item.status}`}>{statusLabel}</span>
          {item.isReturned && (
            <span className="badge badge-returned">Returned</span>
          )}
        </div>
      </div>

      <div className="item-card-body">
        <span className="item-category">{item.category}</span>
        <h3 className="item-title">{item.name}</h3>
        <p className="item-description">{item.description}</p>

        <div className="item-meta">
          <p>
            <strong>Location:</strong> {item.location}
          </p>
          <p>
            <strong>Date:</strong> {item.date}
          </p>
          <p>
            <strong>Contact:</strong> {item.contact}
          </p>
        </div>

        <span className="item-card-link">View Full Details &rarr;</span>
      </div>
    </article>
  );
}

export default ItemCard;
