import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface User {
    id: number;
    firstName: string;
    lastName: string;
    nickname: string;
    createdAt: string;
    // otros campos que pueda tener el usuario (sin password)
}

interface LoginResponse {
    success?: boolean; // Opcional
    token?: string;
    user?: User;
    message?: string;
    // Campos adicionales que pueda devolver el backend
    [key: string]: any;
}

const LoginForm: React.FC = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nickname: '',
        password: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string>('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Limpiar error cuando el usuario empiece a escribir
        if (error) setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            // Enviar credenciales al endpoint de login
            const response = await fetch('http://localhost:3000/api/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nickname: formData.nickname,
                    password: formData.password
                })
            });

            const result = await response.json();

            // Debug: ver qué está devolviendo el backend
            console.log('Respuesta del backend:', result);
            console.log('Status de respuesta:', response.status);

            // Verificar si la respuesta es exitosa
            if (!response.ok) {
                throw new Error(result.message || `Error ${response.status}: ${response.statusText}`);
            }

            // Verificar si tenemos un token (indicador de login exitoso)
            if (!result.token) {
                throw new Error(result.message || 'No se recibió token de autenticación');
            }

            // Login exitoso - guardar token y usuario en localStorage
            localStorage.setItem('token', result.token);

            // Manejar diferentes estructuras de respuesta del usuario
            const user = result.user || result; // Por si el usuario viene directamente en result
            localStorage.setItem('user', JSON.stringify(user));

            console.log('Usuario guardado:', user);
            console.log('Token guardado:', result.token);

            console.log('Login exitoso:', {
                user: user,
                token: result.token
            });

            // Llamar función de login del contexto
            login(user, result.token);

            // Redirigir a la página principal
            navigate('/');

        } catch (error) {
            console.error('Error en login:', error instanceof Error ? error.message : 'Error de conexión. Intenta nuevamente.');
            setError(error instanceof Error ? error.message : 'Error de conexión. Intenta nuevamente.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-4">
            <div className="w-full max-w-md">
                {/* Logo y título */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <span className="text-3xl text-white">🤖</span>
                    </div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">
                        Bienvenido a Picking Automatizado
                    </h1>
                    <p className="text-slate-600">Inicia sesión para acceder al sistema</p>
                </div>

                {/* Formulario */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Mensaje de error */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                                <div className="flex items-center">
                                    <span className="text-red-500 mr-2">⚠️</span>
                                    <span className="text-sm text-red-700">{error}</span>
                                </div>
                            </div>
                        )}

                        {/* Campo Usuario */}
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-2">
                                Usuario
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span className="text-slate-400">👤</span>
                                </div>
                                <input
                                    type="text"
                                    id="username"
                                    name="nickname"
                                    value={formData.nickname}
                                    onChange={handleInputChange}
                                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-800 placeholder-slate-400"
                                    placeholder="Ingresa tu usuario"
                                    required
                                />
                            </div>
                        </div>

                        {/* Campo Contraseña */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                                Contraseña
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span className="text-slate-400">🔒</span>
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="w-full pl-10 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-800 placeholder-slate-400"
                                    placeholder="Ingresa tu contraseña"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    <span className="text-lg">
                                        {showPassword ? "🙈" : "👁️"}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Botón de envío */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                    Iniciando sesión...
                                </div>
                            ) : (
                                "🚀 Iniciar Sesión"
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;
