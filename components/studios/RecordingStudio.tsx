import React, { useState, useRef } from 'react';
import { Radio, Mic, Square, Play, Pause, Download, Trash2 } from 'lucide-react';
import useLocalStorage from '../../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';

interface Recording {
  id: string;
  name: string;
  duration: number;
  timestamp: number;
  blobUrl?: string;
}

const RecordingStudio: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordings, setRecordings] = useLocalStorage<Recording[]>('recordings', []);
  const [playingId, setPlayingId] = useState<string | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const blobUrl = URL.createObjectURL(blob);
        
        const newRecording: Recording = {
          id: uuidv4(),
          name: `녹음 ${recordings.length + 1}`,
          duration: recordingTime,
          timestamp: Date.now(),
          blobUrl,
        };

        setRecordings([newRecording, ...recordings]);
        setRecordingTime(0);
        
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('마이크 접근 권한이 필요합니다.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        timerRef.current = setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);
      } else {
        mediaRecorderRef.current.pause();
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      }
      setIsPaused(!isPaused);
    }
  };

  const playRecording = (recording: Recording) => {
    if (playingId === recording.id) {
      audioRef.current?.pause();
      setPlayingId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      if (recording.blobUrl) {
        const audio = new Audio(recording.blobUrl);
        audioRef.current = audio;
        audio.play();
        setPlayingId(recording.id);
        
        audio.onended = () => {
          setPlayingId(null);
        };
      }
    }
  };

  const downloadRecording = (recording: Recording) => {
    if (recording.blobUrl) {
      const a = document.createElement('a');
      a.href = recording.blobUrl;
      a.download = `${recording.name}.webm`;
      a.click();
    }
  };

  const deleteRecording = (id: string) => {
    setRecordings(recordings.filter(r => r.id !== id));
    if (playingId === id) {
      audioRef.current?.pause();
      setPlayingId(null);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="h-full flex flex-col bg-gray-900/50">
      {/* Header */}
      <div className="bg-gray-800/80 backdrop-blur-md border-b border-gray-700 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Radio className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">녹음 스튜디오</h1>
            <p className="text-sm text-gray-400">음성을 녹음하고 관리하세요</p>
          </div>
        </div>

        {/* Recording Controls */}
        <div className="bg-gray-700/30 rounded-2xl p-8 text-center">
          <div className="mb-6">
            <div className="text-5xl font-mono font-bold text-white mb-2">
              {formatTime(recordingTime)}
            </div>
            {isRecording && (
              <div className="flex items-center justify-center gap-2 text-red-400">
                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">
                  {isPaused ? '일시정지됨' : '녹음 중...'}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-4">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="w-20 h-20 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-red-500/30 transition-all transform hover:scale-105"
              >
                <Mic className="w-8 h-8" />
              </button>
            ) : (
              <>
                <button
                  onClick={pauseRecording}
                  className="w-16 h-16 bg-yellow-500 hover:bg-yellow-600 rounded-full flex items-center justify-center text-white shadow-lg transition-all"
                >
                  {isPaused ? <Play className="w-6 h-6" /> : <Pause className="w-6 h-6" />}
                </button>
                <button
                  onClick={stopRecording}
                  className="w-20 h-20 bg-gray-600 hover:bg-gray-700 rounded-full flex items-center justify-center text-white shadow-lg transition-all transform hover:scale-105"
                >
                  <Square className="w-8 h-8" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Recordings List */}
      <div className="flex-1 overflow-y-auto p-6">
        <h2 className="text-xl font-bold text-white mb-4">녹음 목록</h2>
        {recordings.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <Radio className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>아직 녹음된 파일이 없습니다</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recordings.map((recording) => (
              <div key={recording.id} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Radio className="w-6 h-6 text-red-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium">{recording.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                      <span>{formatTime(recording.duration)}</span>
                      <span>•</span>
                      <span>{formatDate(recording.timestamp)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => playRecording(recording)}
                      className={`p-2 rounded-lg transition-colors ${
                        playingId === recording.id
                          ? 'bg-red-500 text-white'
                          : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                      }`}
                    >
                      {playingId === recording.id ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => downloadRecording(recording)}
                      className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteRecording(recording.id)}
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

export default RecordingStudio;
