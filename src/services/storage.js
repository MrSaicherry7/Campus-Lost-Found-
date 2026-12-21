import sampleItems from '../data/sampleItems';

const STORAGE_KEY = 'campus_lost_and_found_items';

/**
 * Returns a numeric timestamp for sorting.
 * Uses exact submission time (createdAt) if available, otherwise falls back to item.date.
 */
function getItemTimestamp(item) {
  if (item.createdAt) {
    const ts = Date.parse(item.createdAt);
    if (!Number.isNaN(ts)) return ts;
  }
  if (item.date) {
    const ts = Date.parse(item.date);
    if (!Number.isNaN(ts)) return ts;
  }
  return 0;
}

/**
 * Sorts items from newest to oldest by submission date and time.
 */
export function sortItemsByNewest(items) {
  return [...items].sort((a, b) => getItemTimestamp(b) - getItemTimestamp(a));
}

/**
 * Safely retrieves all items from localStorage, ordered newest first.
 */
export function getItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleItems));
      return sortItemsByNewest(sampleItems);
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleItems));
      return sortItemsByNewest(sampleItems);
    }

    return sortItemsByNewest(parsed);
  } catch (error) {
    console.error('Failed to read items from localStorage:', error);
    return sortItemsByNewest(sampleItems);
  }
}

/**
 * Saves a new lost or found item with an exact submission timestamp.
 */
export function saveItem(itemData) {
  const existingItems = getItems();

  const newItem = {
    id: `item-${Date.now()}`,
    name: itemData.name.trim(),
    category: itemData.category,
    description: itemData.description.trim(),
    status: itemData.status, // 'lost' or 'found'
    location: itemData.location.trim(),
    date: itemData.date,
    contact: itemData.contact.trim(),
    claimed: false,
    createdAt: new Date().toISOString(),
  };

  const updatedItems = sortItemsByNewest([newItem, ...existingItems]);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedItems));
  } catch (error) {
    console.error('Failed to save item to localStorage:', error);
    throw new Error('Could not save item. Browser storage may be full or disabled.');
  }

  return newItem;
}

/**
 * Finds a single item by its ID. Returns null if not found.
 */
export function getItemById(id) {
  if (!id) return null;
  const items = getItems();
  return items.find((item) => item.id === id) || null;
}

/**
 * Updates fields on an existing item (e.g., marking it as claimed/returned).
 */
export function updateItem(id, updates) {
  const items = getItems();
  let updatedItem = null;

  const nextItems = items.map((item) => {
    if (item.id === id) {
      updatedItem = { ...item, ...updates };
      return updatedItem;
    }
    return item;
  });

  if (!updatedItem) return null;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sortItemsByNewest(nextItems)));
  } catch (error) {
    console.error('Failed to update item in localStorage:', error);
    throw new Error('Could not update item.');
  }

  return updatedItem;
}

/**
 * Resets localStorage back to the initial sample dataset.
 */
export function resetStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleItems));
    return sortItemsByNewest(sampleItems);
  } catch (error) {
    console.error('Failed to reset localStorage:', error);
    return sortItemsByNewest(sampleItems);
  }
}