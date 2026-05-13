import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Shield, 
  FileCode, 
  Database, 
  Terminal, 
  ExternalLink, 
  Sparkles, 
  Globe, 
  AlertCircle,
  ChevronRight,
  FolderOpen,
  Key,
  History,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Dork, DorkCategory } from './types';
import { DORK_LIBRARY } from './lib/dorkLibrary';

export default function App() {
  const [domain, setDomain] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DorkCategory | 'All'>('All');
  const [customDorks, setCustomDorks] = useState<Dork[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'Standard' | 'AI-Powered'>('Standard');

  const allDorks = [...DORK_LIBRARY, ...customDorks];
  const filteredDorks = selectedCategory === 'All' 
    ? allDorks 
    : allDorks.filter(d => d.category === selectedCategory);

  const categories: (DorkCategory | 'All')[] = [
    'All',
    'Subdomains', 
    'Files', 
    'Config', 
    'Database', 
    'Login', 
    'Directories', 
    'Logs', 
    'Vulnerabilities'
  ];

  const handleGenerateDorks = async () => {
    if (!domain) return;
    setIsGenerating(true);
    try {
      const response = await fetch('/api/dorks/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, intent: 'Security research' }),
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setCustomDorks(prev => [...data, ...prev]);
        setActiveTab('AI-Powered');
      }
    } catch (error) {
      console.error('Error generating dorks:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const getGoogleLink = (query: string) => {
    const formattedDomain = domain || 'example.com';
    const finalQuery = query.replace(/{domain}/g, formattedDomain);
    return `https://www.google.com/search?q=${encodeURIComponent(finalQuery)}`;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white flex flex-col font-sans">
      {/* Top Banner / Navigation */}
      <header className="border-b border-[#1e1e21] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#00ffcc]/10 border border-[#00ffcc]/20 rounded-lg">
            <Terminal className="w-5 h-5 text-[#00ffcc]" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white leading-tight">DorkSonar</h1>
            <p className="text-[10px] mono text-[#a1a1aa] uppercase tracking-widest">Advanced Enumeration Tool</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#141416] border border-[#1e1e21] rounded-full">
            <div className="w-2 h-2 rounded-full bg-[#00ffcc] animate-pulse" />
            <span className="text-[11px] mono text-[#00ffcc]">System Active</span>
          </div>
          <button className="text-[#a1a1aa] hover:text-white transition-colors">
            <Info className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r border-[#1e1e21] flex flex-col p-4 gap-6 hidden lg:flex">
          <div>
            <h2 className="text-[10px] uppercase tracking-wider text-[#71717a] font-semibold mb-4 px-2">Analysis Scope</h2>
            <div className="relative group">
              <input
                type="text"
                placeholder="target-domain.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full bg-[#0d0d0e] border border-[#1e1e21] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#00ffcc] transition-all placeholder:text-[#3f3f46]"
              />
              <Globe className="absolute right-3 top-2.5 w-4 h-4 text-[#3f3f46] group-focus-within:text-[#00ffcc] transition-colors" />
            </div>
            <p className="mt-2 text-[10px] text-[#52525b] px-2">Enter local or cloud target domains for specific discovery.</p>
          </div>

          <div>
            <h2 className="text-[10px] uppercase tracking-wider text-[#71717a] font-semibold mb-3 px-2">Dork Categories</h2>
            <nav className="flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center justify-between group ${
                    selectedCategory === cat 
                      ? 'bg-[#00ffcc]/10 text-[#00ffcc] border border-[#00ffcc]/20' 
                      : 'text-[#a1a1aa] hover:text-white hover:bg-[#141416]'
                  }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto">
            <button 
              onClick={handleGenerateDorks}
              disabled={isGenerating || !domain}
              className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                isGenerating 
                  ? 'bg-[#141416] text-[#3f3f46] cursor-not-allowed border border-[#1e1e21]' 
                  : 'bg-white text-black hover:bg-[#00ffcc] active:scale-[0.98]'
              }`}
            >
              {isGenerating ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              AI Generate Dorks
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <section className="flex-1 flex flex-col overflow-hidden bg-[#0a0a0b]">
          {/* Mobile Header Overlays */}
          <div className="lg:hidden p-4 border-b border-[#1e1e21] flex flex-col gap-4">
             <input
                type="text"
                placeholder="target-domain.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full bg-[#0d0d0e] border border-[#1e1e21] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#00ffcc]"
              />
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs border ${
                      selectedCategory === cat 
                        ? 'bg-[#00ffcc]/10 text-[#00ffcc] border-[#00ffcc]/30' 
                        : 'bg-[#141416] text-[#71717a] border-[#1e1e21]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
          </div>

          {/* Table Headers */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-[#1e1e21] bg-[#0d0d0e] text-[10px] mono text-[#52525b] uppercase tracking-wider">
            <div className="col-span-1">PID</div>
            <div className="col-span-3">Dork Intelligence</div>
            <div className="col-span-6">Raw Query Signature</div>
            <div className="col-span-2 text-right">Execute</div>
          </div>

          {/* Dork List */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            <AnimatePresence mode="popLayout">
              {filteredDorks.length > 0 ? (
                filteredDorks.map((dork, i) => (
                  <motion.div
                    key={dork.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="grid grid-cols-12 gap-4 px-6 py-4 dork-row items-center cursor-default"
                  >
                    <div className="col-span-1 text-[11px] mono text-[#3f3f46]">
                      0x{dork.id.split('-')[1]?.padStart(2, '0') || '00'}
                    </div>
                    
                    <div className="col-span-3">
                      <div className="text-sm font-medium text-white flex items-center gap-2">
                        {dork.name}
                        {dork.id.startsWith('gen') && (
                          <Sparkles className="w-3 h-3 text-[#00ffcc]" />
                        )}
                      </div>
                      <div className="text-[11px] text-[#71717a] line-clamp-1 mt-0.5">{dork.description}</div>
                    </div>

                    <div className="col-span-6">
                      <div className="bg-[#0d0d0e] border border-[#1e1e21] px-3 py-1.5 rounded text-[12px] mono text-[#00ffcc] overflow-hidden text-ellipsis whitespace-nowrap">
                        {dork.query.replace(/{domain}/g, domain || 'example.com')}
                      </div>
                    </div>

                    <div className="col-span-2 flex justify-end">
                      <a
                        href={getGoogleLink(dork.query)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-3 py-1.5 bg-[#1e1e21] hover:bg-[#00ffcc] hover:text-black rounded text-[11px] font-semibold tracking-tight transition-all"
                      >
                        RUN <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-[#3f3f46]">
                  <Search className="w-12 h-12 opacity-20" />
                  <p className="text-sm mono">No dorks matching this criteria.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Footer Info Area */}
      <footer className="h-10 border-t border-[#1e1e21] bg-[#0d0d0e] flex items-center justify-between px-6 px-4">
        <div className="flex gap-4 items-center h-full">
           <div className="flex gap-2 items-center text-[10px] mono">
            <span className="text-[#3f3f46]">Status:</span>
            <span className="text-[#00ffcc]">Listening</span>
          </div>
          <div className="w-[1px] h-4 bg-[#1e1e21]" />
          <div className="flex gap-2 items-center text-[10px] mono">
            <span className="text-[#3f3f46]">Dorks Loaded:</span>
            <span className="text-white">{allDorks.length}</span>
          </div>
        </div>
        
        <div className="text-[9px] mono text-[#3f3f46] hidden sm:block">
          RECON v1.0.42 // ENCRYPTED_LINK_ESTABLISHED
        </div>
      </footer>
    </div>
  );
}
