import { getToken, logout, isAuthenticated } from './auth';

// Configuración base de la API
const API_BASE_URL = 'http://localhost:3000/api';

// Interceptor para peticiones HTTP
class ApiInterceptor {
    private baseURL: string;

    constructor(baseURL: string) {
        this.baseURL = baseURL;
    }

    // Método privado para obtener headers
    private getHeaders(): HeadersInit {
        const token = getToken();
        return {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        };
    }

    // Método privado para manejar respuestas
    private async handleResponse(response: Response): Promise<any> {
        // Si el token expiró, hacer logout
        if (response.status === 401) {
            logout();
            // La redirección se maneja desde los componentes que usan este interceptor
            throw new Error('Sesión expirada. Por favor, inicia sesión nuevamente.');
        }

        // Si hay error en el servidor
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`);
        }

        // Intentar parsear JSON, si falla devolver texto
        try {
            return await response.json();
        } catch {
            return await response.text();
        }
    }

    // Método GET
    async get(endpoint: string, options: RequestInit = {}): Promise<any> {
        const url = `${this.baseURL}${endpoint}`;

        const response = await fetch(url, {
            method: 'GET',
            headers: this.getHeaders(),
            ...options
        });

        return this.handleResponse(response);
    }

    // Método POST
    async post(endpoint: string, data: any = {}, options: RequestInit = {}): Promise<any> {
        const url = `${this.baseURL}${endpoint}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(data),
            ...options
        });

        return this.handleResponse(response);
    }

    // Método PUT
    async put(endpoint: string, data: any = {}, options: RequestInit = {}): Promise<any> {
        const url = `${this.baseURL}${endpoint}`;

        const response = await fetch(url, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(data),
            ...options
        });

        return this.handleResponse(response);
    }

    // Método DELETE
    async delete(endpoint: string, options: RequestInit = {}): Promise<any> {
        const url = `${this.baseURL}${endpoint}`;

        const response = await fetch(url, {
            method: 'DELETE',
            headers: this.getHeaders(),
            ...options
        });

        return this.handleResponse(response);
    }

    // Método PATCH
    async patch(endpoint: string, data: any = {}, options: RequestInit = {}): Promise<any> {
        const url = `${this.baseURL}${endpoint}`;

        const response = await fetch(url, {
            method: 'PATCH',
            headers: this.getHeaders(),
            body: JSON.stringify(data),
            ...options
        });

        return this.handleResponse(response);
    }
}

// Instancia global del interceptor
export const api = new ApiInterceptor(API_BASE_URL);

// Funciones de conveniencia para endpoints específicos
export const authAPI = {
    login: (credentials: { nickname: string; password: string }) =>
        api.post('/users/login', credentials),

    logout: () =>
        api.post('/users/logout'),

    refreshToken: () =>
        api.post('/users/refresh-token'),

    getProfile: () =>
        api.get('/users/profile')
};

export const usersAPI = {
    getAll: () =>
        api.get('/users'),

    getById: (id: number) =>
        api.get(`/users/${id}`),

    create: (userData: any) =>
        api.post('/users', userData),

    update: (id: number, userData: any) =>
        api.put(`/users/${id}`, userData),

    delete: (id: number) =>
        api.delete(`/users/${id}`)
};

// Hook personalizado para usar la API
export const useApi = () => {
    return {
        api,
        authAPI,
        usersAPI
    };
}; 