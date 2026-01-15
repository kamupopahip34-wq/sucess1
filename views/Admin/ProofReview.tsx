
import React, { useState } from 'react';
import { useApp } from '../../state/store';
import { RequestStatus, TaskProof } from '../../types';

const ProofReview: React.FC = () => {
  const { proofs, reviewProof, settings } = useApp();
  const [selectedProof, setSelectedProof] = useState<TaskProof | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [note, setNote] = useState('');

  const pendingProofs = proofs.filter(p => p.status === RequestStatus.PENDING).reverse();

  const handleReview = (id: string, status: RequestStatus) => {
    if (status === RequestStatus.REJECTED && !rejectionReason) {
      alert('Please provide a rejection reason.');
      return;
    }
    reviewProof(id, status, rejectionReason, note);
    setSelectedProof(null);
    setRejectionReason('');
    setNote('');
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-800">Pending Submissions</h1>
        <p className="text-slate-500">Approve or reject task proofs from users</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pendingProofs.map(proof => (
          <div key={proof.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group hover:border-blue-300 transition-all">
            <div className="h-48 overflow-hidden bg-slate-100 relative">
              <img src={proof.screenshot} alt="Proof" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-2 right-2 bg-slate-900/80 text-white px-2 py-1 rounded text-[10px] font-bold">
                ID: {proof.id.toUpperCase()}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-slate-800 line-clamp-1 mb-1">{proof.taskTitle}</h3>
              <p className="text-xs text-blue-600 font-medium mb-3">{proof.userEmail}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedProof(proof)}
                  className="flex-1 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-all"
                >
                  Review Details
                </button>
              </div>
            </div>
          </div>
        ))}

        {pendingProofs.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-slate-100">
            <i className="fas fa-check-circle text-4xl text-green-400 mb-4"></i>
            <p className="text-slate-500">Inbox clear! No pending proofs to review.</p>
          </div>
        )}
      </div>

      {selectedProof && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
            <div className="md:w-1/2 bg-slate-100 p-4 flex items-center justify-center overflow-auto">
              <img src={selectedProof.screenshot} alt="Screenshot" className="max-w-full max-h-full shadow-lg rounded" />
            </div>
            <div className="md:w-1/2 p-6 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Review Submission</h2>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Awaiting Decision</p>
                </div>
                <button onClick={() => setSelectedProof(null)} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times text-xl"></i></button>
              </div>

              <div className="space-y-4 flex-1 overflow-y-auto pr-2">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-[10px] font-bold text-blue-600 uppercase mb-1">Task Info</p>
                  <p className="text-sm text-blue-900 font-bold">{selectedProof.taskTitle}</p>
                  <p className="text-[10px] text-blue-600/70 mt-1">Submitted {new Date(selectedProof.submittedAt).toLocaleString()}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">User Details</p>
                  <p className="text-sm font-bold text-slate-800">{selectedProof.userEmail}</p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Rejection Reason (Required if rejecting)</label>
                  <input
                    type="text"
                    value={rejectionReason}
                    onChange={e => setRejectionReason(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none text-sm"
                    placeholder="e.g. Screenshot blurry, Wrong channel..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Internal Admin Note</label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none text-sm"
                    placeholder="Notes only visible to admins"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-slate-100 mt-6">
                <button
                  onClick={() => handleReview(selectedProof.id, RequestStatus.REJECTED)}
                  className="flex-1 py-3 bg-red-50 text-red-600 border border-red-100 rounded-xl font-bold hover:bg-red-100 transition-all flex items-center justify-center"
                >
                  <i className="fas fa-times-circle mr-2"></i> Reject
                </button>
                <button
                  onClick={() => handleReview(selectedProof.id, RequestStatus.APPROVED)}
                  className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-100 transition-all flex items-center justify-center"
                >
                  <i className="fas fa-check-circle mr-2"></i> Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProofReview;
