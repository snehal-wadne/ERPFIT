import React, { useState } from 'react';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import WorkspaceSelection from './pages/setup/WorkspaceSelection';
import Dashboard from './pages/dashboard/Dashboard';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [userSession, setUserSession] = useState(null);
  const [activeWorkspace, setActiveWorkspace] = useState({
    organization: 'Flora Institute of Technology, Pune',
    branch: 'Main Campus',
    department: 'Computer Engineering',
    academicYear: '2026-27',
  });

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 flex flex-col justify-center">
      {/* 1. LOGIN PAGE */}
      {currentView === 'login' && (
        <Login
          onNavigateToSignup={() => setCurrentView('signup')}
          onLoginSuccess={(userData) => {
            setUserSession(userData);
            setCurrentView('workspace');
          }}
        />
      )}

      {/* 2. SIGN UP PAGE */}
      {currentView === 'signup' && (
        <Signup onNavigateToLogin={() => setCurrentView('login')} />
      )}

      {/* 3. WORKSPACE SELECTION PAGE */}
      {currentView === 'workspace' && (
        <WorkspaceSelection
          onBackToLogin={() => {
            setUserSession(null);
            setCurrentView('login');
          }}
          onWorkspaceSelected={(workspace) => {
            setActiveWorkspace(workspace);
            setCurrentView('dashboard');
          }}
        />
      )}

      {/* 4. MAIN DASHBOARD PAGE */}
      {currentView === 'dashboard' && (
        <Dashboard
          userSession={userSession}
          activeWorkspace={activeWorkspace}
          onLogout={() => {
            setUserSession(null);
            setCurrentView('login');
          }}
          onSwitchWorkspace={() => {
            setCurrentView('workspace');
          }}
        />
      )}
    </div>
  );
}

export default App;
