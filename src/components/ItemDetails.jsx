import { useEffect } from 'react';
import './ItemDetails.css';

function ItemDetails({ item, onClose, onMarkReturned, onDeleteItem }) {
  // Close modal when user presses the Escape key
  useEffect(() => {
    if (!item) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) {
    return null;
  }

  const statusLabel = item.status === 'lost' ? 'Lost Item' : 'Found Item';

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-item-title"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-badges">
            <span className={`badge badge-${item.status}`}>{statusLabel}</span>
            <span className="badge badge-category">{item.category}</span>
            {item.isReturned && (
              <span className="badge badge-returned">Successfully Returned</span>
            )}
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close item details"
          >
            &times;
          </button>
        </div>

        <div className="modal-content">
          <div className="modal-image-box">
            <img src={item.image} alt={item.name} className="modal-image" />
          </div>

          <div className="modal-info">
            <h2 id="modal-item-title">{item.name}</h2>
            <p className="modal-description">{item.description}</p>

            <dl className="modal-details-list">
              <div>
                <dt>{item.status === 'lost' ? 'Last Seen Location' : 'Found Location'}</dt>
                <dd>{item.location}</dd>
              </div>
              <div>
                <dt>{item.status === 'lost' ? 'Date Lost' : 'Date Found'}</dt>
                <dd>{item.date}</dd>
              </div>
              <div>
                <dt>Reported By</dt>
                <dd>{item.studentName}</dd>
              </div>
              <div>
                <dt>Contact Information</dt>
                <dd>{item.contact}</dd>
              </div>
              <div>
                <dt>Recovery Status</dt>
                <dd>{item.isReturned ? 'Returned to Owner' : 'Pending Recovery'}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="modal-actions">
          {!item.isReturned && (
            <button
              type="button"
              className="btn btn-success"
              onClick={() => onMarkReturned(item.id)}
            >
              Mark as Returned
            </button>
          )}
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onDeleteItem(item.id)}
          >
            Delete Report
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ItemDetails;
