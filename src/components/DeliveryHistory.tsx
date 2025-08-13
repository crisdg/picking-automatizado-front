import React from 'react';
import type { Delivery } from '../types';

interface DeliveryHistoryProps {
    deliveries: Delivery[];
    currentDeliveryId?: string;
}

const DeliveryHistory: React.FC<DeliveryHistoryProps> = ({ deliveries, currentDeliveryId }) => {
    if (deliveries.length === 0) {
        return null;
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'in_progress':
                return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'pending':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            default:
                return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'completed':
                return 'Completado';
            case 'in_progress':
                return 'En Progreso';
            case 'pending':
                return 'Pendiente';
            default:
                return 'Desconocido';
        }
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                <span className="w-6 h-6 bg-orange-100 rounded-lg flex items-center justify-center mr-2">📋</span>
                Historial de Entregas
            </h3>

            <div className="space-y-3 max-h-64 overflow-y-auto">
                {deliveries.slice().reverse().map((delivery) => (
                    <div
                        key={delivery.id}
                        className={`p-3 rounded-lg border transition-all duration-200 ${delivery.id === currentDeliveryId
                                ? 'bg-blue-50 border-blue-300 shadow-md'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                    >
                        <div className="flex items-center justify-between mb-2">
                            <div className="font-medium text-sm text-slate-800">
                                {delivery.deliveryNumber}
                            </div>
                            <div className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(delivery.status)}`}>
                                {getStatusText(delivery.status)}
                            </div>
                        </div>

                        <div className="text-xs text-slate-600 mb-2">
                            {delivery.customerInfo.customerName}
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>{delivery.customerInfo.accountNumber}</span>
                            <span>{delivery.createdAt.toLocaleTimeString()}</span>
                        </div>

                        {delivery.id === currentDeliveryId && (
                            <div className="mt-2 pt-2 border-t border-blue-200">
                                <div className="text-xs text-blue-600 font-medium">
                                    ⭐ Entrega Actual
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DeliveryHistory; 