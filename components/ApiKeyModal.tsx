import React, { useState } from 'react';
import { Key, X } from 'lucide-react';

interface ApiKeyModalProps {
  onKeySelected: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onKeySelected }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectKey = async () => {
    setIsLoading(true);
    try {
      if (window.aistudio && typeof window.aistudio.selectApiKey === 'function') {
        await window.aistudio.selectApiKey();
        onKeySelected();
      } else {
        // For development without AI Studio environment
        console.warn('AI Studio API not available');
        onKeySelected();
      }
    } catch (error) {
      console.error('Error selecting API key:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Key className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">API 키 필요</h2>
          </div>
        </div>
        
        <p className="text-gray-300 mb-6 leading-relaxed">
          비디오 생성 기능을 사용하려면 Gemini API 키가 필요합니다. 
          계속하려면 API 키를 선택해주세요.
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleSelectKey}
            disabled={isLoading}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '로딩 중...' : 'API 키 선택'}
          </button>
        </div>

        <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
          <p className="text-sm text-blue-200">
            💡 <strong>팁:</strong> API 키는 Google AI Studio에서 무료로 발급받을 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;
