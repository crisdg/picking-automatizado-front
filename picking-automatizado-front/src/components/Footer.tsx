import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10"></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h4 className="text-blue-400 font-semibold mb-4 flex items-center">
                            <span className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mr-2">🤖</span>
                            Sistema de Picking
                        </h4>
                        <p className="text-slate-300 leading-relaxed">
                            Control y monitoreo avanzado del sistema automatizado de picking industrial con tecnología de vanguardia.
                        </p>
                    </div>
 
                    <div>
                        <h4 className="text-blue-400 font-semibold mb-4">Enlaces Rápidos</h4>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-slate-300 hover:text-blue-400 transition-colors duration-200 flex items-center group">
                                <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:scale-150 transition-transform"></span>
                                Inicio
                            </Link></li>
                            <li><Link to="/dashboard" className="text-slate-300 hover:text-blue-400 transition-colors duration-200 flex items-center group">
                                <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:scale-150 transition-transform"></span>
                                Dashboard
                            </Link></li>
                            <li><Link to="/picking" className="text-slate-300 hover:text-blue-400 transition-colors duration-200 flex items-center group">
                                <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:scale-150 transition-transform"></span>
                                Picking
                            </Link></li>
                        </ul>
                    </div>
 
                    <div>
                        <h4 className="text-blue-400 font-semibold mb-4">Contacto</h4>
                        <ul className="space-y-3 text-slate-300">
                            <li className="flex items-center space-x-3 hover:text-blue-400 transition-colors duration-200">
                                <span className="w-6 h-6 bg-blue-500/20 rounded-lg flex items-center justify-center text-sm">📧</span>
                                <span>soporte@picking.com</span>
                            </li>
                            <li className="flex items-center space-x-3 hover:text-blue-400 transition-colors duration-200">
                                <span className="w-6 h-6 bg-blue-500/20 rounded-lg flex items-center justify-center text-sm">📞</span>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3 hover:text-blue-400 transition-colors duration-200">
                                <span className="w-6 h-6 bg-blue-500/20 rounded-lg flex items-center justify-center text-sm">🏢</span>
                                <span>Edificio Industrial #123</span>
                            </li>
                        </ul>
                    </div>
 
                    <div>
                        <h4 className="text-blue-400 font-semibold mb-4">Estado del Sistema</h4>
                        <div className="flex items-center space-x-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-green-400 font-medium">Sistema Operativo</span>
                        </div>
                        <div className="mt-3 text-xs text-slate-400">
                            Uptime: 99.8% • Última actualización: hace 2 min
                        </div>
                    </div>
                </div>
 
                <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-slate-400 text-sm">
                        &copy; 2024 Sistema de Picking Automatizado. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center space-x-4 text-slate-400 text-sm">
                        <span>Versión 1.0.0</span>
                        <span>•</span>
                        <span>Desarrollado con ❤️</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer; 