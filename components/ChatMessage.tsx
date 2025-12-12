import React from 'react';
import { Message } from '../types';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  // Simple Markdown parsing for bold text (**text**)
  const parseMarkdown = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-indigo-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  // Helper to extract YouTube Video ID
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[95%] md:max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
        
        {/* Avatar */}
        <div className={`
          flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
          ${isUser ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'}
        `}>
          {isUser ? <User size={18} /> : <Bot size={18} />}
        </div>

        {/* Bubble */}
        <div className={`
          p-4 rounded-2xl text-sm md:text-base shadow-sm whitespace-pre-wrap leading-relaxed overflow-hidden
          ${isUser 
            ? 'bg-indigo-600 text-white rounded-tr-none' 
            : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'}
        `}>
          {parseMarkdown(message.text)}
          
          {/* Media Rendering (Video - Local/MP4) */}
          {message.media && message.media.type === 'video' && (
            <div className="mt-4 rounded-lg overflow-hidden border border-slate-200/50 shadow-sm bg-black">
              <video 
                controls 
                autoPlay 
                muted 
                playsInline
                className="w-full h-auto max-h-[360px]"
                src={message.media.url}
              >
                비디오를 재생할 수 없습니다.
              </video>
            </div>
          )}

          {/* Media Rendering (Image) */}
          {message.media && message.media.type === 'image' && (
            <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <img 
                src={message.media.url} 
                alt="Visualization" 
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Media Rendering (YouTube) */}
          {message.media && message.media.type === 'youtube' && (
            <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 shadow-sm w-full bg-black">
              {(() => {
                const videoId = getYouTubeId(message.media.url);
                return videoId ? (
                   <div className="relative w-full pb-[56.25%]">
                      <iframe 
                        className="absolute top-0 left-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${videoId}`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      ></iframe>
                   </div>
                ) : (
                  <div className="p-4 bg-slate-100 text-slate-500 text-sm">
                    동영상을 불러올 수 없습니다.
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;