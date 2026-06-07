import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Scale, Check, Trash2, Plus, Info, Sparkles, RefreshCcw, ThumbsUp, ThumbsDown } from "lucide-react";
import { ProsConsAnalysis, ProConItem } from "../types";

interface ProsConsViewProps {
  analysis: ProsConsAnalysis;
}

export default function ProsConsView({ analysis }: ProsConsViewProps) {
  // Use local state so the user can interactively modify the items
  const [pros, setPros] = useState<ProConItem[]>(() => 
    analysis.pros.map(p => ({ ...p }))
  );
  const [cons, setCons] = useState<ProConItem[]>(() => 
    analysis.cons.map(c => ({ ...c }))
  );
  const [itemStates, setItemStates] = useState<{ [id: string]: boolean }>(() => {
    const states: { [id: string]: boolean } = {};
    analysis.pros.forEach(p => { states[p.id] = true; });
    analysis.cons.forEach(c => { states[c.id] = true; });
    return states;
  });

  // Adding new local items helper
  const [newProText, setNewProText] = useState("");
  const [newConText, setNewConText] = useState("");

  const addLocalPro = () => {
    if (!newProText.trim()) return;
    const newId = `p-custom-${Date.now()}`;
    const newItem: ProConItem = {
      id: newId,
      text: newProText.trim(),
      description: "User defined custom argument.",
      weight: 3
    };
    setPros([...pros, newItem]);
    setItemStates(prev => ({ ...prev, [newId]: true }));
    setNewProText("");
  };

  const addLocalCon = () => {
    if (!newConText.trim()) return;
    const newId = `c-custom-${Date.now()}`;
    const newItem: ProConItem = {
      id: newId,
      text: newConText.trim(),
      description: "User defined custom argument.",
      weight: 3
    };
    setCons([...cons, newItem]);
    setItemStates(prev => ({ ...prev, [newId]: true }));
    setNewConText("");
  };

  // Toggle active state
  const toggleItem = (id: string) => {
    setItemStates(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Update weight
  const updateWeight = (id: string, isPro: boolean, newWeight: number) => {
    const weightClamped = Math.max(1, Math.min(5, newWeight));
    if (isPro) {
      setPros(prev => prev.map(p => p.id === id ? { ...p, weight: weightClamped } : p));
    } else {
      setCons(prev => prev.map(c => c.id === id ? { ...c, weight: weightClamped } : c));
    }
  };

  // Delete item
  const deleteItem = (id: string, isPro: boolean) => {
    if (isPro) {
      setPros(prev => prev.filter(p => p.id !== id));
    } else {
      setCons(prev => prev.filter(c => c.id !== id));
    }
  };

  // Reset to original analysis
  const handleReset = () => {
    setPros(analysis.pros.map(p => ({ ...p })));
    setCons(analysis.cons.map(c => ({ ...c })));
    const states: { [id: string]: boolean } = {};
    analysis.pros.forEach(p => { states[p.id] = true; });
    analysis.cons.forEach(c => { states[c.id] = true; });
    setItemStates(states);
  };

  // Live Math Calculation
  const calculation = useMemo(() => {
    let activeProWeight = 0;
    let activeConWeight = 0;

    pros.forEach(p => {
      if (itemStates[p.id]) {
        activeProWeight += p.weight;
      }
    });

    cons.forEach(c => {
      if (itemStates[c.id]) {
        activeConWeight += c.weight;
      }
    });

    const totalWeight = activeProWeight + activeConWeight;
    let proPercentage = 50; // default default balance if empty

    if (totalWeight > 0) {
      proPercentage = Math.round((activeProWeight / totalWeight) * 100);
    }

    let statement = "Balanced Decisive Split";
    let statementColor = "text-slate-400";
    let bgGradient = "from-slate-500/20 to-slate-400/10 border-slate-700/60";

    if (proPercentage > 65) {
      statement = "Strongly Favorable (Go For It)";
      statementColor = "text-emerald-400";
      bgGradient = "from-emerald-500/10 to-teal-500/10 border-emerald-500/30";
    } else if (proPercentage > 53) {
      statement = "Leaning Favorable (Positive Bias)";
      statementColor = "text-emerald-500";
      bgGradient = "from-emerald-500/5 to-cyan-500/5 border-emerald-500/20";
    } else if (proPercentage < 35) {
      statement = "Strongly Unfavorable (Avoid Path)";
      statementColor = "text-rose-400";
      bgGradient = "from-rose-500/10 to-red-600/10 border-rose-500/30";
    } else if (proPercentage < 47) {
      statement = "Leaning Unfavorable (Proceed with Caution)";
      statementColor = "text-amber-500";
      bgGradient = "from-amber-500/15 to-orange-500/5 border-amber-500/20";
    }

    return {
      proPercentage,
      conPercentage: 100 - proPercentage,
      activeProWeight,
      activeConWeight,
      statement,
      statementColor,
      bgGradient
    };
  }, [pros, cons, itemStates]);

  return (
    <div id="proscons-result-view" className="space-y-8">
      {/* Dynamic Dashboard Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 md:p-8 rounded-none border border-white/10 bg-white/5 transition-all duration-500"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-none text-[9px] font-black uppercase tracking-widest bg-[#00FF66] text-black font-mono">
              <Scale size={11} />
              Balance Matrix Engine
            </span>
            <h3 className="text-2xl md:text-4xl font-black font-display uppercase tracking-tight">
              Ratio: <span className="text-[#00FF66]">{calculation.proPercentage}% Pros</span> // <span className="text-[#FF3E3E]">{calculation.conPercentage}% Cons</span>
            </h3>
            <p className="text-white/60 text-xs md:text-sm max-w-2xl font-medium tracking-wide uppercase leading-relaxed font-mono">
              Toggle factors below, fine-tune strength multipliers [1-5], or insert new parameters. Real-time matrix equations sync client-side.
            </p>
          </div>

          {/* Interactive Balance Gauge */}
          <div className="flex flex-col items-center justify-center p-4 rounded-none bg-[#0A0A0A] border border-white/10 self-center md:self-auto min-w-[200px]">
            <div className="relative flex items-center justify-center w-28 h-28">
              {/* Outer gauge track */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  className="stroke-white/5 stroke-[6px] fill-none"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  className="stroke-[#00FF66] stroke-[6px] fill-none transition-all duration-700 ease-out"
                  strokeDasharray={`${2 * Math.PI * 48}`}
                  strokeDashoffset={`${2 * Math.PI * 48 * (1 - calculation.proPercentage / 100)}`}
                />
              </svg>
              <div className="absolute text-center font-mono">
                <span className="text-4xl font-black text-white leading-none">
                  {calculation.proPercentage}%
                </span>
                <span className="text-[8px] font-black tracking-widest text-white/50 block uppercase mt-1">Favor</span>
              </div>
            </div>
            
            <div className="text-center mt-3 font-mono">
              <span className={`text-[9px] font-black tracking-widest uppercase px-2 py-0.5 bg-white text-black`}>
                {calculation.statement}
              </span>
            </div>
          </div>
        </div>

        {/* Comparison Bar */}
        <div className="mt-6 w-full bg-[#FF3E3E]/20 rounded-none h-4 overflow-hidden flex border border-white/10">
          <motion.div 
            className="bg-[#00FF66] h-full"
            style={{ width: `${calculation.proPercentage}%` }}
            animate={{ width: `${calculation.proPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
          <motion.div 
            className="bg-[#FF3E3E] h-full"
            style={{ width: `${calculation.conPercentage}%` }}
            animate={{ width: `${calculation.conPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between items-center mt-3 text-[9px] text-white/40 font-mono uppercase tracking-widest font-black">
          <span className="flex items-center gap-1.5"><ThumbsUp size={11} className="text-[#00FF66]" /> PROS LEVEL: {calculation.activeProWeight}</span>
          <span className="flex items-center gap-1.5">CONS LEVEL: {calculation.activeConWeight} <ThumbsDown size={11} className="text-[#FF3E3E]" /></span>
        </div>
      </motion.div>

      {/* Main Pros & Cons Split View columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pros Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-[#00FF66] flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#000000] border-2 border-[#00FF66]" />
              The Leverage (Pros)
            </h4>
            <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest">Active: {pros.filter(p => itemStates[p.id]).length}</span>
          </div>

          {/* Quick Add Pro */}
          <div className="flex gap-1 bg-white/5 p-1 rounded-none border border-white/10">
            <input 
              type="text" 
              placeholder="Add custom leverage points..."
              value={newProText}
              onChange={(e) => setNewProText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addLocalPro()}
              className="bg-[#0A0A0A] border-0 flex-1 text-xs rounded-none px-3 py-2 text-white focus:outline-none placeholder-white/20 font-medium"
            />
            <button 
              onClick={addLocalPro}
              className="bg-white hover:bg-[#00FF66] text-black rounded-none px-4 py-2 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <Plus size={13} /> Add
            </button>
          </div>

          <div className="space-y-1 max-h-[465px] overflow-y-auto pr-1">
            {pros.map((pro, index) => {
              const active = itemStates[pro.id];
              return (
                <motion.div
                  key={pro.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 rounded-none border transition-all relative group ${
                    active 
                      ? "bg-white/5 border-white/15 hover:border-[#00FF66]/40" 
                      : "bg-transparent border-white/5 opacity-35"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <button 
                      onClick={() => toggleItem(pro.id)}
                      className={`mt-0.5 w-5 h-5 rounded-none flex items-center justify-center border transition-colors cursor-pointer ${
                        active 
                          ? "bg-[#00FF66] border-[#00FF66] text-black" 
                          : "border-white/20 hover:border-white/50 text-transparent"
                      }`}
                    >
                      {active && <Check size={12} strokeWidth={4} />}
                    </button>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <span className={`font-black text-sm md:text-base tracking-tight uppercase ${active ? "text-white" : "text-white/30 line-through"}`}>
                          {pro.text}
                        </span>
                        
                        <div className="flex items-center gap-2 shrink-0">
                          {/* Weight Slider */}
                          <div className="flex items-center gap-1 bg-[#0A0A0A] border border-white/10 rounded-none px-2 py-0.5">
                            <span className="text-[8px] uppercase font-mono tracking-widest text-white/40">Scale</span>
                            <button 
                              onClick={() => updateWeight(pro.id, true, pro.weight - 1)}
                              className="text-[10px] text-white/50 hover:text-white px-1 font-black cursor-pointer"
                              disabled={!active}
                            >-</button>
                            <span className="font-mono text-[10px] text-[#00FF66] font-black w-4 text-center">
                              {pro.weight}
                            </span>
                            <button 
                              onClick={() => updateWeight(pro.id, true, pro.weight + 1)}
                              className="text-[10px] text-white/50 hover:text-white px-1 font-black cursor-pointer"
                              disabled={!active}
                            >+</button>
                          </div>

                          <button 
                            onClick={() => deleteItem(pro.id, true)}
                            className="text-white/30 hover:text-[#FF3E3E] transition-colors opacity-0 group-hover:opacity-100 p-1"
                            title="Delete parameter"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-white/60 leading-relaxed font-sans">
                        {pro.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
            {pros.length === 0 && (
              <div className="text-center py-8 text-xs text-white/30 font-mono uppercase tracking-widest">No Pros argument defined. Create one above!</div>
            )}
          </div>
        </div>

        {/* Cons Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-[#FF3E3E] flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#000000] border-2 border-[#FF3E3E]" />
              The Friction (Cons)
            </h4>
            <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest">Active: {cons.filter(c => itemStates[c.id]).length}</span>
          </div>

          {/* Quick Add Con */}
          <div className="flex gap-1 bg-white/5 p-1 rounded-none border border-white/10">
            <input 
              type="text" 
              placeholder="Add custom friction points..."
              value={newConText}
              onChange={(e) => setNewConText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addLocalCon()}
              className="bg-[#0A0A0A] border-0 flex-1 text-xs rounded-none px-3 py-2 text-white focus:outline-none placeholder-white/20 font-medium"
            />
            <button 
              onClick={addLocalCon}
              className="bg-white hover:bg-[#FF3E3E] text-black hover:text-white rounded-none px-4 py-2 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <Plus size={13} /> Add
            </button>
          </div>

          <div className="space-y-1 max-h-[465px] overflow-y-auto pr-1">
            {cons.map((con, index) => {
              const active = itemStates[con.id];
              return (
                <motion.div
                  key={con.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 rounded-none border transition-all relative group ${
                    active 
                      ? "bg-white/5 border-white/15 hover:border-[#FF3E3E]/40" 
                      : "bg-transparent border-white/5 opacity-35"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <button 
                      onClick={() => toggleItem(con.id)}
                      className={`mt-0.5 w-5 h-5 rounded-none flex items-center justify-center border transition-colors cursor-pointer ${
                        active 
                          ? "bg-[#FF3E3E] border-[#FF3E3E] text-white" 
                          : "border-white/20 hover:border-white/50 text-transparent"
                      }`}
                    >
                      {active && <Check size={12} strokeWidth={4} />}
                    </button>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <span className={`font-black text-sm md:text-base tracking-tight uppercase ${active ? "text-white" : "text-white/30 line-through"}`}>
                          {con.text}
                        </span>
                        
                        <div className="flex items-center gap-2 shrink-0">
                          {/* Weight Slider */}
                          <div className="flex items-center gap-1 bg-[#0A0A0A] border border-white/10 rounded-none px-2 py-0.5">
                            <span className="text-[8px] uppercase font-mono tracking-widest text-white/40">Scale</span>
                            <button 
                              onClick={() => updateWeight(con.id, false, con.weight - 1)}
                              className="text-[10px] text-white/50 hover:text-white px-1 font-black cursor-pointer"
                              disabled={!active}
                            >-</button>
                            <span className="font-mono text-[10px] text-[#FF3E3E] font-black w-4 text-center">
                              {con.weight}
                            </span>
                            <button 
                              onClick={() => updateWeight(con.id, false, con.weight + 1)}
                              className="text-[10px] text-white/50 hover:text-white px-1 font-black cursor-pointer"
                              disabled={!active}
                            >+</button>
                          </div>

                          <button 
                            onClick={() => deleteItem(con.id, false)}
                            className="text-white/30 hover:text-[#FF3E3E] transition-colors opacity-0 group-hover:opacity-100 p-1"
                            title="Delete con parameter"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-white/60 leading-relaxed font-sans">
                        {con.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
            {cons.length === 0 && (
              <div className="text-center py-8 text-xs text-white/30 font-mono uppercase tracking-widest">No Cons argument defined. Create one above!</div>
            )}
          </div>
        </div>

      </div>

      {/* Control Actions */}
      <div className="flex justify-end">
        <button 
          onClick={handleReset}
          className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-white/50 hover:text-[#00FF66] border border-white/10 hover:border-[#00FF66]/30 bg-transparent px-4 py-2 rounded-none transition-colors font-mono cursor-pointer"
        >
          <RefreshCcw size={11} /> Reset Matrix Multipliers
        </button>
      </div>

      {/* The AI Strategy Verdict Output Card */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="p-6 md:p-8 rounded-none bg-white/5 border border-white/10 relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-48 h-48 bg-[#00FF66]/5 rounded-none blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-2 mb-4 bg-[#00FF66]/10 text-[#00FF66] px-3.5 py-1 rounded-none border border-[#00FF66]/20 w-fit">
          <Sparkles size={13} className="text-[#00FF66] animate-pulse" />
          <h4 className="font-black text-[9px] tracking-widest uppercase font-mono">The Strategic Output Verdict</h4>
        </div>

        <h5 className="font-extrabold text-2xl uppercase tracking-tight text-white mb-3 font-display">
          AI Direct Decision Framework
        </h5>

        <p className="text-white/80 text-sm md:text-base leading-relaxed mb-6 font-sans">
          {analysis.verdict}
        </p>

        {analysis.factorsToConsider && analysis.factorsToConsider.length > 0 && (
          <div className="space-y-4 border-t border-white/10 pt-5">
            <h6 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] flex items-center gap-2 font-mono">
              <Info size={12} className="text-[#00FF66]" /> Key Strategic Milestones & Checklist
            </h6>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
              {analysis.factorsToConsider.map((factor, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#0A0A0A] p-4 rounded-none border border-white/10">
                  <span className="h-6 w-6 rounded-none bg-[#00FF66]/10 border border-[#00FF66]/20 text-[#00FF66] text-[10px] flex items-center justify-center font-mono font-black shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-white/80 mt-0.5 leading-snug font-sans font-medium">
                    {factor}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
