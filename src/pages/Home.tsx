import React from 'react';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl mb-12">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative px-8 py-16 lg:py-24 text-center">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-8">
                            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
                                <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                                Sistema Operativo
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                                Sistema de Picking
                                <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                                    Automatizado
                                </span>
                            </h1>
                            <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
                                Control y monitoreo avanzado del sistema automatizado de picking industrial.
                                Optimiza tu operación logística con tecnología de vanguardia.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                                🚀 Ir al Dashboard
                            </button>
                            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
                                📦 Iniciar Picking
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-200">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                        🤖
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-4">Automatización Inteligente</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Sistema de picking automatizado con inteligencia artificial para máxima eficiencia y precisión en cada operación.
                    </p>
                    <div className="mt-6 flex items-center text-blue-600 font-medium">
                        <span>Saber más</span>
                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>

                <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-200">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                        📊
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-4">Monitoreo en Tiempo Real</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Dashboard interactivo con métricas y estadísticas en tiempo real del sistema para toma de decisiones informadas.
                    </p>
                    <div className="mt-6 flex items-center text-green-600 font-medium">
                        <span>Ver métricas</span>
                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>

                <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-200">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                        ⚡
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-4">Alta Velocidad</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Procesamiento rápido y eficiente para cumplir con las demandas de producción más exigentes del mercado.
                    </p>
                    <div className="mt-6 flex items-center text-purple-600 font-medium">
                        <span>Ver rendimiento</span>
                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-3xl p-8 mb-16">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-4">Números que Hablan</h2>
                    <p className="text-xl text-slate-600">Resultados que respaldan nuestra tecnología</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="text-center">
                        <div className="text-4xl font-bold text-blue-600 mb-2">99.8%</div>
                        <div className="text-slate-600 font-medium">Uptime</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-green-600 mb-2">2.3s</div>
                        <div className="text-slate-600 font-medium">Tiempo Promedio</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-purple-600 mb-2">94.2%</div>
                        <div className="text-slate-600 font-medium">Eficiencia</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
                        <div className="text-slate-600 font-medium">Operación</div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative">
                    <h2 className="text-4xl font-bold mb-4">¿Listo para Transformar tu Operación?</h2>
                    <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                        Accede al dashboard para monitorear el sistema o inicia una nueva operación de picking automatizado.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
                            📊 Ir al Dashboard
                        </button>
                        <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-indigo-600 transition-all duration-300 transform hover:scale-105">
                            🚀 Iniciar Picking
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home; 