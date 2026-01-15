
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './state/store';
import { UserRole } from './types';
import { Layout } from './components/Layout';

// Views
import Login from './views/Auth/Login';
import SignUp from './views/Auth/SignUp';
import Dashboard from './views/Admin/Dashboard';
import TaskManagement from './views/Admin/TaskManagement';
import ProofReview from './views/Admin/ProofReview';
import UserManagement from './views/Admin/UserManagement';
import AdminSettings from './views/Admin/Settings';
import AdminWithdrawals from './views/Admin/Withdrawals';
import AdminLogs from './views/Admin/Logs';
import UserTasks from './views/User/Tasks';
import UserWithdrawals from './views/User/Withdrawals';
import UserBalance from './views/User/Balance';
import UserProfile from './views/User/Profile';

const ProtectedRoute: React.FC<{ children: React.ReactNode, role?: UserRole }> = ({ children, role }) => {
  const { currentUser } = useApp();
  
  if (!currentUser) return <Navigate to="/login" replace />;
  if (role && currentUser.role !== role) return <Navigate to={currentUser.role === UserRole.ADMIN ? '/admin' : '/'} replace />;
  
  return <Layout>{children}</Layout>;
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Layout><Login /></Layout>} />
          <Route path="/signup" element={<Layout><SignUp /></Layout>} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute role={UserRole.ADMIN}><Dashboard /></ProtectedRoute>} />
          <Route path="/admin/tasks" element={<ProtectedRoute role={UserRole.ADMIN}><TaskManagement /></ProtectedRoute>} />
          <Route path="/admin/proofs" element={<ProtectedRoute role={UserRole.ADMIN}><ProofReview /></ProtectedRoute>} />
          <Route path="/admin/withdrawals" element={<ProtectedRoute role={UserRole.ADMIN}><AdminWithdrawals /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute role={UserRole.ADMIN}><UserManagement /></ProtectedRoute>} />
          <Route path="/admin/logs" element={<ProtectedRoute role={UserRole.ADMIN}><AdminLogs /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute role={UserRole.ADMIN}><AdminSettings /></ProtectedRoute>} />

          {/* User Routes */}
          <Route path="/" element={<ProtectedRoute role={UserRole.USER}><UserTasks /></ProtectedRoute>} />
          <Route path="/balance" element={<ProtectedRoute role={UserRole.USER}><UserBalance /></ProtectedRoute>} />
          <Route path="/withdrawals" element={<ProtectedRoute role={UserRole.USER}><UserWithdrawals /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute role={UserRole.USER}><UserProfile /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;
