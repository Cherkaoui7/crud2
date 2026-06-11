import { useState, useEffect } from 'react';
import type { Item } from '../types';
import { getItems } from '../services/api';
import { ItemCard } from './ItemCard';
import { ItemForm } from './ItemForm';

export const ItemList = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getItems();
      setItems(data);
    } catch (err) {
      setError('Failed to load items. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div>
      <ItemForm onItemCreated={fetchItems} />

      {loading && (
        <div className="text-center py-8 text-gray-500">Loading items...</div>
      )}

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">{error}</div>
      )}

      {!loading && items.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No items yet. Create one above!
        </div>
      )}

      <div className="space-y-4">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} onItemUpdated={fetchItems} />
        ))}
      </div>
    </div>
  );
};
