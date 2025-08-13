interface User {
    id: number;
    firstName: string;
    lastName: string;
    nickname: string;
    createdAt: string;
    [key: string]: any;
}

// Obtener el token JWT del localStorage
export const getToken = (): string | null => {
    return localStorage.getItem('token');
};

// Obtener el usuario del localStorage
export const getUser = (): User | null => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
};

// Verificar si el usuario está autenticado
export const isAuthenticated = (): boolean => {
    const token = getToken();
    if (!token) return false;

    // Verificar si el token no ha expirado
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Date.now() / 1000;
        return payload.exp > currentTime;
    } catch (error) {
        return false;
    }
};

// Cerrar sesión
export const logout = (): void => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

// Obtener headers de autorización para peticiones API
export const getAuthHeaders = (): HeadersInit => {
    const token = getToken();
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    };
};

// Función para hacer peticiones autenticadas
export const authenticatedFetch = async (url: string, options: RequestInit = {}) => {
    const headers = getAuthHeaders();

    const response = await fetch(url, {
        ...options,
        headers: {
            ...headers,
            ...options.headers
        }
    });

    // Si el token expiró, hacer logout automáticamente
    if (response.status === 401) {
        logout();
        window.location.href = '/login';
        throw new Error('Sesión expirada');
    }

    return response;
}; 