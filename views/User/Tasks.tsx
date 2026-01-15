
import React, { useState } from 'react';
import { useApp } from '../../state/store';
import { TaskStatus, Task, RequestStatus } from '../../types';

const UserTasks: React.FC = () => {
  const { tasks, currentUser, proofs, settings, submitProof } = useApp();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const availableTasks = tasks.filter(t => t.status === TaskStatus.PUBLISHED);
  const userProofHistory = proofs.filter(p => p.userId === currentUser?.id);
  const claimedTaskIds = userProofHistory.map(p => p.taskId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setScreenshot(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTask && screenshot) {
      setIsSubmitting(true);
      
      // Simulate network delay
      setTimeout(() => {
        submitProof(selectedTask.id, screenshot);
        setIsSubmitting(false);
        setShowSuccess(true);
        
        // Finalize submission after animation delay
        setTimeout(() => {
          setSelectedTask(null);
          setScreenshot(null);
          setShowSuccess(false);
        }, 2000);
      }, 1500);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Ready to earn, {currentUser?.email.split('@')[0]}?</h1>
          <p className="text-slate-500 font-medium">There are {availableTasks.length} opportunities waiting for you.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <i className="fas fa-bolt"></i>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Daily Potential</p>
            <p className="text-lg font-bold text-slate-800 leading-none mt-1">
              {settings.currencySymbol}{availableTasks.reduce((acc, t) => acc + t.reward, 0).toFixed(2)}
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {availableTasks.map((task, idx) => {
          const isClaimed = claimedTaskIds.includes(task.id);
          const userProof = userProofHistory.find(p => p.taskId === task.id);
          const isPending = userProof?.status === RequestStatus.PENDING;
          const isApproved = userProof?.status === RequestStatus.APPROVED;
          const isRejected = userProof?.status === RequestStatus.REJECTED;

          return (
            <div 
              key={task.id} 
              className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group relative overflow-hidden"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {task.reward >= 1 && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black uppercase px-4 py-1 rounded-bl-xl shadow-sm z-10">
                  Premium Reward
                </div>
              )}
              
              <div className="flex justify-between items-start mb-4">
                <div className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black">
                  {settings.currencySymbol}{task.reward.toFixed(2)}
                </div>
                <div className="text-right">
                  <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-1000" 
                      style={{ width: `${(task.claimed / task.limit) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1 block">
                    {task.limit - task.claimed} spots left
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">{task.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-1">{task.description}</p>
              
              <div className="mt-auto">
                {isApproved ? (
                  <div className="w-full py-3 bg-green-50 text-green-600 rounded-2xl text-center font-black text-xs uppercase tracking-widest flex items-center justify-center">
                    <i className="fas fa-check-circle mr-2"></i> Verified & Paid
                  </div>
                ) : isPending ? (
                  <div className="w-full py-3 bg-orange-50 text-orange-600 rounded-2xl text-center font-black text-xs uppercase tracking-widest flex items-center justify-center animate-pulse">
                    <i className="fas fa-clock mr-2"></i> Under Review
                  </div>
                ) : (
                  <button
                    disabled={isClaimed && !isRejected}
                    onClick={() => setSelectedTask(task)}
                    className={`w-full py-4 ${isRejected ? 'bg-red-500 hover:bg-red-600' : 'bg-slate-900 hover:bg-blue-600'} text-white font-black rounded-2xl transition-all shadow-lg active:scale-95 text-xs uppercase tracking-widest`}
                  >
                    {isRejected ? 'Retry Submission' : 'Claim Task'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {availableTasks.length === 0 && (
        <div className="bg-white p-20 rounded-3xl text-center border-2 border-dashed border-slate-200">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-wind text-3xl text-slate-300"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">The desk is clear!</h2>
          <p className="text-slate-500">New tasks arrive every hour. Check back soon for more earning opportunities.</p>
        </div>
      )}

      {/* Modern Submission Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 transition-all duration-300">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 fade-in duration-300">
            {showSuccess ? (
              <div className="p-12 text-center space-y-6 animate-in fade-in zoom-in-90 duration-500">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                  <i className="fas fa-check text-4xl"></i>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Submission Sent!</h2>
                  <p className="text-slate-500 mt-2 font-medium">Your proof is being reviewed. Rewards are usually credited within 24 hours.</p>
                </div>
                <div className="pt-4">
                  <div className="h-1 w-24 bg-slate-100 mx-auto rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 animate-progress"></div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center">
                      <i className="fas fa-file-upload"></i>
                    </div>
                    <h2 className="font-black text-slate-800 uppercase tracking-widest text-sm">Submission Portal</h2>
                  </div>
                  <button 
                    onClick={() => !isSubmitting && setSelectedTask(null)} 
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-200 transition-colors text-slate-400"
                    disabled={isSubmitting}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-slate-900 mb-4">{selectedTask.title}</h3>
                  <div className="bg-indigo-50/50 p-5 rounded-3xl mb-8 border border-indigo-100">
                    <div className="flex items-center space-x-2 mb-2 text-indigo-600">
                      <i className="fas fa-info-circle text-sm"></i>
                      <p className="text-[10px] font-black uppercase tracking-widest">Requirements</p>
                    </div>
                    <p className="text-sm text-indigo-900 leading-relaxed font-medium">{selectedTask.instructions}</p>
                  </div>

                  <form onSubmit={handleTaskSubmit} className="space-y-6">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 ml-2">Proof Evidence</label>
                      {!screenshot ? (
                        <div className="relative group">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            required
                          />
                          <div className="border-2 border-dashed border-slate-200 group-hover:border-blue-500 group-hover:bg-blue-50 transition-all p-12 rounded-[2rem] text-center bg-slate-50/30">
                            <i className="fas fa-cloud-upload-alt text-4xl text-slate-200 mb-4 group-hover:text-blue-500 group-hover:scale-110 transition-all"></i>
                            <p className="text-slate-500 font-bold">Select Proof Screenshot</p>
                            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider">PNG, JPG or JPEG up to 10MB</p>
                          </div>
                        </div>
                      ) : (
                        <div className="relative rounded-[2rem] overflow-hidden border-4 border-slate-50 shadow-inner group">
                          <img src={screenshot} alt="Preview" className="w-full h-64 object-cover bg-slate-100" />
                          <div className={`absolute inset-0 bg-slate-900/40 transition-opacity flex items-center justify-center ${isSubmitting ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                            {isSubmitting ? (
                              <div className="flex flex-col items-center text-white space-y-4">
                                <i className="fas fa-circle-notch fa-spin text-4xl"></i>
                                <span className="font-black text-xs uppercase tracking-widest">Uploading...</span>
                              </div>
                            ) : (
                              <button 
                                type="button"
                                onClick={() => setScreenshot(null)}
                                className="bg-red-600 text-white w-14 h-14 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
                              >
                                <i className="fas fa-trash-alt text-lg"></i>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-4 pt-4">
                      <button
                        type="submit"
                        disabled={!screenshot || isSubmitting}
                        className="flex-1 py-5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black rounded-[1.5rem] transition-all shadow-xl shadow-blue-500/20 active:scale-95 flex items-center justify-center uppercase tracking-widest text-xs"
                      >
                        {isSubmitting ? <i className="fas fa-circle-notch fa-spin mr-2"></i> : 'Submit Proof'}
                      </button>
                    </div>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress {
          animation: progress 2s linear forwards;
        }
      `}</style>
    </div>
  );
};

export default UserTasks;
