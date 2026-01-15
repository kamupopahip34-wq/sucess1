
import React from 'react';
import { useApp } from '../../state/store';
import { useNavigate } from 'react-router-dom';
import { RiskLevel } from '../../types';

const UserProfile: React.FC = () => {
  const { currentUser, setCurrentUser, settings } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/login');
  };

  if (!currentUser) return null;

  const totalTasks = currentUser.stats.tasksCompleted + currentUser.stats.tasksRejected;
  const successRate = totalTasks > 0 ? Math.round((currentUser.stats.tasksCompleted / totalTasks) * 100) : 100;

  return (
    <div className="max-w-xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-500">
      <header className="text-center">
        <div className="relative inline-block group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-32 h-32 bg-slate-900 rounded-full flex items-center justify-center text-white text-5xl font-black shadow-2xl mb-6 border-4 border-white overflow-hidden">
             {currentUser.email.charAt(0).toUpperCase()}
             <div className="absolute inset-0 bg-blue-600/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <i className="fas fa-camera text-xl"></i>
             </div>
          </div>
          <div className="absolute bottom-6 right-2 w-8 h-8 bg-green-500 border-4 border-white rounded-full shadow-lg" title="Identity Verified"></div>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">{currentUser.email}</h1>
        <div className="flex items-center justify-center space-x-2 mt-2">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Verified Contributor</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Since {new Date(currentUser.registrationDate).getFullYear()}</span>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-4">
            <i className="fas fa-shield-heart"></i>
          </div>
          <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-1">Protection Level</p>
          <p className={`text-lg font-black uppercase ${currentUser.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>
            {currentUser.status}
          </p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4">
             <i className="fas fa-medal"></i>
          </div>
          <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-1">Trust Profile</p>
          <p className={`text-lg font-black uppercase ${
            currentUser.stats.riskLevel === RiskLevel.LOW ? 'text-blue-600' :
            currentUser.stats.riskLevel === RiskLevel.MEDIUM ? 'text-yellow-600' : 'text-red-600'
          }`}>
            {currentUser.stats.riskLevel}
          </p>
        </div>
      </div>

      <section className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8 space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Performance Metrics</h3>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Success Rate</span>
            <span className="text-lg font-black text-blue-600">{successRate}%</span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center">
                <i className="fas fa-check-circle"></i>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Verified Milestones</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Completed Submissions</p>
              </div>
            </div>
            <span className="text-2xl font-black text-slate-900 tabular-nums">{currentUser.stats.tasksCompleted}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center">
                <i className="fas fa-coins"></i>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Revenue Realized</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Lifetime Portfolio</p>
              </div>
            </div>
            <span className="text-2xl font-black text-slate-900 tabular-nums">{settings.currencySymbol}{currentUser.stats.totalEarnings.toFixed(2)}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center">
                <i className="fas fa-paper-plane"></i>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Payout Velocity</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Successful Transfers</p>
              </div>
            </div>
            <span className="text-2xl font-black text-slate-900 tabular-nums">{currentUser.stats.withdrawalSuccess}</span>
          </div>
        </div>
      </section>

      <div className="space-y-4">
        <button 
          onClick={handleLogout}
          className="w-full py-5 bg-red-50 text-red-600 rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:bg-red-100 transition-all flex items-center justify-center shadow-lg shadow-red-500/5 active:scale-95"
        >
          <i className="fas fa-power-off mr-3"></i> Terminate Session
        </button>
        <p className="text-center text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">End-to-End Encrypted Session</p>
      </div>
    </div>
  );
};

export default UserProfile;
