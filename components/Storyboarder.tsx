
import React, { useState } from 'react';
import { Scene, StoryboardConfig, ImageSize, AspectRatio } from '../types';
import { extractScenesFromScript, generateSceneImage } from '../services/geminiService';

const Storyboarder: React.FC = () => {
  const [script, setScript] = useState('');
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [config, setConfig] = useState<StoryboardConfig>({
    imageSize: '1K',
    aspectRatio: '16:9'
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setScript(event.target?.result as string);
    };
    reader.readAsText(file);
  };

  const startGeneration = async () => {
    if (!script.trim()) return;
    setIsExtracting(true);
    try {
      const extractedScenes = await extractScenesFromScript(script);
      setScenes(extractedScenes);
      setIsExtracting(false);

      // Sequentially generate images
      for (let i = 0; i < extractedScenes.length; i++) {
        const sceneId = extractedScenes[i].id;
        setScenes(prev => prev.map(s => s.id === sceneId ? { ...s, status: 'generating' } : s));
        
        try {
          const imageUrl = await generateSceneImage(extractedScenes[i].visualPrompt, config);
          setScenes(prev => prev.map(s => s.id === sceneId ? { ...s, status: 'completed', imageUrl } : s));
        } catch (err) {
          console.error(`Error generating image for ${sceneId}:`, err);
          setScenes(prev => prev.map(s => s.id === sceneId ? { ...s, status: 'error' } : s));
        }
      }
    } catch (error) {
      console.error("Extraction error:", error);
      setIsExtracting(false);
    }
  };

  const sizes: ImageSize[] = ['1K', '2K', '4K'];
  const ratios: AspectRatio[] = ['1:1', '3:4', '4:3', '9:16', '16:9'];

  return (
    <div className="space-y-8 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Controls */}
        <div className="lg:col-span-1 space-y-6">
          <section className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-file-alt text-indigo-500"></i>
              Script Input
            </h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-zinc-400 mb-2">Upload File</label>
              <input 
                type="file" 
                accept=".txt,.md" 
                onChange={handleFileUpload}
                className="block w-full text-sm text-zinc-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-zinc-800 file:text-zinc-300 hover:file:bg-zinc-700 cursor-pointer"
              />
            </div>
            <textarea
              className="w-full h-64 bg-zinc-950 border border-zinc-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
              placeholder="Paste your script here or upload a file..."
              value={script}
              onChange={(e) => setScript(e.target.value)}
            />
          </section>

          <section className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-cog text-indigo-500"></i>
              Configuration
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Image Quality</label>
                <div className="flex gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setConfig(prev => ({ ...prev, imageSize: size }))}
                      className={`flex-1 py-2 text-sm font-medium rounded-lg border transition-all ${
                        config.imageSize === size 
                          ? 'bg-indigo-600 border-indigo-500 text-white' 
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-750'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Aspect Ratio</label>
                <div className="grid grid-cols-3 gap-2">
                  {ratios.map(ratio => (
                    <button
                      key={ratio}
                      onClick={() => setConfig(prev => ({ ...prev, aspectRatio: ratio }))}
                      className={`py-2 text-xs font-medium rounded-lg border transition-all ${
                        config.aspectRatio === ratio 
                          ? 'bg-indigo-600 border-indigo-500 text-white' 
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-750'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={startGeneration}
                disabled={isExtracting || !script.trim()}
                className="w-full py-4 mt-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed font-bold rounded-xl shadow-lg shadow-indigo-900/20 transition-all flex items-center justify-center gap-3"
              >
                {isExtracting ? (
                  <>
                    <i className="fas fa-spinner animate-spin"></i>
                    Analyzing Script...
                  </>
                ) : (
                  <>
                    <i className="fas fa-magic"></i>
                    Generate Storyboard
                  </>
                )}
              </button>
            </div>
          </section>
        </div>

        {/* Output Gallery */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 min-h-[600px]">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">Storyboard Panels</h2>
              {scenes.length > 0 && (
                <span className="bg-zinc-800 px-3 py-1 rounded-full text-xs font-mono text-zinc-400 border border-zinc-700">
                  {scenes.filter(s => s.status === 'completed').length} / {scenes.length} Generated
                </span>
              )}
            </div>

            {scenes.length === 0 && !isExtracting && (
              <div className="flex flex-col items-center justify-center py-40 text-zinc-600 opacity-50">
                <i className="fas fa-film text-6xl mb-4"></i>
                <p className="text-xl">Your storyboard will appear here</p>
              </div>
            )}

            {isExtracting && (
              <div className="flex flex-col items-center justify-center py-40">
                <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-6"></div>
                <h3 className="text-xl font-semibold mb-2">Analyzing Script</h3>
                <p className="text-zinc-500">Gemini is extracting visual beats from your text...</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {scenes.map((scene) => (
                <div key={scene.id} className="bg-zinc-800/50 border border-zinc-700 rounded-2xl overflow-hidden flex flex-col group transition-all hover:border-zinc-500">
                  <div className={`aspect-video bg-zinc-900 relative flex items-center justify-center overflow-hidden`}>
                    {scene.status === 'completed' && scene.imageUrl ? (
                      <img src={scene.imageUrl} alt={scene.description} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        {scene.status === 'generating' ? (
                          <>
                            <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-xs font-medium text-indigo-400 animate-pulse uppercase tracking-widest">Generating 1K+ Frame</span>
                          </>
                        ) : scene.status === 'error' ? (
                          <>
                            <i className="fas fa-exclamation-triangle text-red-500 text-3xl"></i>
                            <span className="text-xs text-red-400">Generation Failed</span>
                          </>
                        ) : (
                          <>
                            <i className="fas fa-image text-zinc-700 text-3xl"></i>
                            <span className="text-xs text-zinc-500 uppercase tracking-widest">Pending</span>
                          </>
                        )}
                      </div>
                    )}
                    <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur px-2 py-1 rounded-md border border-zinc-700 text-[10px] font-bold text-zinc-300">
                      SCENE {scene.sceneNumber}
                    </div>
                  </div>
                  <div className="p-4 flex-1">
                    <p className="text-sm text-zinc-300 line-clamp-3">{scene.description}</p>
                    <div className="mt-4 pt-4 border-t border-zinc-700/50">
                      <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-tighter">AI Visual Prompt</p>
                      <p className="text-[10px] text-zinc-400 italic line-clamp-2 mt-1">{scene.visualPrompt}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Storyboarder;
