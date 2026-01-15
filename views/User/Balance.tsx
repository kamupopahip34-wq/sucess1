
import React from 'react';
import { useApp } from '../../state/store';
import { RequestStatus } from '../../types';

const UserBalance: React.FC = () => {
  // Fix: Destructure 'tasks' from useApp to use it in transactions mapping
  const { currentUser, tasks, proofs, withdrawals, settings } = useApp();

  const approvedProofs = proofs.filter(p => p.userId === currentUser?.id && p.status === RequestStatus.APPROVED);
  const userWithdrawals = withdrawals.filter(w => w.userId === currentUser?.id);

  const transactions = [
    ...approvedProofs.map(p => ({
      id: p.id,
      title: p.taskTitle,
      amount: tasks?.find(t => t.id === p.taskId)?.reward || 0,
      type: 'EARNING' as const,
      date: p.submittedAt,
      status: 'APPROVED'
    })),
    ...userWithdrawals.map(w => ({
      id: w.id,
      title: `Withdrawal to ${w.network}`,
      amount: w.amount,
      type: 'PAYOUT' as const,
      date: w.requestedAt,
      status: w.status
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Dynamic mesh gradient style for the card
  const cardStyle = {
    background: `linear-gradient(135deg, #2563eb 0%, #4f46e5 50%, #7c3aed 100%)`,
    position: 'relative' as const,
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Financial Hub</h1>
        <p className="text-slate-500 font-medium">Manage your earnings and review your digital wallet.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Platinum Card */}
        <div style={cardStyle} className="p-10 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-500/30 relative overflow-hidden group transition-transform duration-500 hover:scale-[1.02]">
          <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-12 transition-transform duration-700">
            <i className="fas fa-shield-halved text-9xl"></i>
          </div>
          <div className="relative z-10 flex flex-col h-full justify-between min-h-[160px]">
            <div>
              <div className="flex justify-between items-start mb-2">
                <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest">Available Credit</p>
                <i className="fas fa-wifi rotate-90 text-sm opacity-50"></i>
              </div>
              <h2 className="text-5xl font-black tracking-tighter tabular-nums">
                {settings.currencySymbol}{currentUser?.balance.toFixed(2)}
              </h2>
            </div>
            <div className="flex justify-between items-end mt-12">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md"></div>
                <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md"></div>
              </div>
              <p className="text-[10px] font-mono tracking-widest opacity-80">VALID THRU: 12/29</p>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4">
              <i className="fas fa-arrow-trend-up"></i>
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Gross Earnings</p>
              <h2 className="text-2xl font-black text-slate-900 mt-1">{settings.currencySymbol}{currentUser?.stats.totalEarnings.toFixed(2)}</h2>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
              <i className="fas fa-paper-plane"></i>
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Cashed Out</p>
              <h2 className="text-2xl font-black text-slate-900 mt-1">{settings.currencySymbol}{currentUser?.stats.totalWithdrawals.toFixed(2)}</h2>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">Ledger Activity</h3>
          <button className="text-blue-600 text-[10px] font-black uppercase tracking-widest hover:underline transition-all">Download Report</button>
        </div>
        
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          {transactions.map((tx, idx) => (
            <div 
              key={tx.id} 
              className="p-6 border-b border-slate-50 last:border-0 flex items-center justify-between hover:bg-slate-50 transition-all group"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="flex items-center space-x-5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${tx.type === 'EARNING' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  <i className={`fas ${tx.type === 'EARNING' ? 'fa-plus' : 'fa-minus'} text-sm`}></i>
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{tx.title}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mt-0.5">
                    {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-black tracking-tight ${tx.type === 'EARNING' ? 'text-green-600' : 'text-slate-900'}`}>
                  {tx.type === 'EARNING' ? '+' : '-'}{settings.currencySymbol}{tx.amount.toFixed(2)}
                </p>
                <div className="flex items-center justify-end space-x-1.5 mt-1">
                   <div className={`w-1.5 h-1.5 rounded-full ${
                    tx.status === 'APPROVED' ? 'bg-green-500' :
                    tx.status === 'PENDING' ? 'bg-orange-500 animate-pulse' : 'bg-red-500'
                  }`}></div>
                  <span className={`text-[9px] font-black uppercase tracking-widest ${
                    tx.status === 'APPROVED' ? 'text-green-500' :
                    tx.status === 'PENDING' ? 'text-orange-500' : 'text-red-500'
                  }`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {transactions.length === 0 && (
            <div className="p-20 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-4">
                <i className="fas fa-file-invoice text-2xl"></i>
              </div>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">No transaction data found</p>
              <p className="text-slate-500 text-sm mt-1">Start earning to see your ledger fill up!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default UserBalance;
