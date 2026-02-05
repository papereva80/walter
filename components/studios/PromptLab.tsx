import React, { useState } from 'react';
import { FileText, Send, Copy, Trash2, Bot } from 'lucide-react';
import { ChatSession, ChatMessage } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';
import ReactMarkdown from 'react-markdown';

const PromptLab: React.FC = () => {
  const [sessions, setSessions] = useLocalStorage<ChatSession[]>('chatSessions', []);
  const [activeSessionId, setActiveSessionId] = useLocalStorage<string | null>('activeChatSession', null);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeSession = sessions.find(s => s.id === activeSessionId);

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: uuidv4(),
      name: `새 대화 ${sessions.length + 1}`,
      messages: [],
      model: 'gemini-2.0-flash-exp',
    };
    setSessions([...sessions, newSession]);
    setActiveSessionId(newSession.id);
  };

  const deleteSession = (id: string) => {
    setSessions(sessions.filter(s => s.id !== id));
    if (activeSessionId === id) {
      setActiveSessionId(sessions.length > 1 ? sessions[0].id : null);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || !activeSession) return;

    const userMessage: ChatMessage = {
      role: 'user',
      text: input,
    };

    const updatedMessages = [...activeSession.messages, userMessage];
    updateSessionMessages(updatedMessages);
    setInput('');
    setIsGenerating(true);

    // Simulate AI response
    setTimeout(() => {
      const modelMessage: ChatMessage = {
        role: 'model',
        text: `이것은 "${input}"에 대한 시뮬레이션된 응답입니다. 실제 AI 모델을 연결하면 여기에 실제 응답이 표시됩니다.`,
      };
      updateSessionMessages([...updatedMessages, modelMessage]);
      setIsGenerating(false);
    }, 1000);
  };

  const updateSessionMessages = (messages: ChatMessage[]) => {
    if (!activeSession) return;
    setSessions(sessions.map(s => 
      s.id === activeSession.id ? { ...s, messages } : s
    ));
  };

  const copyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="h-full flex bg-gray-900/50">
      {/* Sessions Sidebar */}
      <div className="w-64 bg-gray-800/80 backdrop-blur-md border-r border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <button
            onClick={createNewSession}
            className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-colors"
          >
            + 새 대화
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {sessions.map((session) => (
            <div
              key={session.id}
              className={`group relative p-3 rounded-lg cursor-pointer transition-all ${
                activeSessionId === session.id
                  ? 'bg-blue-500/20 border border-blue-500/30'
                  : 'bg-gray-700/50 hover:bg-gray-700'
              }`}
              onClick={() => setActiveSessionId(session.id)}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-white truncate">{session.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSession(session.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {session.messages.length} 메시지
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gray-800/80 backdrop-blur-md border-b border-gray-700 p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">프롬프트 랩</h1>
              <p className="text-sm text-gray-400">AI와 대화하며 아이디어를 발전시키세요</p>
            </div>
          </div>
        </div>

        {activeSession ? (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {activeSession.messages.length === 0 ? (
                <div className="text-center text-gray-400 py-12">
                  <Bot className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>대화를 시작해보세요!</p>
                </div>
              ) : (
                activeSession.messages.map((message, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.role === 'model' && (
                      <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-3xl rounded-2xl p-4 ${
                        message.role === 'user'
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-800 text-gray-100'
                      }`}
                    >
                      <ReactMarkdown className="prose prose-invert max-w-none">
                        {message.text}
                      </ReactMarkdown>
                      <button
                        onClick={() => copyMessage(message.text)}
                        className="mt-2 text-xs opacity-50 hover:opacity-100 transition-opacity"
                      >
                        <Copy className="w-3 h-3 inline mr-1" />
                        복사
                      </button>
                    </div>
                    {message.role === 'user' && (
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        👤
                      </div>
                    )}
                  </div>
                ))
              )}
              {isGenerating && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white animate-pulse" />
                  </div>
                  <div className="bg-gray-800 rounded-2xl p-4">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="bg-gray-800/80 backdrop-blur-md border-t border-gray-700 p-6">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="메시지를 입력하세요..."
                  className="flex-1 bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                  disabled={isGenerating}
                />
                <button
                  onClick={sendMessage}
                  disabled={isGenerating || !input.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  전송
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">대화 세션이 없습니다</p>
              <button
                onClick={createNewSession}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-colors"
              >
                새 대화 시작
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PromptLab;
