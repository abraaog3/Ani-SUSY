
import React from 'react';
import { Lock } from './icons';

interface LoginPageProps {
    onLogin: (event: React.FormEvent<HTMLFormElement>) => void;
    onBack: () => void;
    loginError: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack, loginError }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
                <div className="flex justify-center mb-6">
                    <Lock className="w-16 h-16 text-blue-500" />
                </div>
                <h2 className="text-2xl font-bold text-center text-blue-800 mb-6">Painel Administrativo</h2>
                <form onSubmit={onLogin} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 mb-2">Usuário</label>
                        <input
                            type="text"
                            name="username"
                            className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-2">Senha</label>
                        <input
                            type="password"
                            name="password"
                            className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none"
                            required
                        />
                    </div>
                    {loginError && (
                        <div className="text-red-500 text-sm text-center">{loginError}</div>
                    )}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
                    >
                        Entrar
                    </button>
                    <button
                        type="button"
                        onClick={onBack}
                        className="w-full bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-3 rounded-lg transition"
                    >
                        Voltar
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;