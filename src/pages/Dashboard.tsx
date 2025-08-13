import React from 'react';

const Dashboard: React.FC = () => {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                        Dashboard
                    </h1>
                    <p className="text-slate-600 mt-2 text-lg">Monitoreo en tiempo real del sistema de picking</p>
                </div>
                <div className="mt-4 lg:mt-0">
                    <div className="flex items-center space-x-3 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-green-700">Sistema Operativo</span>
                    </div>
                </div>
            </div>

            {/* Estadísticas principales */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                            <span className="text-2xl">📋</span>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-green-600 font-medium">+12%</div>
                            <div className="text-xs text-slate-500">vs mes anterior</div>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-600 mb-1">Total de Tareas</p>
                        <p className="text-3xl font-bold text-slate-800">1,234</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                            <span className="text-2xl">✅</span>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-green-600 font-medium">+8%</div>
                            <div className="text-xs text-slate-500">vs mes anterior</div>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-600 mb-1">Tareas Completadas</p>
                        <p className="text-3xl font-bold text-slate-800">987</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                            <span className="text-2xl">📈</span>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-green-600 font-medium">+2.1%</div>
                            <div className="text-xs text-slate-500">vs mes anterior</div>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-600 mb-1">Eficiencia</p>
                        <p className="text-3xl font-bold text-slate-800">94.2%</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                            <span className="text-2xl">⏱️</span>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-red-600 font-medium">-0.5s</div>
                            <div className="text-xs text-slate-500">vs mes anterior</div>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-600 mb-1">Tiempo Promedio</p>
                        <p className="text-3xl font-bold text-slate-800">2.3s</p>
                    </div>
                </div>
            </div>

            {/* Gráficos y métricas detalladas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                    <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center">
                        <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">📊</span>
                        Actividad Reciente
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <span className="text-sm font-medium text-slate-700">Tarea #1234 completada</span>
                            </div>
                            <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded-full">Hace 2 min</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-200">
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                <span className="text-sm font-medium text-slate-700">Nueva tarea iniciada</span>
                            </div>
                            <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded-full">Hace 5 min</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                <span className="text-sm font-medium text-slate-700">Mantenimiento programado</span>
                            </div>
                            <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded-full">Hace 15 min</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                    <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center">
                        <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">⚙️</span>
                        Estado del Sistema
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <span className="text-sm text-slate-600">Robots Activos</span>
                            <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">12/12</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <span className="text-sm text-slate-600">Batería Promedio</span>
                            <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">87%</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <span className="text-sm text-slate-600">Temperatura</span>
                            <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">24°C</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <span className="text-sm text-slate-600">Uptime</span>
                            <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">99.8%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Acciones rápidas */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200">
                <h3 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center">
                    <span className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mr-3">⚡</span>
                    Acciones Rápidas
                </h3>
                <div className="flex flex-wrap gap-4">
                    <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                        🚀 Iniciar Picking
                    </button>
                    <button className="px-6 py-3 bg-slate-600 text-white font-semibold rounded-xl hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                        📊 Ver Reportes
                    </button>
                    <button className="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                        ⚙️ Configurar Sistema
                    </button>
                    <button className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                        ⏹️ Detener Todo
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard; 