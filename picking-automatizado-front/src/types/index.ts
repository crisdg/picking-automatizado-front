// Route types
export interface RouteConfig {
    path: string;
    name: string;
    component: React.ComponentType;
}

// Picking system types
export interface PickingStatus {
    isRunning: boolean;
    isPaused: boolean;
    currentTask?: string;
    progress: number;
    elapsedTime: string;
}

export interface PickingTask {
    id: string;
    status: 'pending' | 'in_progress' | 'completed' | 'paused';
    startTime?: Date;
    endTime?: Date;
    progress: number;
}

// Dashboard types
export interface DashboardStats {
    totalItems: number;
    efficiency: number;
    averageSpeed: string;
    errors: number;
}

// User types
export interface User {
    id: string;
    name: string;
    role: string;
    email: string;
    avatar?: string;
}

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

// Nuevos tipos para el sistema de picking
export interface Delivery {
    id: string;
    deliveryNumber: string;
    status: 'pending' | 'in_progress' | 'completed';
    createdAt: Date;
    customerInfo: CustomerInfo;
    items: DeliveryItem[];
}

export interface CustomerInfo {
    accountNumber: string;
    customerName: string;
    deliveryZone: string;
}

export interface DeliveryItem {
    id: string;
    code: string;
    description: string;
    quantity: number;
    scannedQuantity: number;
    isCompleted: boolean;
    level: string;
    location: string;
    workstation: string;
}

export interface ScannedCode {
    code: string;
    timestamp: Date;
    item?: DeliveryItem;
} 