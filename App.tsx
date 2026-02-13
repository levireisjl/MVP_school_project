
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout.tsx';
import { Dashboard } from './components/Dashboard.tsx';
import { Announcements } from './components/Announcements.tsx';
import { ClassList } from './components/ClassList.tsx';
import { ClubList } from './components/ClubList.tsx';
import { Messaging } from './components/Messaging.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { DesignSpecs } from './components/DesignSpecs.tsx';
import { currentUser as initialUser, teacherUser } from './mockData.ts';
import { User, Role } from './types.ts';

type View = 'dashboard' | 'announcements' | 'classes' | 'clubs' | 'messages' | 'admin' | 'specs';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [user, setUser] = useState<User>(initialUser);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle for demo purposes
  const toggleRole = () => {
    setUser(prev => prev.role === Role.STUDENT ? teacherUser : initialUser);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
        <Layout 
          user={user} 
          currentView={currentView} 
          setView={setCurrentView}
          toggleRole={toggleRole}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        >
          <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            {currentView === 'dashboard' && <Dashboard user={user} />}
            {currentView === 'announcements' && <Announcements user={user} />}
            {currentView === 'classes' && <ClassList user={user} />}
            {currentView === 'clubs' && <ClubList user={user} />}
            {currentView === 'messages' && <Messaging user={user} />}
            {currentView === 'admin' && <AdminDashboard user={user} />}
            {currentView === 'specs' && <DesignSpecs />}
          </div>
        </Layout>
      </div>
    </div>
  );
};

export default App;
