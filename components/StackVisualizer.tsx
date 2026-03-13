
import React from 'react';
import { MessageData } from '../types';

interface StackVisualizerProps {
  storageMessages: MessageData[]; // Bottom to Top
}

const StackVisualizer: React.FC<StackVisualizerProps> = ({ storageMessages }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-md p-6 bg-white rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <i className="fa-solid fa-layer-group text-blue-500"></i>
        Internal Stack Storage
      </h2>

      <div className="w-full flex flex-col-reverse gap-1 border-x-4 border-b-4 border-gray-300 rounded-b-lg p-2 min-h-[300px] bg-gray-50 relative">
        {/* Label for Bottom */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400 uppercase tracking-widest">
          Stack Bottom (Oldest)
        </div>
        
        {/* Label for Top */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-blue-500 uppercase tracking-widest flex items-center gap-1">
          <i className="fa-solid fa-arrow-down animate-bounce"></i>
          Stack Top (Latest)
        </div>

        {storageMessages.length === 0 && (
          <div className="flex flex-1 items-center justify-center text-gray-400 italic text-sm">
            Stack is empty
          </div>
        )}

        {storageMessages.map((msg, idx) => (
          <div 
            key={msg.id}
            className={`w-full p-3 rounded border-l-4 transition-all duration-500 ${
              idx === storageMessages.length - 1 
                ? 'bg-blue-100 border-blue-500 shadow-md transform scale-105' 
                : 'bg-white border-gray-200 opacity-80'
            }`}
          >
            <div className="flex justify-between items-start mb-1">
              <span className="text-[10px] font-bold text-blue-600 uppercase">
                {idx === storageMessages.length - 1 ? 'TOP Node' : `Node ${idx}`}
              </span>
              <span className="text-[9px] text-gray-400">
                {msg.sender}
              </span>
            </div>
            <p className="text-xs text-gray-700 truncate">{msg.content}</p>
            <div className="text-[8px] text-gray-400 mt-1 flex justify-between">
               <span>Next: {idx > 0 ? `Node ${idx - 1}` : 'NULL'}</span>
               <span>{msg.timestamp.toLocaleTimeString()}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 w-full grid grid-cols-2 gap-4 text-xs">
        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
          <h4 className="font-bold text-gray-600 mb-1">LIFO Behavior</h4>
          <p className="text-gray-500">Last message pushed is the first message accessible (PEEK/POP).</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
          <h4 className="font-bold text-gray-600 mb-1">Display Logic</h4>
          <p className="text-gray-500">Traverse Top → Next to show latest first in chat windows.</p>
        </div>
      </div>
    </div>
  );
};

export default StackVisualizer;
