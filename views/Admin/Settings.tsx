
import React, { useState } from 'react';
import { useApp } from '../../state/store';
import { CURRENCIES } from '../../constants';

const AdminSettings: React.FC = () => {
  const { settings, setGlobalCurrency, updateGlobalSettings } = useApp();
  const [currencyForm, setCurrencyForm] = useState({
    name: settings.currency,
    symbol: settings.currencySymbol
  });
  const [minWithdrawal, setMinWithdrawal] = useState(settings.minWithdrawal);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const handleCurrencySave = (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalCurrency(currencyForm.name, currencyForm.symbol);
    setMsg({ type: 'success', text: 'Currency settings saved successfully!' });
    setTimeout(() => setMsg({ type: '', text: '' }), 3000);
  };

  const handleWithdrawalSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateGlobalSettings({ minWithdrawal });
    setMsg({ type: 'success', text: 'Withdrawal limits updated successfully!' });
    setTimeout(() => setMsg({ type: '', text: '' }), 3000);
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-800">System Settings</h1>
        <p className="text-slate-500">Configure global platform parameters</p>
      </header>

      {msg.text && (
        <div className={`p-4 rounded-xl text-sm border ${msg.type === 'success' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'} animate-in fade-in slide-in-from-top-4`}>
          <i className={`fas ${msg.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} mr-2`}></i>
          {msg.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Currency Settings */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <div className="flex items-center space-x-3 text-blue-600">
            <i className="fas fa-coins text-xl"></i>
            <h2 className="text-lg font-bold text-slate-800">Currency Settings</h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CURRENCIES.map(curr => (
              <button
                key={curr.name}
                onClick={() => setCurrencyForm({ name: curr.name, symbol: curr.symbol })}
                className={`p-3 rounded-xl border text-sm font-bold transition-all ${currencyForm.name === curr.name ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-100 text-slate-600 hover:border-blue-300'}`}
              >
                {curr.name} ({curr.symbol})
              </button>
            ))}
          </div>

          <form onSubmit={handleCurrencySave} className="space-y-4 pt-4 border-t border-slate-50">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Currency Name</label>
                <input
                  type="text"
                  value={currencyForm.name}
                  onChange={e => setCurrencyForm({ ...currencyForm, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Symbol</label>
                <input
                  type="text"
                  value={currencyForm.symbol}
                  onChange={e => setCurrencyForm({ ...currencyForm, symbol: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-100">
              Update Currency
            </button>
          </form>
        </section>

        {/* Withdrawal Limits */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <div className="flex items-center space-x-3 text-green-600">
            <i className="fas fa-hand-holding-dollar text-xl"></i>
            <h2 className="text-lg font-bold text-slate-800">Financial Rules</h2>
          </div>

          <form onSubmit={handleWithdrawalSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Minimum Withdrawal Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">{settings.currencySymbol}</span>
                <input
                  type="number"
                  step="0.01"
                  value={minWithdrawal}
                  onChange={e => setMinWithdrawal(Number(e.target.value))}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-green-500 font-bold text-slate-800"
                />
              </div>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed italic">
                This amount will be applied globally to all user withdrawal requests.
              </p>
            </div>
            <button type="submit" className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-100">
              Save Financial Rules
            </button>
          </form>

          <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
            <h3 className="text-sm font-bold text-orange-800 mb-1">Developer Notice</h3>
            <p className="text-xs text-orange-700">Changing global settings will be logged in the activity logs and affects all active sessions immediately.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminSettings;
