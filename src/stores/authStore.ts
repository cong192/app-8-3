import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Menu {
	id: number;
	code: string;
	name: string;
	permission: string[];
}

interface AuthState {
	menus: Menu[];
	setMenus: (menus: Menu[]) => void;
	logout: () => void;
}

export const useAuthStore = create<AuthState>()(
	persist(
		(set) => ({
			menus: [],
			setMenus: (menus) => set({ menus }),
			logout: () => set({ menus: [] }),
		}),
		{
			name: "auth-store",
		},
	),
);
