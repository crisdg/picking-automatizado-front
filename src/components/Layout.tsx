import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LogoutButton from './LogoutButton';

const Layout: React.FC = () => {
    const { user } = useAuth();
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path;
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header con navegación */}
            <header className="bg-white shadow-sm border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo y título */}
                        <div className="flex items-center space-x-8">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white text-sm font-bold">🤖</span>
                                </div>
                                <h1 className="text-xl font-semibold text-slate-800">
                                    Picking Automatizado
                                </h1>
                            </div>

                            {/* Navegación */}
                            <nav className="hidden md:flex space-x-1">
                                <Link
                                    to="/dashboard"
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/dashboard')
                                            ? 'bg-blue-100 text-blue-700'
                                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                        }`}
                                >
                                    📊 Dashboard
                                </Link>
                                <Link
                                    to="/picking"
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/picking')
                                            ? 'bg-blue-100 text-blue-700'
                                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                        }`}
                                >
                                    🚀 Picking
                                </Link>
                            </nav>
                        </div>

                        {/* Información del usuario y logout */}
                        <div className="flex items-center space-x-4">
                            {/* Información del usuario */}
                            <div className="hidden sm:flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm font-medium">
                                        {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                                    </span>
                                </div>
                                <div className="text-sm">
                                    <div className="text-slate-900 font-medium">
                                        {user?.firstName} {user?.lastName}
                                    </div>
                                    <div className="text-slate-500 text-xs">
                                        {user?.nickname}
                                    </div>
                                </div>
                            </div>

                            {/* Botón de logout */}
                            <LogoutButton
                                variant="icon"
                                showConfirmation={true}
                            />
                        </div>
                    </div>

                    {/* Navegación móvil */}
                    <div className="md:hidden py-4 border-t border-slate-200">
                        <nav className="flex space-x-1">
                            <Link
                                to="/dashboard"
                                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium text-center transition-colors ${isActive('/dashboard')
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                    }`}
                            >
                                📊 Dashboard
                            </Link>
                            <Link
                                to="/picking"
                                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium text-center transition-colors ${isActive('/picking')
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                    }`}
                            >
                                🚀 Picking
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Contenido principal */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout; 