import { create } from 'zustand';

interface SearchState {
  history: string[];
  addTerm: (term: string) => void;
  clearHistory: () => void;
  load: () => void;
}

const STORAGE_KEY = 'emart_search_history';

export const useSearchStore = create<SearchState>((set, get) => ({
  history: [],
  load: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      set({ history: Array.isArray(parsed) ? parsed : [] });
    } catch {
      set({ history: [] });
    }
  },
  addTerm: (term: string) => {
    const t = term.trim();
    if (!t) return;
    const current = get().history;
    const next = [t, ...current.filter((h) => h.toLowerCase() !== t.toLowerCase())].slice(0, 15);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    set({ history: next });
  },
  clearHistory: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ history: [] });
  },
}));

