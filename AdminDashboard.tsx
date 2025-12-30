
import React from 'react';
import { UserResponse } from './types';
import { LogOut, Users, CheckCircle, XCircle, Check, X } from './icons';

interface AdminDashboardProps {
    onLogout: () => void;
    allResponses: UserResponse[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout, allResponses }) => {
    const getTotalPessoas = () => {
        return allResponses
            .filter(r => r.confirma === 'sim')
            .reduce((total, r) => {
                // Fix: Access 'pessoas' which is now defined in the updated UserResponse interface
                if (r.pessoas === 'apenas-eu') return total + 1;
                if (r.pessoas === '2-pessoas') return total + 2;
                if (r.pessoas === '3-pessoas') return total + 3;
                return total;
            }, 0);
    };

    const getConfirmados = () => allResponses.filter(r => r.confirma === 'sim').length;
    const getNaoConfirmados = () => allResponses.filter(r => r.confirma === 'nao').length;

    const sortedResponses = [...allResponses].sort((a, b) => a.nome.localeCompare(b.nome));

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-6">
                    <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                        <h1 className="text-3xl font-bold text-blue-800">Painel Administrativo</h1>
                        <button onClick={onLogout} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
                            <LogOut className="w-4 h-4" /> Sair
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <StatCard icon={<Users className="w-8 h-8 text-blue-600" />} value={allResponses.length} label="Total de Respostas" color="blue" />
                        <StatCard icon={<CheckCircle className="w-8 h-8 text-green-600" />} value={getConfirmados()} label="Confirmados" color="green" />
                        <StatCard icon={<XCircle className="w-8 h-8 text-red-600" />} value={getNaoConfirmados()} label="Não Confirmados" color="red" />
                        <StatCard icon={<Users className="w-8 h-8 text-purple-600" />} value={getTotalPessoas()} label="Total de Pessoas" color="purple" />
                    </div>

                    <h2 className="text-2xl font-bold text-blue-800 mb-4">Lista de Confirmações</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                            <thead>
                                <tr className="bg-blue-100">
                                    <th className="px-4 py-3 text-left text-blue-800 font-semibold rounded-tl-lg">Nome</th>
                                    <th className="px-4 py-3 text-left text-blue-800 font-semibold">Pessoas</th>
                                    <th className="px-4 py-3 text-left text-blue-800 font-semibold">Status</th>
                                    <th className="px-4 py-3 text-left text-blue-800 font-semibold rounded-tr-lg">Observação</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedResponses.map((response, index) => (
                                    <tr key={index} className="border-b border-gray-200 hover:bg-blue-50">
                                        <td className="px-4 py-3 font-medium">{response.nome}</td>
                                        <td className="px-4 py-3">{response.pessoas === 'apenas-eu' ? '1 pessoa' : response.pessoas === '2-pessoas' ? '2 pessoas' : '3 pessoas'}</td>
                                        <td className="px-4 py-3">
                                            {response.confirma === 'sim' ? (
                                                <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"><Check className="w-4 h-4" /> Confirmado</span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium"><X className="w-4 h-4" /> Não vai</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-gray-600">{response.observacao || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {allResponses.length === 0 && (
                            <div className="text-center py-8 text-gray-500">Nenhuma confirmação ainda</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

interface StatCardProps {
    icon: React.ReactNode;
    value: number | string;
    label: string;
    color: 'blue' | 'green' | 'red' | 'purple';
}

const StatCard: React.FC<StatCardProps> = ({ icon, value, label, color }) => {
    const colors = {
        blue: 'bg-blue-100 text-blue-800',
        green: 'bg-green-100 text-green-800',
        red: 'bg-red-100 text-red-800',
        purple: 'bg-purple-100 text-purple-800'
    };
    const labelColors = {
        blue: 'text-blue-600',
        green: 'text-green-600',
        red: 'text-red-600',
        purple: 'text-purple-600'
    }

    return (
        <div className={`${colors[color]} rounded-xl p-6 text-center`}>
            <div className="flex justify-center mb-2">{icon}</div>
            <div className="text-3xl font-bold">{value}</div>
            <div className={`text-sm ${labelColors[color]}`}>{label}</div>
        </div>
    );
};

export default AdminDashboard;
