import React, { useState, useRef, useEffect } from 'react';

interface UserMenuProps {
    userName: string;
    userRole: string;
}

const UserMenu: React.FC<UserMenuProps> = ({ userName, userRole }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handleLogout = () => {
        // Aquí se implementará la lógica de logout
        console.log('Logout clicked');
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={menuRef}>
            <button
                className="flex items-center space-x-2 px-2 py-2 lg:px-4 lg:py-2 rounded-lg hover:bg-slate-100 transition-all duration-300 group"
                onClick={toggleMenu}
            >
                <div className="w-6 h-6 lg:w-8 lg:h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs lg:text-sm font-semibold shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    👤
                </div>
                <div className="hidden sm:block text-left">
                    <div className="text-xs lg:text-sm font-semibold text-slate-700">{userName}</div>
                    <div className="text-xs text-slate-500">{userRole}</div>
                </div>
                <svg
                    className={`w-3 h-3 lg:w-4 lg:h-4 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-72 lg:w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 lg:p-6">
                        <div className="flex items-center space-x-3 lg:space-x-4">
                            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white/20 rounded-full flex items-center justify-center text-lg lg:text-xl backdrop-blur-sm">
                                👤
                            </div>
                            <div>
                                <div className="text-white font-semibold text-base lg:text-lg">{userName}</div>
                                <div className="text-blue-100 text-xs lg:text-sm">{userRole}</div>
                            </div>
                        </div>
                    </div>

                    <div className="py-2">
                        <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 transition-all duration-200 group">
                            <span className="w-6 h-6 lg:w-8 lg:h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-200 transition-colors text-sm">⚙️</span>
                            <span className="font-medium text-sm lg:text-base">Configuración</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 transition-all duration-200 group">
                            <span className="w-6 h-6 lg:w-8 lg:h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600 group-hover:bg-green-200 transition-colors text-sm">👤</span>
                            <span className="font-medium text-sm lg:text-base">Perfil</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 transition-all duration-200 group">
                            <span className="w-6 h-6 lg:w-8 lg:h-8 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600 group-hover:bg-yellow-200 transition-colors text-sm">🔔</span>
                            <span className="font-medium text-sm lg:text-base">Notificaciones</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 transition-all duration-200 group">
                            <span className="w-6 h-6 lg:w-8 lg:h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 group-hover:bg-purple-200 transition-colors text-sm">❓</span>
                            <span className="font-medium text-sm lg:text-base">Ayuda</span>
                        </button>
                    </div>

                    <div className="border-t border-slate-200">
                        <button
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-red-600 hover:bg-red-50 transition-all duration-200 group"
                            onClick={handleLogout}
                        >
                            <span className="w-6 h-6 lg:w-8 lg:h-8 bg-red-100 rounded-lg flex items-center justify-center text-red-600 group-hover:bg-red-200 transition-colors text-sm">🚪</span>
                            <span className="font-medium text-sm lg:text-base">Cerrar Sesión</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserMenu; 