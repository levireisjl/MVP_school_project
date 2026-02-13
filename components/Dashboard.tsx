
import React from 'react';
import { User, Role } from '../types.ts';
import { announcements, classes, clubs } from '../mockData.ts';
import { Calendar, Users, Megaphone, ArrowRight } from 'lucide-react';

interface DashboardProps {
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="space-y-6">
      <div className="bg-indigo-600 dark:bg-indigo-700 rounded-2xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}! 👋</h2>
          <p className="text-indigo-100 max-w-lg">
            You have {announcements.filter(a => a.category === 'URGENT').length} urgent announcements to review and {classes.length} classes scheduled for today.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20 text-center min-w-[100px]">
            <p className="text-2xl font-bold">{classes.length}</p>
            <p className="text-xs text-indigo-200 uppercase tracking-wider">Classes</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20 text-center min-w-[100px]">
            <p className="text-2xl font-bold">{clubs.length}</p>
            <p className="text-xs text-indigo-200 uppercase tracking-wider">Clubs</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Announcements */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
              <Megaphone className="text-indigo-600 dark:text-indigo-400" size={20} />
              Recent Announcements
            </h3>
            <button className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </button>
          </div>
          
          <div className="grid gap-4">
            {announcements.map((ann) => (
              <div key={ann.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    ann.category === 'URGENT' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  }`}>
                    {ann.category}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">2h ago</span>
                </div>
                <h4 className="font-bold text-gray-800 dark:text-white mb-1">{ann.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">{ann.content}</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                    {ann.authorName[0]}
                  </div>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{ann.authorName}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule Preview */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <Calendar className="text-indigo-600 dark:text-indigo-400" size={20} />
            Upcoming Classes
          </h3>
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden">
            {classes.map((c, i) => (
              <div key={c.id} className={`p-4 ${i !== classes.length - 1 ? 'border-b border-gray-50 dark:border-slate-700' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-slate-700 flex flex-col items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <span className="text-[10px] font-bold leading-none">OCT</span>
                    <span className="text-lg font-bold leading-none">{4 + i}</span>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-800 dark:text-white">{c.name}</h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{c.schedule}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2 mt-8">
            <Users className="text-indigo-600 dark:text-indigo-400" size={20} />
            Recommended Clubs
          </h3>
          <div className="space-y-3">
            {clubs.slice(0, 2).map(club => (
              <div key={club.id} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm flex items-center gap-3">
                <img src={club.bannerUrl} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <h5 className="text-sm font-bold text-gray-800 dark:text-white">{club.name}</h5>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{club.memberCount} members</p>
                </div>
                <button className="text-xs font-bold text-indigo-600 dark:text-indigo-400 px-3 py-1 bg-indigo-50 dark:bg-slate-700 rounded-full hover:bg-indigo-100 dark:hover:bg-slate-600">
                  Join
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
