import ItemCard from './ItemCard';
import './ItemList.css';

function ItemList({ items, onSelectItem, emptyMessage }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Items Found</h3>
        <p>{emptyMessage || 'There are no items matching your current selection.'}</p>
      </div>
    );
  }

  return (
    <div className="item-list-grid">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} onSelectItem={onSelectItem} />
      ))}
    </div>
  );
}

export default ItemList;
