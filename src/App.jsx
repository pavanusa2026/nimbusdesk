import React, { useState, useEffect } from 'react';
import SignIn from './components/SignIn';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Toast from './components/Toast';
import ErrorBoundary from './components/ErrorBoundary';
import Dashboard from './pages/Dashboard';
import AskCopilot from './pages/AskCopilot';
import KnowledgeBase from './pages/KnowledgeBase';
import AgentQueue from './pages/AgentQueue';
import ValidationTests from './pages/ValidationTests';
import { initialQueue } from './utils/data';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('nimbus_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error('Error reading user from localStorage', e);
      return null;
    }
  });

  const [queue, setQueue] = useState(() => {
    try {
      const saved = localStorage.getItem('nimbus_queue');
      return saved ? JSON.parse(saved) : initialQueue;
    } catch (e) {
      console.error('Error reading queue from localStorage', e);
      return initialQueue;
    }
  });

  const [currentPage, setCurrentPage] = useState('dashboard');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('nimbus_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('nimbus_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('nimbus_queue', JSON.stringify(queue));
  }, [queue]);

  const handleSignIn = (user) => {
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleSignOut = () => {
    setCurrentUser(null);
  };

  const handleToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
  };

  const handleQueueTicket = (ticket) => {
    setQueue((prev) => [...prev, ticket]);
  };

  const unresolvedQueueCount = queue.filter(t => t.status !== 'resolved').length;

  if (!currentUser) {
    return <SignIn onSignIn={handleSignIn} onToast={handleToast} />;
  }

  return (
    <ErrorBoundary>
      <div id="app">
        <div className="shell">
          <Sidebar
            currentPage={currentPage}
            setCurrentPage={(page) => {
              setCurrentPage(page);
              setIsMobileMenuOpen(false);
            }}
            currentUser={currentUser}
            onSignOut={handleSignOut}
            queueCount={unresolvedQueueCount}
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          />
          
          {isMobileMenuOpen && (
            <div className="sidebar-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
          )}

          <div className="main">
            <Topbar 
              currentPage={currentPage} 
              onMenuClick={() => setIsMobileMenuOpen(true)} 
            />
            <div className="content">
              {currentPage === 'dashboard' && <Dashboard />}
              {currentPage === 'ask' && (
                <AskCopilot onToast={handleToast} onQueueTicket={handleQueueTicket} />
              )}
              {currentPage === 'kb' && <KnowledgeBase />}
              {currentPage === 'queue' && <AgentQueue queue={queue} />}
              {currentPage === 'tests' && <ValidationTests />}
            </div>
          </div>
        </div>
        <Toast message={toastMessage} show={showToast} onClose={() => setShowToast(false)} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
