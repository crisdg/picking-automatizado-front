import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const useAuthError = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleAuthError = (error: Error) => {
        if (error.message.includes('Sesión expirada') || error.message.includes('401')) {
            // Hacer logout y redirigir
            logout();
            navigate('/login', { replace: true });
        }
    };

    return { handleAuthError };
}; 