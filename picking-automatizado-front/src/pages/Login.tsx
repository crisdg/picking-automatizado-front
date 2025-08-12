import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    return (
        <div className="flex flex-col items-center justify-center h-screen">

            <LoginForm />
        </div>
    );
};

export default Login;
