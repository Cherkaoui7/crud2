export interface Item {
  id: number;
  name: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export type Mode = 'online' | 'offline';
