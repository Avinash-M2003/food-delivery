import { create } from 'zustand';

interface SessionState {
  deviceToken: string | null;
  setDeviceToken: (deviceToken: string | null) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  deviceToken: null,
  setDeviceToken: (deviceToken) => set({ deviceToken }),
}));
