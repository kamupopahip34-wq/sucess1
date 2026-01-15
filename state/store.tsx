
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Task, TaskProof, Withdrawal, AppLog, GlobalSettings, UserRole, TaskStatus, RequestStatus, RiskLevel } from '../types';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../constants';

interface AppState {
  currentUser: User | null;
  users: User[];
  tasks: Task[];
  proofs: TaskProof[];
  withdrawals: Withdrawal[];
  logs: AppLog[];
  settings: GlobalSettings;
  setCurrentUser: (user: User | null) => void;
  // Methods
  login: (email: string, pass: string) => User | null;
  register: (email: string, pass: string) => User | null;
  addTask: (task: Partial<Task>) => void;
  updateTasksStatus: (ids: string[], status: TaskStatus) => void;
  submitProof: (taskId: string, screenshot: string) => void;
  reviewProof: (id: string, status: RequestStatus, reason?: string, note?: string) => void;
  requestWithdrawal: (amount: number, network: 'BEP20' | 'TRC20', address: string) => string | null;
  reviewWithdrawal: (id: string, status: RequestStatus) => void;
  updateUserSettings: (id: string, updates: Partial<User>) => void;
  updateGlobalSettings: (updates: Partial<GlobalSettings>) => void;
  setGlobalCurrency: (name: string, symbol: string) => void;
  logAction: (type: 'ADMIN' | 'USER' | 'SYSTEM', action: string, details: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('rtp_session');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('rtp_users');
    if (saved) return JSON.parse(saved);
    // Seed admin
    return [{
      id: 'admin-1',
      email: ADMIN_EMAIL,
      balance: 0,
      role: UserRole.ADMIN,
      status: 'Active',
      registrationDate: new Date().toISOString(),
      stats: {
        tasksCompleted: 0,
        tasksRejected: 0,
        totalEarnings: 0,
        totalWithdrawals: 0,
        withdrawalSuccess: 0,
        withdrawalRejected: 0,
        riskLevel: RiskLevel.LOW
      }
    }];
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('rtp_tasks');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        title: 'Follow our Twitter',
        description: 'Follow our official account and take a screenshot of your follow status.',
        reward: 0.5,
        limit: 100,
        claimed: 0,
        instructions: 'Go to twitter.com/example and follow.',
        status: TaskStatus.PUBLISHED,
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Join Telegram Channel',
        description: 'Stay updated with our latest news.',
        reward: 0.75,
        limit: 50,
        claimed: 0,
        instructions: 'Join t.me/example and send screenshot.',
        status: TaskStatus.PUBLISHED,
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [proofs, setProofs] = useState<TaskProof[]>(() => {
    const saved = localStorage.getItem('rtp_proofs');
    return saved ? JSON.parse(saved) : [];
  });

  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(() => {
    const saved = localStorage.getItem('rtp_withdrawals');
    return saved ? JSON.parse(saved) : [];
  });

  const [logs, setLogs] = useState<AppLog[]>(() => {
    const saved = localStorage.getItem('rtp_logs');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<GlobalSettings>(() => {
    const saved = localStorage.getItem('rtp_settings');
    return saved ? JSON.parse(saved) : {
      currency: 'USD',
      currencySymbol: '$',
      minWithdrawal: 1
    };
  });

  useEffect(() => { localStorage.setItem('rtp_session', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('rtp_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('rtp_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('rtp_proofs', JSON.stringify(proofs)); }, [proofs]);
  useEffect(() => { localStorage.setItem('rtp_withdrawals', JSON.stringify(withdrawals)); }, [withdrawals]);
  useEffect(() => { localStorage.setItem('rtp_logs', JSON.stringify(logs)); }, [logs]);
  useEffect(() => { localStorage.setItem('rtp_settings', JSON.stringify(settings)); }, [settings]);

  const logAction = (type: 'ADMIN' | 'USER' | 'SYSTEM', action: string, details: string) => {
    const newLog: AppLog = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      action,
      details,
      timestamp: new Date().toISOString()
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const login = (email: string, pass: string): User | null => {
    if (email === ADMIN_EMAIL && pass === ADMIN_PASSWORD) {
      const admin = users.find(u => u.email === ADMIN_EMAIL);
      if (admin) {
        setCurrentUser(admin);
        logAction('SYSTEM', 'Admin Login', `Admin ${email} logged in.`);
        return admin;
      }
    }

    const user = users.find(u => u.email === email);
    if (user) {
      if (user.status === 'Blocked') return null;
      // In a real app, we would verify the password hash here
      setCurrentUser(user);
      logAction('SYSTEM', 'User Login', `User ${email} logged in.`);
      return user;
    }
    
    return null;
  };

  const register = (email: string, pass: string): User | null => {
    const existing = users.find(u => u.email === email);
    if (existing) return null;

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      balance: 0,
      role: UserRole.USER,
      status: 'Active',
      registrationDate: new Date().toISOString(),
      stats: {
        tasksCompleted: 0,
        tasksRejected: 0,
        totalEarnings: 0,
        totalWithdrawals: 0,
        withdrawalSuccess: 0,
        withdrawalRejected: 0,
        riskLevel: RiskLevel.LOW
      }
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    logAction('SYSTEM', 'User Registration', `New user registered: ${email}`);
    return newUser;
  };

  const addTask = (task: Partial<Task>) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: task.title || '',
      description: task.description || '',
      reward: task.reward || 0,
      limit: task.limit || 0,
      claimed: 0,
      instructions: task.instructions || '',
      status: task.status || TaskStatus.HOLD,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
    logAction('ADMIN', 'Task Created', `New task added: ${newTask.title}`);
  };

  const updateTasksStatus = (ids: string[], status: TaskStatus) => {
    setTasks(prev => prev.map(t => ids.includes(t.id) ? { ...t, status } : t));
    logAction('ADMIN', 'Bulk Task Update', `${ids.length} tasks updated to ${status}`);
  };

  const submitProof = (taskId: string, screenshot: string) => {
    if (!currentUser) return;
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const newProof: TaskProof = {
      id: Math.random().toString(36).substr(2, 9),
      taskId,
      userId: currentUser.id,
      userEmail: currentUser.email,
      taskTitle: task.title,
      screenshot,
      status: RequestStatus.PENDING,
      submittedAt: new Date().toISOString()
    };

    setProofs(prev => [...prev, newProof]);
    logAction('USER', 'Proof Submitted', `User ${currentUser.email} submitted proof for ${task.title}`);
  };

  const reviewProof = (id: string, status: RequestStatus, reason?: string, note?: string) => {
    const proof = proofs.find(p => p.id === id);
    if (!proof) return;

    setProofs(prev => prev.map(p => p.id === id ? { ...p, status, rejectionReason: reason, adminNote: note } : p));
    
    if (status === RequestStatus.APPROVED) {
      const task = tasks.find(t => t.id === proof.taskId);
      const reward = task?.reward || 0;
      
      setUsers(prev => prev.map(u => {
        if (u.id === proof.userId) {
          return {
            ...u,
            balance: u.balance + reward,
            stats: {
              ...u.stats,
              tasksCompleted: u.stats.tasksCompleted + 1,
              totalEarnings: u.stats.totalEarnings + reward
            }
          };
        }
        return u;
      }));

      setTasks(prev => prev.map(t => t.id === proof.taskId ? { ...t, claimed: t.claimed + 1 } : t));
      logAction('ADMIN', 'Proof Approved', `Approved task proof for ${proof.userEmail}`);
    } else {
      setUsers(prev => prev.map(u => u.id === proof.userId ? {
        ...u,
        stats: { ...u.stats, tasksRejected: u.stats.tasksRejected + 1 }
      } : u));
      logAction('ADMIN', 'Proof Rejected', `Rejected task proof for ${proof.userEmail}. Reason: ${reason}`);
    }
  };

  const requestWithdrawal = (amount: number, network: 'BEP20' | 'TRC20', address: string) => {
    if (!currentUser || currentUser.balance < amount) return 'Insufficient balance';
    if (amount < settings.minWithdrawal) return `Minimum withdrawal is ${settings.currencySymbol}${settings.minWithdrawal}`;

    const newWithdrawal: Withdrawal = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      userEmail: currentUser.email,
      amount,
      network,
      walletAddress: address,
      status: RequestStatus.PENDING,
      requestedAt: new Date().toISOString()
    };

    setWithdrawals(prev => [...prev, newWithdrawal]);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, balance: u.balance - amount } : u));
    logAction('USER', 'Withdrawal Requested', `User ${currentUser.email} requested ${amount} via ${network}`);
    return null;
  };

  const reviewWithdrawal = (id: string, status: RequestStatus) => {
    const withdrawal = withdrawals.find(w => w.id === id);
    if (!withdrawal) return;

    setWithdrawals(prev => prev.map(w => w.id === id ? { ...w, status } : w));

    if (status === RequestStatus.APPROVED) {
      setUsers(prev => prev.map(u => u.id === withdrawal.userId ? {
        ...u,
        stats: {
          ...u.stats,
          totalWithdrawals: u.stats.totalWithdrawals + withdrawal.amount,
          withdrawalSuccess: u.stats.withdrawalSuccess + 1
        }
      } : u));
      logAction('ADMIN', 'Withdrawal Approved', `Approved ${withdrawal.amount} for ${withdrawal.userEmail}`);
    } else if (status === RequestStatus.REJECTED) {
      setUsers(prev => prev.map(u => u.id === withdrawal.userId ? {
        ...u,
        balance: u.balance + withdrawal.amount,
        stats: { ...u.stats, withdrawalRejected: u.stats.withdrawalRejected + 1 }
      } : u));
      logAction('ADMIN', 'Withdrawal Rejected', `Rejected ${withdrawal.amount} for ${withdrawal.userEmail}. Amount refunded.`);
    }
  };

  const updateUserSettings = (id: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
    logAction('ADMIN', 'User Settings Updated', `Admin updated user details for ID: ${id}`);
  };

  const updateGlobalSettings = (updates: Partial<GlobalSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
    logAction('ADMIN', 'Global Settings Updated', `Admin updated system settings: ${JSON.stringify(updates)}`);
  };

  const setGlobalCurrency = (name: string, symbol: string) => {
    setSettings(prev => ({ ...prev, currency: name, currencySymbol: symbol }));
    logAction('ADMIN', 'Currency Updated', `System currency changed to ${name} (${symbol})`);
  };

  const value = {
    currentUser,
    users,
    tasks,
    proofs,
    withdrawals,
    logs,
    settings,
    setCurrentUser,
    login,
    register,
    addTask,
    updateTasksStatus,
    submitProof,
    reviewProof,
    requestWithdrawal,
    reviewWithdrawal,
    updateUserSettings,
    updateGlobalSettings,
    setGlobalCurrency,
    logAction
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useApp must be used within an AppProvider');
  return context;
};
