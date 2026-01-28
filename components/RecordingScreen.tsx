
import React, { useState, useEffect } from 'react';

interface RecordingScreenProps {
  onStopAndAnalyze: () => void;
  onCancel: () => void;
}

const RecordingScreen: React.FC<RecordingScreenProps> = ({ onStopAndAnalyze, onCancel }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Mock waveform bars
  const bars = Array.from({ length: 16 }, (_, i) => {
    const height = 20 + Math.random() * 80;
    return (
      <div 
        key={i} 
        className="w-1.5 bg-secondary/60 rounded-full transition-all duration-300"
        style={{ height: `${height}%` }}
      />
    );
  });

  return (
    <div className="flex h-screen w-full flex-col bg-[#f6f8f6] px-6 py-12">
      <header className="flex items-center justify-between mb-12">
        <button onClick={onCancel} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 active:scale-90 transition-all">
          <span className="material-symbols-outlined text-gray-800">close</span>
        </button>
        <span className="text-gray-900 font-medium">聞啼鳥</span>
        <div className="w-10"></div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">錄音辨識中</h2>
          <p className="text-gray-500">正在聆聽大自然的聲音</p>
        </div>

        {/* Visualizer */}
        <div className="w-full flex items-center justify-center gap-1.5 h-32 mb-12">
          {bars}
        </div>

        {/* Timer Card */}
        <div className="bg-white/50 backdrop-blur shadow-sm border border-white p-6 px-12 rounded-3xl mb-24">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-light tracking-[0.2em] text-gray-800">{formatTime(seconds)}</span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mt-2">Recording</span>
          </div>
        </div>

        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm max-w-[240px]">請保持手機穩定並靠近聲源以獲得最佳辨識結果</p>
        </div>

        {/* Stop Button */}
        <div className="flex flex-col items-center gap-4">
          <button 
            onClick={onStopAndAnalyze}
            className="w-24 h-24 rounded-full bg-white border-4 border-primary shadow-xl flex items-center justify-center relative active:scale-90 transition-all group"
          >
             <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping"></div>
             <div className="w-8 h-8 bg-primary rounded-sm shadow-inner group-hover:rounded-lg transition-all"></div>
          </button>
          <span className="text-sm font-bold text-gray-900">停止並辨識</span>
        </div>
      </div>
    </div>
  );
};

export default RecordingScreen;
