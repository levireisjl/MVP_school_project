import React from 'react';
import { 
  LayoutDashboard, 
  Megaphone, 
  BookOpen, 
  Users, 
  MessageSquare, 
  ShieldAlert, 
  LogOut,
  Repeat,
  Info,
  Sun,
  Moon
} from 'lucide-react';
import { User, Role } from '../types.ts';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  currentView: string;
  setView: (view: any) => void;
  toggleRole: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  user, 
  currentView, 
  setView, 
  toggleRole,
  isDarkMode,
  toggleDarkMode 
}) => {
  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'announcements', name: 'Announcements', icon: Megaphone },
    { id: 'classes', name: 'Classes', icon: BookOpen },
    { id: 'clubs', name: 'Clubs', icon: Users },
    { id: 'messages', name: 'Messages', icon: MessageSquare },
  ];

  if (user.role === Role.TEACHER || user.role === Role.ADMIN) {
    navItems.push({ id: 'admin', name: 'Admin Portal', icon: ShieldAlert });
  }

  navItems.push({ id: 'specs', name: 'Design Specs', icon: Info });

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-indigo-700 dark:bg-indigo-900 text-white flex-shrink-0 transition-colors duration-300 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <span className="bg-white text-indigo-700 p-1 rounded">EC</span>
            MVP EduConnect
          </h1>
          <div className="mt-8 flex items-center gap-3 p-3 bg-indigo-800 dark:bg-indigo-950 rounded-lg">
            <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-indigo-400" alt="avatar" />
            <div className="overflow-hidden">
              <p className="font-semibold text-sm truncate">{user.name}</p>
              <p className="text-xs text-indigo-300 uppercase tracking-wider">{user.role}</p>
            </div>
          </div>
          
          <button 
            onClick={toggleRole}
            className="mt-4 w-full flex items-center justify-center gap-2 text-xs bg-indigo-600 dark:bg-indigo-800 hover:bg-indigo-500 py-2 rounded transition-colors"
          >
            <Repeat size={14} /> Switch View
          </button>
        </div>

        <nav className="mt-2 px-4 space-y-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                  currentView === item.id 
                    ? 'bg-white text-indigo-700 shadow-md dark:bg-slate-700 dark:text-white' 
                    : 'text-indigo-100 hover:bg-indigo-600 dark:hover:bg-indigo-800'
                }`}
              >
                <Icon size={20} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="p-6">
          <button className="flex items-center gap-3 text-indigo-200 hover:text-white transition-colors text-sm font-medium mb-4">
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4 flex items-center justify-between sticky top-0 z-10 transition-colors duration-300">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white capitalize">
            {currentView.replace('-', ' ')}
          </h2>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleDarkMode}
              className="p-2 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-indigo-50 dark:hover:bg-slate-700 transition-all"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs text-gray-500 dark:text-gray-400">October 4, 2023</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Fall Semester</span>
            </div>
            <button className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-indigo-50 dark:hover:bg-slate-700 transition-colors">
              <Megaphone size={20} />
            </button>
          </div>
        </header>
        
        <div className="p-4 md:p-8 flex-1">
          {children}
        </div>

        {/* Footer */}
        <footer className="bg-white dark:bg-slate-800 border-t border-gray-100 dark:border-slate-700 py-4 px-8 transition-colors duration-300">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 font-medium">
            Levi Reis mvp
          </p>
        </footer>
      </main>
    </div>
  );
};