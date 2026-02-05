import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon, Download, Trash2 } from 'lucide-react';
import { ImageMode, ImageHistoryItem } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';

interface ImageStudioProps {
  setApiKeyModalOpen: (open: boolean) => void;
}

export const ImageStudio: React.FC<ImageStudioProps> = ({ setApiKeyModalOpen }) => {
  const [mode, setMode] = useState<ImageMode>('Generate');
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useLocalStorage<ImageHistoryItem[]>('imageHistory', []);

  const modes: ImageMode[] = ['Generate', 'Edit', 'Variations', 'Upscale', 'Reference', 'Outpaint'];
  const aspectRatios = ['1:1', '16:9', '9:16', '4:3', '3:4'];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    try {
      // Simulate image generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newItem: ImageHistoryItem = {
        id: uuidv4(),
        prompt,
        generatedImageId: uuidv4(),
        settings: {
          mode,
          aspectRatio,
          activeCheatKeys: [],
          noGuard: false,
          enhanceBackground: false,
          removeBackground: false,
          creativity: 0.5,
        },
      };

      setHistory([newItem, ...history]);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = (id: string) => {
    setHistory(history.filter(item => item.id !== id));
  };

  return (
    <div className="h-full flex flex-col bg-gray-900/50">
      {/* Header */}
      <div className="bg-gray-800/80 backdrop-blur-md border-b border-gray-700 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <ImageIcon className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">이미지 스튜디오</h1>
        </div>

        {/* Mode Selection */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {modes.map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                mode === m
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Aspect Ratio */}
        <div className="flex gap-2 mb-4">
          {aspectRatios.map((ratio) => (
            <button
              key={ratio}
              onClick={() => setAspectRatio(ratio)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                aspectRatio === ratio
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>

        {/* Prompt Input */}
        <div className="flex gap-3">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="이미지를 설명해주세요..."
            className="flex-1 bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={3}
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            {isGenerating ? '생성 중...' : '생성'}
          </button>
        </div>
      </div>

      {/* History */}
      <div className="flex-1 overflow-y-auto p-6">
        <h2 className="text-xl font-bold text-white mb-4">생성 히스토리</h2>
        {history.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>아직 생성된 이미지가 없습니다</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((item) => (
              <div key={item.id} className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-all">
                <div className="aspect-video bg-gray-700 flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-gray-500" />
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-300 mb-2 line-clamp-2">{item.prompt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{item.settings.mode} • {item.settings.aspectRatio}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
