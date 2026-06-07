import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Scale, CheckCircle2, LayoutGrid, Plus, X, BrainCircuit, Sparkles, HelpCircle, FileText } from "lucide-react";
import { DecisionFormat } from "../types";

interface AnalysisFormProps {
  onSubmit: (payload: {
    decision: string;
    format: DecisionFormat;
    context: string;
    options: string[];
  }) => void;
  isLoading: boolean;
}

export default function AnalysisForm({ onSubmit, isLoading }: AnalysisFormProps) {
  const [decision, setDecision] = useState("");
  const [format, setFormat] = useState<DecisionFormat>(DecisionFormat.PROS_CONS);
  const [context, setContext] = useState("");
  
  // State for comparison options (only used when format === 'COMPARISON')
  const [options, setOptions] = useState<string[]>(["Option A", "Option B"]);
  const [newOptionInput, setNewOptionInput] = useState("");

  const addOption = () => {
    const trimmed = newOptionInput.trim();
    if (trimmed && !options.includes(trimmed)) {
      setOptions([...options, trimmed]);
      setNewOptionInput("");
    }
  };

  const removeOption = (indexToRemove: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== indexToRemove));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!decision.trim()) return;
    onSubmit({
      decision: decision.trim(),
      format,
      context: context.trim(),
      options: format === DecisionFormat.COMPARISON ? options : []
    });
  };

  // Fun helper lists for reassuring loading messages
  const loadingSteps = [
    "Structuring decision boundaries...",
    "Querying deep model strategists...",
    "Assembling balanced analytical factors...",
    "Formulating final strategy verdict..."
  ];

  const formats = [
    {
      id: DecisionFormat.PROS_CONS,
      title: "Pros & Cons List",
      desc: "Balanced weighted points with interactive sliders and recalculations.",
      icon: <Scale size={18} />
    },
    {
      id: DecisionFormat.COMPARISON,
      title: "Comparison Matrix",
      desc: "Compare 2+ options side-by-side using customized grading metrics.",
      icon: <LayoutGrid size={18} />
    },
    {
      id: DecisionFormat.SWOT,
      title: "SWOT Analysis",
      desc: "Strengths, Weaknesses, Opportunities, and Threats quadrant study.",
      icon: <BrainCircuit size={18} />
    }
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Target Decision Field */}
      <div className="space-y-2">
        <label htmlFor="decision-input" className="text-[10px] font-black text-white/50 flex items-center gap-1.5 uppercase tracking-[0.2em] font-mono">
          <HelpCircle size={13} className="text-[#00FF66]" />
          Identify Dilemma Target Point
        </label>
        <textarea
          id="decision-input"
          value={decision}
          onChange={(e) => setDecision(e.target.value)}
          placeholder='e.g., "Pivoting to a Fully Remote Engineering Model?", "Transitioning the central stack to PostgreSQL?", "Hiring a specialized agency vs building in-house dev team?"'
          className="w-full min-h-[96px] p-4 text-sm md:text-base leading-relaxed bg-[#0A0A0A] border border-white/10 rounded-none focus:outline-none focus:border-[#00FF66] placeholder-white/20 font-medium"
          required
          disabled={isLoading}
        />
      </div>

      {/* Choose Matrix Format */}
      <div className="space-y-3">
        <span className="text-[10px] font-black text-white/50 flex items-center gap-1.5 uppercase tracking-[0.2em] font-mono">
          <FileText size={13} className="text-[#00FF66]" />
          Choose Analysis Format Matrix
        </span>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 bg-white/5 p-1 border border-white/10">
          {formats.map((f) => {
            const isSelected = format === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFormat(f.id)}
                disabled={isLoading}
                className={`p-4 text-left flex flex-col gap-2 transition-all cursor-pointer rounded-none ${
                  isSelected 
                    ? "bg-white text-black font-black" 
                    : "bg-transparent text-white/65 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className={`p-1.5 ${isSelected ? "text-black" : "text-[#00FF66]"}`}>
                    {f.icon}
                  </div>
                  {isSelected && <span className="w-1.5 h-1.5 bg-[#00FF66] animate-pulse rounded-full" />}
                </div>

                <div className="space-y-0.5 mt-1">
                  <span className={`block text-xs font-black uppercase tracking-wider ${isSelected ? "text-black" : "text-white"}`}>
                    {f.title}
                  </span>
                  <p className={`text-[10px] leading-snug ${isSelected ? "text-black/80 font-medium" : "text-white/40"}`}>
                    {f.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {/* Comparison Format Parameters (Options Tags) */}
        {format === DecisionFormat.COMPARISON && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3 bg-white/5 p-4 rounded-none border border-white/10"
          >
            <label className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] block font-mono">
              Options to Contrast (Min 2 required)
            </label>

            {/* Current Options Tags */}
            <div className="flex flex-wrap gap-2">
              {options.map((opt, idx) => (
                <div 
                  key={idx} 
                  className="bg-[#0A0A0A] border border-white/10 px-3 py-1 rounded-none text-[10px] font-black uppercase tracking-wider text-white flex items-center gap-2"
                >
                  <span>{opt}</span>
                  {options.length > 2 && (
                    <button 
                      type="button" 
                      onClick={() => removeOption(idx)}
                      disabled={isLoading}
                      className="text-[#FF3E3E] hover:text-red-300 transition-colors p-0.5"
                    >
                      <X size={11} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Append Option input */}
            <div className="flex gap-1 max-w-sm">
              <input
                type="text"
                value={newOptionInput}
                onChange={(e) => setNewOptionInput(e.target.value)}
                placeholder="Option name (e.g., SQLite)"
                disabled={isLoading}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addOption())}
                className="bg-[#0A0A0A] border border-white/10 text-xs rounded-none px-3 py-1.5 flex-1 focus:border-[#00FF66] focus:outline-none placeholder-white/20 font-medium"
              />
              <button
                type="button"
                onClick={addOption}
                disabled={isLoading}
                className="bg-[#00FF66] hover:bg-emerald-400 text-black font-black uppercase tracking-widest text-[10px] px-4 py-1.5 rounded-none flex items-center gap-1 transition-colors"
              >
                <Plus size={12} /> Add
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Supplemental Context / Constraints */}
      <div className="space-y-2">
        <label htmlFor="context-input" className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] block font-mono">
          Strategic Context Constraints (or budget, time metric)
        </label>
        <input
          id="context-input"
          type="text"
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder='e.g., "Must build in 3 months, maximum budget of $200k, premium speed is key objective"'
          disabled={isLoading}
          className="w-full p-3 text-xs md:text-sm bg-[#0A0A0A] border border-white/10 rounded-none focus:outline-none focus:border-[#00FF66] placeholder-white/20 font-medium"
        />
      </div>

      {/* Call-to-Action Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading || !decision.trim()}
          className="w-full bg-white hover:bg-[#00FF66] disabled:bg-white/10 disabled:text-white/20 disabled:cursor-not-allowed text-black font-black py-4 px-6 rounded-none flex items-center justify-center gap-2 transition-colors uppercase tracking-[0.2em] text-xs"
        >
          {isLoading ? (
            <>
              <BrainCircuit size={15} className="animate-spin text-black" />
              <span>Weighing System Running...</span>
            </>
          ) : (
            <>
              <BrainCircuit size={15} className="text-black" />
              <span>Analyze Dilemma Now</span>
              <Sparkles size={12} className="text-black" />
            </>
          )}
        </button>
      </div>

    </form>
  );
}
