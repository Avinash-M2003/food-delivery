import { create } from 'zustand';

interface OrganizationState {
  currentOrgId: string | null;
  setCurrentOrgId: (orgId: string | null) => void;
}

export const useOrganizationStore = create<OrganizationState>((set) => ({
  currentOrgId: null,
  setCurrentOrgId: (currentOrgId) => set({ currentOrgId }),
}));
