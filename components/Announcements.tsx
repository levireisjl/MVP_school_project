
import React, { useState } from 'react';
import { User } from '../types.ts';
import { announcements } from '../mockData.ts';
import { Search, Filter, Bell, Clock, Calendar } from 'lucide-react';

export const Announcements: React.FC<{ user: User }> = ({ user }) => {
  const [filter, setFilter] = useState<'ALL' | 'URGENT' | 'GENERAL'>('ALL');

  const filteredAnnouncements = announcements.filter(a => 
    filter === 'ALL' || a.category === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Announcements</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Stay updated with the latest campus and class news.</p>
        </div>
        <div className="flex gap-2">
          <select 
            className="bg-white dark:bg-slate-800 dark:text-white border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            onChange={(e) => setFilter(e.target.value as any)}
          >
            <option value="ALL">All Categories</option>
            <option value="URGENT">Urgent Only</option>
            <option value="GENERAL">General News</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors shadow-md">
            <Bell size={18} /> Manage Notifications
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredAnnouncements.map((ann) => (
          <div key={ann.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    ann.category === 'URGENT' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  }`}>
                    {ann.category}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                    <Clock size={12} /> 2 hours ago
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{ann.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">{ann.content}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {ann.authorName[0]}
                    </div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{ann.authorName}</span>
                  </div>
                  {ann.classId && (
                    <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-slate-700 px-2 py-1 rounded">
                      <Calendar size={12} /> Related to MATH-202
                    </div>
                  )}
                </div>
              </div>
              <button className="text-indigo-600 dark:text-indigo-400 text-sm font-bold hover:underline self-start">
                Read Full Details
              </button>
            </div>
          </div>
        ))}

        {filteredAnnouncements.length === 0 && (
          <div className="text-center py-20 bg-gray-50 dark:bg-slate-800 rounded-2xl border-2 border-dashed border-gray-200 dark:border-slate-700">
            <p className="text-gray-400 dark:text-gray-500 font-medium">No announcements found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};
