
import React from 'react';
import { User } from '../types.ts';
import { clubs } from '../mockData.ts';
import { Users, Search, Filter } from 'lucide-react';

export const ClubList: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Campus Clubs</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Connect with students who share your interests.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search clubs..." 
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 dark:text-white border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
            />
          </div>
          <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-400 transition-colors shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clubs.map((club) => (
          <div key={club.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm flex overflow-hidden group hover:shadow-xl transition-all">
            <div className="w-1/3 overflow-hidden">
              <img src={club.bannerUrl} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="flex-1 p-6 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{club.name}</h3>
                <span className="flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-full">
                  <Users size={12} /> {club.memberCount}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 flex-1 mb-4">{club.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {club.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold text-gray-400 bg-gray-50 dark:bg-slate-900/50 px-2 py-0.5 rounded border border-gray-100 dark:border-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
              <button className="w-full py-2 bg-indigo-600 dark:bg-indigo-700 text-white rounded-lg font-bold text-sm hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors shadow-md">
                Join Club
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
