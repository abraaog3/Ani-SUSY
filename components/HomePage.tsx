
import React, { useState, useEffect } from 'react';
import { FormData, UserResponse } from '../types';
import { storage } from '../services/storageService';
import { Mortarboard, Check, X, Lock } from './icons';

interface HomePageProps {
    onAdminClick: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onAdminClick }) => {
    const [formData, setFormData] = useState<FormData>({
        nome: '',
        confirma: '',
        observacao: ''
    });
    const [guestList, setGuestList] = useState<string[]>([]);
    const [submitted, setSubmitted] = useState(false);
    const [userResponse, setUserResponse] = useState<UserResponse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const init = async () => {
            try {
                // Carregar lista oficial de convidados do banco de dados
                const listResult = await storage.get('guest_list', true);
                if (listResult && listResult.value) {
                    setGuestList(JSON.parse(listResult.value));
                }

                // Carregar se o usuário já respondeu anteriormente neste navegador
                const result = await storage.get('user-response', false);
                if (result && result.value) {
                    setUserResponse(JSON.parse(result.value));
                    setSubmitted(true);
                }
            } catch (error) {
                console.error('Erro ao carregar dados:', error);
            } finally {
                setLoading(false);
            }
        };
        init();
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formData.nome || !formData.confirma) {
            alert('Por favor, selecione seu nome e confirme sua presença.');
            return;
        }

        const responseData: UserResponse = {
            ...formData,
            confirma: formData.confirma as 'sim' | 'nao',
            timestamp: new Date().toISOString()
        };

        try {
            // Salva localmente para persistência na sessão do usuário
            await storage.set('user-response', JSON.stringify(responseData), false);
            
            // Salva no banco global usando o nome como identificador
            const responseId = `response:${formData.nome.replace(/\s+/g, '_').toLowerCase()}`;
            await storage.set(responseId, JSON.stringify(responseData), true);
            
            setUserResponse(responseData);
            setSubmitted(true);
        } catch (error) {
            console.error('Erro ao salvar confirmação:', error);
            alert('Erro ao processar sua confirmação. Tente novamente.');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fcf8e8]">
                <div className="text-gray-400 text-xl animate-pulse font-lora italic">Carregando convite...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 px-4 font-lora text-[#333]">
            <div className="invitation-wrapper animate-fade-in">
                
                <img src="https://i.pinimg.com/1200x/82/9c/e6/829ce6c4749c248ec6666534da136ba2.jpg" alt="Floral Top" className="floral-piece floral-top-left" />
                <img src="https://i.pinimg.com/1200x/c4/3a/93/c43a93e43d0a12a1d6a18a04d07d7781.jpg" alt="Floral Bottom" className="floral-piece floral-bottom-right" />
                
                <div className="decorative-arc"></div>

                <div className="content-overlay">
                    <div className="mb-4 pt-4">
                        <Mortarboard className="w-14 h-14 mx-auto text-black opacity-80" />
                    </div>
                    
                    <h2 className="font-dancing text-4xl mb-8 text-black">Convite especial</h2>
                    
                    <div className="space-y-6 max-w-[320px] mx-auto text-lg leading-relaxed text-gray-700 font-light italic">
                        <p>Depois de anos de aprendizado e dedicação, chegou o momento de celebrar a conclusão da minha graduação.</p>
                        <p>Sua presença é fundamental para tornar esta noite inesquecível.</p>
                    </div>

                    <div className="mt-12 space-y-2">
                        <p className="text-[10px] font-montserrat uppercase tracking-[0.3em] text-gray-400 font-semibold">Com muito carinho:</p>
                        <h1 className="font-dancing text-4xl text-black">Dra. Hellen Susy Guimarães</h1>
                    </div>

                    <div className="mt-16 space-y-6 pt-8 border-t border-gray-100 w-full max-w-[300px]">
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] font-montserrat uppercase tracking-widest text-gray-400 font-bold">Data</span>
                            <p className="text-xl font-medium tracking-tight">09 de Janeiro, 2026</p>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] font-montserrat uppercase tracking-widest text-gray-400 font-bold">Local</span>
                            <p className="text-sm font-medium leading-snug">Condomínio Gran Village Boulevard</p>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] font-montserrat uppercase tracking-widest text-gray-400 font-bold">Horário</span>
                            <p className="text-xl font-medium tracking-tight">19:00 horas</p>
                        </div>
                    </div>

                    <div className="mt-16 w-full max-w-[400px] z-30 mb-8">
                        {!submitted ? (
                            <div className="rsvp-card p-10">
                                <form onSubmit={handleSubmit} className="space-y-8 text-left">
                                    <div className="text-center mb-8">
                                        <h3 className="font-dancing text-3xl text-black">Confirmação</h3>
                                        <div className="w-10 h-0.5 bg-[#dcd1be] mx-auto mt-2 opacity-50"></div>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-montserrat font-bold uppercase tracking-[0.2em] text-gray-500">Selecione seu Nome</label>
                                        <select 
                                            value={formData.nome} 
                                            onChange={(e) => setFormData({...formData, nome: e.target.value})} 
                                            className="w-full px-4 py-3 elegant-input text-base font-lora text-black appearance-none cursor-pointer"
                                            required
                                        >
                                            <option value="" disabled>Escolha na lista...</option>
                                            {guestList.sort().map((name, i) => (
                                                <option key={i} value={name}>{name}</option>
                                            ))}
                                            {guestList.length === 0 && <option disabled>Carregando convidados...</option>}
                                        </select>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="block text-[10px] font-montserrat font-bold uppercase tracking-[0.2em] text-gray-500">Você poderá comparecer?</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            <RadioOption 
                                                name="confirma" 
                                                value="sim" 
                                                label="Vou sim!" 
                                                checked={formData.confirma === 'sim'} 
                                                onChange={(e: any) => setFormData({...formData, confirma: e.target.value})} 
                                            />
                                            <RadioOption 
                                                name="confirma" 
                                                value="nao" 
                                                label="Não vou" 
                                                checked={formData.confirma === 'nao'} 
                                                onChange={(e: any) => setFormData({...formData, confirma: e.target.value})} 
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-montserrat font-bold uppercase tracking-[0.2em] text-gray-500">Recado para Hellen (opcional)</label>
                                        <textarea 
                                            value={formData.observacao} 
                                            onChange={(e) => setFormData({...formData, observacao: e.target.value})} 
                                            className="w-full px-4 py-3 elegant-input text-sm italic resize-none text-black" 
                                            rows={3}
                                            placeholder="Sua mensagem..."
                                        ></textarea>
                                    </div>

                                    <button type="submit" className="w-full elegant-btn py-5 font-semibold shadow-sm mt-4">
                                        Enviar Resposta
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="rsvp-card text-center py-12 px-8 animate-fade-in">
                                <div className="w-16 h-16 border border-black flex items-center justify-center mx-auto mb-10">
                                    {userResponse?.confirma === 'sim' ? <Check className="w-8 h-8 text-black" /> : <X className="w-8 h-8 text-black" />}
                                </div>
                                <h2 className="text-4xl font-dancing mb-6 text-black">
                                    {userResponse?.confirma === 'sim' ? 'Confirmado!' : 'Recebido'}
                                </h2>
                                <p className="text-lg italic text-gray-600 mb-10 font-lora leading-relaxed">
                                    Obrigada, <strong>{userResponse?.nome}</strong>. Sua resposta foi registrada com sucesso!
                                </p>
                                <p className="text-[10px] font-montserrat uppercase tracking-[0.7em] text-gray-300 font-light italic">
                                    {userResponse?.confirma === 'sim' ? 'Até breve' : 'Sentiremos sua falta'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="text-center mt-12 mb-10 opacity-30 hover:opacity-100 transition-opacity">
                <button onClick={onAdminClick} className="text-[10px] font-montserrat font-semibold uppercase tracking-[0.5em] text-gray-600 flex items-center gap-2 mx-auto">
                    <Lock className="w-3 h-3" /> Painel de Controle
                </button>
            </div>
        </div>
    );
};

const RadioOption: React.FC<any> = ({ name, value, label, checked, onChange }) => (
    <label className={`flex items-center p-4 rounded-lg border transition-all cursor-pointer ${checked ? 'border-black bg-gray-50' : 'border-gray-100 bg-white hover:border-gray-300'}`}>
        <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="hidden" />
        <div className={`w-3 h-3 rounded-full border border-gray-300 mr-3 flex items-center justify-center ${checked ? 'border-black' : ''}`}>
            {checked && <div className="w-1.5 h-1.5 bg-black rounded-full"></div>}
        </div>
        <span className={`text-[10px] font-montserrat uppercase tracking-[0.1em] ${checked ? 'text-black font-bold' : 'text-gray-400'}`}>{label}</span>
    </label>
);

export default HomePage;
