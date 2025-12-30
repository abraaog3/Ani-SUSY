
import React from 'react';
import { Lock } from './icons';

interface LoginPageProps {
    onLogin: (event: React.FormEvent<HTMLFormElement>) => void;
    onBack: () => void;
    loginError: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack, loginError }) => {
    return (
        <div className="min-h-screen bg-[#fcf8e8] flex items-center justify-center p-4 font-lora">
            <div className="bg-white rounded-lg shadow-xl p-10 w-full max-w-md border border-[#e8dfcf] relative overflow-hidden">
                {/* Bordas decorativas */}
                <div className="absolute top-4 left-4 right-4 bottom-4 border border-[#d2bea0] border-opacity-20 pointer-events-none rounded"></div>
                
                <div className="relative z-10">
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 border border-black flex items-center justify-center rounded-full">
                            <Lock className="w-8 h-8 text-black" />
                        </div>
                    </div>
                    
                    <h2 className="text-2xl font-dancing font-bold text-center text-black mb-2">Acesso Restrito</h2>
                    <p className="text-[10px] font-montserrat uppercase tracking-[0.3em] text-gray-400 text-center mb-8">Administração do Evento</p>
                    
                    <form onSubmit={onLogin} className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-montserrat font-bold uppercase tracking-widest text-gray-500 mb-2">Usuário</label>
                            <input
                                type="text"
                                name="username"
                                className="w-full px-4 py-3 bg-[#fcfbf9] border border-[#e8dfcf] rounded focus:border-black focus:outline-none font-lora transition-all text-black"
                                required
                                autoComplete="off"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-montserrat font-bold uppercase tracking-widest text-gray-500 mb-2">Senha</label>
                            <input
                                type="password"
                                name="password"
                                className="w-full px-4 py-3 bg-[#fcfbf9] border border-[#e8dfcf] rounded focus:border-black focus:outline-none font-lora transition-all text-black"
                                required
                            />
                        </div>
                        
                        {loginError && (
                            <div className="text-red-700 text-xs italic text-center animate-pulse font-montserrat uppercase tracking-wider">{loginError}</div>
                        )}
                        
                        <div className="pt-2 space-y-3">
                            <button
                                type="submit"
                                className="w-full bg-black text-white font-montserrat uppercase tracking-[0.3em] py-4 rounded text-[10px] font-bold hover:bg-gray-800 transition shadow-sm"
                            >
                                Entrar
                            </button>
                            <button
                                type="button"
                                onClick={onBack}
                                className="w-full text-gray-400 font-montserrat uppercase tracking-[0.2em] py-2 text-[9px] hover:text-black transition"
                            >
                                Voltar ao Convite
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
