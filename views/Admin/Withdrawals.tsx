
import React, { useState } from 'react';
import { useApp } from '../../state/store';
import { RequestStatus } from '../../types';

const AdminWithdrawals: React.FC = () => {
  const { withdrawals, reviewWithdrawal, settings } = useApp();
  // Fixed: use RequestStatus.PENDING instead of 'PENDING' string to match enum type
  const [filter, setFilter] = useState<RequestStatus | 'ALL'>(RequestStatus.PENDING);

  const filteredList = withdrawals.filter(w => filter === 'ALL' || w.status === filter).reverse();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-800">Withdrawal Management</h1>
        <p className="text-slate-500">Review and process payout requests</p>
      </header>

      <div className="flex space-x-2 bg-white p-1 rounded-xl border border-slate-200 w-fit">
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filter === f ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Network</th>
                <th className="px-6 py-4">Address</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredList.map((w) => (
                <tr key={w.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-800">{w.userEmail}</td>
                  <td className="px-6 py-4 font-bold">{settings.currencySymbol}{w.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 text-blue-600 font-bold text-xs">{w.network}</td>
                  <td className="px-6 py-4">
                    <code className="bg-slate-100 px-2 py-1 rounded text-[10px] text-slate-600">{w.walletAddress}</code>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      w.status === RequestStatus.PENDING ? 'bg-orange-100 text-orange-700' :
                      w.status === RequestStatus.APPROVED ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {w.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {w.status === RequestStatus.PENDING && (
                      <div className="flex justify-end space-x-2">
                        <button 
                          onClick={() => reviewWithdrawal(w.id, RequestStatus.REJECTED)}
                          className="w-8 h-8 flex items-center justify-center bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                          title="Reject & Refund"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                        <button 
                          onClick={() => reviewWithdrawal(w.id, RequestStatus.APPROVED)}
                          className="w-8 h-8 flex items-center justify-center bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          title="Approve Payout"
                        >
                          <i className="fas fa-check"></i>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filteredList.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">No withdrawal requests found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminWithdrawals;
