
import React, { useState } from 'react';
import { useApp } from '../../state/store';
import { NETWORKS } from '../../constants';
import { RequestStatus } from '../../types';

const UserWithdrawals: React.FC = () => {
  const { currentUser, requestWithdrawal, withdrawals, settings } = useApp();
  const [amount, setAmount] = useState<string>('');
  const [network, setNetwork] = useState<'BEP20' | 'TRC20'>('BEP20');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const userWithdrawals = withdrawals.filter(w => w.userId === currentUser?.id).reverse();

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });

    setTimeout(() => {
      const error = requestWithdrawal(Number(amount), network, address);
      if (error) {
        setMsg({ type: 'error', text: error });
      } else {
        setMsg({ type: 'success', text: 'Payout requested! Admin will review shortly.' });
        setAmount('');
        setAddress('');
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Request Payout</h1>
        <p className="text-slate-500 font-medium">Fast, secure transfers to your preferred blockchain network.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-8">
          {/* Balance Preview Card */}
          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-2">
                <i className="fas fa-lock text-[10px] text-blue-400"></i>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Secured Balance</p>
              </div>
              <h2 className="text-4xl font-black mb-6 tabular-nums">{settings.currencySymbol}{currentUser?.balance.toFixed(2)}</h2>
              
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                  <span>Progress to Threshold</span>
                  <span>{Math.round(Math.min(((currentUser?.balance || 0) / settings.minWithdrawal) * 100, 100))}%</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full transition-all duration-1000" 
                    style={{ width: `${Math.min(((currentUser?.balance || 0) / settings.minWithdrawal) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Withdrawal Limit</p>
                <p className="text-xs text-white font-black">{settings.currencySymbol}{settings.minWithdrawal}</p>
              </div>
            </div>
          </div>

          {/* Styled Payout Form */}
          <form onSubmit={handleWithdraw} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                <i className="fas fa-plus text-xs"></i>
              </div>
              <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">New Request</h3>
            </div>
            
            {msg.text && (
              <div className={`p-4 rounded-2xl text-xs font-bold border animate-in slide-in-from-top-2 duration-300 ${msg.type === 'error' ? 'bg-red-50 text-red-700 border-red-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
                <i className={`fas ${msg.type === 'error' ? 'fa-circle-xmark' : 'fa-circle-check'} mr-2`}></i>
                {msg.text}
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 ml-2">Blockchain Network</label>
                <div className="grid grid-cols-2 gap-3">
                  {NETWORKS.map(net => (
                    <button
                      key={net}
                      type="button"
                      onClick={() => setNetwork(net as any)}
                      className={`py-4 rounded-2xl text-xs font-black uppercase tracking-widest border-2 transition-all duration-200 ${network === net ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30' : 'border-slate-100 text-slate-600 hover:border-blue-200 hover:bg-slate-50'}`}
                    >
                      {net}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 ml-2">Transfer Amount</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-400">{settings.currencySymbol}</span>
                  <input
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:border-blue-500 focus:bg-white transition-all outline-none font-black text-slate-800 placeholder-slate-300"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 ml-2">Wallet Destination</label>
                <div className="relative">
                  <i className="fas fa-wallet absolute left-5 top-1/2 -translate-y-1/2 text-slate-300"></i>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:border-blue-500 focus:bg-white transition-all outline-none text-xs font-mono font-bold text-slate-800 placeholder-slate-300"
                    placeholder={`Paste ${network} wallet address`}
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || (currentUser?.balance || 0) < Number(amount) || !amount}
              className="w-full py-5 bg-slate-900 hover:bg-blue-600 disabled:bg-slate-100 disabled:text-slate-400 text-white font-black rounded-2xl shadow-xl transition-all active:scale-95 uppercase tracking-widest text-xs"
            >
              {loading ? <i className="fas fa-circle-notch fa-spin"></i> : 'Execute Payout'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">Request Archive</h3>
              <div className="px-3 py-1 bg-slate-100 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500">
                {userWithdrawals.length} Logs
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                  <tr>
                    <th className="px-8 py-5">Timeframe</th>
                    <th className="px-8 py-5 text-right">Volume</th>
                    <th className="px-8 py-5">Protocol</th>
                    <th className="px-8 py-5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {userWithdrawals.map(w => (
                    <tr key={w.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6 whitespace-nowrap">
                        <span className="text-xs font-bold text-slate-800 block">
                          {new Date(w.requestedAt).toLocaleDateString()}
                        </span>
                        <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest">
                          {new Date(w.requestedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <span className="text-sm font-black text-slate-900">{settings.currencySymbol}{w.amount.toFixed(2)}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black text-blue-600 tracking-wider">{w.network}</span>
                          <span className="text-[9px] text-slate-400 font-mono truncate w-24">{w.walletAddress}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex justify-center">
                          <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                            w.status === RequestStatus.PENDING ? 'bg-orange-50 text-orange-600 border-orange-100' :
                            w.status === RequestStatus.APPROVED ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
                          }`}>
                            {w.status}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {userWithdrawals.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-8 py-20 text-center">
                        <div className="w-12 h-12 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-3">
                          <i className="fas fa-folder-open text-xl"></i>
                        </div>
                        <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Vault empty</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserWithdrawals;
