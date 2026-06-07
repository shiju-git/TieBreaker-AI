import { motion } from "motion/react";
import { Shield, ShieldAlert, Sparkles, TrendingUp, AlertTriangle, Lightbulb, Compass } from "lucide-react";
import { SwotAnalysis } from "../types";

interface SwotViewProps {
  analysis: SwotAnalysis;
}

export default function SwotView({ analysis }: SwotViewProps) {
  const { strengths, weaknesses, opportunities, threats, verdict, strategicAdvice } = analysis;

  const quadrants = [
    {
      title: "Strengths",
      subtitle: "Internal Strengths & Advantages",
      icon: <Shield size={16} className="text-[#00FF66]" />,
      items: strengths,
      borderColor: "border-white/10",
      bgHeader: "bg-[#00FF66]/10 border-b border-[#00FF66]/20",
      textColor: "text-[#00FF66]",
      itemIndicator: "bg-[#00FF66]"
    },
    {
      title: "Weaknesses",
      subtitle: "Internal Limits & Barriers",
      icon: <ShieldAlert size={16} className="text-[#FF3E3E]" />,
      items: weaknesses,
      borderColor: "border-white/10",
      bgHeader: "bg-[#FF3E3E]/10 border-b border-[#FF3E3E]/20",
      textColor: "text-[#FF3E3E]",
      itemIndicator: "bg-[#FF3E3E]"
    },
    {
      title: "Opportunities",
      subtitle: "External Possibilities & Expansion",
      icon: <TrendingUp size={16} className="text-[#00FF66]" />,
      items: opportunities,
      borderColor: "border-white/10",
      bgHeader: "bg-[#00FF66]/10 border-b border-[#00FF66]/20",
      textColor: "text-[#00FF66]",
      itemIndicator: "bg-[#00FF66]"
    },
    {
      title: "Threats",
      subtitle: "External Risks & Obstacles",
      icon: <AlertTriangle size={16} className="text-[#FF3E3E]" />,
      items: threats,
      borderColor: "border-white/10",
      bgHeader: "bg-[#FF3E3E]/10 border-b border-[#FF3E3E]/20",
      textColor: "text-[#FF3E3E]",
      itemIndicator: "bg-[#FF3E3E]"
    }
  ];

  return (
    <div id="swot-result-view" className="space-y-8">
      {/* 2x2 SWOT Balanced Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quadrants.map((quad, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className={`rounded-none border ${quad.borderColor} bg-white/5 overflow-hidden transition-all`}
          >
            {/* Header part */}
            <div className={`p-4 md:p-5 flex items-center justify-between ${quad.bgHeader}`}>
              <div className="space-y-0.5">
                <h4 className={`text-xl font-black uppercase tracking-tight font-display ${quad.textColor}`}>
                  {quad.title}
                </h4>
                <p className="text-[10px] uppercase tracking-widest font-mono text-white/50">
                  {quad.subtitle}
                </p>
              </div>
              <div className="p-2 border border-white/10 bg-[#0A0A0A] rounded-none">
                {quad.icon}
              </div>
            </div>

            {/* Content List */}
            <div className="p-5 md:p-6 space-y-3.5 max-h-[360px] overflow-y-auto pr-2">
              {quad.items && quad.items.map((item, itemIdx) => (
                <div key={itemIdx} className="space-y-1.5 bg-[#0A0A0A] border border-white/10 p-4 rounded-none">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-none ${quad.itemIndicator}`} />
                    <span className="font-extrabold text-sm uppercase tracking-tight text-white font-display">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed font-sans font-medium pl-4">
                    {item.description}
                  </p>
                </div>
              ))}
              {(!quad.items || quad.items.length === 0) && (
                <div className="text-white/30 text-xs font-mono uppercase tracking-widest text-center py-6">
                  No parameters defined.
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* SWOT Synthetic Advice Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Synthesis Verdict */}
        <div className="lg:col-span-7 p-6 md:p-8 rounded-none bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 mb-4 text-[#00FF66] font-black text-[9px] uppercase tracking-widest bg-[#00FF66]/10 border border-[#00FF66]/20 px-3.5 py-1 rounded-none w-fit font-mono">
            <Compass size={12} className="text-[#00FF66]" />
            SWOT Strategic Orientation
          </div>

          <h5 className="font-black text-xl uppercase tracking-tight text-white mb-3 font-display">
            Comprehensive Matrix Evaluation
          </h5>
          <p className="text-white/80 text-sm md:text-base leading-relaxed font-sans">
            {verdict}
          </p>
        </div>

        {/* Action Strategy Plan */}
        <div className="lg:col-span-5 p-6 md:p-8 rounded-none bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 mb-4 text-[#00FF66] font-black text-[9px] uppercase tracking-widest bg-[#00FF66]/10 border border-[#00FF66]/20 px-3.5 py-1 rounded-none w-fit font-mono">
            <Lightbulb size={12} className="text-[#00FF66]" />
            Tactical Action Plan
          </div>

          <h5 className="font-black text-xl uppercase tracking-tight text-white mb-3 font-display">
            Strategic Playbook Advice
          </h5>
          <p className="text-white/80 text-xs leading-relaxed whitespace-pre-line bg-[#0A0A0A] border border-white/10 p-4 rounded-none font-medium font-sans">
            {strategicAdvice}
          </p>
        </div>

      </div>
    </div>
  );
}
