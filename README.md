# Sistema de Picking Automatizado - Frontend

Este es el frontend del Sistema de Picking Automatizado desarrollado con React, TypeScript y Vite.

## 🚀 Características

- **React 18** con TypeScript
- **React Router** para navegación
- **Vite** como bundler y dev server
- **CSS Modules** para estilos modulares
- **Arquitectura escalable** con separación de responsabilidades

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Button.tsx      # Componente de botón
│   ├── Card.tsx        # Componente de tarjeta
│   └── index.ts        # Exportaciones de componentes
├── layouts/            # Componentes de layout
│   ├── MainLayout.tsx  # Layout principal con navegación
│   └── index.ts        # Exportaciones de layouts
├── pages/              # Páginas de la aplicación
│   ├── Home.tsx        # Página de inicio
│   ├── Dashboard.tsx   # Página del dashboard
│   ├── Picking.tsx     # Página del sistema de picking
│   └── index.ts        # Exportaciones de páginas
├── routes/             # Configuración de rutas
│   ├── AppRoutes.tsx   # Configuración principal de rutas
│   └── index.ts        # Exportaciones de rutas
├── styles/             # Archivos de estilos
│   ├── layout.css      # Estilos de layout
│   └── components.css  # Estilos de componentes
├── types/              # Definiciones de tipos TypeScript
│   └── index.ts        # Tipos de la aplicación
├── assets/             # Recursos estáticos
├── App.tsx             # Componente principal
├── main.tsx            # Punto de entrada
└── index.css           # Estilos globales
```

## 🛠️ Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd picking-automatizado-front
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Construir para producción**
   ```bash
   npm run build
   ```

## 📋 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 🎨 Componentes

### Button
Componente de botón reutilizable con diferentes variantes y tamaños.

```tsx
import { Button } from './components';

<Button variant="primary" size="medium" onClick={handleClick}>
  Click me
</Button>
```

### Card
Componente de tarjeta para mostrar contenido organizado.

```tsx
import { Card } from './components';

<Card title="Mi Tarjeta" headerActions={<Button>Acción</Button>}>
  Contenido de la tarjeta
</Card>
```

## 🗂️ Páginas

### Home
Página principal con información de bienvenida al sistema.

### Dashboard
Página que muestra estadísticas y estado del sistema de picking.

### Picking
Página principal para controlar el sistema de picking automatizado.

## 🛣️ Rutas

- `/` - Página de inicio
- `/dashboard` - Dashboard del sistema
- `/picking` - Control del sistema de picking

## 📝 Tipos TypeScript

El proyecto incluye definiciones de tipos para:

- **PickingStatus** - Estado del sistema de picking
- **PickingTask** - Tareas de picking
- **DashboardStats** - Estadísticas del dashboard
- **User** - Información de usuario
- **ApiResponse** - Respuestas de API

## 🎯 Próximos Pasos

- [ ] Implementar autenticación de usuarios
- [ ] Conectar con API backend
- [ ] Agregar más funcionalidades de picking
- [ ] Implementar notificaciones en tiempo real
- [ ] Agregar tests unitarios
- [ ] Optimizar rendimiento

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.
