import React from 'react';

interface SweetAlertProps {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel?: () => void;
    title: string;
    message: string;
    type?: 'success' | 'error' | 'warning' | 'info';
    confirmText?: string;
    cancelText?: string;
    showCancel?: boolean;
}

const SweetAlert: React.FC<SweetAlertProps> = ({
    isOpen,
    onConfirm,
    onCancel,
    title,
    message,
    type = 'info',
    confirmText = "Aceptar",
    cancelText = "Cancelar",
    showCancel = false
}) => {
    if (!isOpen) return null;

    const getIcon = () => {
        switch (type) {
            case 'success':
                return '✅';
            case 'error':
                return '❌';
            case 'warning':
                return '⚠️';
            case 'info':
            default:
                return 'ℹ️';
        }
    };

    const getIconBgColor = () => {
        switch (type) {
            case 'success':
                return 'bg-green-100';
            case 'error':
                return 'bg-red-100';
            case 'warning':
                return 'bg-yellow-100';
            case 'info':
            default:
                return 'bg-blue-100';
        }
    };

    const getIconColor = () => {
        switch (type) {
            case 'success':
                return 'text-green-600';
            case 'error':
                return 'text-red-600';
            case 'warning':
                return 'text-yellow-600';
            case 'info':
            default:
                return 'text-blue-600';
        }
    };

    const getConfirmButtonColor = () => {
        switch (type) {
            case 'success':
                return 'bg-green-600 hover:bg-green-700';
            case 'error':
                return 'bg-red-600 hover:bg-red-700';
            case 'warning':
                return 'bg-yellow-600 hover:bg-yellow-700';
            case 'info':
            default:
                return 'bg-blue-600 hover:bg-blue-700';
        }
    };

    return (
        <>
            {/* Overlay de fondo */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                onClick={onCancel || onConfirm}
            >
                {/* Modal */}
                <div
                    className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 scale-100"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Icono */}
                    <div className="flex justify-center pt-6 pb-4">
                        <div className={`w-16 h-16 ${getIconBgColor()} rounded-full flex items-center justify-center`}>
                            <span className={`text-3xl ${getIconColor()}`}>{getIcon()}</span>
                        </div>
                    </div>

                    {/* Título */}
                    <div className="px-6 pb-2">
                        <h3 className="text-xl font-semibold text-slate-800 text-center">
                            {title}
                        </h3>
                    </div>

                    {/* Mensaje */}
                    <div className="px-6 pb-6">
                        <p className="text-slate-600 text-center leading-relaxed">
                            {message}
                        </p>
                    </div>

                    {/* Botones */}
                    <div className={`flex border-t border-slate-200 ${showCancel ? '' : 'justify-center'}`}>
                        {showCancel && onCancel ? (
                            <>
                                {/* Botón Cancelar */}
                                <button
                                    onClick={onCancel}
                                    className="flex-1 py-3 px-4 text-slate-600 font-medium hover:bg-slate-50 transition-colors rounded-bl-2xl focus:outline-none focus:ring-2 focus:ring-slate-300"
                                >
                                    {cancelText}
                                </button>

                                {/* Separador vertical */}
                                <div className="w-px bg-slate-200"></div>
                            </>
                        ) : null}

                        {/* Botón Confirmar */}
                        <button
                            onClick={onConfirm}
                            className={`flex-1 py-3 px-4 text-white font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${showCancel ? 'rounded-br-2xl' : 'rounded-b-2xl'} ${getConfirmButtonColor()}`}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SweetAlert;
