import React, { useState, useEffect, forwardRef } from 'react';
import type { Delivery } from '../types';

interface DeliveryFormProps {
    onSubmit: (deliveryNumber: string) => void;
    isLoading?: boolean;
}

const DeliveryForm = forwardRef<HTMLInputElement, DeliveryFormProps>(({ onSubmit, isLoading = false }, ref) => {
    const [deliveryNumber, setDeliveryNumber] = useState('');

    // Auto-focus en el input cuando el componente se monta
    useEffect(() => {
        if (ref && typeof ref === 'object' && ref.current && !isLoading) {
            ref.current.focus();
        }
    }, [isLoading, ref]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (deliveryNumber.trim() && !isLoading) {
            onSubmit(deliveryNumber.trim());
            setDeliveryNumber('');
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="deliveryNumber" className="block text-lg font-medium text-slate-700 mb-2">
                        Número de Entrega
                    </label>
                    <input
                        ref={ref}
                        type="text"
                        id="deliveryNumber"
                        value={deliveryNumber}
                        onChange={(e) => setDeliveryNumber(e.target.value)}
                        placeholder="Ej: 2419546"
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg bg-white"
                        disabled={isLoading}
                        autoFocus
                    />
                </div>

                <button
                    type="submit"
                    disabled={!deliveryNumber.trim() || isLoading}
                    className={`w-full py-3 px-4 rounded-xl font-semibold text-lg transition-all duration-300 ${!deliveryNumber.trim() || isLoading
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105 shadow-lg'
                        }`}
                >
                    {isLoading ? (
                        <div className="flex items-center justify-center space-x-2">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Buscando entrega...</span>
                        </div>
                    ) : (
                        '🔍 Buscar Entrega'
                    )}
                </button>
            </form>

            {isLoading && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl">
                    <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-blue-700 font-medium">Consultando base de datos...</span>
                    </div>
                </div>
            )}
        </div>
    );
});

DeliveryForm.displayName = 'DeliveryForm';

export default DeliveryForm; 