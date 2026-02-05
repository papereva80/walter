import React from 'react';
import { Image, Video, FileText, Mic, Radio, LucideIcon } from 'lucide-react';
import { Studio } from '../types';

interface SidebarProps {
  activeStudio: Studio;
  setActiveStudio: (studio: Studio) => void;
}

interface StudioItem {
  id: Studio;
  icon: LucideIcon;
  label: string;
}

const studios: StudioItem[] = [
  { id: Studio.Image, icon: Image, label: '이미지' },
  { id: Studio.Video, icon: Video, label: '비디오' },
  { id: Studio.PromptLab, icon: FileText, label: '프롬프트' },
  { id: Studio.Audio, icon: Mic, label: '오디오' },
  { id: Studio.Recording, icon: Radio, label: '녹음' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeStudio, setActiveStudio }) => {
  return (
    <aside className="w-20 bg-gray-800/90 backdrop-blur-md border-r border-gray-700 flex flex-col items-center py-6 space-y-6">
      <div className="text-2xl font-bold text-blue-400 mb-4">
        🎬
      </div>
      {studios.map((studio) => {
        const Icon = studio.icon;
        const isActive = activeStudio === studio.id;
        return (
          <button
            key={studio.id}
            onClick={() => setActiveStudio(studio.id)}
            className={`
              w-14 h-14 rounded-xl flex flex-col items-center justify-center
              transition-all duration-200 group relative
              ${isActive 
                ? 'bg-blue-500/20 text-blue-400 shadow-lg shadow-blue-500/20' 
                : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
              }
            `}
            title={studio.label}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">{studio.label}</span>
            {isActive && (
              <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-400 rounded-r"></div>
            )}
          </button>
        );
      })}
    </aside>
  );
};

export default Sidebar;
