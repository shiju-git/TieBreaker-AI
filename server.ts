import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Create shared Gemini client utility on the server using lazy initialization
let aiClient: GoogleGenAI | null = null;

function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not defined!");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MISSING_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for decision analysis
  app.post("/api/decide", async (req, res) => {
    try {
      const { decision, format, context, options } = req.body;
      
      if (!decision) {
        return res.status(400).json({ error: "Decision topic or dilemma is required." });
      }

      const ai = getAIClient();
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in your Environment Secrets. Please add GEMINI_API_KEY in Settings > Secrets to continue." 
        });
      }

      let systemPrompt = "";
      let userPrompt = "";

      if (format === "PROS_CONS") {
        systemPrompt = `You are "The Tiebreaker", an elite decision strategist and analytical intelligence. Your job is to help the user resolve a difficult decision by breaking it down into a highly objective, balanced, and insightful Pros & Cons list. 
Determine 4-6 balanced items for Pros and 4-6 balanced items for Cons. Assign each pro and con an impact weight score from 1 (minor factor) to 5 (extreme decision-changer).
Write sharp, professional titles and highly supportive context description.
Provide an overall recommended verdict and an evaluation confidence score (0-100%).
You MUST respond with valid, parseable JSON only matching this format and no markdown wrappers outside of JSON.`;

        userPrompt = `Decision Choice: "${decision}"
Context Info: ${context || "None provided by user."}

Respond in this exact JSON structure:
{
  "pros": [
    { "id": "p1", "text": "Pro item title", "description": "Pro item detailed evaluation...", "weight": 4 }
  ],
  "cons": [
    { "id": "c1", "text": "Con item title", "description": "Con item detailed explanation...", "weight": 3 }
  ],
  "verdict": "An ultra-insightful decision recommendation, addressing trade-offs.",
  "confidence": 85,
  "factorsToConsider": ["Key trade-off or parameter to keep in mind...", "Another risk element to double check..."]
}
Note: Add multiple elements to the arrays (typically 4-6 elements for pros and 4-6 for cons). Only valid JSON format, do not add any markdown blocks around it.`;
      } else if (format === "COMPARISON") {
        const parsedOptions = Array.isArray(options) && options.length >= 2 
          ? options 
          : ["Option 1", "Option 2"];

        systemPrompt = `You are "The Tiebreaker", an elite decision strategist. Your job is to construct a rigorous Option Comparison Matrix for a set of options being contrasted for a user's decision dilemma.
Select 4-5 highly relevant comparison metrics (criteria) appropriate for this type of choice (e.g. Cost, Speed, Risk, Growth, Fun, Balance). For each criterion, give options a rating from 1 to 10 and a helpful brief insight comparison.
Provide clear options summaries, each with its custom pros and cons bullet points.
Identify the optimal winning choice (bestOption) and write a definitive verdict explaining the rationale.
You MUST respond with valid, parseable JSON matching this format and no markdown wrappers outside of JSON.`;

        userPrompt = `Decision topic: "${decision}"
Options to compare: ${parsedOptions.map(o => `"${o}"`).join(", ")}
Context Info: ${context || "None provided by user."}

Respond in this exact JSON structure:
{
  "options": [
    {
      "name": "Option A Name",
      "summary": "Brief summary of Option A in the context of the decision...",
      "pros": ["Pro factor 1", "Pro factor 2"],
      "cons": ["Con factor 1", "Con factor 2"]
    }
  ],
  "criteria": [
    {
      "name": "Criterion Name (e.g. Long-term Value)",
      "description": "What this criterion measures for these options...",
      "scores": {
        "Option A Name": 8,
        "Option B Name": 6
      },
      "insights": "Contrastive insight explaining the score differences..."
    }
  ],
  "verdict": "Deeper analysis explaining why the best option won the matrix analysis.",
  "confidence": 80,
  "bestOption": "Exact Option Name of the recommended choice"
}
Note: Ensure you include all options in options and scores. Provide 4-5 relevant criteria. Do not add markdown blocks around the JSON.`;
      } else { // SWOT
        systemPrompt = `You are "The Tiebreaker", an elite decision analyst. Your job is to construct a premium SWOT Analysis (Strengths, Weaknesses, Opportunities, Threats) evaluating this choice or taking this specific path.
Identify 3-4 items for each quadrant. Strengths/Weaknesses are internal factors of taking this path. Opportunities/Threats are external environmental/societal impacts.
Provide an elegant overall strategic recommendation and clear tactical advice for how to leverage strengths/opportunities to neutralize weaknesses/threats.
You MUST respond with valid, parseable JSON matching this format and no markdown wrappers.`;

        userPrompt = `Dilemma to Analyze: "${decision}"
Context Info: ${context || "None provided by user."}

Respond in this exact JSON structure:
{
  "strengths": [
    { "title": "Strength Factor", "description": "Detailed explanation of this internal advantage..." }
  ],
  "weaknesses": [
    { "title": "Weakness Factor", "description": "Detailed explanation of this internal risk/limitation..." }
  ],
  "opportunities": [
    { "title": "Opportunity Factor", "description": "Detailed explanation of external avenues enabled by this decision..." }
  ],
  "threats": [
    { "title": "Threat Factor", "description": "Detailed explanation of external hurdles or risks..." }
  ],
  "verdict": "Strategic synthesis explaining if the SWOT matrix indicates a Green light, Caution, or Stop.",
  "strategicAdvice": "Highly actionable list of next-steps to make this choice successful (e.g., how to hedge threats, double down on strengths)."
}
Note: Add multiple items (3-4 text elements each) in the arrays. Only valid JSON, do not add markdown blocks around it.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.1,
          responseMimeType: "application/json",
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response received from Gemini model.");
      }

      const data = JSON.parse(text.trim());
      res.json(data);

    } catch (error: any) {
      console.error("API error in /api/decide:", error);
      res.status(500).json({ error: error.message || "An unexpected error occurred during analysis." });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
