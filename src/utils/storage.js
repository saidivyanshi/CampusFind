import { SAMPLE_ITEMS } from './sampleData';

// LocalStorage keys used by CampusFind
const ITEMS_STORAGE_KEY = 'campusfind_items';
const INITIALIZED_KEY = 'campusfind_initialized';

/**
 * Saves the complete array of items into browser LocalStorage.
 * Uses JSON.stringify() to convert JavaScript objects into a JSON string.
 */
export function saveItems(items) {
  try {
    localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
    return { success: true };
  } catch (error) {
    console.error('Failed to save items to LocalStorage:', error);
    return {
      success: false,
      error: 'Storage limit reached. Try using a smaller image file.',
    };
  }
}

/**
 * Retrieves all items from browser LocalStorage.
 * Seeds sample items ONLY on the very first load when LocalStorage is uninitialized.
 */
export function getItems() {
  try {
    const isInitialized = localStorage.getItem(INITIALIZED_KEY);
    const storedData = localStorage.getItem(ITEMS_STORAGE_KEY);

    // Seed sample data only once so deleted items do not reappear on refresh
    if (!isInitialized && storedData === null) {
      saveItems(SAMPLE_ITEMS);
      localStorage.setItem(INITIALIZED_KEY, 'true');
      return SAMPLE_ITEMS;
    }

    if (!storedData) {
      return [];
    }

    const parsed = JSON.parse(storedData);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to read items from LocalStorage:', error);
    return [];
  }
}

/**
 * Adds a new item to the beginning of the list and saves to LocalStorage.
 */
export function addItem(newItem) {
  const currentItems = getItems();
  const updatedItems = [newItem, ...currentItems];
  const result = saveItems(updatedItems);
  return { ...result, items: result.success ? updatedItems : currentItems };
}

/**
 * Updates an existing item by matching its id and saves to LocalStorage.
 */
export function updateItem(updatedItem) {
  const currentItems = getItems();
  const updatedItems = currentItems.map((item) =>
    item.id === updatedItem.id ? updatedItem : item
  );
  const result = saveItems(updatedItems);
  return { ...result, items: result.success ? updatedItems : currentItems };
}

/**
 * Marks an item as successfully returned and saves to LocalStorage.
 */
export function markItemAsReturned(itemId) {
  const currentItems = getItems();
  const updatedItems = currentItems.map((item) =>
    item.id === itemId ? { ...item, isReturned: true } : item
  );
  const result = saveItems(updatedItems);
  return { ...result, items: result.success ? updatedItems : currentItems };
}

/**
 * Deletes an item by its id and updates LocalStorage.
 */
export function deleteItem(itemId) {
  const currentItems = getItems();
  const updatedItems = currentItems.filter((item) => item.id !== itemId);
  const result = saveItems(updatedItems);
  return { ...result, items: result.success ? updatedItems : currentItems };
}
