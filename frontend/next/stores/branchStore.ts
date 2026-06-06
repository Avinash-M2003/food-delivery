import { create } from 'zustand';

interface BranchState {
  currentBranchId: string | null;
  setCurrentBranchId: (branchId: string | null) => void;
}

export const useBranchStore = create<BranchState>((set) => ({
  currentBranchId: null,
  setCurrentBranchId: (currentBranchId) => set({ currentBranchId }),
}));
