export enum DecisionFormat {
  PROS_CONS = "PROS_CONS",
  COMPARISON = "COMPARISON",
  SWOT = "SWOT"
}

export interface ProConItem {
  id: string;
  text: string;
  description: string;
  weight: number; // 1 to 5 scale
}

export interface ProsConsAnalysis {
  decision: string;
  context?: string;
  pros: ProConItem[];
  cons: ProConItem[];
  verdict: string;
  confidence: number; // 0 to 100
  factorsToConsider: string[];
}

export interface ComparisonCriterion {
  name: string;
  description: string;
  scores: {
    [optionName: string]: number; // 1 to 10 scale
  };
  insights: string;
}

export interface OptionDetail {
  name: string;
  summary: string;
  pros: string[];
  cons: string[];
}

export interface ComparisonAnalysis {
  decision: string;
  options: OptionDetail[];
  criteria: ComparisonCriterion[];
  verdict: string;
  confidence: number; // 0 to 100
  bestOption: string;
}

export interface SwotItem {
  title: string;
  description: string;
}

export interface SwotAnalysis {
  decision: string;
  context?: string;
  strengths: SwotItem[];
  weaknesses: SwotItem[];
  opportunities: SwotItem[];
  threats: SwotItem[];
  verdict: string;
  strategicAdvice: string;
}

export interface DecisionSession {
  id: string;
  title: string;
  createdAt: string;
  format: DecisionFormat;
  data: ProsConsAnalysis | ComparisonAnalysis | SwotAnalysis;
}
