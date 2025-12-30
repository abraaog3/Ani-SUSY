
import React, { useState, useEffect, useCallback } from 'react';
import { Page, UserResponse } from './types';
import { storage } from './services/storageService';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import AdminDashboard from './components/AdminDashboard';

// Credenciais fornecidas pelo usuário
const DEFAULT_ADMIN_USER = "SACS";
const DEFAULT_ADMIN_PASS = "sacs12345";

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [isAdmin, setIsAdmin] = useState<boolean>(false);
    const [allResponses, setAllResponses] = useState<UserResponse[]>([]);
    const [loginError, setLoginError] = useState<string>('');

    const loadAllResponses = useCallback(async () => {
        try {
            const result = await storage.list('response:', true);
            if (result && result.keys) {
                const responses: UserResponse[] = [];
                for (const key of result.keys) {
                    try {
                        const responseResult = await storage.get(key, true);
                        if (responseResult && responseResult.value) {
                            responses.push(JSON.parse(responseResult.value));
                        }
                    } catch (error) {
                        console.error('Erro ao carregar resposta individual:', error);
                    }
                }
                setAllResponses(responses);
            }
        } catch (error) {
            console.error('Erro ao carregar todas as respostas:', error);
        }
    }, []);

    useEffect(() => {
        if (isAdmin) {
            loadAllResponses();
        }
    }, [isAdmin, loadAllResponses]);

    const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const target = e.target as typeof e.target & {
            username: { value: string };
            password: { value: string };
        };
        const username = target.username.value;
        const password = target.password.value;
        
        // Verifica as credenciais fornecidas
        if (username === DEFAULT_ADMIN_USER && password === DEFAULT_ADMIN_PASS) {
            setIsAdmin(true);
            setCurrentPage('admin');
            setLoginError('');
        } else {
            setLoginError('Usuário ou senha incorretos. Verifique os dados fornecidos.');
        }
    };

    const handleLogout = () => {
        setIsAdmin(false);
        setAllResponses([]);
        setCurrentPage('home');
    };

    const renderPage = () => {
        if (currentPage === 'login') {
            return <LoginPage onLogin={handleLogin} onBack={() => setCurrentPage('home')} loginError={loginError} />;
        }
        if (currentPage === 'admin' && isAdmin) {
            return <AdminDashboard onLogout={handleLogout} allResponses={allResponses} />;
        }
        return <HomePage onAdminClick={() => setCurrentPage('login')} />;
    };

    return <div className="font-sans">{renderPage()}</div>;
};

export default App;
