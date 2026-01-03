
import React, { useState, useEffect } from 'react';
import ApiKeySelection from './components/ApiKeySelection';
import Storyboarder from './components/Storyboarder';
import ChatBot from './components/ChatBot';

enum View {
  Storyboarder = 'storyboarder',
  Chat = 'chat'
}

const App: React.FC = () => {
  const [hasApiKey, setHasApiKey] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<View>(View.Storyboarder);

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
        // @ts-ignore
        const has = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(has);
      } else {
        // Fallback for dev environments where window.aistudio might not exist
        // But per instructions we should assume it is available
        setHasApiKey(true);
      }
    };
    checkKey();
  }, []);

  if (!hasApiKey) {
    return (
      <div className="container mx-auto px-4">
        <ApiKeySelection onSuccess={() => setHasApiKey(true)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <i className="fas fa-video text-white"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">CineBoard <span className="text-indigo-500">AI</span></h1>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">Next-Gen Storyboarding</p>
          </div>
        </div>

        <nav className="flex items-center bg-zinc-900 p-1 rounded-xl border border-zinc-800">
          <button
            onClick={() => setCurrentView(View.Storyboarder)}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
              currentView === View.Storyboarder 
                ? 'bg-zinc-800 text-white shadow-sm' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <i className="fas fa-images"></i>
            Storyboarder
          </button>
          <button
            onClick={() => setCurrentView(View.Chat)}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
              currentView === View.Chat 
                ? 'bg-zinc-800 text-white shadow-sm' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <i className="fas fa-comment-alt"></i>
            Chat Assistant
          </button>
        </nav>

        <div className="hidden md:flex items-center gap-4 text-xs font-medium text-zinc-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Gemini 3 Pro Online
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {currentView === View.Storyboarder ? (
          <Storyboarder />
        ) : (
          <div className="max-w-4xl mx-auto pt-4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Creative Chat</h2>
              <p className="text-zinc-400">Brainstorm ideas, rewrite scripts, or describe visual styles for your storyboard.</p>
            </div>
            <ChatBot />
          </div>
        )}
      </main>

      {/* Persistent Footer / Branding */}
      <footer className="py-6 border-t border-zinc-900 bg-zinc-950 text-center text-zinc-600 text-[10px] uppercase tracking-widest">
        Powered by Gemini 3 Pro • Professional CineBoard Engine v1.0
      </footer>
    </div>
  );
};

export default App;
