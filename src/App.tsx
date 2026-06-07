import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Scale, 
  BrainCircuit, 
  History, 
  Sparkles, 
  Trash2, 
  Compass, 
  AlertCircle, 
  ArrowRight, 
  HelpCircle,
  Clock,
  Sparkle
} from "lucide-react";
import { DecisionFormat, DecisionSession, ProsConsAnalysis, ComparisonAnalysis, SwotAnalysis } from "./types";
import { SAMPLE_DECISIONS } from "./sampleData";
import AnalysisForm from "./components/AnalysisForm";
import ProsConsView from "./components/ProsConsView";
import ComparisonView from "./components/ComparisonView";
import SwotView from "./components/SwotView";

export default function App() {
  // Store custom decisions in state, loaded from local storage
  const [history, setHistory] = useState<DecisionSession[]>([]);
  
  // Currently viewed session (defaults to the first sample career switch)
  const [activeSession, setActiveSession] = useState<DecisionSession>(SAMPLE_DECISIONS[0]);
  
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load history from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("tiebreaker_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading from localStorage:", e);
    }
  }, []);

  // Sync history to local storage
  const saveToHistory = (session: DecisionSession) => {
    const updated = [session, ...history.filter(h => h.id !== session.id)];
    setHistory(updated);
    try {
      localStorage.setItem("tiebreaker_history", JSON.stringify(updated));
    } catch (e) {
      console.error("Error saving to localStorage:", e);
    }
  };

  const deleteHistorySession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    try {
      localStorage.setItem("tiebreaker_history", JSON.stringify(updated));
    } catch (err) {
      console.error("Error writing to localStorage", err);
    }

    // Fall back to sample if deleting currently active
    if (activeSession.id === id) {
      setActiveSession(SAMPLE_DECISIONS[0]);
    }
  };

  const clearAllHistory = () => {
    if (window.confirm("Are you sure you want to clear your decision search history?")) {
      setHistory([]);
      localStorage.removeItem("tiebreaker_history");
      setActiveSession(SAMPLE_DECISIONS[0]);
    }
  };

  // Submit decision topic to server-side API
  const handleDecisionRequest = async (payload: {
    decision: string;
    format: DecisionFormat;
    context: string;
    options: string[];
  }) => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/decide", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status code ${response.status}`);
      }

      const analysisData = await response.json();

      const newSession: DecisionSession = {
        id: `session-${Date.now()}`,
        title: payload.decision,
        createdAt: new Date().toISOString(),
        format: payload.format,
        data: analysisData
      };

      // Save and focus session
      saveToHistory(newSession);
      setActiveSession(newSession);

      // Scroll smoothly down to the results block
      setTimeout(() => {
        const element = document.getElementById("results-root-section");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);

    } catch (err: any) {
      console.error("Error running decision request:", err);
      setErrorMsg(err.message || "An unexpected network or analytical fault occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#00FF66] selection:text-black font-sans relative">
      
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Structural Layout Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-12 space-y-10 relative">
        
        {/* Header Block Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <div className="text-[11px] font-bold tracking-[0.4em] uppercase text-[#00FF66] font-mono">
              The Tiebreaker // AI Engine v2.5
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest font-bold text-white opacity-40">STABILITY RANKING: DIRECTIVE</span>
            </div>
          </div>

          <div className="flex gap-6 text-[10px] uppercase tracking-widest font-black text-right">
            <span className="text-[#00FF66] border-b-2 border-[#00FF66] pb-1">Analysis Mode</span>
            <span className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity">Strategy Lab</span>
            <span className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity">Archive</span>
          </div>
        </header>

        {/* Dynamic Sandbox Selector Controls */}
        <section className="bg-white/5 p-5 rounded-none border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-[#00FF66]" />
              <span className="text-[10px] font-extrabold tracking-[0.2em] text-white/60 uppercase font-mono">
                Pre-Loaded Strategic Sandboxes
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {SAMPLE_DECISIONS.map((sm) => {
                const isSelected = activeSession.id === sm.id;
                return (
                  <button
                    key={sm.id}
                    onClick={() => {
                      setActiveSession(sm);
                      setErrorMsg(null);
                    }}
                    className={`px-3 py-1.5 rounded-none border text-[10px] font-black uppercase tracking-wider cursor-pointer transition-all ${
                      isSelected 
                        ? "bg-white text-black border-white" 
                        : "bg-transparent border-white/10 text-white/60 hover:text-white hover:border-white/30"
                    }`}
                  >
                    {sm.format === DecisionFormat.PROS_CONS && "⚖️ Pros & Cons"}
                    {sm.format === DecisionFormat.COMPARISON && "📊 Comparison"}
                    {sm.format === DecisionFormat.SWOT && "🛡️ SWOT"}
                    <span className="ml-2 font-bold text-white/90">{sm.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Colossal Dynamic Headliner */}
        {activeSession && (
          <motion.div 
            key={activeSession.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-4 pb-2"
          >
            <div className="mb-3">
              <span className="text-[9px] bg-[#00FF66] text-black px-2 py-0.5 font-black uppercase tracking-widest font-mono">
                Active Dilemma Focus
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-[76px] leading-[0.9] font-black uppercase tracking-tighter italic font-display text-white max-w-5xl">
              {activeSession.title.endsWith("?") ? activeSession.title : `${activeSession.title}?`}
            </h1>
          </motion.div>
        )}

        {/* Form and History columns */}
        <div id="decision-creation-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Request Form Panel */}
          <div className="lg:col-span-8 bg-white/5 p-6 lg:p-8 rounded-none border border-white/10 shadow-2xl space-y-6 relative">
            <div className="border-b border-white/10 pb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white">
                  Instruct Strategy Generator
                </h2>
                <p className="text-[10px] text-white/50 tracking-wider uppercase font-mono mt-0.5">
                  Input dilemma criteria to formulate a new matrix
                </p>
              </div>
              <span className="text-[10px] font-bold text-[#00FF66] font-mono">v2.5 // ON</span>
            </div>

            <AnalysisForm onSubmit={handleDecisionRequest} isLoading={isLoading} />
          </div>

          {/* History sidebar list */}
          <div className="lg:col-span-4 bg-transparent p-6 rounded-none border border-white/10 min-h-[300px] flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/70 flex items-center gap-1.5 font-mono">
                <History size={13} className="text-[#00FF66]" />
                Decision Registers
              </h3>
              {history.length > 0 && (
                <button 
                  onClick={clearAllHistory}
                  className="text-white/40 hover:text-[#FF3E3E] transition-colors p-1"
                  title="Clear decision registry archives"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>

            {/* Custom Log List or Slate empty prompt */}
            <div className="space-y-3 flex-1 overflow-y-auto max-h-[380px] pr-1">
              {history.map((h) => {
                const isSelected = activeSession.id === h.id;
                return (
                  <button
                    key={h.id}
                    onClick={() => {
                      setActiveSession(h);
                      setErrorMsg(null);
                    }}
                    className={`w-full p-3 text-left rounded-none border flex justify-between items-start gap-4 transition-all group cursor-pointer ${
                      isSelected 
                        ? "bg-white/10 border-white" 
                        : "bg-transparent border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <span className="text-xs font-bold text-white line-clamp-2 block leading-snug group-hover:text-[#00FF66] transition-colors uppercase tracking-tight">
                        {h.title}
                      </span>
                      <div className="flex items-center gap-2 text-[9px] text-white/40 font-mono uppercase tracking-wider">
                        <Clock size={10} />
                        <span>{new Date(h.createdAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="text-[8px] font-black text-[#00FF66] bg-[#00FF66]/5 px-1.5 border border-[#00FF66]/20">
                          {h.format.replace("_", " ")}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => deleteHistorySession(h.id, e)}
                      className="text-white/30 hover:text-[#FF3E3E] opacity-0 group-hover:opacity-100 transition-opacity p-1 mt-0.5"
                    >
                      <Trash2 size={12} />
                    </button>
                  </button>
                );
              })}

              {history.length === 0 && (
                <div className="py-12 text-center space-y-2">
                  <div className="h-10 w-10 rounded-none border border-white/10 flex items-center justify-center mx-auto bg-white/5">
                    <Compass size={16} className="text-white/40" />
                  </div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-black">History Empty</p>
                  <p className="text-[10px] text-white/30 font-mono">Your created custom decision registers will persist in local storage.</p>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* ERROR SCREEN */}
        <AnimatePresence mode="popLayout">
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="p-5 rounded-none bg-[#FF3E3E]/10 border border-[#FF3E3E]/30 text-[#FF3E3E] flex items-start gap-4"
            >
              <AlertCircle className="shrink-0 mt-0.5 text-[#FF3E3E]" size={18} />
              <div className="space-y-1.5 flex-1 min-w-0">
                <h4 className="font-black text-xs uppercase tracking-widest text-[#FF3E3E]">Analytical Generation Blocked</h4>
                <p className="text-xs text-white opacity-80 leading-relaxed md:max-w-3xl">
                  {errorMsg}
                </p>
                <div className="pt-1.5 text-[9px] text-white/40 font-mono uppercase tracking-wider">
                  System message: Configure your GEMINI_API_KEY in the Secrets settings tab to enable AI orchestration.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LOADING INDICATOR SKELETON CARD */}
        {isLoading && (
          <div id="results-skeleton" className="space-y-6">
            <div className="h-1 bg-[#00FF66]/30 rounded-none" />
            <div className="p-8 rounded-none bg-white/5 border border-white/10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2 flex-1">
                  <div className="h-8 bg-white/5 rounded-none w-1/3 animate-pulse" />
                  <div className="h-5 bg-white/5 rounded-none w-2/3 animate-pulse" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5">
                <div className="h-40 bg-white/5 rounded-none animate-pulse" />
                <div className="h-40 bg-white/5 rounded-none animate-pulse" />
              </div>
            </div>
          </div>
        )}

        {/* ACTIVE VISUALIZATION RESULTS BLOCK */}
        {!isLoading && activeSession && (
          <div id="results-root-section" className="space-y-6 pt-6 border-t border-white/10">
            
            {/* Context Breadcrumb details header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00FF66] flex items-center gap-1.5 font-mono">
                  <Sparkle size={10} className="text-[#00FF66]" />
                  Active Model Evaluation Target
                </span>
                <h3 className="text-lg font-black uppercase text-white tracking-tight">
                  {activeSession.title}
                </h3>
                {activeSession.data.context && (
                  <p className="text-xs text-white/50 italic max-w-3xl leading-relaxed">
                    "{activeSession.data.context}"
                  </p>
                )}
              </div>
              
              <div className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-none text-xs flex items-center gap-2 font-mono">
                <span className="text-white/40 uppercase text-[9px] tracking-widest font-black">Matrix Standard:</span>
                <span className="font-black uppercase text-[#00FF66] tracking-widest text-[9px]">
                  {activeSession.format.replace("_", " ")}
                </span>
              </div>
            </div>

            {/* Core conditional viewport selectors */}
            <div className="bg-transparent mt-2">
              <AnimatePresence mode="wait">
                {activeSession.format === DecisionFormat.PROS_CONS && (
                  <motion.div 
                    key="pros_cons"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <ProsConsView analysis={activeSession.data as ProsConsAnalysis} />
                  </motion.div>
                )}

                {activeSession.format === DecisionFormat.COMPARISON && (
                  <motion.div
                    key="comparison"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <ComparisonView analysis={activeSession.data as ComparisonAnalysis} />
                  </motion.div>
                )}

                {activeSession.format === DecisionFormat.SWOT && (
                  <motion.div
                    key="swot"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <SwotView analysis={activeSession.data as SwotAnalysis} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
