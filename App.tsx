
import React, { useState, useCallback, useMemo } from 'react';
import { User, MessageData, OperationLog } from './types';
import { MessageStack } from './linkedListStack';
import ChatWindow from './components/ChatWindow';
import StackVisualizer from './components/StackVisualizer';

const App: React.FC = () => {
  // Using a state key to force re-render when the stack (which is a class instance) changes
  const [stackUpdateKey, setStackUpdateKey] = useState(0);
  const [logs, setLogs] = useState<OperationLog[]>([]);
  
  // Create our persistent Stack instance
  // We use useMemo to keep the same instance across renders
  const stack = useMemo(() => new MessageStack(), []);

  const addLog = useCallback((type: 'PUSH' | 'POP', message: string) => {
    const newLog: OperationLog = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      message,
      timestamp: new Date()
    };
    setLogs(prev => [newLog, ...prev].slice(0, 10)); // Keep last 10 logs
  }, []);

  const handleSendMessage = useCallback((content: string, sender: User) => {
    const newMessage: MessageData = {
      id: Math.random().toString(36).substr(2, 9),
      content,
      sender,
      timestamp: new Date()
    };

    stack.push(newMessage);
    addLog('PUSH', `"${content}" from ${sender}`);
    setStackUpdateKey(prev => prev + 1);
  }, [stack, addLog]);

  const handlePopMessage = useCallback(() => {
    const popped = stack.pop();
    if (popped) {
      addLog('POP', `"${popped.content}" by ${popped.sender}`);
    } else {
      addLog('POP', 'Attempted to pop empty stack');
    }
    setStackUpdateKey(prev => prev + 1);
  }, [stack, addLog]);

  // Derived data for rendering
  const displayMessages = stack.toArray(); // Top to Bottom
  const storageMessages = stack.toInternalStorageArray(); // Bottom to Top

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-8 px-4 overflow-x-hidden">
      {/* App Header */}
      <header className="text-center mb-12 max-w-4xl">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-2 flex items-center justify-center gap-3">
          <i className="fa-brands fa-whatsapp text-green-500 text-5xl"></i>
          Stack Messaging Demo
        </h1>
        <p className="text-slate-500 font-medium text-lg">
          Visualizing Linked-List based <span className="text-blue-600">LIFO Stack</span> behavior in real-time messaging.
        </p>
        <div className="flex gap-4 mt-6 justify-center">
          <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            PUSH = Send Message
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            POP = Delete Latest
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            LIFO = Display Latest First
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Chat Windows Column */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-items-center">
          <div className="w-full flex flex-col items-center">
            <ChatWindow 
              user="User A" 
              messages={displayMessages} 
              onSendMessage={(content) => handleSendMessage(content, 'User A')}
              onPopMessage={handlePopMessage}
            />
            <div className="mt-4 p-4 bg-green-50 text-green-800 rounded-lg text-xs border border-green-100 max-w-sm">
              <p><strong>Note:</strong> Messages appear at the <strong>TOP</strong> of the chat immediately after a <strong>PUSH</strong> operation. This matches the Stack's access pattern.</p>
            </div>
          </div>

          <div className="w-full flex flex-col items-center">
            <ChatWindow 
              user="User B" 
              messages={displayMessages} 
              onSendMessage={(content) => handleSendMessage(content, 'User B')}
              onPopMessage={handlePopMessage}
            />
            <div className="mt-4 p-4 bg-blue-50 text-blue-800 rounded-lg text-xs border border-blue-100 max-w-sm">
              <p><strong>Shared Context:</strong> Both windows reflect the same internal <strong>MessageStack</strong> state. When A sends, B sees it at the Top.</p>
            </div>
          </div>
        </div>

        {/* Stack View Column */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <StackVisualizer storageMessages={storageMessages} />

          {/* Operation Logs */}
          <div className="bg-slate-900 text-white rounded-xl p-6 shadow-2xl border-4 border-slate-800">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4 flex justify-between items-center">
              <span>Stack Operations Log</span>
              <span className="bg-slate-700 px-2 py-0.5 rounded text-[10px] text-slate-300">Live</span>
            </h3>
            <div className="space-y-3 font-mono text-xs max-h-48 overflow-y-auto custom-scrollbar">
              {logs.length === 0 && <p className="text-slate-600 italic">Awaiting operations...</p>}
              {logs.map(log => (
                <div key={log.id} className="border-l-2 border-slate-700 pl-3 py-1 flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className={log.type === 'PUSH' ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
                      {log.type}
                    </span>
                    <span className="text-slate-500">{log.timestamp.toLocaleTimeString()}</span>
                  </div>
                  <p className="text-slate-300 truncate" title={log.message}>{log.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 text-slate-400 text-sm font-medium">
        Designed for Data Structures & Algorithms Education &bull; 2026
      </footer>

      {/* Internal Custom Scrollbar Style */}
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1e293b;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #475569;
          border-radius: 10px;
        }
      `}} />
    </div>
  );
};

export default App;
