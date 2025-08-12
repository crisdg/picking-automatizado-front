import React, { useState, useEffect, useRef } from 'react';

interface DeliveryItem {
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

interface CustomerInfo {
    accountNumber: string;
    customerName: string;
    deliveryZone: string;
}

interface Delivery {
    id: string;
    deliveryNumber: string;
    status: 'pending' | 'in_progress' | 'completed';
    createdAt: Date;
    customerInfo: CustomerInfo;
    items: DeliveryItem[];
}

interface ScannedCode {
    code: string;
    timestamp: Date;
    item: DeliveryItem;
}

const Picking: React.FC = () => {
    const [currentDelivery, setCurrentDelivery] = useState<Delivery | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isScanning, setIsScanning] = useState(false);
    const [scannedCodes, setScannedCodes] = useState<ScannedCode[]>([]);
    const [selectedWorkstation, setSelectedWorkstation] = useState<string>('');
    const [deliveryHistory, setDeliveryHistory] = useState<Delivery[]>([]);
    const [showWorkstationSelector, setShowWorkstationSelector] = useState(true);
    const [scannedInput, setScannedInput] = useState('');
    const [deliveryInput, setDeliveryInput] = useState('');

    const deliveryFormRef = useRef<HTMLInputElement>(null);
    const scanInputRef = useRef<HTMLInputElement>(null);

    // Lista de puestos de trabajo
    const workstations = [
        'argentina', 'brasil', 'canada', 'chile', 'dinamarca', 'españa',
        'francia', 'grecia', 'honduras', 'irlanda', 'japon', 'oman',
        'portugal', 'rusia', 'suiza', 'turquia', 'ucrania'
    ];

    // Función para simular la búsqueda de entrega en la base de datos
    const searchDelivery = async (deliveryNumber: string): Promise<Delivery | null> => {
        setIsLoading(true);

        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Datos de ejemplo basados en la orden de pedido real
        const mockDeliveries: Record<string, Delivery> = {
            '2419546': {
                id: '1',
                deliveryNumber: '2419546',
                status: 'pending',
                createdAt: new Date(),
                customerInfo: {
                    accountNumber: 'C/10-2025',
                    customerName: 'RODRIGUEZ CECILIA ROSSANA',
                    deliveryZone: 'Zona: 130 (05A)'
                },
                items: [
                    {
                        id: '1',
                        code: '261',
                        description: 'FOLLETO CAMP. 12',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'C-008',
                        workstation: 'argentina'
                    },
                    {
                        id: '2',
                        code: '261',
                        description: 'FOLLETO CAMP. 12',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'C-008',
                        workstation: 'brasil'
                    },
                    {
                        id: '3',
                        code: '900061',
                        description: 'PR. PAGO EN CONFERENCIA N1 (CC) (N)',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'A-011',
                        workstation: 'argentina'
                    },
                    {
                        id: '4',
                        code: '406524',
                        description: 'HERMETICO MANDALA AREIA 1000 ML S/E',
                        quantity: 2,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'C-008',
                        workstation: 'chile'
                    },
                    {
                        id: '5',
                        code: '406525',
                        description: 'SAHUMERIO P SANTO Y RUDA PROTECCION',
                        quantity: 2,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'B-005',
                        workstation: 'argentina'
                    },
                    {
                        id: '6',
                        code: '406526',
                        description: 'RECIPIENTE PARA SUAVIZANTE 2L',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'A-006',
                        workstation: 'españa'
                    },
                    {
                        id: '7',
                        code: '406527',
                        description: 'SEMILLAS FLORES GERMIN RAYITO DE SOL',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'J-007',
                        workstation: 'argentina'
                    }
                ]
            },
            '1013044327': {
                id: '2',
                deliveryNumber: '1013044327',
                status: 'pending',
                createdAt: new Date(),
                customerInfo: {
                    accountNumber: 'Z00130 341 (265)',
                    customerName: 'NVO SLO AMER04-B RECIC',
                    deliveryZone: 'Zona: 130 (05A)'
                },
                items: [
                    {
                        id: '8',
                        code: '406528',
                        description: 'RUBOR EN CREMA CASUAL 3 GRAPEY',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'M-007',
                        workstation: 'brasil'
                    },
                    {
                        id: '9',
                        code: '406529',
                        description: 'ASADERA CUADRADA 22,5CM COBRE',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'A-013',
                        workstation: 'argentina'
                    },
                    {
                        id: '10',
                        code: '406530',
                        description: 'TAMIZADOR STAR CUISINE CANDY',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'C-005',
                        workstation: 'canada'
                    },
                    {
                        id: '11',
                        code: '406531',
                        description: 'AMP.C/ESTUCHE EAU DE TOILETTE HIT BOY',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'C-008',
                        workstation: 'argentina'
                    },
                    {
                        id: '12',
                        code: '406532',
                        description: 'PASHMINA CORINA BORDO',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'K-014',
                        workstation: 'francia'
                    },
                    {
                        id: '13',
                        code: '406533',
                        description: 'SEMILLAS DE FLORES COPETE ENANO',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'M-005',
                        workstation: 'argentina'
                    },
                    {
                        id: '14',
                        code: '406534',
                        description: 'PALO DE AMASAR POLI',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'C-006',
                        workstation: 'japon'
                    },
                    {
                        id: '15',
                        code: '406535',
                        description: 'NUEVOS CLIENTES C12-2025',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'C-001',
                        workstation: 'argentina'
                    },
                    {
                        id: '16',
                        code: '406536',
                        description: 'DERMATOLOGY SERUM CORPORAL HIDRATANTE',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'C-003',
                        workstation: 'suiza'
                    },
                    {
                        id: '17',
                        code: '406537',
                        description: 'VELA SIETE CHACRAS',
                        quantity: 1,
                        scannedQuantity: 0,
                        isCompleted: false,
                        level: 'Nivel 1',
                        location: 'M-003',
                        workstation: 'argentina'
                    }
                ]
            }
        };

        setIsLoading(false);
        return mockDeliveries[deliveryNumber] || null;
    };

    const handleDeliverySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedWorkstation) {
            alert('Por favor seleccione un puesto de trabajo antes de continuar');
            return;
        }

        const delivery = await searchDelivery(deliveryInput);
        if (delivery) {
            // Filtrar items por el puesto de trabajo seleccionado
            const filteredItems = delivery.items.filter(item => item.workstation === selectedWorkstation);

            if (filteredItems.length === 0) {
                alert(`No hay items asignados al puesto de trabajo "${selectedWorkstation}" para esta entrega`);
                return;
            }

            const filteredDelivery = {
                ...delivery,
                items: filteredItems
            };

            setCurrentDelivery(filteredDelivery);
            setIsScanning(true);
            setShowWorkstationSelector(false);
        } else {
            alert('No se encontró la entrega especificada');
        }
    };

    const handleCodeScanned = (code: string) => {
        if (!currentDelivery) return;

        const foundItem = currentDelivery.items.find(item => item.code === code);
        if (foundItem) {
            // Actualizar la cantidad escaneada
            const updatedItems = currentDelivery.items.map(item => {
                if (item.id === foundItem.id) {
                    const newScannedQuantity = item.scannedQuantity + 1;
                    return {
                        ...item,
                        scannedQuantity: newScannedQuantity,
                        isCompleted: newScannedQuantity >= item.quantity
                    };
                }
                return item;
            });

            // Verificar si la entrega está completa
            const isDeliveryComplete = updatedItems.every(item => item.isCompleted);

            const updatedDelivery: Delivery = {
                ...currentDelivery,
                items: updatedItems,
                status: isDeliveryComplete ? 'completed' : 'in_progress'
            };

            setCurrentDelivery(updatedDelivery);

            // Agregar a la lista de códigos escaneados
            setScannedCodes(prev => [...prev, {
                code,
                timestamp: new Date(),
                item: foundItem
            }]);

            // Si la entrega está completa, agregar al historial y limpiar pantalla
            if (isDeliveryComplete) {
                setTimeout(() => {
                    // Agregar al historial
                    setDeliveryHistory(prev => [...prev, updatedDelivery]);

                    // Limpiar pantalla y preparar para nueva entrega
                    setCurrentDelivery(null);
                    setIsScanning(false);
                    setScannedCodes([]);

                    // Auto-focus en el formulario de nueva entrega
                    setTimeout(() => {
                        if (deliveryFormRef.current) {
                            deliveryFormRef.current.focus();
                        }
                    }, 100);
                }, 1000);
            }
        }
    };

    const handleNewDelivery = () => {
        if (currentDelivery) {
            // Agregar al historial si no está completada
            if (currentDelivery.status !== 'completed') {
                setDeliveryHistory(prev => [...prev, currentDelivery]);
            }
        }

        setCurrentDelivery(null);
        setIsScanning(false);
        setScannedCodes([]);

        // Auto-focus en el formulario
        setTimeout(() => {
            if (deliveryFormRef.current) {
                deliveryFormRef.current.focus();
            }
        }, 100);
    };

    const handlePauseScanning = () => {
        setIsScanning(!isScanning);
    };

    const handleStopScanning = () => {
        if (currentDelivery && currentDelivery.status === 'in_progress') {
            if (confirm('¿Está seguro de que desea detener el escaneo? Se perderá el progreso actual.')) {
                handleNewDelivery();
            }
        } else {
            handleNewDelivery();
        }
    };

    const handleWorkstationSelect = (workstation: string) => {
        setSelectedWorkstation(workstation);
        setShowWorkstationSelector(false);

        // Auto-focus en el formulario de entrega
        setTimeout(() => {
            if (deliveryFormRef.current) {
                deliveryFormRef.current.focus();
            }
        }, 100);
    };

    const handleScanInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setScannedInput(value);

        // Si se ingresa un código válido (más de 3 caracteres), procesarlo
        if (value.length >= 3) {
            handleCodeScanned(value);
            setScannedInput('');
        }
    };

    const handleScanInputKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        // Procesar cuando se presiona Enter
        if (e.key === 'Enter' && scannedInput.trim()) {
            handleCodeScanned(scannedInput.trim());
            setScannedInput('');
        }
    };

    // Auto-focus en el input de escaneo cuando se inicia el picking
    useEffect(() => {
        if (currentDelivery && isScanning && scanInputRef.current) {
            setTimeout(() => {
                scanInputRef.current?.focus();
            }, 100);
        }
    }, [currentDelivery, isScanning]);

    // Mantener el foco en el input después de cada escaneo
    useEffect(() => {
        if (isScanning && scanInputRef.current) {
            scanInputRef.current.focus();
        }
    }, [scannedCodes, isScanning]);

    const getFlagEmoji = (workstation: string): string => {
        const flags: Record<string, string> = {
            'argentina': '🇦🇷',
            'brasil': '🇧🇷',
            'canada': '🇨🇦',
            'chile': '🇨🇱',
            'dinamarca': '🇩🇰',
            'españa': '🇪🇸',
            'francia': '🇫🇷',
            'grecia': '🇬🇷',
            'honduras': '🇭🇳',
            'irlanda': '🇮🇪',
            'japon': '🇯🇵',
            'oman': '🇴🇲',
            'portugal': '🇵🇹',
            'rusia': '🇷🇺',
            'suiza': '🇨🇭',
            'turquia': '🇹🇷',
            'ucrania': '🇺🇦'
        };
        return flags[workstation] || '🏭';
    };

    return (
        <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Contenido principal */}
            <div className="h-full p-4">
                {showWorkstationSelector ? (
                    /* Selector de puesto de trabajo inicial */
                    <div className="max-w-4xl mx-auto h-full flex flex-col justify-center">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold text-slate-800 mb-2">
                                Seleccionar Puesto de Trabajo
                            </h2>
                            <p className="text-slate-600">Seleccione su puesto para comenzar el picking</p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {workstations.map((workstation) => (
                                <button
                                    key={workstation}
                                    onClick={() => handleWorkstationSelect(workstation)}
                                    className="p-6 rounded-xl border-2 border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 text-center group"
                                >
                                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                                        {getFlagEmoji(workstation)}
                                    </div>
                                    <div className="font-medium text-slate-800 capitalize">
                                        {workstation}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : !currentDelivery ? (
                    /* Formulario de nueva entrega - 20% de pantalla */
                    <div className="h-full flex flex-col justify-center items-center">
                        <div className="w-1/5 min-w-[300px]">
                            <div className="text-center mb-6">
                                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                                    Nueva Entrega
                                </h2>
                                <p className="text-slate-600">Ingrese el número de entrega para comenzar</p>
                            </div>

                            <form onSubmit={handleDeliverySubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Número de Entrega
                                    </label>
                                    <input
                                        type="text"
                                        value={deliveryInput}
                                        onChange={(e) => setDeliveryInput(e.target.value)}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white text-slate-800 placeholder-slate-400"
                                        placeholder="Ej: 2419546"
                                        required
                                        ref={deliveryFormRef}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 disabled:opacity-50"
                                >
                                    {isLoading ? 'Buscando...' : 'Buscar Entrega'}
                                </button>
                            </form>
                        </div>
                    </div>
                ) : (
                    /* Pantalla de picking activa - Como la imagen de ejemplo */
                    <div className="h-full flex flex-col bg-white rounded-xl shadow-lg">
                        {/* Header - Compacto */}
                        <div className="p-3 border-b border-slate-200">
                            <div className="text-center">
                                <h1 className="text-lg font-bold text-slate-800 mb-1">
                                    Pedido: {currentDelivery.customerInfo.accountNumber}
                                </h1>
                                <p className="text-sm text-slate-600 mb-1">
                                    Puesto: {getFlagEmoji(selectedWorkstation)} {selectedWorkstation.toUpperCase()}
                                </p>
                                <p className="text-sm text-slate-600">
                                    Último escaneado: {scannedCodes.length > 0 ? scannedCodes[scannedCodes.length - 1].code : 'Ninguno'}
                                </p>
                            </div>
                        </div>

                        {/* Input centrado - Compacto */}
                        <div className="p-3 bg-slate-50">
                            <div className="max-w-sm mx-auto">
                                <input
                                    type="text"
                                    placeholder="Escanear código de barras..."
                                    className="w-full px-4 py-2 text-lg text-center border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white font-mono"
                                    autoFocus
                                    value={scannedInput}
                                    onChange={handleScanInputChange}
                                    onKeyPress={handleScanInputKeyPress}
                                    ref={scanInputRef}
                                />
                            </div>
                        </div>

                        {/* Tabla de items - Máximo espacio */}
                        <div className="flex-1 p-3 overflow-hidden">
                            <div className="h-full flex flex-col">
                                {/* Encabezados de tabla - Compactos */}
                                <div className="grid grid-cols-5 gap-3 p-2 bg-slate-100 rounded-t-lg font-semibold text-slate-700 text-sm">
                                    <div className="text-center">Estado</div>
                                    <div>Código</div>
                                    <div>Descripción</div>
                                    <div>Ubicación</div>
                                    <div>Cant.</div>
                                </div>

                                {/* Lista de items - Sin scroll, todos visibles */}
                                <div className="flex-1">
                                    {currentDelivery.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="grid grid-cols-5 gap-3 p-2 border-b border-slate-200 hover:bg-slate-50 transition-colors text-sm"
                                        >
                                            {/* Estado */}
                                            <div className="flex items-center justify-center">
                                                {item.isCompleted ? (
                                                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                                        <span className="text-white text-xs">✓</span>
                                                    </div>
                                                ) : (
                                                    <div className="w-5 h-5 bg-slate-300 rounded-full flex items-center justify-center">
                                                        <span className="text-slate-600 text-xs">∞</span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Código de barras */}
                                            <div className="font-mono text-slate-800 text-sm">
                                                {item.code}
                                            </div>

                                            {/* Descripción */}
                                            <div className="text-slate-700 text-sm truncate">
                                                {item.description}
                                            </div>

                                            {/* Ubicación */}
                                            <div className="font-mono text-slate-800 text-sm">
                                                {item.location}
                                            </div>

                                            {/* Cantidad */}
                                            <div className="text-center font-semibold text-slate-800 text-sm">
                                                {item.scannedQuantity}/{item.quantity}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Botón Picking finalizado - Compacto */}
                        <div className="p-3 border-t border-slate-200">
                            <div className="flex justify-center">
                                <button
                                    onClick={handleNewDelivery}
                                    className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 text-sm shadow-lg"
                                >
                                    Picking finalizado
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Picking; 