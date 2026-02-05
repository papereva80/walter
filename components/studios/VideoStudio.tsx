import React, { useState } from 'react';
import { Video, Play, Download, Trash2, Sparkles } from 'lucide-react';
import { VideoHistoryItem } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';

interface VideoStudioProps {
  setApiKeyModalOpen: (open: boolean) => void;
}

const VideoStudio: React.FC<VideoStudioProps> = ({ setApiKeyModalOpen }) => {
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState('gemini-2.0-flash-exp');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [resolution, setResolution] = useState('720p');
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useLocalStorage<VideoHistoryItem[]>('videoHistory', []);

  const models = [
    { id: 'gemini-2.0-flash-exp', name: 'Gemini 2.0 Flash' },
    { id: 'gemini-exp-1206', name: 'Gemini Exp 1206' },
  ];

  const aspectRatios = ['16:9', '9:16', '1:1', '4:3'];
  const resolutions = ['720p', '1080p'];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    try {
      // Simulate video generation
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const newItem: VideoHistoryItem = {
        id: uuidv4(),
        prompt,
        videoId: uuidv4(),
        settings: {
          model,
          aspectRatio,
          resolution,
          noGuard: false,
          isProMode: false,
          prioritizeFreedom: false,
          removeBackground: false,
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
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
            <Video className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">비디오 스튜디오</h1>
        </div>

        {/* Model Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-300 mb-2">모델 선택</label>
          <div className="flex gap-2">
            {models.map((m) => (
              <button
                key={m.id}
                onClick={() => setModel(m.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  model === m.id
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        {/* Aspect Ratio & Resolution */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">화면 비율</label>
            <div className="flex flex-wrap gap-2">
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
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">해상도</label>
            <div className="flex gap-2">
              {resolutions.map((res) => (
                <button
                  key={res}
                  onClick={() => setResolution(res)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    resolution === res
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Prompt Input */}
        <div className="flex gap-3">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="비디오를 설명해주세요..."
            className="flex-1 bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={3}
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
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
            <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>아직 생성된 비디오가 없습니다</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((item) => (
              <div key={item.id} className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-all">
                <div className="aspect-video bg-gray-700 flex items-center justify-center relative group">
                  <Video className="w-12 h-12 text-gray-500" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-300 mb-2 line-clamp-2">{item.prompt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{item.settings.aspectRatio} • {item.settings.resolution}</span>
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

export default VideoStudio;
