
import React from 'react';

interface ApiKeySelectionProps {
  onSuccess: () => void;
}

const ApiKeySelection: React.FC<ApiKeySelectionProps> = ({ onSuccess }) => {
  const handleOpenSelection = async () => {
    try {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      onSuccess();
    } catch (error) {
      console.error("Failed to open key selection:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl mx-auto max-w-2xl mt-20">
      <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center mb-6">
        <i className="fas fa-key text-3xl text-white"></i>
      </div>
      <h1 className="text-3xl font-bold mb-4">API Key Required</h1>
      <p className="text-zinc-400 mb-8 max-w-md">
        To use high-quality image generation (Gemini 3 Pro Image), you must select an API key from a paid Google Cloud project.
      </p>
      <div className="space-y-4 w-full">
        <button
          onClick={handleOpenSelection}
          className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-3"
        >
          <i className="fas fa-external-link-alt"></i>
          Select API Key
        </button>
        <a
          href="https://ai.google.dev/gemini-api/docs/billing"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-sm text-zinc-500 hover:text-indigo-400 transition-colors"
        >
          View billing documentation <i className="fas fa-arrow-right ml-1"></i>
        </a>
      </div>
    </div>
  );
};

export default ApiKeySelection;
