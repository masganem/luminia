import { createContext, useContext, useState, ReactNode } from 'react';
import type { School } from '../data/mockData';

interface UserContextType {
    currentUser: School | null;
    setCurrentUser: (user: School) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

interface UserProviderProps {
    children: ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
    const [currentUser, setCurrentUserState] = useState<School | null>(null);

    const setCurrentUser = (user: School) => {
        setCurrentUserState(user);
    };

    const logout = () => {
        setCurrentUserState(null);
    };

    const isAuthenticated = currentUser !== null;

    return (
        <UserContext.Provider value={{
            currentUser,
            setCurrentUser,
            logout,
            isAuthenticated
        }}>
            {children}
        </UserContext.Provider>
    );
};
