import React, { useState, useRef, useEffect } from 'react';
import type { DeliveryItem, ScannedCode } from '../types';

interface CodeScannerProps {
    items: DeliveryItem[];
    onCodeScanned: (code: string) => void;
    isActive: boolean;
}

const CodeScanner: React.FC<CodeScannerProps> = ({ items, onCodeScanned, isActive }) => {
    const [scannedCode, setScannedCode] = useState('');
    const [lastScanned, setLastScanned] = useState<ScannedCode | null>(null);
    const [isValidCode, setIsValidCode] = useState<boolean | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isActive && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isActive]);

    const handleCodeSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (scannedCode.trim()) {
            const code = scannedCode.trim();
            const foundItem = items.find(item => item.code === code);

            setIsValidCode(foundItem !== undefined);
            setLastScanned({
                code,
                timestamp: new Date(),
                item: foundItem
            });

            onCodeScanned(code);
            setScannedCode('');

            // Auto-focus después de escanear
            setTimeout(() => {
                if (inputRef.current) {
                    inputRef.current.focus();
                }
            }, 100);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        // Simular comportamiento de escáner: Enter para enviar
        if (e.key === 'Enter') {
            handleCodeSubmit(e);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">📱</span>
                Escáner de Códigos
            </h3>

            <form onSubmit={handleCodeSubmit} className="space-y-4">
                <div>
                    <label htmlFor="codeInput" className="block text-sm font-medium text-slate-700 mb-2">
                        Código del Producto
                    </label>
                    <input
                        ref={inputRef}
                        type="text"
                        id="codeInput"
                        value={scannedCode}
                        onChange={(e) => setScannedCode(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Escanee o ingrese el código del producto"
                        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg ${isValidCode === true ? 'border-green-500 bg-green-50' :
                                isValidCode === false ? 'border-red-500 bg-red-50' :
                                    'border-slate-300'
                            }`}
                        disabled={!isActive}
                        autoFocus
                    />
                    <p className="text-sm text-slate-500 mt-2">
                        Presione Enter o haga clic en "Escanear" para procesar el código
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={!scannedCode.trim() || !isActive}
                    className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
                >
                    <span className="text-xl mr-2">📱</span>
                    Escanear Código
                </button>
            </form>

            {/* Último código escaneado */}
            {lastScanned && (
                <div className={`mt-6 p-4 rounded-xl border ${isValidCode
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                    }`}>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-medium text-slate-800">
                                Código: {lastScanned.code}
                            </div>
                            <div className="text-sm text-slate-600">
                                {lastScanned.timestamp.toLocaleTimeString()}
                            </div>
                        </div>
                        <div className="text-right">
                            {isValidCode ? (
                                <div className="flex items-center text-green-600">
                                    <span className="text-xl mr-1">✅</span>
                                    <span className="text-sm font-medium">Válido</span>
                                </div>
                            ) : (
                                <div className="flex items-center text-red-600">
                                    <span className="text-xl mr-1">❌</span>
                                    <span className="text-sm font-medium">No encontrado</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {lastScanned.item && (
                        <div className="mt-3 p-3 bg-white rounded-lg border">
                            <div className="text-sm font-medium text-slate-800">
                                {lastScanned.item.description}
                            </div>
                            <div className="text-sm text-slate-600">
                                Cantidad: {lastScanned.item.scannedQuantity + 1}/{lastScanned.item.quantity}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Estado del escáner */}
            <div className="mt-4 flex items-center justify-center">
                <div className={`flex items-center space-x-2 px-3 py-2 rounded-full ${isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                    <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-slate-400'
                        }`}></div>
                    <span className="text-sm font-medium">
                        {isActive ? 'Escáner Activo' : 'Escáner Inactivo'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default CodeScanner; 