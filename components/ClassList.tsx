
import React from 'react';
import { User } from '../types.ts';
import { classes } from '../mockData.ts';
import { Book, MoreVertical, Plus } from 'lucide-react';

export const ClassList: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">My Classes</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Fall Semester 2023-24</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
          <Plus size={18} className="text-indigo-600 dark:text-indigo-400" /> Join New Class
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div key={cls.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden hover:shadow-lg transition-all transform hover:-translate-y-1">
            <div className="h-32 bg-indigo-600 dark:bg-indigo-700 relative p-6 flex flex-col justify-end">
              <div className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer">
                <MoreVertical size={20} />
              </div>
              <h3 className="text-xl font-bold text-white">{cls.code}</h3>
            </div>
            <div className="p-6">
              <h4 className="font-bold text-gray-800 dark:text-white mb-2">{cls.name}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">{cls.description}</p>
              
              <div className="flex items-center justify-between py-4 border-t border-gray-50 dark:border-slate-700">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Schedule</span>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{cls.schedule}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Students</span>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{cls.studentCount} enrolled</span>
                </div>
              </div>

              <button className="w-full mt-2 py-3 bg-indigo-50 dark:bg-slate-700 text-indigo-700 dark:text-indigo-400 rounded-xl font-bold text-sm hover:bg-indigo-100 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-2">
                <Book size={16} /> Enter Classroom
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
