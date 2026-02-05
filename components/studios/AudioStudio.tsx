import React, { useState } from 'react';
import { Mic, Play, Pause, Download, Trash2, Sparkles } from 'lucide-react';
import { AudioHistoryItem, Speaker } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';

const AudioStudio: React.FC = () => {
  const [mode, setMode] = useState<'simple' | 'advanced'>('simple');
  const [script, setScript] = useState('');
  const [speaker1, setSpeaker1] = useState<Speaker>({
    name: '화자 1',
    delivery: 'neutral',
    dialogue: '',
    voice: 'default',
  });
  const [speaker2, setSpeaker2] = useState<Speaker>({
    name: '화자 2',
    delivery: 'neutral',
    dialogue: '',
    voice: 'default',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useLocalStorage<AudioHistoryItem[]>('audioHistory', []);

  const deliveryStyles = ['neutral', 'cheerful', 'serious', 'calm', 'excited'];

  const handleGenerate = async () => {
    if (mode === 'simple' && !script.trim()) return;
    if (mode === 'advanced' && (!speaker1.dialogue.trim() || !speaker2.dialogue.trim())) return;

    setIsGenerating(true);
    try {
      // Simulate audio generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newItem: AudioHistoryItem = {
        id: uuidv4(),
        audioId: uuidv4(),
        ...(mode === 'simple' ? { script } : { speakers: [speaker1, speaker2] }),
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
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
            <Mic className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">오디오 스튜디오</h1>
        </div>

        {/* Mode Selection */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setMode('simple')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              mode === 'simple'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
            }`}
          >
            간단 모드
          </button>
          <button
            onClick={() => setMode('advanced')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              mode === 'advanced'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
            }`}
          >
            고급 모드
          </button>
        </div>

        {/* Simple Mode */}
        {mode === 'simple' && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">스크립트</label>
            <div className="flex gap-3">
              <textarea
                value={script}
                onChange={(e) => setScript(e.target.value)}
                placeholder="음성으로 변환할 텍스트를 입력하세요..."
                className="flex-1 bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none"
                rows={4}
              />
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !script.trim()}
                className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                {isGenerating ? '생성 중...' : '생성'}
              </button>
            </div>
          </div>
        )}

        {/* Advanced Mode */}
        {mode === 'advanced' && (
          <div className="space-y-4">
            {/* Speaker 1 */}
            <div className="bg-gray-700/30 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white mb-3">화자 1</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">전달 스타일</label>
                  <div className="flex flex-wrap gap-2">
                    {deliveryStyles.map((style) => (
                      <button
                        key={style}
                        onClick={() => setSpeaker1({ ...speaker1, delivery: style })}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          speaker1.delivery === style
                            ? 'bg-yellow-500 text-white'
                            : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">대사</label>
                  <textarea
                    value={speaker1.dialogue}
                    onChange={(e) => setSpeaker1({ ...speaker1, dialogue: e.target.value })}
                    placeholder="화자 1의 대사를 입력하세요..."
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none"
                    rows={2}
                  />
                </div>
              </div>
            </div>

            {/* Speaker 2 */}
            <div className="bg-gray-700/30 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white mb-3">화자 2</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">전달 스타일</label>
                  <div className="flex flex-wrap gap-2">
                    {deliveryStyles.map((style) => (
                      <button
                        key={style}
                        onClick={() => setSpeaker2({ ...speaker2, delivery: style })}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          speaker2.delivery === style
                            ? 'bg-yellow-500 text-white'
                            : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">대사</label>
                  <textarea
                    value={speaker2.dialogue}
                    onChange={(e) => setSpeaker2({ ...speaker2, dialogue: e.target.value })}
                    placeholder="화자 2의 대사를 입력하세요..."
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none"
                    rows={2}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !speaker1.dialogue.trim() || !speaker2.dialogue.trim()}
              className="w-full px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {isGenerating ? '생성 중...' : '오디오 생성'}
            </button>
          </div>
        )}
      </div>

      {/* History */}
      <div className="flex-1 overflow-y-auto p-6">
        <h2 className="text-xl font-bold text-white mb-4">생성 히스토리</h2>
        {history.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <Mic className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>아직 생성된 오디오가 없습니다</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div key={item.id} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mic className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    {item.script ? (
                      <p className="text-sm text-gray-300 line-clamp-2">{item.script}</p>
                    ) : (
                      <div className="text-sm text-gray-300">
                        <p className="line-clamp-1">{item.speakers?.[0].name}: {item.speakers?.[0].dialogue}</p>
                        <p className="line-clamp-1">{item.speakers?.[1].name}: {item.speakers?.[1].dialogue}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30 transition-colors">
                      <Play className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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

export default AudioStudio;
