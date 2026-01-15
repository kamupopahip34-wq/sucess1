
import React, { useState } from 'react';
import { useApp } from '../../state/store';
import { TaskStatus, Task } from '../../types';

const TaskManagement: React.FC = () => {
  const { tasks, addTask, updateTasksStatus, settings } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  const [formData, setFormData] = useState<Partial<Task>>({
    title: '', description: '', reward: 0.5, limit: 100, instructions: '', status: TaskStatus.HOLD
  });

  const toggleSelect = (id: string) => {
    setSelectedTasks(prev => prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]);
  };

  const handleBulkStatus = (status: TaskStatus) => {
    if (selectedTasks.length === 0) return;
    updateTasksStatus(selectedTasks, status);
    setSelectedTasks([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask(formData);
    setShowModal(false);
    setFormData({ title: '', description: '', reward: 0.5, limit: 100, instructions: '', status: TaskStatus.HOLD });
  };

  const filteredTasks = tasks.filter(t => t.status !== TaskStatus.DELETED);

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Task Management</h1>
          <p className="text-slate-500">Create and control platform tasks</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg transition-all active:scale-95 flex items-center"
        >
          <i className="fas fa-plus mr-2"></i> Create Task
        </button>
      </header>

      {/* Bulk Actions Bar */}
      {selectedTasks.length > 0 && (
        <div className="bg-slate-900 text-white p-4 rounded-xl flex items-center justify-between sticky top-4 z-20 shadow-xl border border-slate-700">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-bold bg-blue-600 px-3 py-1 rounded-full">{selectedTasks.length} Selected</span>
            <div className="h-6 w-px bg-slate-700"></div>
            <div className="flex space-x-2">
              <button onClick={() => handleBulkStatus(TaskStatus.PUBLISHED)} className="px-3 py-1 bg-green-600 hover:bg-green-700 text-xs font-bold rounded">Publish</button>
              <button onClick={() => handleBulkStatus(TaskStatus.HOLD)} className="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-xs font-bold rounded">Hold</button>
              <button onClick={() => handleBulkStatus(TaskStatus.DELETED)} className="px-3 py-1 bg-red-600 hover:bg-red-700 text-xs font-bold rounded">Delete</button>
            </div>
          </div>
          <button onClick={() => setSelectedTasks([])} className="text-slate-400 hover:text-white text-xs">Clear Selection</button>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 w-10">
                  <input 
                    type="checkbox" 
                    onChange={(e) => setSelectedTasks(e.target.checked ? filteredTasks.map(t => t.id) : [])}
                    checked={selectedTasks.length === filteredTasks.length && filteredTasks.length > 0}
                  />
                </th>
                <th className="px-6 py-4">Task Info</th>
                <th className="px-6 py-4 text-center">Reward</th>
                <th className="px-6 py-4 text-center">Progress</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTasks.map(task => (
                <tr key={task.id} className={`hover:bg-slate-50 transition-colors ${selectedTasks.includes(task.id) ? 'bg-blue-50/50' : ''}`}>
                  <td className="px-6 py-4">
                    <input 
                      type="checkbox" 
                      checked={selectedTasks.includes(task.id)}
                      onChange={() => toggleSelect(task.id)}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">{task.title}</span>
                      <span className="text-xs text-slate-400 line-clamp-1">{task.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-blue-600">
                    {settings.currencySymbol}{task.reward.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-bold text-slate-600 mb-1">{task.claimed}/{task.limit}</span>
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${(task.claimed / task.limit) * 100}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      task.status === TaskStatus.PUBLISHED ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    <button className="p-2 hover:bg-slate-100 rounded text-blue-600"><i className="fas fa-edit"></i></button>
                    <button onClick={() => updateTasksStatus([task.id], TaskStatus.DELETED)} className="p-2 hover:bg-slate-100 rounded text-red-500"><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800">New Task Template</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Task Title</label>
                  <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Description</label>
                  <textarea rows={2} required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Reward ({settings.currencySymbol})</label>
                  <input type="number" step="0.01" required value={formData.reward} onChange={e => setFormData({...formData, reward: Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Quantity Limit</label>
                  <input type="number" required value={formData.limit} onChange={e => setFormData({...formData, limit: Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Step-by-Step Instructions</label>
                  <textarea rows={3} required value={formData.instructions} onChange={e => setFormData({...formData, instructions: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none" placeholder="1. Go to URL... 2. Click like..." />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Initial Status</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none">
                    <option value={TaskStatus.HOLD}>Hold (Draft)</option>
                    <option value={TaskStatus.PUBLISHED}>Published (Live)</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-6">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManagement;
