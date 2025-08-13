import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { getUser, isAuthenticated, logout as authLogout } from '../utils/auth';

interface User {
    id: number;
    firstName: string;
    lastName: string;
    nickname: string;
    createdAt: string;
    [key: string]: any;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (user: User, token: string) => void;
    logout: () => void;
    refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Verificar autenticación al cargar la aplicación
    useEffect(() => {
        const checkAuth = () => {
            try {
                if (isAuthenticated()) {
                    const savedUser = getUser();
                    if (savedUser) {
                        setUser(savedUser);
                    }
                } else {
                    // Si no está autenticado, limpiar estado
                    setUser(null);
                }
            } catch (error) {
                console.error('Error al verificar autenticación:', error);
                // Si hay error, limpiar datos corruptos
                authLogout();
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    // Función de login
    const login = (userData: User, token: string) => {
        setUser(userData);
        // Los datos ya se guardan en localStorage desde el LoginForm
    };

    // Función de logout mejorada
    const logout = () => {
        // Limpiar localStorage
        authLogout();

        // Limpiar estado del contexto
        setUser(null);

        // Forzar re-renderizado del contexto
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 100);
    };

    // Función para refrescar datos del usuario
    const refreshUser = () => {
        const savedUser = getUser();
        if (savedUser) {
            setUser(savedUser);
        } else {
            setUser(null);
        }
    };

    // Verificar autenticación en tiempo real
    const authStatus = user !== null && isAuthenticated();

    const value: AuthContextType = {
        user,
        isAuthenticated: authStatus,
        isLoading,
        login,
        logout,
        refreshUser
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Hook personalizado para usar el contexto
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }
    return context;
};

// Hook para verificar si el usuario está autenticado
export const useIsAuthenticated = (): boolean => {
    const { isAuthenticated } = useAuth();
    return isAuthenticated;
};

// Hook para obtener el usuario actual
export const useCurrentUser = (): User | null => {
    const { user } = useAuth();
    return user;
}; 