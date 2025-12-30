
import React, { useState, useEffect } from 'react';
import { FormData, UserResponse } from './types';
import { storage } from './storageService';
import { RaceFlags, Check, X, Lock } from './icons';

interface HomePageProps {
    onAdminClick: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onAdminClick }) => {
    // Initializing state with all fields used in the form
    const [formData, setFormData] = useState<FormData>({
        nome: '',
        pessoas: '',
        confirma: '',
        observacao: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [userResponse, setUserResponse] = useState<UserResponse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUserResponse = async () => {
            try {
                const result = await storage.get('user-response', false);
                if (result && result.value) {
                    setUserResponse(JSON.parse(result.value));
                    setSubmitted(true);
                }
            } catch (error) {
                console.log('Nenhuma confirmação anterior encontrada', error);
            } finally {
                setLoading(false);
            }
        };
        loadUserResponse();
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formData.nome || !formData.pessoas || !formData.confirma) {
            alert('Por favor, preencha todos os campos obrigatórios');
            return;
        }

        // Fix: Use a type cast to ensure the spread object satisfies the UserResponse interface
        const responseData: UserResponse = {
            ...formData,
            timestamp: new Date().toISOString()
        } as UserResponse;

        try {
            await storage.set('user-response', JSON.stringify(responseData), false);
            const responseId = `response:${Date.now()}`;
            await storage.set(responseId, JSON.stringify(responseData), true);
            
            setUserResponse(responseData);
            setSubmitted(true);
        } catch (error) {
            console.error('Erro ao salvar confirmação:', error);
            alert('Erro ao salvar sua confirmação. Tente novamente.');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-white text-xl animate-pulse font-semibold">Carregando...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8 px-4 font-montserrat">
            <div className="max-w-md mx-auto">
                <div className="bg-white rounded-t-[120px] rounded-b-3xl shadow-2xl overflow-hidden text-center">
                    <div className="pt-16 pb-12 px-6 sm:px-8">
                        <p className="text-[#a1c2e3] font-semibold tracking-wider text-sm mb-4">CONVITE ESPECIAL PARA:</p>
                        <RaceFlags className="w-28 h-28 mx-auto -mt-2 mb-2" />
                        <h1 className="font-dancing text-7xl text-black -mt-6">Enos</h1>
                        <p className="font-kalam text-3xl text-black mt-2 mb-4">meu primeiro aninho</p>

                        <div className="my-4">
                            <img src="https://i.pinimg.com/originals/c1/e9/67/c1e9673fe2bf08ffb9c2b9e7e2aedaa9.jpg" alt="Carro de corrida" className="w-40 mx-auto" />
                        </div>

                        <div className="space-y-3">
                            <p className="font-lora text-3xl text-blue-800 tracking-tight">5 de novembro de 2025</p>
                             <div className="w-64 h-px bg-gray-200 mx-auto"></div>
                            <p className="font-lora text-2xl text-blue-600">18h</p>
                            <div className="w-24 h-px bg-gray-200 mx-auto"></div>
                            <p className="font-montserrat text-base text-gray-800 tracking-wider font-semibold px-4">Rua 4, Quadra 6, Casa 25, Altos do turu 2, São José de Ribamar</p>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 sm:p-8">
                        {!submitted ? (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-lg text-left">1. Nome completo:</label>
                                    <input type="text" value={formData.nome} onChange={(e) => setFormData({...formData, nome: e.target.value})} className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none text-lg" required />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-3 text-lg text-left">👨‍👩‍👧 2. Quantas pessoas virão?</label>
                                    <div className="space-y-2">
                                        <RadioOption name="pessoas" value="apenas-eu" label="Apenas eu" checked={formData.pessoas === 'apenas-eu'} onChange={(e) => setFormData({...formData, pessoas: e.target.value})} />
                                        <RadioOption name="pessoas" value="2-pessoas" label="2 pessoas" checked={formData.pessoas === '2-pessoas'} onChange={(e) => setFormData({...formData, pessoas: e.target.value})} />
                                        <RadioOption name="pessoas" value="3-pessoas" label="3 pessoas" checked={formData.pessoas === '3-pessoas'} onChange={(e) => setFormData({...formData, pessoas: e.target.value})} />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-3 text-lg text-left">📅 3. Confirma presença?</label>
                                    <div className="space-y-2">
                                        <RadioOption name="confirma" value="sim" label="Sim, confirmo presença!" icon={<Check className="w-5 h-5 text-green-600"/>} checked={formData.confirma === 'sim'} onChange={(e) => setFormData({...formData, confirma: e.target.value})} />
                                        <RadioOption name="confirma" value="nao" label="Não poderei comparecer" icon={<X className="w-5 h-5 text-red-600"/>} checked={formData.confirma === 'nao'} onChange={(e) => setFormData({...formData, confirma: e.target.value})} />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-lg text-left">4. Observação (opcional)</label>
                                    <textarea value={formData.observacao} onChange={(e) => setFormData({...formData, observacao: e.target.value})} className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none text-lg resize-none" rows={3}></textarea>
                                </div>
                                <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 rounded-lg text-xl transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">Confirmar Presença</button>
                            </form>
                        ) : (
                            <ConfirmationScreen userResponse={userResponse} />
                        )}
                    </div>
                </div>

                <div className="text-center mt-6">
                    <button onClick={onAdminClick} className="bg-black bg-opacity-20 hover:bg-opacity-30 text-white text-sm font-semibold flex items-center gap-2 mx-auto px-4 py-2 rounded-full transition">
                        <Lock className="w-4 h-4" /> Acesso Administrativo
                    </button>
                </div>
            </div>
        </div>
    );
};

interface RadioOptionProps {
    name: string;
    value: string;
    label: string;
    checked: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    icon?: React.ReactNode;
}

const RadioOption: React.FC<RadioOptionProps> = ({ name, value, label, checked, onChange, icon }) => {
    return (
        <label className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition ${checked ? 'bg-blue-50 border-blue-400' : 'border-gray-200 hover:bg-gray-100'}`}>
            <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500" required />
            {icon && <span className="ml-3">{icon}</span>}
            <span className="ml-3 text-lg text-gray-800">{label}</span>
        </label>
    );
};


interface ConfirmationScreenProps {
    userResponse: UserResponse | null;
}

const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({ userResponse }) => (
    <div className="text-center py-8">
        <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-blue-800 mb-4 font-lora">Obrigado por confirmar!</h2>
        <p className="text-xl text-gray-700 mb-6 px-4">
            A festa será na Rua 4, Quadra 6, Casa 25, Altos do turu 2, São José de Ribamar, às 18h.
        </p>
        <p className="text-lg text-gray-600 font-kalam">
            Estamos ansiosos para celebrar com você!
        </p>
        
        {userResponse && (
            <div className="mt-8 bg-blue-50 rounded-xl p-6 text-left space-y-2 font-montserrat">
                <h3 className="font-bold text-blue-800 mb-3 text-lg">Sua confirmação:</h3>
                <p><strong>Nome:</strong> {userResponse.nome}</p>
                <p><strong>Pessoas:</strong> {
                    userResponse.pessoas === 'apenas-eu' ? '1 pessoa' :
                    userResponse.pessoas === '2-pessoas' ? '2 pessoas' : '3 pessoas'
                }</p>
                <p><strong>Status:</strong> {
                    userResponse.confirma === 'sim' ? 
                    <span className="text-green-700 font-semibold">✅ Confirmado</span> : 
                    <span className="text-red-700 font-semibold">❌ Não vai comparecer</span>
                }</p>
                {userResponse.observacao && (
                    <p><strong>Observação:</strong> {userResponse.observacao}</p>
                )}
            </div>
        )}
    </div>
);

export default HomePage;
