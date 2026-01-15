
import React, { useState } from 'react';
import { useApp } from '../../state/store';
import { User, RiskLevel } from '../../types';

const UserManagement: React.FC = () => {
  const { users, updateUserSettings, settings } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const filteredUsers = users.filter(u => u.email.toLowerCase().includes(searchTerm.toLowerCase()));

  const toggleSelect = (id: string) => {
    setSelectedUsers(prev => prev.includes(id) ? prev.filter(uid => uid !== id) : [...prev, id]);
  };

  const handleBulkAction = (status: 'Active' | 'Blocked') => {
    selectedUsers.forEach(id => updateUserSettings(id, { status }));
    setSelectedUsers([]);
  };

  const handleStatusToggle = (user: User) => {
    const newStatus = user.status === 'Active' ? 'Blocked' : 'Active';
    updateUserSettings(user.id, { status: newStatus });
    if (viewingUser?.id === user.id) {
      setViewingUser({ ...user, status: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
          <p className="text-slate-500">Monitor and control platform participants</p>
        </div>
        <div className="relative w-full sm:w-64">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input
            type="text"
            placeholder="Search by email..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </header>

      {/* Bulk Actions */}
      {selectedUsers.length > 0 && (
        <div className="bg-slate-900 text-white p-4 rounded-xl flex items-center justify-between sticky top-4 z-20 shadow-xl border border-slate-700 animate-in slide-in-from-top-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-bold bg-blue-600 px-3 py-1 rounded-full">{selectedUsers.length} Users Selected</span>
            <div className="flex space-x-2">
              <button onClick={() => handleBulkAction('Blocked')} className="px-4 py-1 bg-red-600 hover:bg-red-700 text-xs font-bold rounded transition-colors">Block Selected</button>
              <button onClick={() => handleBulkAction('Active')} className="px-4 py-1 bg-green-600 hover:bg-green-700 text-xs font-bold rounded transition-colors">Unblock Selected</button>
            </div>
          </div>
          <button onClick={() => setSelectedUsers([])} className="text-slate-400 hover:text-white text-xs">Clear Selection</button>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4 w-10">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={e => setSelectedUsers(e.target.checked ? filteredUsers.map(u => u.id) : [])}
                  />
                </th>
                <th className="px-6 py-4">User Details</th>
                <th className="px-6 py-4">Balance</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Risk Level</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map(user => (
                <tr key={user.id} className={`hover:bg-slate-50 transition-colors ${selectedUsers.includes(user.id) ? 'bg-blue-50/50' : ''}`}>
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => toggleSelect(user.id)}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">{user.email}</span>
                      <span className="text-[10px] text-slate-400">Joined {new Date(user.registrationDate).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-900">{settings.currencySymbol}{user.balance.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      user.stats.riskLevel === RiskLevel.LOW ? 'bg-green-100 text-green-700' :
                      user.stats.riskLevel === RiskLevel.MEDIUM ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {user.stats.riskLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button onClick={() => setViewingUser(user)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors" title="View Stats">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button 
                        onClick={() => handleStatusToggle(user)} 
                        className={`p-2 rounded-lg transition-colors ${user.status === 'Active' ? 'hover:bg-red-50 text-red-600' : 'hover:bg-green-50 text-green-600'}`}
                        title={user.status === 'Active' ? 'Block User' : 'Unblock User'}
                      >
                        <i className={`fas ${user.status === 'Active' ? 'fa-user-slash' : 'fa-user-check'}`}></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-slate-400 italic">No users found matching your search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Details Modal */}
      {viewingUser && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {viewingUser.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">{viewingUser.email}</h2>
                  <p className={`text-xs font-bold uppercase ${viewingUser.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>{viewingUser.status} Account</p>
                </div>
              </div>
              <button onClick={() => setViewingUser(null)} className="text-slate-400 hover:text-slate-600">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            
            <div className="p-8 overflow-y-auto space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Tasks Done', value: viewingUser.stats.tasksCompleted, icon: 'fa-check-circle', color: 'text-green-600' },
                  { label: 'Rejected', value: viewingUser.stats.tasksRejected, icon: 'fa-times-circle', color: 'text-red-600' },
                  { label: 'Total Earned', value: `${settings.currencySymbol}${viewingUser.stats.totalEarnings.toFixed(2)}`, icon: 'fa-wallet', color: 'text-blue-600' },
                  { label: 'Withdrawals', value: viewingUser.stats.withdrawalSuccess, icon: 'fa-paper-plane', color: 'text-purple-600' },
                ].map((stat, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-xl text-center">
                    <i className={`fas ${stat.icon} ${stat.color} mb-2`}></i>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{stat.label}</p>
                    <p className="text-lg font-bold text-slate-800">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="font-bold text-slate-800 border-b pb-2">Account Info</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">User ID</span>
                      <span className="font-mono text-slate-600">{viewingUser.id}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Join Date</span>
                      <span className="text-slate-600">{new Date(viewingUser.registrationDate).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Risk Assessment</span>
                      <span className={`font-bold ${
                        viewingUser.stats.riskLevel === RiskLevel.LOW ? 'text-green-600' :
                        viewingUser.stats.riskLevel === RiskLevel.MEDIUM ? 'text-yellow-600' : 'text-red-600'
                      }`}>{viewingUser.stats.riskLevel}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-slate-800 border-b pb-2">Actions</h3>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => handleStatusToggle(viewingUser)}
                      className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center ${
                        viewingUser.status === 'Active' ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-600 text-white hover:bg-green-700 shadow-lg'
                      }`}
                    >
                      <i className={`fas ${viewingUser.status === 'Active' ? 'fa-user-slash' : 'fa-user-check'} mr-2`}></i>
                      {viewingUser.status === 'Active' ? 'Block Account' : 'Reactivate Account'}
                    </button>
                    <button className="w-full py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center">
                      <i className="fas fa-history mr-2"></i> View Full History
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
