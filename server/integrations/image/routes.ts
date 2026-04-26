


import type { Express, Request, Response } from "express";
import { openai } from "./client";

// ─── Types ────────────────────────────────────────────────────────────────────

type ImageSize = "1024x1024" | "1024x1792" | "1792x1024";

interface GenerateImageBody {
  prompt?: string;
  size?: ImageSize;
}

interface DiseaseImageBody {
  imageBase64?: string;
  language?: string;
}

interface HFPrediction {
  label: string;
  score: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Safely extracts raw base64 data from either a data-URL
 * ("data:image/png;base64,<data>") or a plain base64 string.
 */
function extractBase64(input: string): string {
  const commaIdx = input.indexOf(",");
  return commaIdx !== -1 ? input.slice(commaIdx + 1) : input;
}

/**
 * Parses the HuggingFace inference response.
 * The mobilenet plant-disease model returns either:
 *   [[{label, score}, ...]]   ← nested (batch)
 *   [{label, score}, ...]     ← flat
 */
function parseHFResponse(data: unknown): HFPrediction | null {
  if (!Array.isArray(data) || data.length === 0) return null;

  // Nested batch format: [[{label, score}]]
  if (Array.isArray(data[0])) {
    const inner = data[0] as HFPrediction[];
    return inner[0] ?? null;
  }

  // Flat format: [{label, score}]
  return (data[0] as HFPrediction) ?? null;
}

// ─── Route Registration ───────────────────────────────────────────────────────

export function registerImageRoutes(app: Express): void {
  /* ================================================================
     POST /api/generate-image
     Body: { prompt: string, size?: ImageSize }
     Generates an image via OpenAI gpt-image-1.
  ================================================================ */
  app.post(
    "/api/generate-image",
    async (req: Request<object, object, GenerateImageBody>, res: Response) => {
      try {
        const { prompt, size = "1024x1024" } = req.body;

        // ── Validation ────────────────────────────────────────────
        if (!prompt?.trim()) {
          return res.status(400).json({ error: "Prompt is required." });
        }

        const allowedSizes: ImageSize[] = [
          "1024x1024",
          "1024x1792",
          "1792x1024",
        ];
        if (!allowedSizes.includes(size)) {
          return res.status(400).json({
            error: `Invalid size. Allowed values: ${allowedSizes.join(", ")}.`,
          });
        }

        // ── Generate ──────────────────────────────────────────────
        const response = await openai.images.generate({
          model: "gpt-image-1",
          prompt: prompt.trim(),
          n: 1,
          size,
        });

        const imageData = response.data?.[0];
        if (!imageData) {
          return res.status(500).json({ error: "No image was generated." });
        }

        return res.json({
          url: imageData.url ?? null,
          b64_json: imageData.b64_json ?? null,
        });
      } catch (error) {
        console.error("[generate-image] Error:", error);
        return res.status(500).json({ error: "Failed to generate image." });
      }
    }
  );

  /* ================================================================
     POST /api/disease/image
     Body: { imageBase64: string, language?: string }

     Pipeline:
       1. HuggingFace MobileNetV2  →  disease label + confidence
       2. Groq LLaMA-3.1-8b        →  plain-language treatment advice
  ================================================================ */
  app.post(
    "/api/disease/image",
    async (
      req: Request<object, object, DiseaseImageBody>,
      res: Response
    ) => {
      try {
        // ── Environment guard ─────────────────────────────────────
        if (!process.env.HF_TOKEN) {
          console.error("[disease/image] HF_TOKEN is not set.");
          return res
            .status(500)
            .json({ error: "Server misconfiguration: missing HF_TOKEN." });
        }
        if (!process.env.GROQ_API_KEY) {
          console.error("[disease/image] GROQ_API_KEY is not set.");
          return res
            .status(500)
            .json({ error: "Server misconfiguration: missing GROQ_API_KEY." });
        }

        // ── Input validation ──────────────────────────────────────
        const { imageBase64, language = "en" } = req.body;

        if (!imageBase64?.trim()) {
          return res.status(400).json({ error: "imageBase64 is required." });
        }

        const base64 = extractBase64(imageBase64.trim());
        if (!base64) {
          return res
            .status(400)
            .json({ error: "Could not extract base64 data from the image." });
        }

        // ── STEP 1: Plant disease detection (HuggingFace) ─────────
        const hfResponse = await fetch(
          "https://api-inference.huggingface.co/models/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.HF_TOKEN}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ inputs: base64 }),
          }
        );

        if (!hfResponse.ok) {
          const errText = await hfResponse.text();
          console.error("[disease/image] HF API error:", errText);
          return res.status(502).json({
            error: "Plant disease model is unavailable. Please try again later.",
          });
        }

        const hfData: unknown = await hfResponse.json();
        const prediction = parseHFResponse(hfData);

        const disease = prediction?.label ?? "Unknown Disease";
        const confidence = prediction?.score
          ? Math.round(prediction.score * 100)
          : 0;

        // ── STEP 2: AI treatment explanation (Groq) ───────────────
        const languageLabel =
          language === "en"
            ? "English"
            : language === "hi"
            ? "Hindi"
            : language === "te"
            ? "Telugu"
            : language; // fallback: pass raw code

        const systemPrompt = `You are an expert plant pathologist and agricultural advisor. 
Provide clear, practical, and actionable advice that farmers and gardeners can immediately follow.
Always respond in ${languageLabel}.`;

        const userPrompt = `A plant has been diagnosed with: "${disease}" (confidence: ${confidence}%).

Please provide a structured response with these four sections:
1. **Disease Overview** – What is this disease and how does it spread?
2. **Symptoms** – Key visual symptoms to identify it.
3. **Immediate Treatment** – Step-by-step actions to take right now.
4. **Prevention** – How to prevent recurrence or spread to other plants.

Be concise, practical, and avoid unnecessary jargon.`;

        const groqResponse = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "llama-3.1-8b-instant",
              messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
              ],
              max_tokens: 700,
              temperature: 0.4, // lower = more factual / less hallucination
            }),
          }
        );

        if (!groqResponse.ok) {
          const errText = await groqResponse.text();
          console.error("[disease/image] Groq API error:", errText);
          // Non-fatal: return disease info without AI explanation
          return res.json({
            diseaseName: disease,
            confidence,
            treatment:
              "AI explanation is temporarily unavailable. Please consult a local agricultural expert.",
          });
        }

        const groqData = await groqResponse.json();
        const explanation: string =
          groqData?.choices?.[0]?.message?.content?.trim() ??
          "No explanation available.";

        // ── Final response ────────────────────────────────────────
        return res.json({
          diseaseName: disease,
          confidence,
          treatment: explanation,
        });
      } catch (error) {
        console.error("[disease/image] Unexpected error:", error);
        return res
          .status(500)
          .json({ error: "Failed to analyze image. Please try again." });
      }
    }
  );
}