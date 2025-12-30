
import React, { useState, useEffect } from 'react';
import { UserResponse } from '../types';
import { storage } from '../services/storageService';
import { LogOut, Users, CheckCircle, XCircle, X } from './icons';

interface AdminDashboardProps {
    onLogout: () => void;
    allResponses: UserResponse[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout, allResponses }) => {
    const [view, setView] = useState<'responses' | 'guestlist'>('responses');
    const [guestList, setGuestList] = useState<string[]>([]);
    const [newName, setNewName] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const loadList = async () => {
            const result = await storage.get('guest_list', true);
            if (result && result.value) {
                setGuestList(JSON.parse(result.value));
            }
        };
        loadList();
    }, []);

    const handleAddGuest = async () => {
        if (!newName.trim() || saving) return;
        setSaving(true);
        try {
            const updatedList = [...guestList, newName.trim()];
            setGuestList(updatedList);
            await storage.set('guest_list', JSON.stringify(updatedList), true);
            setNewName('');
        } finally {
            setSaving(false);
        }
    };

    const handleRemoveGuest = async (name: string) => {
        if (saving) return;
        if (!window.confirm(`Remover "${name}" da lista oficial?`)) return;
        
        setSaving(true);
        try {
            const updatedList = guestList.filter(g => g !== name);
            setGuestList(updatedList);
            await storage.set('guest_list', JSON.stringify(updatedList), true);
        } finally {
            setSaving(false);
        }
    };

    const confirmedCount = allResponses.filter(r => r.confirma === 'sim').length;
    const declinedCount = allResponses.filter(r => r.confirma === 'nao').length;

    return (
        <div className="min-h-screen bg-[#fcf8e8] p-4 md:p-8 font-lora">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-lg shadow-xl p-6 md:p-10 mb-6 border border-[#e8dfcf]">
                    
                    <div className="flex flex-wrap justify-between items-center mb-10 gap-4 border-b border-gray-100 pb-6">
                        <div>
                            <h1 className="text-3xl font-dancing text-black">Administração</h1>
                            <p className="text-[10px] font-montserrat uppercase tracking-[0.4em] text-gray-400 font-bold">Dra. Hellen Susy Guimarães</p>
                        </div>
                        <div className="flex gap-4">
                            <button 
                                onClick={() => setView(view === 'responses' ? 'guestlist' : 'responses')}
                                className="px-5 py-2 border border-black text-black font-montserrat text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition font-bold"
                            >
                                {view === 'responses' ? 'Gerenciar Nomes' : 'Ver Respostas'}
                            </button>
                            <button onClick={onLogout} className="flex items-center gap-2 bg-gray-50 border border-gray-200 text-gray-600 px-5 py-2 rounded font-montserrat text-[10px] uppercase tracking-widest hover:border-black hover:text-black transition font-bold">
                                <LogOut className="w-3 h-3" /> Sair
                            </button>
                        </div>
                    </div>

                    {view === 'responses' ? (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12 text-black">
                                <StatCard icon={<Users className="w-6 h-6" />} value={guestList.length} label="Total na Lista" />
                                <StatCard icon={<CheckCircle className="w-6 h-6 text-green-700" />} value={confirmedCount} label="Confirmados" />
                                <StatCard icon={<XCircle className="w-6 h-6 text-red-700" />} value={declinedCount} label="Recusaram" />
                                <StatCard icon={<Users className="w-6 h-6 text-gray-300" />} value={guestList.length - allResponses.length} label="Sem Resposta" />
                            </div>

                            <h2 className="text-xl font-dancing mb-6 border-b border-gray-50 pb-2">Status das Confirmações</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[700px] font-montserrat">
                                    <thead>
                                        <tr className="bg-[#fcfbf9] border-y border-gray-100">
                                            <th className="px-6 py-4 text-left text-[10px] uppercase tracking-widest text-gray-400 font-bold">Convidado</th>
                                            <th className="px-6 py-4 text-left text-[10px] uppercase tracking-widest text-gray-400 font-bold">Presença</th>
                                            <th className="px-6 py-4 text-left text-[10px] uppercase tracking-widest text-gray-400 font-bold">Mensagem Enviada</th>
                                            <th className="px-6 py-4 text-left text-[10px] uppercase tracking-widest text-gray-400 font-bold">Horário</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {allResponses.map((r, i) => (
                                            <tr key={i} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-5 text-sm text-black font-semibold">{r.nome}</td>
                                                <td className="px-6 py-5 text-[10px] uppercase tracking-widest font-bold">
                                                    {r.confirma === 'sim' ? (
                                                        <span className="text-green-700">Confirmado</span>
                                                    ) : (
                                                        <span className="text-red-700">Recusado</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-5 text-xs text-gray-500 italic">
                                                    {r.observacao ? `"${r.observacao}"` : <span className="text-gray-300 font-light">Nenhuma mensagem</span>}
                                                </td>
                                                <td className="px-6 py-5 text-[10px] text-gray-400 font-medium">
                                                    {new Date(r.timestamp).toLocaleString('pt-BR')}
                                                </td>
                                            </tr>
                                        ))}
                                        {allResponses.length === 0 && (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-10 text-center text-gray-400 italic">Ainda não há respostas registradas.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    ) : (
                        <div className="max-w-2xl font-montserrat">
                            <h2 className="text-xl font-dancing mb-4 text-black">Lista Oficial de Convidados</h2>
                            <p className="text-[11px] text-gray-400 mb-8 uppercase tracking-widest">Apenas pessoas cadastradas aqui podem confirmar presença.</p>
                            
                            <div className="flex gap-2 mb-8">
                                <input 
                                    type="text" 
                                    value={newName} 
                                    onChange={(e) => setNewName(e.target.value)}
                                    placeholder="Digite o nome completo..."
                                    disabled={saving}
                                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded text-black text-sm focus:border-black outline-none transition disabled:opacity-50"
                                />
                                <button 
                                    onClick={handleAddGuest} 
                                    disabled={saving || !newName.trim()}
                                    className="bg-black text-white px-8 py-3 rounded text-[10px] uppercase tracking-widest font-bold hover:bg-gray-800 transition disabled:bg-gray-300"
                                >
                                    {saving ? '...' : 'Adicionar'}
                                </button>
                            </div>

                            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                                {guestList.sort().map((name, i) => (
                                    <div key={i} className="flex justify-between items-center p-4 bg-white border border-gray-100 rounded group hover:border-black transition">
                                        <span className="text-sm text-black font-medium">{name}</span>
                                        <button 
                                            onClick={() => handleRemoveGuest(name)} 
                                            className="text-red-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {guestList.length === 0 && (
                                    <p className="text-gray-400 italic font-lora text-center py-10">A lista está vazia. Adicione nomes acima.</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const StatCard: React.FC<any> = ({ icon, value, label }) => (
    <div className="bg-[#fcfbf9] border border-[#e8dfcf] rounded p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
            {icon}
            <span className="text-[9px] font-montserrat uppercase tracking-[0.2em] text-gray-500 font-bold">{label}</span>
        </div>
        <div className="text-3xl font-lora text-black">{value}</div>
    </div>
);

export default AdminDashboard;
