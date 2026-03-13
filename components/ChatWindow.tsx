
import React, { useState } from 'react';
import { User, MessageData } from '../types';

interface ChatWindowProps {
  user: User;
  messages: MessageData[];
  onSendMessage: (content: string) => void;
  onPopMessage: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ user, messages, onSendMessage, onPopMessage }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col h-[500px] w-full max-w-sm bg-[#e5ddd5] border border-gray-300 rounded-lg shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-[#075e54] text-white p-3 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
            {user.charAt(5)}
          </div>
          <div>
            <h3 className="font-bold leading-none">{user}</h3>
            <span className="text-xs text-green-200">online</span>
          </div>
        </div>
        <button 
          onClick={onPopMessage}
          title="Simulate POP (Undo last message)"
          className="hover:bg-[#128c7e] p-2 rounded-full transition-colors text-sm"
        >
          <i className="fa-solid fa-rotate-left"></i>
        </button>
      </div>

      {/* Messages Area - LIFO Display: Newest at the top */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 relative">
        {messages.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500 italic text-sm">
            No messages yet...
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div 
            key={msg.id}
            className={`max-w-[85%] p-2 rounded-lg text-sm shadow-sm animate-in fade-in slide-in-from-top-2 duration-300 ${
              msg.sender === user 
                ? 'bg-[#dcf8c6] self-end rounded-tr-none' 
                : 'bg-white self-start rounded-tl-none'
            } ${idx === 0 ? 'border-2 border-green-500' : ''}`}
          >
            <div className="font-bold text-[10px] text-gray-500 mb-1">
              {msg.sender === user ? 'You' : msg.sender}
            </div>
            <p className="text-gray-800 break-words">{msg.content}</p>
            <div className="text-[9px] text-gray-400 text-right mt-1">
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              {idx === 0 && <span className="ml-2 font-bold text-green-600">(TOP OF STACK)</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-[#f0f0f0] p-3 flex gap-2 items-center border-t border-gray-200">
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 bg-white text-black rounded-full px-4 py-2 text-sm focus:outline-none shadow-inner"
        />
        <button 
          onClick={handleSend}
          className="bg-[#128c7e] text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#075e54] transition-colors shadow-md"
        >
          <i className="fa-solid fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
