import React from 'react';
import { Topic } from '../types';
import * as Icons from 'lucide-react';

interface TopicButtonProps {
  topic: Topic;
  onClick: (topic: Topic) => void;
  disabled: boolean;
}

const TopicButton: React.FC<TopicButtonProps> = ({ topic, onClick, disabled }) => {
  // Dynamically resolve icon from lucide-react
  const IconComponent = (Icons as any)[topic.iconName] || Icons.HelpCircle;

  return (
    <button
      onClick={() => onClick(topic)}
      disabled={disabled}
      className={`
        flex flex-col items-center justify-center p-4 rounded-xl shadow-sm transition-all duration-200
        border-2 h-full w-full text-center hover:shadow-md hover:-translate-y-1 active:scale-95
        ${topic.color}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      <div className="mb-2 bg-white/60 p-2 rounded-full">
        <IconComponent size={24} />
      </div>
      <span className="font-semibold text-sm leading-tight break-keep">
        {topic.title}
      </span>
    </button>
  );
};

export default TopicButton;