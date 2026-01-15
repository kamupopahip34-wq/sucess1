
import React from 'react';
import { useApp } from '../../state/store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TaskStatus, RequestStatus } from '../../types';

const Dashboard: React.FC = () => {
  const { users, tasks, proofs, withdrawals, settings } = useApp();

  const totalUsers = users.length;
  const activeTasks = tasks.filter(t => t.status === TaskStatus.PUBLISHED).length;
  const pendingProofs = proofs.filter(p => p.status === RequestStatus.PENDING).length;
  const pendingWithdrawals = withdrawals.filter(w => w.status === RequestStatus.PENDING).length;
  
  const totalEarnings = users.reduce((acc, u) => acc + u.stats.totalEarnings, 0);
  const totalPayouts = users.reduce((acc, u) => acc + u.stats.totalWithdrawals, 0);

  const chartData = [
    { name: 'Users', value: totalUsers },
    { name: 'Tasks', value: tasks.length },
    { name: 'Proofs', value: proofs.length },
    { name: 'Payouts', value: withdrawals.length },
  ];

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Admin Overview</h1>
          <p className="text-slate-500">Real-time statistics for RewardTask Pro</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase font-bold text-slate-400">Global Currency</p>
          <p className="text-xl font-bold text-blue-600">{settings.currency} ({settings.currencySymbol})</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: totalUsers, icon: 'fa-users', color: 'bg-blue-500' },
          { label: 'Pending Proofs', value: pendingProofs, icon: 'fa-clock', color: 'bg-orange-500' },
          { label: 'Active Tasks', value: activeTasks, icon: 'fa-rocket', color: 'bg-green-500' },
          { label: 'Withdrawal Req.', value: pendingWithdrawals, icon: 'fa-hand-holding-dollar', color: 'bg-purple-500' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
            <div className={`${stat.color} p-4 rounded-lg text-white`}>
              <i className={`fas ${stat.icon} text-xl w-6 text-center`}></i>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Earnings vs Payouts</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[{ name: 'Finance', earnings: totalEarnings, payouts: totalPayouts }]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="earnings" fill="#10b981" name={`Total Earnings (${settings.currencySymbol})`} />
                <Bar dataKey="payouts" fill="#ef4444" name={`Total Payouts (${settings.currencySymbol})`} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-800 mb-6">System Growth</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">Recent User Activity</h2>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-bold">View All</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-400 text-xs uppercase">
            <tr>
              <th className="px-6 py-3">User</th>
              <th className="px-6 py-3">Completed</th>
              <th className="px-6 py-3">Balance</th>
              <th className="px-6 py-3">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.slice(-5).map(user => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-800">{user.email}</span>
                    <span className="text-xs text-slate-400">{user.registrationDate.split('T')[0]}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{user.stats.tasksCompleted} tasks</td>
                <td className="px-6 py-4 font-bold text-green-600">{settings.currencySymbol}{user.balance.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                    user.stats.riskLevel === 'Low' ? 'bg-green-100 text-green-700' : 
                    user.stats.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {user.stats.riskLevel}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
