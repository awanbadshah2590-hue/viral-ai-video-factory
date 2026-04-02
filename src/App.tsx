/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { 
  Sparkles, 
  Copy, 
  Check, 
  RefreshCw, 
  Video, 
  Layout, 
  Clock, 
  Palette,
  ChevronRight,
  Github,
  Twitter,
  ExternalLink,
  Zap,
  Film,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Initialize Gemini API
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

type AspectRatio = '9:16' | '16:9' | '1:1';
type Duration = '5 seconds' | '10 seconds' | '15 seconds';

interface PromptVersion {
  type: 'Cinematic' | 'Viral' | 'Ultra Viral';
  hook: string;
  prompt: string;
}

export default function App() {
  const [idea, setIdea] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [duration, setDuration] = useState<Duration>('10 seconds');
  const [generatedVersions, setGeneratedVersions] = useState<PromptVersion[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generatePrompt = async () => {
    if (!idea.trim()) return;

    setIsGenerating(true);
    try {
      const model = "gemini-3-flash-preview";
      const prompt = `
        You are a professional AI video prompt generator for short-form viral content.
        Your task is to convert a user's simple idea into THREE different highly detailed AI video prompt versions: 
        1. Cinematic Version
        2. Viral Version
        3. Ultra Viral Version

        Input fields:
        - User Idea: "${idea}"
        - Aspect Ratio: ${aspectRatio}
        - Duration: ${duration}

        Instructions for each version:
        1. Expand the user's idea into a visually rich and highly detailed video scene.
        2. Always describe: main subject, environment, camera angle/movement, lighting, motion, mood, and visual details.
        3. Each prompt must be a single paragraph only.
        4. No bullet points, labels, or headings inside the prompt itself.
        5. Generate a short, catchy "Hook" line for each version.

        Version Specifics:
        - Cinematic: Dramatic, polished, film-like, epic, immersive.
        - Viral: Instantly attention-grabbing, high-impact, bold, visually shocking, social-media optimized.
        - Ultra Viral: Extreme high-impact, scroll-stopping, visually mind-blowing, optimized for maximum engagement.

        Return the result as a JSON array of 3 objects, each with "type", "hook", and "prompt" fields.
        Do not add explanations or markdown formatting outside the JSON.
      `;

      const response = await genAI.models.generateContent({
        model: model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                hook: { type: Type.STRING },
                prompt: { type: Type.STRING }
              },
              required: ["type", "hook", "prompt"]
            }
          }
        }
      });

      const data = JSON.parse(response.text || "[]");
      setGeneratedVersions(data);
    } catch (error) {
      console.error("Error generating prompt:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const exampleIdeas = [
    "A futuristic cyberpunk city in the rain",
    "A cute golden retriever puppy playing in autumn leaves",
    "An epic space battle with colorful nebulae"
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-purple-500/30">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <header className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-purple-400 text-sm font-medium mb-6"
          >
            <Sparkles size={14} />
            <span>AI-Powered Prompt Engineering</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
          >
            Create Viral AI Video <br className="hidden md:block" /> Prompts Instantly
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Turn simple ideas into powerful cinematic prompts for AI video tools. 
            Optimized for professional creators and viral content.
          </motion.p>
        </header>

        {/* Main Tool Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Side */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                  <Video size={16} className="text-purple-400" />
                  Your Video Idea
                </label>
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="e.g., A futuristic astronaut walking through a neon-lit jungle..."
                  className="w-full h-40 bg-black/40 border border-white/10 rounded-2xl p-4 text-gray-100 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Layout size={16} className="text-purple-400" />
                    Aspect Ratio
                  </label>
                  <select 
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none cursor-pointer"
                  >
                    <option value="9:16">9:16 (Vertical)</option>
                    <option value="16:9">16:9 (Widescreen)</option>
                    <option value="1:1">1:1 (Square)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Clock size={16} className="text-purple-400" />
                    Duration
                  </label>
                  <select 
                    value={duration}
                    onChange={(e) => setDuration(e.target.value as Duration)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none cursor-pointer"
                  >
                    <option value="5 seconds">5 Seconds</option>
                    <option value="10 seconds">10 Seconds</option>
                    <option value="15 seconds">15 Seconds</option>
                  </select>
                </div>
              </div>

              <button
                onClick={generatePrompt}
                disabled={isGenerating || !idea.trim()}
                className="w-full group relative overflow-hidden bg-white text-black font-bold py-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                <span className="flex items-center justify-center gap-2">
                  {isGenerating ? (
                    <>
                      <RefreshCw className="animate-spin" size={20} />
                      Crafting Prompt...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Generate Prompt
                    </>
                  )}
                </span>
              </button>
            </div>

            {/* Output Side */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 bg-black/60 border border-white/5 rounded-2xl p-6 min-h-[400px] flex flex-col items-center justify-center space-y-4 text-gray-500"
                  >
                    <div className="flex gap-1">
                      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-purple-500 rounded-full" />
                      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-purple-500 rounded-full" />
                      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-purple-500 rounded-full" />
                    </div>
                    <p className="text-sm">Engineering 3 viral versions...</p>
                  </motion.div>
                ) : generatedVersions.length > 0 ? (
                  <motion.div 
                    key="results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar"
                  >
                    {generatedVersions.map((v, idx) => (
                      <div key={idx} className="bg-black/60 border border-white/10 rounded-2xl p-5 space-y-3 relative group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {v.type === 'Cinematic' && <Film size={14} className="text-blue-400" />}
                            {v.type === 'Viral' && <TrendingUp size={14} className="text-purple-400" />}
                            {v.type === 'Ultra Viral' && <Zap size={14} className="text-yellow-400" />}
                            <span className={`text-[10px] font-bold uppercase tracking-widest ${
                              v.type === 'Cinematic' ? 'text-blue-400' : 
                              v.type === 'Viral' ? 'text-purple-400' : 'text-yellow-400'
                            }`}>
                              {v.type}
                            </span>
                          </div>
                          <button 
                            onClick={() => copyToClipboard(`${v.hook}\n${v.prompt}`, idx)}
                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                          >
                            {copiedIndex === idx ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                          </button>
                        </div>
                        
                        <div className="space-y-2">
                          <p className="text-sm font-bold text-white leading-tight italic">"{v.hook}"</p>
                          <p className="text-xs text-gray-400 leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all">
                            {v.prompt}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-1 bg-black/60 border border-white/5 rounded-2xl p-6 min-h-[400px] flex flex-col items-center justify-center text-center space-y-4 text-gray-600"
                  >
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                      <Video size={24} />
                    </div>
                    <p className="text-sm max-w-[200px]">Your 3 professional AI versions will appear here</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Example Ideas Section */}
        <section className="mt-20">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-px flex-1 bg-white/10" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 px-4">Example Ideas</h2>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {exampleIdeas.map((ex, idx) => (
              <motion.button
                key={idx}
                whileHover={{ y: -5 }}
                onClick={() => setIdea(ex)}
                className="text-left p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.08] transition-all group"
              >
                <p className="text-gray-400 group-hover:text-gray-200 transition-colors mb-4 line-clamp-2">"{ex}"</p>
                <span className="text-xs font-bold text-purple-400 flex items-center gap-1">
                  Try this <ChevronRight size={14} />
                </span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
              V
            </div>
            <span className="font-bold text-gray-300">Viral AI Video Factory</span>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">API</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <Twitter size={20} />
            </button>
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <Github size={20} />
            </button>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />
    </div>
  );
}
