import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import UserMenu from './UserMenu';

const Navbar: React.FC = () => {
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path;
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo y título */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                                🤖
                            </div>
                            <div className="hidden sm:block">
                                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                    Picking Automatizado
                                </span>
                                <div className="text-xs text-slate-500 -mt-1">Sistema Inteligente</div>
                            </div>
                        </Link>
                    </div>

                    {/* Menú de navegación principal - Siempre horizontal */}
                    <div className="flex items-center space-x-1 lg:space-x-2">
                        <Link
                            to="/"
                            className={`flex items-center space-x-1 px-2 py-2 lg:px-4 lg:py-2 rounded-lg transition-all duration-300 hover:bg-blue-50 hover:scale-105 ${isActive('/') ? 'bg-blue-100 text-blue-700 font-semibold shadow-sm' : 'text-slate-600 hover:text-blue-600'}`}
                        >
                            <span className="text-sm lg:text-lg">🏠</span>
                            <span className="hidden sm:inline text-sm lg:text-base">Inicio</span>
                        </Link>
                        <Link
                            to="/dashboard"
                            className={`flex items-center space-x-1 px-2 py-2 lg:px-4 lg:py-2 rounded-lg transition-all duration-300 hover:bg-blue-50 hover:scale-105 ${isActive('/dashboard') ? 'bg-blue-100 text-blue-700 font-semibold shadow-sm' : 'text-slate-600 hover:text-blue-600'}`}
                        >
                            <span className="text-sm lg:text-lg">📊</span>
                            <span className="hidden sm:inline text-sm lg:text-base">Dashboard</span>
                        </Link>
                        <Link
                            to="/picking"
                            className={`flex items-center space-x-1 px-2 py-2 lg:px-4 lg:py-2 rounded-lg transition-all duration-300 hover:bg-blue-50 hover:scale-105 ${isActive('/picking') ? 'bg-blue-100 text-blue-700 font-semibold shadow-sm' : 'text-slate-600 hover:text-blue-600'}`}
                        >
                            <span className="text-sm lg:text-lg">📦</span>
                            <span className="hidden sm:inline text-sm lg:text-base">Picking</span>
                        </Link>
                    </div>

                    {/* Menú de usuario */}
                    <div className="flex items-center">
                        <UserMenu userName="Operador" userRole="Administrador" />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar; 