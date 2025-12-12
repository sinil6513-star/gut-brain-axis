import React, { useState, useRef, useEffect, useCallback } from 'react';
import { TOPICS } from './constants';
import { Message, Topic } from './types';
import { sendMessageToGemini, initializeChat } from './services/geminiService';
import TopicButton from './components/TopicButton';
import ChatMessage from './components/ChatMessage';
import { Send, Menu, Sparkles, BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: '안녕하세요! 장뇌축(Gut-Brain Axis) 탐험기에 오신 것을 환영합니다.\n장과 뇌의 신비로운 연결고리에 대해 무엇이든 물어보세요.\n아래 주제 버튼을 눌러 시작할 수도 있습니다.',
      timestamp: Date.now()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chat session on mount
  useEffect(() => {
    initializeChat();
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = useCallback(async (text: string, media?: Message['media']) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // If on mobile/sidebar mode, close sidebar after selection if open
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }

    try {
      const responseText = await sendMessageToGemini(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now(),
        media: media // Attach media if present
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: '오류가 발생했습니다. 다시 시도해 주세요.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const handleTopicClick = (topic: Topic) => {
    handleSendMessage(topic.prompt, topic.relatedMedia);
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="flex h-screen bg-slate-50 relative overflow-hidden">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar / Topic Grid Area */}
      <aside className={`
        fixed md:relative z-30 w-80 h-full bg-white border-r border-slate-200 flex flex-col shadow-xl md:shadow-none transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
          <div className="flex items-center gap-2 mb-1">
            <BrainCircuit className="w-6 h-6" />
            <h1 className="text-xl font-bold tracking-tight">Gut-Brain Axis</h1>
          </div>
          <p className="text-xs text-indigo-100 opacity-90">장뇌축 신호전달물질 탐험기</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
          <div className="grid grid-cols-1 gap-3">
            {TOPICS.map((topic) => (
              <div key={topic.id} className="h-20">
                <TopicButton 
                  topic={topic} 
                  onClick={handleTopicClick}
                  disabled={isLoading}
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-4 border-t border-slate-100 bg-slate-50 text-xs text-slate-500 text-center">
          AI Chatbot powered by Gemini
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full w-full relative">
        
        {/* Mobile Header */}
        <header className="md:hidden h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 z-10 shrink-0">
          <div className="flex items-center gap-2">
            <BrainCircuit className="text-indigo-600 w-6 h-6" />
            <span className="font-bold text-slate-800">Gut-Brain Explorer</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </header>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 scroll-smooth">
          <div className="max-w-3xl mx-auto w-full pb-4">
             {messages.map((msg) => (
               <ChatMessage key={msg.id} message={msg} />
             ))}
             {isLoading && (
               <div className="flex justify-start w-full mb-6 animate-pulse">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                     <Sparkles size={18} />
                   </div>
                   <div className="bg-slate-100 rounded-2xl rounded-tl-none p-4 text-slate-500 text-sm">
                     AI가 답변을 생각하고 있습니다...
                   </div>
                 </div>
               </div>
             )}
             <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-200 shrink-0">
          <div className="max-w-3xl mx-auto w-full">
            <form onSubmit={handleInputSubmit} className="relative flex items-center">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="장뇌축에 대해 궁금한 점을 입력하세요..."
                disabled={isLoading}
                className="w-full pl-5 pr-12 py-4 bg-slate-100 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-inner text-slate-800 placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className={`
                  absolute right-2 p-2.5 rounded-full text-white transition-all
                  ${isLoading || !inputText.trim() 
                    ? 'bg-slate-300 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg active:scale-90'}
                `}
              >
                <Send size={20} />
              </button>
            </form>
            <p className="text-center text-xs text-slate-400 mt-2">
              Gemini AI는 실수를 할 수 있습니다. 중요한 의학적 정보는 전문가와 상의하세요.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;