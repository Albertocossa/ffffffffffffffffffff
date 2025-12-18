
import React from 'react';
import { Users, UserCheck, UserPlus, TrendingUp } from 'lucide-react';
import { CRMStats } from '../types';

interface DashboardProps {
  stats: CRMStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const cards = [
    { title: 'Total de Clientes', value: stats.totalClients, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Clientes Ativos', value: stats.activeClients, icon: UserCheck, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Prospectos', value: stats.prospects, icon: UserPlus, color: 'text-amber-600', bg: 'bg-amber-100' },
    { title: 'Crescimento', value: `+${stats.recentActivity}`, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className={`${card.bg} p-3 rounded-xl`}>
            <card.icon className={`w-6 h-6 ${card.color}`} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{card.title}</p>
            <p className="text-2xl font-bold text-slate-900">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
