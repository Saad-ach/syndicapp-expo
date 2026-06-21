import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  nom: string;
  email: string;
  role: 'RESIDENT' | 'ADMIN_SYNDIC';
  appartement?: string;
}

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  isInitializing: boolean;
  login: (email: string, password: string, role: 'RESIDENT' | 'ADMIN_SYNDIC') => Promise<void>;
  register: (data: { nom: string; email: string; password: string; role: 'RESIDENT' | 'ADMIN_SYNDIC'; appartement?: string }) => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoading: false,
  isInitializing: true,

  login: async (email, password, role) => {
    set({ isLoading: true });
    try {
      await new Promise(r => setTimeout(r, 800));
      const user: User = {
        id: '1',
        nom: email.split('@')[0],
        email,
        role,
        appartement: 'Appt. 3B — Résidence Atlas',
      };
      await AsyncStorage.setItem('user', JSON.stringify(user));
      set({ user, isLoading: false });
    } catch {
      set({ isLoading: false });
      throw new Error('Connexion impossible');
    }
  },

  register: async (data) => {
    set({ isLoading: true });
    try {
      await new Promise(r => setTimeout(r, 800));
      const user: User = {
        id: '1',
        nom: data.nom,
        email: data.email,
        role: data.role,
        appartement: data.appartement,
      };
      await AsyncStorage.setItem('user', JSON.stringify(user));
      set({ user, isLoading: false });
    } catch {
      set({ isLoading: false });
      throw new Error('Inscription impossible');
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem('user');
    set({ user: null });
  },

  loadUser: async () => {
    try {
      const raw = await AsyncStorage.getItem('user');
      if (raw) set({ user: JSON.parse(raw) });
    } finally {
      set({ isInitializing: false });
    }
  },
}));
