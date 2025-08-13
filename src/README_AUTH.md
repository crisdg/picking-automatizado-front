# 🔐 Sistema de Autenticación - Picking Automatizado

Este documento explica cómo usar el sistema de autenticación completo implementado en la aplicación.

## 📁 Estructura de Archivos

```
src/
├── components/
│   ├── LoginForm.tsx          # Formulario de login
│   ├── LogoutButton.tsx       # Botón de logout con confirmación
│   └── ProtectedRoute.tsx     # Componente para proteger rutas
├── contexts/
│   └── AuthContext.tsx        # Contexto global de autenticación
├── utils/
│   ├── auth.ts               # Utilidades de autenticación
│   └── api.ts                # Interceptor de API con autenticación
└── App.tsx                   # Aplicación principal con providers
```

## 🚀 Características Implementadas

### ✅ **1. Protección de Rutas**
- Verificación automática de autenticación
- Redirección automática al login
- Loading states durante verificación

### ✅ **2. Interceptor de API**
- Headers de autorización automáticos
- Manejo de tokens expirados
- Logout automático en errores 401

### ✅ **3. Componente de Logout**
- Confirmación antes de cerrar sesión
- Múltiples variantes (botón, icono, texto)
- Estados de loading

### ✅ **4. Persistencia de Sesión**
- Verificación de tokens JWT
- Recuperación automática de sesión
- Manejo de datos corruptos

## 🎯 **Cómo Usar**

### **1. Configurar la Aplicación Principal**

```typescript
// App.tsx
import { AuthProvider } from './contexts/AuthContext';

const App = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
};
```

### **2. Proteger Rutas**

```typescript
import ProtectedRoute from './components/ProtectedRoute';

// Proteger una página completa
<ProtectedRoute>
    <Dashboard />
</ProtectedRoute>

// Con callback personalizado
<ProtectedRoute onLogin={handleLogin}>
    <Dashboard />
</ProtectedRoute>
```

### **3. Usar el Contexto de Autenticación**

```typescript
import { useAuth, useCurrentUser, useIsAuthenticated } from './contexts/AuthContext';

const MyComponent = () => {
    const { user, isAuthenticated, login, logout } = useAuth();
    const currentUser = useCurrentUser();
    const isAuth = useIsAuthenticated();

    // Tu lógica aquí
};
```

### **4. Hacer Peticiones Autenticadas**

```typescript
import { api, authAPI, usersAPI } from './utils/api';

// Usar el interceptor directamente
const data = await api.get('/users');

// Usar funciones de conveniencia
const profile = await authAPI.getProfile();
const users = await usersAPI.getAll();
```

### **5. Agregar Botón de Logout**

```typescript
import LogoutButton from './components/LogoutButton';

// Botón completo con confirmación
<LogoutButton onLogout={handleLogout} />

// Solo icono
<LogoutButton variant="icon" />

// Solo texto
<LogoutButton variant="text" />

// Sin confirmación
<LogoutButton showConfirmation={false} />
```

## 🔧 **Funciones Disponibles**

### **Utils de Autenticación (`auth.ts`)**

```typescript
// Obtener token
const token = getToken();

// Obtener usuario
const user = getUser();

// Verificar autenticación
const isAuth = isAuthenticated();

// Cerrar sesión
logout();

// Headers de autorización
const headers = getAuthHeaders();

// Fetch autenticado
const response = await authenticatedFetch('/api/users');
```

### **Contexto de Autenticación**

```typescript
const {
    user,           // Usuario actual
    isAuthenticated, // Estado de autenticación
    isLoading,      // Estado de carga
    login,          // Función de login
    logout,         // Función de logout
    refreshUser     // Refrescar datos del usuario
} = useAuth();
```

### **Interceptor de API**

```typescript
// Métodos disponibles
await api.get('/endpoint');
await api.post('/endpoint', data);
await api.put('/endpoint', data);
await api.delete('/endpoint');
await api.patch('/endpoint', data);

// APIs específicas
await authAPI.login(credentials);
await authAPI.logout();
await authAPI.getProfile();
await usersAPI.getAll();
```

## 🛡️ **Seguridad**

### **Verificación de Tokens**
- Validación automática de expiración
- Logout automático en tokens expirados
- Limpieza de datos corruptos

### **Headers de Autorización**
- Inclusión automática de Bearer token
- Manejo de errores 401
- Redirección automática al login

### **Persistencia Segura**
- Almacenamiento en localStorage
- Verificación de integridad
- Limpieza automática en errores

## 🎨 **Personalización**

### **Estilos del LoginForm**
El componente usa Tailwind CSS y puede personalizarse modificando las clases.

### **Variantes del LogoutButton**
- `button`: Botón completo con confirmación
- `icon`: Solo icono
- `text`: Solo texto

### **Configuración del API Interceptor**
Modificar `API_BASE_URL` en `api.ts` para cambiar la URL base.

## 🐛 **Solución de Problemas**

### **Token Expirado**
- Se maneja automáticamente
- Logout y redirección al login
- Mensaje de "Sesión expirada"

### **Error de Conexión**
- Manejo de errores en peticiones
- Mensajes de error descriptivos
- Estados de loading apropiados

### **Datos Corruptos**
- Limpieza automática en errores
- Verificación de integridad
- Recuperación de estado

## 📝 **Ejemplo Completo**

```typescript
// Componente que usa todo el sistema
import React from 'react';
import { useAuth } from './contexts/AuthContext';
import { api } from './utils/api';
import LogoutButton from './components/LogoutButton';

const UserProfile = () => {
    const { user, logout } = useAuth();
    const [profile, setProfile] = React.useState(null);

    React.useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await api.get('/users/profile');
                setProfile(data);
            } catch (error) {
                console.error('Error al cargar perfil:', error);
            }
        };

        fetchProfile();
    }, []);

    return (
        <div>
            <h1>Perfil de {user?.firstName}</h1>
            <LogoutButton onLogout={logout} />
            {/* Resto del contenido */}
        </div>
    );
};
```

¡El sistema está listo para usar! 🎉 