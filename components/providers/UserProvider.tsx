'use client';

import { createContext, useContext } from 'react';
import type { UserDTO } from '@/types/user';

const UserContext = createContext<UserDTO | null>(null);

interface UserProviderProps {
	user: UserDTO;
	children: React.ReactNode;
}

export function UserProvider({ user, children }: UserProviderProps) {
	return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}

export function useUser() {
	const user = useContext(UserContext);
	if (!user) {
		throw new Error('useUser must be used within UserProvider');
	}
	return user;
}
