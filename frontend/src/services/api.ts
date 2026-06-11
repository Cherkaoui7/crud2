import axios from 'axios';
import type { Item, Mode } from '../types';

const api = axios.create({
  baseURL: '/api',
});

export const getItems = async (): Promise<Item[]> => {
  const response = await api.get<Item[]>('/items');
  return response.data;
};

export const createItem = async (data: { name: string; description?: string }): Promise<Item> => {
  const response = await api.post<Item>('/items', data);
  return response.data;
};

export const updateItem = async (id: number, data: Partial<Item>): Promise<Item> => {
  const response = await api.put<Item>(`/items/${id}`, data);
  return response.data;
};

export const deleteItem = async (id: number): Promise<void> => {
  await api.delete(`/items/${id}`);
};

export const getMode = async (): Promise<Mode> => {
  const response = await api.get<{ mode: Mode }>('/mode');
  return response.data.mode;
};

export const setMode = async (mode: Mode): Promise<Mode> => {
  const response = await api.post<{ mode: Mode }>('/mode', { mode });
  return response.data.mode;
};
