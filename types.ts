
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export enum TaskStatus {
  PUBLISHED = 'PUBLISHED',
  HOLD = 'HOLD',
  DELETED = 'DELETED'
}

export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface User {
  id: string;
  email: string;
  balance: number;
  role: UserRole;
  status: 'Active' | 'Blocked';
  registrationDate: string;
  stats: {
    tasksCompleted: number;
    tasksRejected: number;
    totalEarnings: number;
    totalWithdrawals: number;
    withdrawalSuccess: number;
    withdrawalRejected: number;
    riskLevel: RiskLevel;
  };
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
  limit: number;
  claimed: number;
  instructions: string;
  status: TaskStatus;
  createdAt: string;
}

export interface TaskProof {
  id: string;
  taskId: string;
  userId: string;
  userEmail: string;
  taskTitle: string;
  screenshot: string; // base64
  status: RequestStatus;
  rejectionReason?: string;
  adminNote?: string;
  submittedAt: string;
}

export interface Withdrawal {
  id: string;
  userId: string;
  userEmail: string;
  amount: number;
  network: 'BEP20' | 'TRC20';
  walletAddress: string;
  status: RequestStatus;
  requestedAt: string;
}

export interface AppLog {
  id: string;
  type: 'ADMIN' | 'USER' | 'SYSTEM';
  action: string;
  details: string;
  timestamp: string;
}

export interface GlobalSettings {
  currency: string;
  currencySymbol: string;
  minWithdrawal: number;
}
