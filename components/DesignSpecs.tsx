import React from 'react';
import { 
  Database, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export const DesignSpecs: React.FC = () => {
  return (
    <div className="space-y-12 max-w-4xl mx-auto pb-20">
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-400 rounded-lg">
            <Layers size={24} />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Product Strategy</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-green-500" size={18} /> MVP Scope
            </h3>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 list-disc pl-4">
              <li>Authentication (Email/SSO) and Basic Profiles</li>
              <li>Announcement Feed with Push Notifications</li>
              <li>Class/Club Channel Messaging (Real-time)</li>
              <li>Teacher Content Creation Portal</li>
              <li>Schedule Sync & Reminders</li>
            </ul>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm flex flex-col justify-center">
            <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Clock className="text-indigo-500 dark:text-indigo-400" size={18} /> Phase 2 Roadmap
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 italic">
              "we can work together to finish it"
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-400 rounded-lg">
            <Database size={24} />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Information Architecture</h2>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900/50">
            <h4 className="font-bold text-gray-800 dark:text-white">High-Level Schema</h4>
          </div>
          <div className="p-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-slate-700">
                  <th className="py-2 font-bold text-gray-500 dark:text-gray-400 uppercase tracking-tighter">Entity</th>
                  <th className="py-2 font-bold text-gray-500 dark:text-gray-400 uppercase tracking-tighter">Key Attributes</th>
                  <th className="py-2 font-bold text-gray-500 dark:text-gray-400 uppercase tracking-tighter">Relationships</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-slate-700 text-gray-700 dark:text-gray-300">
                <tr>
                  <td className="py-3 font-semibold">Users</td>
                  <td className="py-3">ID, Name, Role, Email, SchoolID</td>
                  <td className="py-3">1:N with Messages, N:M Enrollments</td>
                </tr>
                <tr>
                  <td className="py-3 font-semibold">Classes</td>
                  <td className="py-3">ID, Code, Name, Schedule, TeacherID</td>
                  <td className="py-3">1:N Channels, N:M Students</td>
                </tr>
                <tr>
                  <td className="py-3 font-semibold">Messages</td>
                  <td className="py-3">ID, Content, Timestamp, SenderID, ChannelID</td>
                  <td className="py-3">N:1 Channels, N:1 Users</td>
                </tr>
                <tr>
                  <td className="py-3 font-semibold">Clubs</td>
                  <td className="py-3">ID, Name, LeaderID, Visibility</td>
                  <td className="py-3">N:M Memberships</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-400 rounded-lg">
            <Cpu size={24} />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Tech Stack</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-indigo-600 dark:bg-indigo-800 text-white p-6 rounded-2xl shadow-lg">
            <h4 className="font-bold mb-4 border-b border-white/20 pb-2">Frontend</h4>
            <p className="text-sm font-medium">React Native (Expo)</p>
            <p className="text-xs text-indigo-100 mt-1">Cross-platform iOS/Android support with shared business logic.</p>
          </div>
          <div className="bg-gray-800 dark:bg-slate-950 text-white p-6 rounded-2xl shadow-lg">
            <h4 className="font-bold mb-4 border-b border-white/20 pb-2">Backend</h4>
            <p className="text-sm font-medium">Node.js + Supabase</p>
            <p className="text-xs text-gray-400 mt-1">PostgreSQL for data, Auth, and Real-time WebSockets (Realtime DB).</p>
          </div>
          <div className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-800 dark:text-indigo-300 p-6 rounded-2xl shadow-lg border border-indigo-200 dark:border-indigo-800">
            <h4 className="font-bold mb-4 border-b border-indigo-200 dark:border-indigo-800 pb-2">Infrastructure</h4>
            <p className="text-sm font-medium">Vercel / AWS S3</p>
            <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-1">CI/CD through GitHub Actions. Media via S3 + CloudFront CDN.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-400 rounded-lg">
            <ShieldCheck size={24} />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Security & Privacy</h2>
        </div>
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800 dark:text-white mb-1">FERPA & GDPR Compliance</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Strict data isolation between schools. All PII is encrypted at rest using AES-256. Automatic audit logs for all admin actions.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800 dark:text-white mb-1">Moderation Architecture</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Keyword filtering, reporting mechanism for students, and Shadow-banning capabilities for disruptive users. Content hashing to prevent prohibited media re-upload.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};