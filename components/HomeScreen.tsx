
import React from 'react';

interface HomeScreenProps {
  onStartRecord: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStartRecord }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white">
      {/* Hero Section */}
      <div className="relative h-[45vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] scale-110"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-white"></div>
        
        <div className="absolute top-12 left-0 right-0 flex justify-center">
          <span className="text-white text-sm tracking-[0.6em] font-light">聞啼鳥</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 -mt-12 relative z-10 px-8 flex flex-col items-center">
        <div className="text-center mb-16">
          <h1 className="text-3xl font-light tracking-widest text-gray-900 mb-2">聽，大自然的聲音</h1>
          <p className="text-xs uppercase tracking-[0.3em] text-secondary font-medium">Listen to the whispers of nature</p>
        </div>

        {/* Record Button Interaction */}
        <div className="relative flex flex-col items-center">
          {/* Animated Circles */}
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-64 h-64 rounded-full border border-primary/20 animate-pulse"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-80 h-80 rounded-full border border-primary/10 animate-pulse-slow"></div>
          </div>

          <button 
            onClick={onStartRecord}
            className="w-48 h-48 rounded-full bg-white shadow-[0_20px_60px_-15px_rgba(19,236,55,0.3)] flex flex-col items-center justify-center gap-4 active:scale-95 transition-all group"
          >
            <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-5xl group-hover:scale-110 transition-transform">mic</span>
            </div>
            <span className="text-sm font-medium text-gray-800 tracking-widest">開始識別</span>
          </button>
        </div>

        <div className="mt-16 text-center">
          <p className="text-secondary text-base font-light">點擊中心按鈕，讓 AI 為您辨識周遭的鳥鳴</p>
          <p className="text-[10px] italic text-gray-400 mt-2">建議在安靜的環境下使用</p>
        </div>
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full px-6 pb-10 pointer-events-none">
        <div className="bg-white/70 backdrop-blur-xl rounded-full h-16 border border-white/40 shadow-xl flex items-center justify-around pointer-events-auto">
          <button className="flex flex-col items-center gap-0.5 text-primary">
            <span className="material-symbols-outlined fill text-2xl">home</span>
            <span className="text-[10px] font-bold">首頁</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 text-gray-400">
            <span className="material-symbols-outlined text-2xl">library_books</span>
            <span className="text-[10px] font-bold">紀錄</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 text-gray-400">
            <span className="material-symbols-outlined text-2xl">explore</span>
            <span className="text-[10px] font-bold">發現</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 text-gray-400">
            <span className="material-symbols-outlined text-2xl">person</span>
            <span className="text-[10px] font-bold">我的</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default HomeScreen;
