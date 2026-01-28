
import React, { useState, useCallback } from 'react';
import { AppState, ApiResponse } from './types';
import HomeScreen from './components/HomeScreen';
import RecordingScreen from './components/RecordingScreen';
import ResultScreen from './components/ResultScreen';
import { analyzeBirdSound } from './services/birdService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('HOME');
  const [analysisResult, setAnalysisResult] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const startRecording = useCallback(() => {
    setAppState('RECORDING');
  }, []);

  const handleStopAndAnalyze = useCallback(async () => {
    setIsLoading(true);
    // In a real app, we'd pass an actual audio blob here from a MediaRecorder.
    // Since we're demonstrating the UI and the API integration, 
    // we'll pass a dummy blob to the service which will either hit the API or fallback to mock.
    const dummyBlob = new Blob(['dummy audio data'], { type: 'audio/flac' });
    
    try {
      const result = await analyzeBirdSound(dummyBlob);
      setAnalysisResult(result);
      setAppState('RESULT');
    } catch (error) {
      console.error('Analysis failed', error);
      alert('辨識失敗，請稍後再試。');
      setAppState('HOME');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetApp = useCallback(() => {
    setAppState('HOME');
    setAnalysisResult(null);
  }, []);

  return (
    <div className="max-w-[480px] mx-auto min-h-screen relative overflow-x-hidden shadow-2xl bg-white">
      {appState === 'HOME' && <HomeScreen onStartRecord={startRecording} />}
      
      {appState === 'RECORDING' && (
        <RecordingScreen 
          onStopAndAnalyze={handleStopAndAnalyze} 
          onCancel={resetApp} 
        />
      )}
      
      {appState === 'RESULT' && (
        <ResultScreen 
          results={analysisResult} 
          onRestart={resetApp} 
        />
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-900 font-bold">正在分析鳥鳴聲...</p>
        </div>
      )}
    </div>
  );
};

export default App;
