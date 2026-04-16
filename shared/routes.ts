// import { z } from 'zod';
// import { insertUserSchema, insertChatSchema, insertDiseaseSchema, users, chatHistory, diseaseDetections } from './schema';

// export const errorSchemas = {
//   validation: z.object({
//     message: z.string(),
//     field: z.string().optional(),
//   }),
//   notFound: z.object({
//     message: z.string(),
//   }),
//   internal: z.object({
//     message: z.string(),
//   }),
// };

// export const api = {
//   auth: {
//     login: {
//       method: 'POST' as const,
//       path: '/api/login',
//       input: insertUserSchema,
//       responses: {
//         200: z.custom<typeof users.$inferSelect>(),
//         401: errorSchemas.internal,
//       },
//     },
//     register: {
//       method: 'POST' as const,
//       path: '/api/register',
//       input: insertUserSchema,
//       responses: {
//         201: z.custom<typeof users.$inferSelect>(),
//         400: errorSchemas.validation,
//       },
//     },
//     logout: {
//       method: 'POST' as const,
//       path: '/api/logout',
//       responses: {
//         200: z.void(),
//       },
//     },
//     me: {
//       method: 'GET' as const,
//       path: '/api/user',
//       responses: {
//         200: z.custom<typeof users.$inferSelect>(),
//         401: z.null(),
//       },
//     },
//   },
//   chat: {
//     send: {
//       method: 'POST' as const,
//       path: '/api/chat',
//       input: z.object({
//         message: z.string(),
//         language: z.string().default('en'),
//       }),
//       responses: {
//         200: z.object({
//           response: z.string(),
//           originalResponse: z.string().optional(), // In case of translation
//         }),
//         401: errorSchemas.internal,
//       },
//     },
//     history: {
//       method: 'GET' as const,
//       path: '/api/chat/history',
//       responses: {
//         200: z.array(z.custom<typeof chatHistory.$inferSelect>()),
//         401: errorSchemas.internal,
//       },
//     },
//   },
//   disease: {
//     analyze: {
//       method: 'POST' as const,
//       path: '/api/disease/analyze',
//     input: z.object({
//   image: z.string().optional(),
//   symptoms: z.string().optional(),
//   language: z.string().default('en'),
//       }),
//       responses: {
//         200: z.object({
//           diseaseName: z.string(),
//           treatment: z.string(),
//           confidence: z.number(),
//         }),
//         401: errorSchemas.internal,
//       },
//     },
//     history: {
//       method: 'GET' as const,
//       path: '/api/disease/history',
//       responses: {
//         200: z.array(z.custom<typeof diseaseDetections.$inferSelect>()),
//         401: errorSchemas.internal,
//       },
//     },
//   },
// };

// export function buildUrl(path: string, params?: Record<string, string | number>): string {
//   let url = path;
//   if (params) {
//     Object.entries(params).forEach(([key, value]) => {
//       if (url.includes(`:${key}`)) {
//         url = url.replace(`:${key}`, String(value));
//       }
//     });
//   }
//   return url;
// }


import { z } from "zod";
import {
  insertUserSchema,
  users,
  chatHistory,
  diseaseDetections,
} from "./schema";

/* ======================================================
   ERROR SCHEMAS
====================================================== */

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

/* ======================================================
   API ROUTE DEFINITIONS
====================================================== */

export const api = {
  /* ================= AUTH ================= */

  auth: {
    login: {
      method: "POST" as const,
      path: "/api/login",
      input: insertUserSchema,
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.internal,
      },
    },

    register: {
      method: "POST" as const,
      path: "/api/register",
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },

    logout: {
      method: "POST" as const,
      path: "/api/logout",
      responses: {
        200: z.void(),
      },
    },

    me: {
      method: "GET" as const,
      path: "/api/user",
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: z.null(),
      },
    },
  },

  /* ================= CHAT ================= */

  chat: {
    send: {
      method: "POST" as const,
      path: "/api/chat",
      input: z.object({
        message: z.string().min(1, "Message cannot be empty"),
        language: z.string().default("en"),
      }),
      responses: {
        200: z.object({
          response: z.string(),
          originalResponse: z.string().optional(),
        }),
        401: errorSchemas.internal,
        500: errorSchemas.internal,
      },
    },

    history: {
      method: "GET" as const,
      path: "/api/chat/history",
      responses: {
        200: z.array(
          z.custom<typeof chatHistory.$inferSelect>()
        ),
        401: errorSchemas.internal,
      },
    },
  },

  /* ================= DISEASE ================= */

  disease: {
    analyze: {
      method: "POST" as const,
      path: "/api/disease/analyze",
      input: z.object({
        image: z.string().optional(),
        symptoms: z.string().optional(),
        language: z.string().default("en"),
      }),
      responses: {
        200: z.object({
          diseaseName: z.string(),
          treatment: z.string(),
          confidence: z.number(),
        }),
        401: errorSchemas.internal,
      },
    },

    history: {
      method: "GET" as const,
      path: "/api/disease/history",
      responses: {
        200: z.array(
          z.custom<typeof diseaseDetections.$inferSelect>()
        ),
        401: errorSchemas.internal,
      },
    },
  },
};

/* ======================================================
   URL BUILDER (OPTIONAL UTILITY)
====================================================== */

export function buildUrl(
  path: string,
  params?: Record<string, string | number>
): string {
  let url = path;

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }

  return url;
}
