import { create } from 'zustand';

interface WishlistItem {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface WishlistStore {
  items: WishlistItem[];
  addItem: (item: WishlistItem) => void;
  removeItem: (id: number) => void;
  isInWishlist: (id: number) => boolean;
  getTotalItems: () => number;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: [],
  
  addItem: (item) => {
    set((state) => {
      const exists = state.items.find((i) => i.id === item.id);
      if (exists) {
        return state;
      }
      return { items: [...state.items, item] };
    });
  },
  
  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },
  
  isInWishlist: (id) => {
    return get().items.some((item) => item.id === id);
  },
  
  getTotalItems: () => {
    return get().items.length;
  },
}));