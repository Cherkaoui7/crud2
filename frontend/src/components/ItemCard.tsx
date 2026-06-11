import type { Item } from '../types';
import { deleteItem, updateItem } from '../services/api';
import { useState } from 'react';

interface ItemCardProps {
  item: Item;
  onItemUpdated: () => void;
}

export const ItemCard = ({ item, onItemUpdated }: ItemCardProps) => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(item.name);
  const [description, setDescription] = useState(item.description || '');
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    setLoading(true);
    try {
      await deleteItem(item.id);
      onItemUpdated();
    } catch (error) {
      console.error('Failed to delete item:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      await updateItem(item.id, { completed: !item.completed });
      onItemUpdated();
    } catch (error) {
      console.error('Failed to update item:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateItem(item.id, { name: name.trim(), description: description.trim() || null });
      setEditing(false);
      onItemUpdated();
    } catch (error) {
      console.error('Failed to update item:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`bg-white p-4 rounded-lg shadow-md border-l-4 ${item.completed ? 'border-green-500' : 'border-blue-500'}`}>
      {editing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={loading}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
            >
              Save
            </button>
            <button
              onClick={() => { setEditing(false); setName(item.name); setDescription(item.description || ''); }}
              className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className={`font-medium ${item.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                {item.name}
              </h3>
              {item.description && (
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              )}
              <p className="text-xs text-gray-400 mt-2">
                {new Date(item.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleToggleComplete}
              disabled={loading}
              className={`px-3 py-1 rounded text-sm ${
                item.completed
                  ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {item.completed ? 'Undo' : 'Complete'}
            </button>
            <button
              onClick={() => setEditing(true)}
              disabled={loading}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};
