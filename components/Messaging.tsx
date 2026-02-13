
import React, { useState } from 'react';
import { User, Message as IMessage, Channel } from '../types.ts';
import { channels as mockChannels, mockMessages, currentUser } from '../mockData.ts';
import { Send, Hash, Search, Plus, MoreVertical, Image, Paperclip } from 'lucide-react';

interface MessagingProps {
  user: User;
}

export const Messaging: React.FC<MessagingProps> = ({ user }) => {
  const [selectedChannel, setSelectedChannel] = useState<Channel>(mockChannels[0]);
  const [messages, setMessages] = useState<IMessage[]>(mockMessages);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    const newMessage: IMessage = {
      id: Date.now().toString(),
      senderId: user.id,
      senderName: user.name,
      senderAvatar: user.avatar,
      content: inputValue,
      timestamp: new Date().toISOString(),
      channelId: selectedChannel.id
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  return (
    <div className="flex h-[calc(100vh-12rem)] bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-xl transition-colors duration-300">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-50 dark:bg-slate-900 border-r border-gray-200 dark:border-slate-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between">
          <h3 className="font-bold text-gray-800 dark:text-white">Messages</h3>
          <button className="p-1 text-gray-400 hover:text-indigo-600"><Plus size={20}/></button>
        </div>
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-800 dark:text-white border border-gray-200 dark:border-slate-700 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 py-2">Channels</p>
          {mockChannels.map(channel => (
            <button
              key={channel.id}
              onClick={() => setSelectedChannel(channel)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedChannel.id === channel.id ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-800'
              }`}
            >
              <Hash size={16} className={selectedChannel.id === channel.id ? 'text-indigo-200' : 'text-gray-400'} />
              <span className="truncate">{channel.name}</span>
            </button>
          ))}
          
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 py-2 mt-4">Direct Messages</p>
          {['Sarah Smith', 'John Doe', 'Study Group'].map((name, i) => (
            <button key={i} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-800 transition-colors">
              <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 flex-shrink-0" />
              <span className="truncate">{name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between bg-white dark:bg-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-slate-700 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Hash size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800 dark:text-white">{selectedChannel.name}</h4>
              <p className="text-xs text-gray-400 dark:text-gray-500"># Class-wide discussion channel</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={20}/></button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50 dark:bg-slate-900/50">
          {messages.filter(m => m.channelId === selectedChannel.id).map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.senderId === user.id ? 'flex-row-reverse' : ''}`}>
              <img src={msg.senderAvatar} className="w-10 h-10 rounded-full border border-gray-200 dark:border-slate-700" alt="avatar" />
              <div className={`max-w-[70%] ${msg.senderId === user.id ? 'items-end' : ''} flex flex-col`}>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-xs font-bold text-gray-800 dark:text-white">{msg.senderName}</span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500">10:45 AM</span>
                </div>
                <div className={`p-3 rounded-2xl shadow-sm text-sm ${
                  msg.senderId === user.id ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-slate-700'
                }`}>
                  {msg.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800">
          <div className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-2 flex items-center gap-2 shadow-inner">
            <button className="p-2 text-gray-400 hover:text-indigo-600"><Plus size={20}/></button>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={`Message #${selectedChannel.name}...`}
              className="flex-1 bg-transparent py-2 px-1 text-sm outline-none placeholder:text-gray-400 dark:text-white"
            />
            <div className="flex items-center gap-1 border-l border-gray-200 dark:border-slate-700 pl-2">
              <button className="p-2 text-gray-400 hover:text-indigo-600"><Image size={18}/></button>
              <button className="p-2 text-gray-400 hover:text-indigo-600"><Paperclip size={18}/></button>
              <button 
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="p-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50 hover:bg-indigo-700 transition-colors shadow-md"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
