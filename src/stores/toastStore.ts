import { create } from 'zustand';

interface ToastState {
  message: string | null;
  show: (msg: string, ms?: number) => void;
  clear: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  message: null,
  show: (msg, ms = 1500) => {
    set({ message: msg });
    setTimeout(() => set({ message: null }), ms);
  },
  clear: () => set({ message: null }),
}));

