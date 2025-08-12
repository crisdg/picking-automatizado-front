import React from 'react';

interface CardProps {
    children: React.ReactNode;
    title?: string;
    className?: string;
    headerActions?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
    children,
    title,
    className = '',
    headerActions,
}) => {
    return (
        <div className={`card ${className}`}>
            {(title || headerActions) && (
                <div className="card-header">
                    {title && <h3 className="card-title">{title}</h3>}
                    {headerActions && (
                        <div className="card-actions">
                            {headerActions}
                        </div>
                    )}
                </div>
            )}
            <div className="card-body">
                {children}
            </div>
        </div>
    );
};

export default Card; 