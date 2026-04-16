// // import type { Express } from "express";
// // import type { Server } from "http";
// // import { storage } from "./storage";
// // import { setupAuth } from "./auth";
// // import { api } from "@shared/routes";
// // import { z } from "zod";
// // import fetch from "node-fetch";

// // function normalizeLanguage(
// //   lang?: string
// // ): "English" | "Hindi" | "Telugu" {
// //   if (lang?.startsWith("hi")) return "Hindi";
// //   if (lang?.startsWith("te")) return "Telugu";
// //   return "English";
// // }

// // async function askAI(system: string, prompt: string) {
// //   const res = await fetch(
// //     "https://api.groq.com/openai/v1/chat/completions",
// //     {
// //       method: "POST",
// //       headers: {
// //         Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({
// //         model: "llama-3.1-8b-instant",
// //         messages: [
// //           { role: "system", content: system },
// //           { role: "user", content: prompt },
// //         ],
// //       }),
// //     }
// //   );
// //   const data = await res.json();
// //   return data.choices[0].message.content;
// // }

// // export async function registerRoutes(
// //   server: Server,
// //   app: Express
// // ) {
// //   setupAuth(app);
// // app.post(api.chat.send.path, async (req, res) => {
// //   if (!req.isAuthenticated()) return res.sendStatus(401);

// //   const { message, language } = api.chat.send.input.parse(req.body);
// //   const lang = normalizeLanguage(language);

// //   const reply = await askAI(
// //     `Respond only in ${lang}`,
// //     message
// //   );

// //   const userId = (req.user as any).id;

// //   await storage.createChatMessage({
// //     userId,
// //     role: "user",
// //     content: message,
// //     language: lang,
// //   });

// //   await storage.createChatMessage({
// //     userId,
// //     role: "assistant",
// //     content: reply,
// //     language: lang,
// //   });

// //   res.json({ response: reply });
// // });


// //   app.get(api.chat.history.path, async (req, res) => {
// //     if (!req.isAuthenticated()) return res.sendStatus(401);
// //     res.json(await storage.getChatHistory(req.user.id));
// //   });

// //   return server;
// // }


// import type { Express } from "express";
// import type { Server } from "http";
// import fetch from "node-fetch";

// import { storage } from "./storage";
// import { setupAuth } from "./auth";
// import { api } from "@shared/routes";
// import { farmerSystemPrompt } from "./prompts/farmerPrompt";
// const reply = await askAI(
//   farmerSystemPrompt(lang),
//   message
// );
// /* ================= LANGUAGE NORMALIZER ================= */
// function normalizeLanguage(
//   lang?: string
// ): "English" | "Hindi" | "Telugu" {
//   if (lang?.startsWith("hi")) return "Hindi";
//   if (lang?.startsWith("te")) return "Telugu";
//   return "English";
// }

// /* ================= GROQ RESPONSE TYPE ================= */
// type GroqChatResponse = {
//   choices: {
//     message: {
//       content: string;
//     };
//   }[];
// };

// /* ================= AI CALL FUNCTION ================= */
// async function askAI(
//   systemPrompt: string,
//   userPrompt: string
// ): Promise<string> {
//   const res = await fetch(
//     "https://api.groq.com/openai/v1/chat/completions",
//     {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         model: "llama-3.1-8b-instant",
//         messages: [
//           { role: "system", content: systemPrompt },
//           { role: "user", content: userPrompt },
//         ],
//       }),
//     }
//   );

//   if (!res.ok) {
//     throw new Error("Failed to get response from AI");
//   }

//   const data = (await res.json()) as GroqChatResponse;
//   return data.choices[0].message.content;
// }

// /* ================= ROUTE REGISTRATION ================= */
// export async function registerRoutes(
//   server: Server,
//   app: Express
// ) {
//   /* ---------- AUTH SETUP ---------- */
//   setupAuth(app);

//   /* ---------- SEND CHAT MESSAGE ---------- */
//   app.post(api.chat.send.path, async (req, res) => {
//     if (!req.isAuthenticated()) {
//       return res.sendStatus(401);
//     }

//     const { message, language } =
//       api.chat.send.input.parse(req.body);

//     const lang = normalizeLanguage(language);

//     const systemPrompt = `
// You are AgriBot, a voice and language assistant ONLY for farmers.
// Rules:
// - Respond only in ${lang}
// - Use simple farmer-friendly language
// - Give agriculture-related answers only
// - Focus on crops, diseases, fertilizers, irrigation, weather, and schemes
// - Do not explain AI or technology
// `;

//     const reply = await askAI(systemPrompt, message);

//     const userId = (req.user as { id: number }).id;

//     await storage.createChatMessage({
//       userId,
//       role: "user",
//       content: message,
//       language: lang,
//     });

//     await storage.createChatMessage({
//       userId,
//       role: "assistant",
//       content: reply,
//       language: lang,
//     });

//     res.json({ response: reply });
//   });

//   /* ---------- CHAT HISTORY ---------- */
//   app.get(api.chat.history.path, async (req, res) => {
//     if (!req.isAuthenticated()) {
//       return res.sendStatus(401);
//     }

//     const userId = (req.user as { id: number }).id;
//     const history = await storage.getChatHistory(userId);

//     res.json(history);
//   });

//   return server;
// }



// routes.ts
import type { Express } from "express";
import type { Server } from "http";
import fetch from "node-fetch";

import { storage } from "./storage";
import { setupAuth } from "./auth";
import { api } from "@shared/routes";
import { farmerSystemPrompt } from "./prompts/farmerPrompt";

/* ================= LANGUAGE NORMALIZER ================= */
function normalizeLanguage(
  lang?: string
): "English" | "Hindi" | "Telugu" {
  if (lang?.startsWith("hi")) return "Hindi";
  if (lang?.startsWith("te")) return "Telugu";
  return "English";
}

/* ================= GROQ RESPONSE TYPE ================= */
type GroqChatResponse = {
  choices: {
    message: {
      content: string;
    };
  }[];
};

/* ================= AI CALL FUNCTION ================= */
async function askAI(
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const res = await fetch(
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
      }),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to get response from AI");
  }

  const data = (await res.json()) as GroqChatResponse;
  return data.choices[0].message.content;
}

/* ================= ROUTE REGISTRATION ================= */
export async function registerRoutes(
  server: Server,
  app: Express
) {
  /* ---------- AUTH SETUP ---------- */
  setupAuth(app);

  /* ---------- SEND CHAT MESSAGE ---------- */
  app.post(api.chat.send.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }

    // ✅ Parse input
    const { message, language } =
      api.chat.send.input.parse(req.body);

    const lang = normalizeLanguage(language);

    // ✅ Use farmer system prompt correctly
    const reply = await askAI(
      farmerSystemPrompt(lang),
      message
    );

    const userId = (req.user as { id: number }).id;

    await storage.createChatMessage({
      userId,
      role: "user",
      content: message,
      language: lang,
    });

    await storage.createChatMessage({
      userId,
      role: "assistant",
      content: reply,
      language: lang,
    });

    res.json({ response: reply });
  });

  

  /* ---------- CHAT HISTORY ---------- */
  app.get(api.chat.history.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }

    const userId = (req.user as { id: number }).id;
    const history = await storage.getChatHistory(userId);

    res.json(history);
  });

  return server;
}
