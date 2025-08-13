import React from 'react';
import type { DeliveryItem } from '../types';

interface DeliveryItemsProps {
    items: DeliveryItem[];
    deliveryNumber: string;
}

const DeliveryItems: React.FC<DeliveryItemsProps> = ({ items, deliveryNumber }) => {
    const totalItems = items.length;
    const completedItems = items.filter(item => item.isCompleted).length;
    const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

    return (
        <div className="space-y-3">
            {/* Progreso */}
            <div className="flex items-center justify-between">
                <div className="text-right">
                    <div className="text-sm text-slate-600">Progreso</div>
                    <div className="text-lg font-bold text-blue-600">{completedItems}/{totalItems}</div>
                </div>
            </div>

            {/* Barra de progreso */}
            <div>
                <div className="flex justify-between text-sm text-slate-600 mb-2">
                    <span>Progreso General</span>
                    <span>{progress.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                    <div
                        className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>

            {/* Lista de items - Sin scroll, todos visibles */}
            <div className="grid grid-cols-1 gap-2">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className={`p-3 rounded-lg border transition-all duration-300 ${item.isCompleted
                            ? 'bg-green-50 border-green-200'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-3 h-3 rounded-full ${item.isCompleted ? 'bg-green-500' : 'bg-slate-400'
                                        }`}></div>
                                    <div className="flex-1">
                                        {/* Formato: "C 002 261 folleto c12 0/2" */}
                                        <div className="text-lg font-bold text-slate-800">
                                            {item.location.split('-')[0]} {item.location.split('-')[1]} {item.code} {item.description.toLowerCase()}
                                        </div>
                                        <div className="flex items-center space-x-4 mt-2">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg text-slate-500">🏗️</span>
                                                <span className="text-lg font-bold text-slate-700">{item.level}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg text-slate-500">📍</span>
                                                <span className="text-lg font-bold text-slate-700">{item.location}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm text-slate-600">Cantidad</div>
                                <div className={`text-2xl font-bold ${item.isCompleted ? 'text-green-600' : 'text-slate-800'
                                    }`}>
                                    {item.scannedQuantity}/{item.quantity}
                                </div>
                            </div>
                        </div>

                        {/* Barra de progreso del item */}
                        {item.quantity > 1 && (
                            <div className="mt-3">
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full transition-all duration-300 ${item.isCompleted
                                            ? 'bg-green-500'
                                            : 'bg-blue-500'
                                            }`}
                                        style={{ width: `${(item.scannedQuantity / item.quantity) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {items.length === 0 && (
                <div className="text-center py-8 text-slate-500">
                    <div className="text-4xl mb-2">📭</div>
                    <p>No se encontraron items para esta entrega</p>
                </div>
            )}
        </div>
    );
};

export default DeliveryItems; 