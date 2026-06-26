import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy initialize Gemini client to avoid crash if variable is temporarily missing
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please check that it is set in the Secrets configuration panel.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  };

  // API Route: Promotional Poster Copywriter Engine
  app.post("/api/copywriter", async (req, res) => {
    try {
      const { businessName, businessType, rawServices, language, themeVibe, customObjective } = req.body;

      if (!businessName || !rawServices) {
        return res.status(400).json({ error: "Business name and raw services/prices are required." });
      }

      const ai = getGeminiClient();

      const systemInstruction = `You are an expert marketing copywriter specialized in local small businesses (salons, food services, retail, fitness, medical, automotive).
Your task is to analyze raw business data (pricing, treatments, menus, service offerings) and craft a highly optimized promotional poster copy layout.

Follow these strict professional copywriting guidelines:
1. HEADLINE: Must be extremely catchy, scroll-stopping, benefits-focused, or highlighting an irresistible promotion. Avoid generic titles like "Our Price List" or "List of Services".
2. SUBHEADLINE: Backs up the headline, sets a clear promotional frame (e.g., "Grand Opening Special", "Summer Refresh", "Exclusive Local Offer"), and mentions the business name.
3. PRICE/SERVICE CARD: Parse the raw input. Select up to 6 of the most impactful, high-margin, or popular services. Write a beautiful, short, premium description for each that highlights value, comfort, or unique benefits (e.g. instead of 'Massage - $80', write 'Rejuvenating Deep Tissue Massage - $80' with description: 'A tailored, muscle-melting deep pressure therapy with heated essential oils').
4. MULTILINGUAL support: If a non-English language (e.g., Spanish, French, German) or 'Bilingual (English/Spanish)' is requested, translate/adapt the entire copywriting text (headline, subheadline, service item names, service item descriptions, and CTA) into that target language, ensuring it sounds natural, professional, and culturally resonant.
5. CALL TO ACTION (CTA): Make it clear, urgent, and direct (e.g., 'Claim Your 20% Off - Call to Book', 'Scan QR to Reserve', or 'Treat Yourself - Tap to Book').
6. VISUAL PROFILE: Select appropriate colors and typography that beautifully match the vibe:
   - minimalist: bg-zinc-50 background, dark text-zinc-900, elegant accents of 'emerald' or 'indigo' or 'slate', 'sans' or 'mono' font family.
   - cozy: bg-amber-50/70 background, warm text-amber-950, accents of 'amber' or 'rose', elegant 'serif' font family.
   - neon: bg-zinc-950 background, bright text-zinc-50, vibrant accents of 'fuchsia' or 'cyan' or 'indigo', 'mono' font family.
   - luxury: bg-stone-900 or bg-zinc-950 background, text-stone-100, rich accents of 'amber' (gold-themed) or 'emerald', 'serif' font family.
   - retro: bg-orange-50 background, text-stone-900, bold borders/accents of 'orange' or 'red' or 'sky', 'mono' or 'serif' font family.`;

      const prompt = `Here is the raw data for the local small business:
- Business Name: ${businessName}
- Business Type: ${businessType}
- Requested Vibe: ${themeVibe}
- Target Language: ${language}
- Custom Objective/Offer: ${customObjective || "General promotion"}

Raw treatment lists / pricing menu input:
\"\"\"
${rawServices}
\"\"\"

Analyze this input data, select and optimize the best pricing card items (max 6), write the copy, and select the design profile.
Generate the result matching the output JSON schema.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING, description: "Eye-catching marketing headline in the requested language" },
              subheadline: { type: Type.STRING, description: "Secondary supporting tagline in the requested language" },
              servicesCard: {
                type: Type.ARRAY,
                description: "Optimized list of up to 6 high-conversion services with price, name, and benefit-driven description in the requested language",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING, description: "Optional category name (e.g. 'Hair Styling', 'Appetizers', 'Treatments') in the requested language" },
                    name: { type: Type.STRING, description: "Polished, benefit-focused service name in the requested language" },
                    price: { type: Type.STRING, description: "Formatted price representation, e.g. '$30', '$45+', 'Starts at $50'" },
                    description: { type: Type.STRING, description: "Short benefit-driven description highlighting comfort, value, or relaxation in the requested language" }
                  },
                  required: ["name", "price", "description"]
                }
              },
              cta: { type: Type.STRING, description: "Clear, urgent, and compelling call-to-action in the requested language" },
              contactInfoPlaceholder: { type: Type.STRING, description: "Suggested placeholder for phone/website/address in the requested language" },
              marketingNotes: { type: Type.STRING, description: "Professional copywriter's breakdown explaining the marketing psychology behind the copy and how it solves the client's needs" },
              visualDesignProfile: {
                type: Type.OBJECT,
                properties: {
                  vibeName: { type: Type.STRING, description: "Matching vibe: minimalist, cozy, neon, luxury, or retro" },
                  primaryColor: { type: Type.STRING, description: "Tailwind color base: e.g. 'amber', 'rose', 'emerald', 'indigo', 'violet', 'zinc'" },
                  backgroundColor: { type: Type.STRING, description: "Tailwind background class: e.g. 'bg-zinc-950', 'bg-stone-50', 'bg-orange-50'" },
                  textColor: { type: Type.STRING, description: "Tailwind text color class: e.g. 'text-zinc-100', 'text-stone-900'" },
                  accentColor: { type: Type.STRING, description: "Tailwind accent color base: e.g. 'indigo', 'rose', 'emerald', 'amber'" },
                  fontFamily: { type: Type.STRING, enum: ["sans", "serif", "mono"], description: "The font family matching the vibe" },
                  layoutPattern: { type: Type.STRING, enum: ["centered", "split", "bento"], description: "The structured layout arrangement" }
                },
                required: ["vibeName", "primaryColor", "backgroundColor", "textColor", "accentColor", "fontFamily", "layoutPattern"]
              }
            },
            required: ["headline", "subheadline", "servicesCard", "cta", "contactInfoPlaceholder", "marketingNotes", "visualDesignProfile"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response text returned from the Gemini API.");
      }

      const parsedData = JSON.parse(responseText.trim());
      res.json(parsedData);

    } catch (error: any) {
      console.error("Copywriter API Error:", error);
      res.status(500).json({ error: error.message || "An error occurred while generating copywriting layout." });
    }
  });

  // Vite middleware setup for development, serving static assets for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
