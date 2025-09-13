import React, { useState, useEffect, useRef } from 'react';
import SweetAlert from '../components/SweetAlert';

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
    status: 'pending' | 'completed' | 'retained' | 'unavailable';
    statusReason?: string;
    statusTimestamp?: Date;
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
    action: 'scan' | 'retain' | 'unavailable';
}

const Picking: React.FC = () => {
    const [currentDelivery, setCurrentDelivery] = useState<Delivery | null>(null);
    const [originalDelivery, setOriginalDelivery] = useState<Delivery | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isScanning, setIsScanning] = useState(false);
    const [scannedCodes, setScannedCodes] = useState<ScannedCode[]>([]);
    const [selectedWorkstation, setSelectedWorkstation] = useState<string>('');
    const [deliveryHistory, setDeliveryHistory] = useState<Delivery[]>([]);
    const [showWorkstationSelector, setShowWorkstationSelector] = useState(true);
    const [scannedInput, setScannedInput] = useState('');
    const [deliveryInput, setDeliveryInput] = useState('');

    // Estados para SweetAlert
    const [showAlert, setShowAlert] = useState(false);
    const [alertConfig, setAlertConfig] = useState({
        title: '',
        message: '',
        type: 'info' as 'success' | 'error' | 'warning' | 'info'
    });

    // Estados para manejo de productos sin stock (ya no se usan, pero se mantienen por compatibilidad)
    const [showStatusSelector, setShowStatusSelector] = useState(false);
    const [pendingStatusItem, setPendingStatusItem] = useState<DeliveryItem | null>(null);
    const [statusInput, setStatusInput] = useState('');

    const deliveryFormRef = useRef<HTMLInputElement>(null);
    const scanInputRef = useRef<HTMLInputElement>(null);
    const statusInputRef = useRef<HTMLInputElement>(null);

    // Lista de puestos de trabajo
    const workstations = [
        'argentina', 'brasil', 'canada', 'chile', 'dinamarca', 'españa',
        'francia', 'grecia', 'honduras', 'irlanda', 'japon', 'oman',
        'portugal', 'rusia', 'suiza', 'turquia', 'ucrania'
    ];

    // Función para mostrar SweetAlert
    const showSweetAlert = (title: string, message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
        setAlertConfig({ title, message, type });
        setShowAlert(true);
    };

    // Función para cerrar SweetAlert
    const closeSweetAlert = () => {
        setShowAlert(false);
    };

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
                        workstation: 'argentina',
                        status: 'pending'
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
                        workstation: 'brasil',
                        status: 'pending'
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
                        workstation: 'argentina',
                        status: 'pending'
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
                        workstation: 'chile',
                        status: 'pending'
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
                        workstation: 'argentina',
                        status: 'pending'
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
                        workstation: 'españa',
                        status: 'pending'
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
                        workstation: 'argentina',
                        status: 'pending'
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
                        workstation: 'brasil',
                        status: 'pending'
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
                        workstation: 'argentina',
                        status: 'pending'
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
                        workstation: 'canada',
                        status: 'pending'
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
                        workstation: 'argentina',
                        status: 'pending'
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
                        workstation: 'francia',
                        status: 'pending'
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
                        workstation: 'argentina',
                        status: 'pending'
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
                        workstation: 'japon',
                        status: 'pending'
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
                        workstation: 'argentina',
                        status: 'pending'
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
                        workstation: 'suiza',
                        status: 'pending'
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
                        workstation: 'argentina',
                        status: 'pending'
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
            showSweetAlert(
                'Puesto de trabajo requerido',
                'Por favor seleccione un puesto de trabajo antes de continuar',
                'warning'
            );
            return;
        }

        const delivery = await searchDelivery(deliveryInput);
        if (delivery) {
            // Guardar la entrega original
            setOriginalDelivery(delivery);

            // Filtrar items por el puesto de trabajo seleccionado
            const filteredItems = delivery.items.filter(item => item.workstation === selectedWorkstation);

            if (filteredItems.length === 0) {
                showSweetAlert(
                    'Sin items asignados',
                    `No hay items asignados al puesto de trabajo "${selectedWorkstation}" para esta entrega`,
                    'warning'
                );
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
            showSweetAlert(
                'Entrega no encontrada',
                'No se encontró la entrega especificada',
                'error'
            );
        }
    };

    // Función para procesar códigos escaneados con estados especiales
    const processScannedCode = (code: string) => {
        if (!currentDelivery) return;



        // Verificar si es un código especial para cambiar estado
        if (code.startsWith('RET_') || code.startsWith('UNA_')) {
            const itemCode = code.startsWith('RET_') ? code.substring(4) : code.substring(4); // Remover prefijo (4 caracteres para ambos)

            // Buscar primero en los productos del puesto actual
            let foundItem = currentDelivery.items.find(item => item.code === itemCode);

            // Si no se encuentra, buscar en la entrega original
            if (!foundItem && originalDelivery) {
                foundItem = originalDelivery.items.find(item => item.code === itemCode);
            }

            if (foundItem) {
                // Aplicar estado directamente sin modal
                const status = code.startsWith('RET_') ? 'retained' : 'unavailable';
                applyItemStatusDirectly(foundItem, status);
                return;
            } else {
                // Buscar en todos los productos de la entrega original para dar mejor feedback
                const allItems = originalDelivery?.items || currentDelivery.items;
                const availableCodes = allItems.map(item => item.code).join(', ');

                showSweetAlert(
                    'Producto no encontrado',
                    `El código ${itemCode} no está asignado al puesto "${selectedWorkstation}".\n\nCódigos disponibles: ${availableCodes}`,
                    'error'
                );
                return;
            }
        }

        // Procesamiento normal de escaneo
        handleCodeScanned(code);
    };

    const handleCodeScanned = (code: string) => {
        if (!currentDelivery) return;

        const foundItem = currentDelivery.items.find(item => item.code === code);
        if (foundItem) {
            // Verificar si el item ya tiene un estado especial
            if (foundItem.status === 'retained' || foundItem.status === 'unavailable') {
                showSweetAlert(
                    'Producto con estado especial',
                    `El producto ${foundItem.description} está marcado como ${foundItem.status === 'retained' ? 'retenido' : 'no disponible'}`,
                    'warning'
                );
                return;
            }

            // Actualizar la cantidad escaneada
            const updatedItems = currentDelivery.items.map(item => {
                if (item.id === foundItem.id) {
                    const newScannedQuantity = item.scannedQuantity + 1;
                    const isCompleted = newScannedQuantity >= item.quantity;
                    return {
                        ...item,
                        scannedQuantity: newScannedQuantity,
                        isCompleted,
                        status: isCompleted ? 'completed' as const : 'pending' as const
                    };
                }
                return item;
            });

            // Verificar si la entrega está completa
            const isDeliveryComplete = updatedItems.every(item =>
                item.status === 'completed' || item.status === 'retained' || item.status === 'unavailable'
            );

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
                item: foundItem,
                action: 'scan'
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
        } else {
            showSweetAlert(
                'Código no válido',
                `El código ${code} no corresponde a ningún producto de esta entrega`,
                'error'
            );
        }
    };

    // Función para aplicar estado especial a un producto
    const applyItemStatus = (status: 'retained' | 'unavailable') => {
        if (!pendingStatusItem || !currentDelivery) return;

        const updatedItems = currentDelivery.items.map(item => {
            if (item.id === pendingStatusItem.id) {
                return {
                    ...item,
                    status,
                    statusReason: statusInput.trim() || undefined,
                    statusTimestamp: new Date(),
                    isCompleted: true // Marcar como completado para efectos de entrega
                };
            }
            return item;
        });

        const updatedDelivery: Delivery = {
            ...currentDelivery,
            items: updatedItems
        };

        setCurrentDelivery(updatedDelivery);

        // También actualizar la entrega original si existe
        if (originalDelivery) {
            const updatedOriginalItems = originalDelivery.items.map(item => {
                if (item.id === pendingStatusItem.id) {
                    return {
                        ...item,
                        status,
                        statusReason: statusInput.trim() || undefined,
                        statusTimestamp: new Date(),
                        isCompleted: true
                    };
                }
                return item;
            });

            const updatedOriginalDelivery: Delivery = {
                ...originalDelivery,
                items: updatedOriginalItems
            };

            setOriginalDelivery(updatedOriginalDelivery);
        }

        // Agregar a la lista de códigos escaneados
        setScannedCodes(prev => [...prev, {
            code: `${status === 'retained' ? 'RET' : 'UNAV'}_${pendingStatusItem.code}`,
            timestamp: new Date(),
            item: pendingStatusItem,
            action: status === 'retained' ? 'retain' : 'unavailable'
        }]);

        // Cerrar selector de estado
        setShowStatusSelector(false);
        setPendingStatusItem(null);
        setStatusInput('');

        // Verificar si la entrega está completa
        const isDeliveryComplete = updatedItems.every(item =>
            item.status === 'completed' || item.status === 'retained' || item.status === 'unavailable'
        );

        if (isDeliveryComplete) {
            const finalDelivery: Delivery = {
                ...updatedDelivery,
                status: 'completed'
            };
            setCurrentDelivery(finalDelivery);

            setTimeout(() => {
                // Agregar al historial
                setDeliveryHistory(prev => [...prev, finalDelivery]);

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

        // Auto-focus en el input de escaneo
        setTimeout(() => {
            if (scanInputRef.current) {
                scanInputRef.current.focus();
            }
        }, 100);
    };

    // Función para aplicar estado directamente sin modal
    const applyItemStatusDirectly = (item: DeliveryItem, status: 'retained' | 'unavailable') => {
        if (!currentDelivery) return;

        const updatedItems = currentDelivery.items.map(deliveryItem => {
            if (deliveryItem.id === item.id) {
                return {
                    ...deliveryItem,
                    status,
                    statusReason: status === 'retained' ? 'Retenido por scanner' : 'No disponible por scanner',
                    statusTimestamp: new Date(),
                    isCompleted: true // Marcar como completado para efectos de entrega
                };
            }
            return deliveryItem;
        });

        const updatedDelivery: Delivery = {
            ...currentDelivery,
            items: updatedItems
        };

        setCurrentDelivery(updatedDelivery);

        // También actualizar la entrega original si existe
        if (originalDelivery) {
            const updatedOriginalItems = originalDelivery.items.map(deliveryItem => {
                if (deliveryItem.id === item.id) {
                    return {
                        ...deliveryItem,
                        status,
                        statusReason: status === 'retained' ? 'Retenido por scanner' : 'No disponible por scanner',
                        statusTimestamp: new Date(),
                        isCompleted: true
                    };
                }
                return deliveryItem;
            });

            const updatedOriginalDelivery: Delivery = {
                ...originalDelivery,
                items: updatedOriginalItems
            };

            setOriginalDelivery(updatedOriginalDelivery);
        }

        // Agregar a la lista de códigos escaneados
        setScannedCodes(prev => [...prev, {
            code: `${status === 'retained' ? 'RET' : 'UNA'}_${item.code}`,
            timestamp: new Date(),
            item: item,
            action: status === 'retained' ? 'retain' : 'unavailable'
        }]);

        // Verificar si la entrega está completa
        const isDeliveryComplete = updatedItems.every(deliveryItem =>
            deliveryItem.status === 'completed' || deliveryItem.status === 'retained' || deliveryItem.status === 'unavailable'
        );

        if (isDeliveryComplete) {
            const finalDelivery: Delivery = {
                ...updatedDelivery,
                status: 'completed'
            };
            setCurrentDelivery(finalDelivery);

            setTimeout(() => {
                // Agregar al historial
                setDeliveryHistory(prev => [...prev, finalDelivery]);

                // Limpiar pantalla y preparar para nueva entrega
                setCurrentDelivery(null);
                setOriginalDelivery(null);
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

        // Auto-focus en el input de escaneo
        setTimeout(() => {
            if (scanInputRef.current) {
                scanInputRef.current.focus();
            }
        }, 100);
    };



    const handleNewDelivery = () => {
        if (currentDelivery) {
            // Agregar al historial si no está completada
            if (currentDelivery.status !== 'completed') {
                setDeliveryHistory(prev => [...prev, currentDelivery]);
            }
        }

        setCurrentDelivery(null);
        setOriginalDelivery(null);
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
            showSweetAlert(
                '¿Detener escaneo?',
                '¿Está seguro de que desea detener el escaneo? Se perderá el progreso actual.',
                'warning'
            );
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
            processScannedCode(value);
            setScannedInput('');
        }
    };

    const handleScanInputKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        // Procesar cuando se presiona Enter
        if (e.key === 'Enter' && scannedInput.trim()) {
            processScannedCode(scannedInput.trim());
            setScannedInput('');
        }
    };



    // Auto-focus en el input de escaneo cuando se inicia el picking
    useEffect(() => {
        if (currentDelivery && isScanning && scanInputRef.current && !showStatusSelector) {
            setTimeout(() => {
                scanInputRef.current?.focus();
            }, 100);
        }
    }, [currentDelivery, isScanning, showStatusSelector]);

    // Mantener el foco en el input después de cada escaneo
    useEffect(() => {
        if (isScanning && scanInputRef.current && !showStatusSelector) {
            scanInputRef.current.focus();
        }
    }, [scannedCodes, isScanning, showStatusSelector]);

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

    // Función para obtener el color del estado
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'bg-green-500';
            case 'retained':
                return 'bg-yellow-500';
            case 'unavailable':
                return 'bg-red-500';
            default:
                return 'bg-slate-300';
        }
    };

    // Función para obtener el icono del estado
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return '✓';
            case 'retained':
                return '⏸️';
            case 'unavailable':
                return '❌';
            default:
                return '∞';
        }
    };

    return (
        <>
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
                                                    <div className={`w-5 h-5 ${getStatusColor(item.status)} rounded-full flex items-center justify-center`}>
                                                        <span className="text-white text-xs">{getStatusIcon(item.status)}</span>
                                                    </div>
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



            {/* SweetAlert */}
            <SweetAlert
                isOpen={showAlert}
                onConfirm={closeSweetAlert}
                title={alertConfig.title}
                message={alertConfig.message}
                type={alertConfig.type}
                confirmText="Aceptar"
            />
        </>
    );
};

export default Picking; 