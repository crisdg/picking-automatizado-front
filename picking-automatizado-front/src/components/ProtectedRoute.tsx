import React from 'react';
import { isAuthenticated, getUser } from '../utils/auth';
import LoginForm from './LoginForm';

interface ProtectedRouteProps {
    children: React.ReactNode;
    onLogin?: (user: any, token: string) => void;
    fallback?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
    children,
    onLogin,
    fallback
}) => {
    const [isLoading, setIsLoading] = React.useState(true);
    const [isAuth, setIsAuth] = React.useState(false);

    React.useEffect(() => {
        // Verificar autenticación al montar el componente
        const checkAuth = () => {
            const authenticated = isAuthenticated();
            setIsAuth(authenticated);
            setIsLoading(false);
        };

        checkAuth();
    }, []);

    // Mostrar loading mientras verifica
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-slate-600">Verificando autenticación...</p>
                </div>
            </div>
        );
    }

    // Si no está autenticado, mostrar login o fallback
    if (!isAuth) {
        if (fallback) {
            return <>{fallback}</>;
        }
        return <LoginForm onLogin={onLogin} />;
    }

    // Si está autenticado, mostrar el contenido protegido
    return <>{children}</>;
};

export default ProtectedRoute; 