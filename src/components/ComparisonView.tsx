import { motion } from "motion/react";
import { Award, Star, ListChecks, ThumbsUp, ThumbsDown, Info, ArrowRight, Sparkles } from "lucide-react";
import { ComparisonAnalysis } from "../types";

interface ComparisonViewProps {
  analysis: ComparisonAnalysis;
}

export default function ComparisonView({ analysis }: ComparisonViewProps) {
  const { options, criteria, verdict, bestOption, confidence } = analysis;

  return (
    <div id="comparison-result-view" className="space-y-8">
      {/* Best Option Visual Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 md:p-8 rounded-none bg-white/5 border border-white/10 shadow-xl overflow-hidden relative"
      >
        <div className="absolute right-0 top-0 -translate-x-4 translate-y-4 text-white/5 pointer-events-none">
          <Award size={180} strokeWidth={1} />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-black font-black text-[9px] uppercase tracking-widest bg-[#00FF66] px-3.5 py-1 rounded-none w-fit font-mono">
              <Award size={12} className="text-black" />
              The Preferred Tiebreaker Choice
            </div>

            <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase font-display italic">
              {bestOption}
            </h3>

            <p className="text-white/80 text-sm leading-relaxed max-w-2xl font-sans font-medium">
              Based on deep-learning comparison weights, the AI recommends <strong className="text-white font-extrabold underline decoration-[#00FF66] decoration-2">{bestOption}</strong>. This option excels in critical decision bounds and strategic alignment guidelines.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center p-4 bg-[#0A0A0A] border border-white/15 rounded-none md:min-w-[180px] font-mono">
            <div className="text-4xl font-black text-[#00FF66] tracking-tight">
              {confidence}%
            </div>
            <div className="text-[8px] text-white/50 font-black uppercase tracking-widest mt-1 text-center">
              Reconciliation score
            </div>
            
            {/* Visual Score Dots */}
            <div className="flex gap-1 mt-3">
              {[...Array(5)].map((_, i) => {
                const filled = i < Math.round(confidence / 20);
                return (
                  <span 
                    key={i} 
                    className={`h-2.5 w-2.5 rounded-none border ${filled ? 'bg-[#00FF66] border-[#00FF66]' : 'bg-transparent border-white/20'}`} 
                  />
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Side-by-Side Options Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {options.map((option, idx) => {
          const isWinner = option.name === bestOption;
          return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-6 rounded-none border transition-all ${
                isWinner 
                  ? "bg-white/10 border-white" 
                  : "bg-transparent border-white/10"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-black uppercase tracking-tight text-white flex items-center gap-2 font-display">
                  <Star size={15} className={isWinner ? "text-[#00FF66] fill-[#00FF66]" : "text-white/40"} />
                  {option.name}
                </h4>
                {isWinner && (
                  <span className="text-[8px] font-black uppercase tracking-widest text-[#00FF66] bg-[#00FF66]/10 px-2.5 py-1 rounded-none border border-[#00FF66]/20 font-mono">
                    Winner
                  </span>
                )}
              </div>

              <p className="text-xs text-white/75 leading-relaxed min-h-[50px] mb-6 font-sans">
                {option.summary}
              </p>

              {/* Pros & Cons under this Option */}
              <div className="space-y-5 border-t border-white/10 pt-5">
                <div className="space-y-2">
                  <span className="text-[10px] font-black text-[#00FF66] uppercase tracking-widest flex items-center gap-1.5 font-mono">
                    <ThumbsUp size={11} /> Notable Merits
                  </span>
                  <ul className="space-y-1.5">
                    {option.pros.map((pro, pIdx) => (
                      <li key={pIdx} className="text-xs text-white/80 flex items-start gap-2 leading-relaxed font-sans">
                        <span className="text-[#00FF66] font-bold mt-0.5">•</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-black text-[#FF3E3E] uppercase tracking-widest flex items-center gap-1.5 font-mono">
                    <ThumbsDown size={11} /> Key Liabilities
                  </span>
                  <ul className="space-y-1.5">
                    {option.cons.map((con, cIdx) => (
                      <li key={cIdx} className="text-xs text-white/60 flex items-start gap-2 leading-relaxed font-sans">
                        <span className="text-[#FF3E3E] font-bold mt-0.5">•</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Comparison Parameter Score Matrix Table (Visual List) */}
      <div className="bg-white/5 rounded-none border border-white/10 p-6 md:p-8 space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white flex items-center gap-2">
            <ListChecks size={16} className="text-[#00FF66]" />
            Comparative Parameter Metrics
          </h4>
          <p className="text-white/40 text-[10px] uppercase font-mono tracking-wider mt-1 leading-normal">
            Comparative weights analyzed and metriced from 1 to 10 scale units.
          </p>
        </div>

        <div className="space-y-6 md:space-y-8 animate-none">
          {criteria.map((criterion, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-4 border-b border-white/10 pb-6 last:border-0 last:pb-0">
              {/* Criterion Meta */}
              <div className="lg:col-span-4 space-y-1">
                <span className="font-extrabold text-white text-sm md:text-base uppercase tracking-tight block font-display">
                  {criterion.name}
                </span>
                <span className="text-xs text-white/50 leading-relaxed block">
                  {criterion.description}
                </span>
              </div>

              {/* Graphic Score Sliders */}
              <div className="lg:col-span-4 space-y-3 flex flex-col justify-center">
                {options.map((opt) => {
                  const score = criterion.scores[opt.name] || 0;
                  const isBestScore = score === Math.max(...options.map(o => criterion.scores[o.name] || 0));
                  return (
                    <div key={opt.name} className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider">
                        <span className="text-white/50 font-sans font-medium">{opt.name}</span>
                        <span className={`font-black ${isBestScore ? "text-[#00FF66]" : "text-white/80"}`}>
                          {score} / 10
                        </span>
                      </div>
                      
                      <div className="h-3 w-full bg-[#0A0A0A] border border-white/10 rounded-none overflow-hidden">
                        <motion.div 
                          className={`h-full rounded-none ${isBestScore ? "bg-[#00FF66]" : "bg-white/20"}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${score * 10}%` }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Comparative Insights */}
              <div className="lg:col-span-4 bg-[#0A0A0A] p-4 rounded-none border border-white/10 flex items-start gap-2.5 self-center">
                <Info size={13} className="text-[#00FF66] shrink-0 mt-0.5" />
                <p className="text-xs text-white/80 leading-relaxed font-sans font-medium">
                  {criterion.insights}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rationale Synthesis */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="p-6 md:p-8 rounded-none bg-white/5 border border-white/10 relative"
      >
        <div className="flex items-center gap-2 mb-4 bg-[#00FF66]/10 text-[#00FF66] px-3.5 py-1 rounded-none border border-[#00FF66]/20 w-fit">
          <Sparkles size={13} className="text-[#00FF66]" />
          <h4 className="font-black text-[9px] tracking-widest uppercase font-mono">Comparative Framework Verdict</h4>
        </div>

        <h5 className="font-black text-lg uppercase tracking-wider text-white mb-3">
          Synthesized Recommendation Matrix
        </h5>
        <p className="text-white/80 text-sm md:text-base leading-relaxed font-sans">
          {verdict}
        </p>
      </motion.div>
    </div>
  );
}
