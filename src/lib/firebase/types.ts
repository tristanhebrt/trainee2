import { Timestamp } from 'firebase/firestore';

export interface Package {
  id: string;
  name: string;
  description: string;
  code: string;
  isPublic: boolean;
  createdAt: Timestamp;
  createdBy: string;
  lists: {
    [key: string]: Item[];
  };
  authorizedUsers?: string[];
}

export interface Item {
    id: string;
    name: string;
    description?: string;
    details?: any;
  }

export interface List {
    listName: string;
    listType: 'beer' | 'wine' | 'cocktail' | 'food';
    listCode: string;
    items: Item[];
  }