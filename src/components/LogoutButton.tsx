import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface LogoutButtonProps {
    onLogout?: () => void;
    variant?: 'button' | 'icon' | 'text';
    className?: string;
    showConfirmation?: boolean;
}

// Componente SweetAlert personalizado
const SweetAlert: React.FC<{
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
}> = ({ isOpen, onConfirm, onCancel, title, message, confirmText = "Sí, cerrar", cancelText = "Cancelar" }) => {
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay de fondo */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                onClick={onCancel}
            >
                {/* Modal */}
                <div
                    className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 scale-100"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Icono de advertencia */}
                    <div className="flex justify-center pt-6 pb-4">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                            <span className="text-3xl">⚠️</span>
                        </div>
                    </div>

                    {/* Título */}
                    <div className="px-6 pb-2">
                        <h3 className="text-xl font-semibold text-slate-800 text-center">
                            {title}
                        </h3>
                    </div>

                    {/* Mensaje */}
                    <div className="px-6 pb-6">
                        <p className="text-slate-600 text-center leading-relaxed">
                            {message}
                        </p>
                    </div>

                    {/* Botones */}
                    <div className="flex border-t border-slate-200">
                        {/* Botón Cancelar */}
                        <button
                            onClick={onCancel}
                            className="flex-1 py-3 px-4 text-slate-600 font-medium hover:bg-slate-50 transition-colors rounded-bl-2xl focus:outline-none focus:ring-2 focus:ring-slate-300"
                        >
                            {cancelText}
                        </button>

                        {/* Separador vertical */}
                        <div className="w-px bg-slate-200"></div>

                        {/* Botón Confirmar */}
                        <button
                            onClick={onConfirm}
                            className="flex-1 py-3 px-4 bg-red-600 text-white font-medium hover:bg-red-700 transition-colors rounded-br-2xl focus:outline-none focus:ring-2 focus:ring-red-300"
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

const LogoutButton: React.FC<LogoutButtonProps> = ({
    onLogout,
    variant = 'button',
    className = '',
    showConfirmation = true
}) => {
    const navigate = useNavigate();
    const { logout: authLogout, user } = useAuth();
    const [showSweetAlert, setShowSweetAlert] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogout = async () => {
        if (showConfirmation && !showSweetAlert) {
            setShowSweetAlert(true);
            return;
        }

        setIsLoading(true);
        setShowSweetAlert(false);

        try {
            // Llamar al callback personalizado si existe
            if (onLogout) {
                onLogout();
            } else {
                // Logout por defecto usando el contexto
                authLogout();
            }

            // Redirigir al login
            navigate('/login', { replace: true });
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setShowSweetAlert(false);
    };

    // Variante de solo icono
    if (variant === 'icon') {
        return (
            <>
                <div className="relative">
                    <button
                        onClick={handleLogout}
                        disabled={isLoading}
                        className={`p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 ${className}`}
                        title="Cerrar sesión"
                    >
                        {isLoading ? (
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-600"></div>
                        ) : (
                            <span className="text-xl">🚪</span>
                        )}
                    </button>
                </div>

                <SweetAlert
                    isOpen={showSweetAlert}
                    onConfirm={handleLogout}
                    onCancel={handleCancel}
                    title="¿Cerrar sesión?"
                    message={`¿Estás seguro de que quieres cerrar sesión?${user ? `\n\nUsuario: ${user.firstName} ${user.lastName}` : ''}`}
                    confirmText="Sí, cerrar"
                    cancelText="Cancelar"
                />
            </>
        );
    }

    // Variante de solo texto
    if (variant === 'text') {
        return (
            <>
                <button
                    onClick={handleLogout}
                    disabled={isLoading}
                    className={`text-red-600 hover:text-red-800 font-medium transition-colors ${className}`}
                >
                    {isLoading ? 'Cerrando...' : 'Cerrar sesión'}
                </button>

                <SweetAlert
                    isOpen={showSweetAlert}
                    onConfirm={handleLogout}
                    onCancel={handleCancel}
                    title="¿Cerrar sesión?"
                    message={`¿Estás seguro de que quieres cerrar sesión?${user ? `\n\nUsuario: ${user.firstName} ${user.lastName}` : ''}`}
                    confirmText="Sí, cerrar"
                    cancelText="Cancelar"
                />
            </>
        );
    }

    // Variante de botón completo (por defecto)
    return (
        <>
            <button
                onClick={handleLogout}
                disabled={isLoading}
                className={`flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold py-2 px-4 rounded-xl hover:from-red-700 hover:to-red-800 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${className}`}
            >
                {isLoading ? (
                    <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Cerrando...</span>
                    </>
                ) : (
                    <>
                        <span>🚪</span>
                        <span>Cerrar Sesión</span>
                    </>
                )}
            </button>

            <SweetAlert
                isOpen={showSweetAlert}
                onConfirm={handleLogout}
                onCancel={handleCancel}
                title="¿Cerrar sesión?"
                message={`¿Estás seguro de que quieres cerrar sesión?${user ? `\n\nUsuario: ${user.firstName} ${user.lastName}` : ''}`}
                confirmText="Sí, cerrar"
                cancelText="Cancelar"
            />
        </>
    );
};

export default LogoutButton; 