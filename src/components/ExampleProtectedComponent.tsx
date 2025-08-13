import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useAuthError } from '../hooks/useAuthError';

const ExampleProtectedComponent: React.FC = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const { handleAuthError } = useAuthError();

    const fetchProtectedData = async () => {
        setLoading(true);
        try {
            const result = await api.get('/users/profile');
            setData(result);
        } catch (error) {
            console.error('Error fetching data:', error);
            handleAuthError(error as Error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProtectedData();
    }, []);

    if (loading) {
        return <div>Cargando datos protegidos...</div>;
    }

    return (
        <div>
            <h2>Datos Protegidos</h2>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
    );
};

export default ExampleProtectedComponent; 