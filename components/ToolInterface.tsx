import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { ToolConfig, ToolOption } from '../types';
import { generateAIResponse } from '../services/geminiService';
import { IconSparkles, IconCopy, IconCheck } from './Icons';

interface ToolInterfaceProps {
  tool: ToolConfig;
}

const ToolInterface: React.FC<ToolInterfaceProps> = ({ tool }) => {
  const [activeMode, setActiveMode] = useState(tool.modes[0].id);
  const [inputText, setInputText] = useState('');
  const [optionValues, setOptionValues] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Reset state when tool changes
  useEffect(() => {
    setActiveMode(tool.modes[0].id);
    setInputText('');
    setOptionValues({});
    setOutput(null);
    setIsLoading(false);
  }, [tool.id]);

  // Initialize default options
  useEffect(() => {
    const defaults: Record<string, string> = {};
    tool.options.forEach(opt => {
      if (opt.defaultValue) defaults[opt.id] = opt.defaultValue;
    });
    setOptionValues(defaults);
  }, [tool.options]);

  const handleGenerate = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setOutput(null); // Clear previous output
    try {
      const result = await generateAIResponse(tool.id, activeMode, inputText, optionValues);
      setOutput(result);
    } catch (e) {
      setOutput("An error occurred while generating content.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (output) {
      navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const currentMode = tool.modes.find(m => m.id === activeMode) || tool.modes[0];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
          {tool.icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{tool.name}</h2>
          <p className="text-slate-400 text-sm">{tool.description}</p>
        </div>
      </div>

      {/* Input Section */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-6">
        
        {/* Mode Selectors */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {tool.modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeMode === mode.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Dynamic Options */}
        {tool.options.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tool.options.map((opt) => (
              <div key={opt.id} className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider pl-1">
                  {opt.label}
                </label>
                {opt.type === 'select' ? (
                  <select
                    value={optionValues[opt.id] || ''}
                    onChange={(e) => setOptionValues(prev => ({ ...prev, [opt.id]: e.target.value }))}
                    className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  >
                    {opt.options?.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={optionValues[opt.id] || ''}
                    onChange={(e) => setOptionValues(prev => ({ ...prev, [opt.id]: e.target.value }))}
                    className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Main Input */}
        <div className="relative">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={currentMode.placeholder}
            className="w-full h-40 bg-slate-900/50 border border-slate-700 text-slate-200 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none transition-all font-sans text-base leading-relaxed"
          />
        </div>

        {/* Action Button */}
        <div className="flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !inputText.trim()}
            className="group relative inline-flex items-center justify-center px-8 py-3 font-semibold text-white transition-all duration-200 bg-indigo-600 rounded-full hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-lg shadow-indigo-500/30"
          >
            {isLoading ? (
               <span className="flex items-center gap-2">
                 <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
                 Processing...
               </span>
            ) : (
              <span className="flex items-center gap-2">
                <IconSparkles className="w-5 h-5" />
                Generate with AI
              </span>
            )}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent z-10" />
          </button>
        </div>
      </div>

      {/* Output Section */}
      {output && (
        <div className="glass-panel rounded-2xl p-1 animate-[fadeIn_0.5s_ease-out]">
          <div className="bg-slate-900/80 rounded-xl overflow-hidden">
            <div className="flex justify-between items-center px-4 py-2 bg-slate-800/50 border-b border-slate-700">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Output</span>
              <button 
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
              >
                {copied ? <IconCheck className="w-4 h-4 text-green-400" /> : <IconCopy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="p-6 prose prose-invert prose-sm max-w-none text-slate-300">
               {/* Using ReactMarkdown to render the AI output safely */}
               {/* We just dump the text if markdown isn't needed, but markdown handles code blocks beautifully */}
               <ReactMarkdown
                 components={{
                   code({node, inline, className, children, ...props}: any) {
                     return !inline ? (
                       <pre className="bg-slate-950 p-4 rounded-lg overflow-x-auto my-4 border border-slate-800">
                         <code className={`${className} font-mono text-sm text-indigo-200`} {...props}>
                           {children}
                         </code>
                       </pre>
                     ) : (
                       <code className="bg-slate-800 px-1.5 py-0.5 rounded text-indigo-300 font-mono text-xs" {...props}>
                         {children}
                       </code>
                     )
                   }
                 }}
               >
                 {output}
               </ReactMarkdown>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolInterface;