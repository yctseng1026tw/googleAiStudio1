
import React from 'react';
import { ApiResponse, BirdDataMap } from '../types';
import { BIRD_DATASET, DEFAULT_BIRD } from '../constants';

interface ResultScreenProps {
  results: ApiResponse | null;
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ results, onRestart }) => {
  if (!results || results.results.length === 0) {
    return (
      <div className="flex h-screen flex-col items-center justify-center p-8 bg-white text-center">
        <span className="material-symbols-outlined text-6xl text-gray-200 mb-4">search_off</span>
        <h2 className="text-2xl font-bold mb-2">未找到匹配結果</h2>
        <p className="text-gray-500 mb-8">請嘗試重新錄製一段更清晰的鳥鳴聲。</p>
        <button onClick={onRestart} className="bg-primary text-gray-900 px-8 py-3 rounded-full font-bold">重新錄音</button>
      </div>
    );
  }

  const topMatch = results.results[0];
  const birdInfo = BIRD_DATASET[topMatch.scientificName] || DEFAULT_BIRD;
  const otherMatches = results.results.slice(1);

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8f6]">
      {/* App Bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={onRestart} className="material-symbols-outlined text-gray-800">arrow_back_ios</button>
        <h2 className="text-lg font-bold tracking-tight">聞啼鳥 AI 辨識</h2>
        <button className="material-symbols-outlined text-gray-800">share</button>
      </header>

      <main className="flex-1 p-4 pb-24">
        <div className="text-center py-6 mb-2">
          <h3 className="text-3xl font-extrabold text-gray-900">已找到匹配結果</h3>
          <p className="text-secondary text-sm mt-2">根據您錄製的鳥鳴聲分析完成</p>
        </div>

        {/* Best Match Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="relative aspect-[4/3] bg-gray-200">
             <img 
               src={birdInfo.image} 
               alt={birdInfo.commonName} 
               className="w-full h-full object-cover"
             />
             <div className="absolute top-4 left-4 bg-primary text-gray-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                最佳匹配
             </div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-2xl font-bold text-gray-900">{birdInfo.commonName}</h4>
                <p className="text-secondary italic text-sm">{topMatch.scientificName}</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-primary">{(parseFloat(topMatch.confidence) * 100).toFixed(0)}%</span>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">匹配度</p>
              </div>
            </div>
            
            <div className="w-full h-px bg-gray-50 mb-4"></div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {birdInfo.description}
            </p>

            <div className="flex gap-2">
              <a 
                href={birdInfo.wikiUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 bg-primary text-gray-900 rounded-full h-12 flex items-center justify-center font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
              >
                查看百科
              </a>
              <button className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center active:scale-90 transition-all">
                <span className="material-symbols-outlined">volume_up</span>
              </button>
            </div>
          </div>
        </div>

        {/* Other Results */}
        {otherMatches.length > 0 && (
          <div className="px-2">
            <div className="flex justify-between items-center mb-4">
              <h5 className="font-bold text-gray-900">其他可能的結果</h5>
              <button className="text-xs font-bold text-primary uppercase">顯示全部</button>
            </div>
            <div className="space-y-3">
              {otherMatches.map((match, idx) => {
                const info = BIRD_DATASET[match.scientificName] || DEFAULT_BIRD;
                return (
                  <div key={idx} className="bg-white p-3 rounded-2xl flex items-center gap-4 shadow-sm border border-gray-50">
                    <img src={info.image} alt={info.commonName} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{info.commonName}</p>
                      <p className="text-[10px] italic text-secondary">{match.scientificName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">{(parseFloat(match.confidence) * 100).toFixed(0)}%</p>
                      <div className="w-12 h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                        <div className="bg-primary/50 h-full" style={{ width: `${parseFloat(match.confidence) * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-12 mb-6">
          <button 
            onClick={onRestart}
            className="w-full bg-white border-2 border-primary/20 rounded-full h-14 flex items-center justify-center gap-2 font-bold text-gray-900 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">mic</span>
            重新錄音辨識
          </button>
        </div>
      </main>
    </div>
  );
};

export default ResultScreen;
