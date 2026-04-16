// import dns from "dns";
// dns.setDefaultResultOrder("ipv4first"); // 🔥 THIS IS THE KEY

// import "dotenv/config"; // ✅ Load .env FIRST (very important)

// import express, { type Request, Response, NextFunction } from "express";
// import { createServer } from "http";
// import { registerRoutes } from "./routes";
// import { serveStatic } from "./static";

// const app = express();
// const httpServer = createServer(app);

// /* ================= RAW BODY SUPPORT ================= */
// declare module "http" {
//   interface IncomingMessage {
//     rawBody: unknown;
//   }
// }

// /* ================= MIDDLEWARE ================= */
// app.use(
//   express.json({
//     verify: (req, _res, buf) => {
//       req.rawBody = buf;
//     },
//   })
// );

// app.use(express.urlencoded({ extended: false }));

// /* ================= LOGGER ================= */
// export function log(message: string, source = "express") {
//   const formattedTime = new Date().toLocaleTimeString("en-US", {
//     hour: "numeric",
//     minute: "2-digit",
//     second: "2-digit",
//     hour12: true,
//   });

//   console.log(`${formattedTime} [${source}] ${message}`);
// }

// /* ================= REQUEST LOGGING ================= */
// app.use((req, res, next) => {
//   const start = Date.now();
//   const path = req.path;
//   let capturedJsonResponse: Record<string, any> | undefined;

//   const originalResJson = res.json.bind(res);
//   res.json = (bodyJson: any) => {
//     capturedJsonResponse = bodyJson;
//     return originalResJson(bodyJson);
//   };

//   res.on("finish", () => {
//     const duration = Date.now() - start;
//     if (path.startsWith("/api")) {
//       let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
//       if (capturedJsonResponse) {
//         logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
//       }
//       log(logLine);
//     }
//   });

//   next();
// });

// /* ================= BOOTSTRAP ================= */
// (async () => {
//   try {
//     // Register API + auth routes
//     await registerRoutes(httpServer, app);

//     // Global error handler
//     app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
//       const status = err.status || err.statusCode || 500;
//       const message = err.message || "Internal Server Error";
//       res.status(status).json({ message });
//       console.error(err);
//     });

//     // Production vs Development handling
//     if (process.env.NODE_ENV === "production") {
//       serveStatic(app);
//     } else {
//       const { setupVite } = await import("./vite");
//       await setupVite(httpServer, app);
//     }

//     // ✅ FINAL FIX: Windows-safe server listen
//     const port = parseInt(process.env.PORT || "5000", 10);

//     httpServer.listen(port, () => {
//       log(`serving on port ${port}`);
//     });
//   } catch (err) {
//     console.error("❌ Failed to start server:", err);
//     process.exit(1);
//   }
// })();


import { registerImageRoutes } from "./replit_integrations/image/routes";
/* ================= DNS FIX (WINDOWS + SUPABASE) ================= */
//index.ts
import dns from "dns";
dns.setDefaultResultOrder("ipv4first"); // ✅ FIXES ENOTFOUND on Windows

/* ================= LOAD ENV FIRST ================= */
import "dotenv/config";

import express, { type Request, type Response, type NextFunction } from "express";
import { createServer } from "http";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";

/* ================= APP SETUP ================= */
const app = express();
const httpServer = createServer(app);

/* ================= RAW BODY SUPPORT ================= */
declare module "http" {
  interface IncomingMessage {
    rawBody?: Buffer;
  }
}

/* ================= BODY PARSERS ================= */
app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  })
);

app.use(express.urlencoded({ extended: false }));

/* ================= LOGGER ================= */
export function log(message: string, source = "express") {
  const time = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${time} [${source}] ${message}`);
}

/* ================= REQUEST LOGGING ================= */
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let responseBody: any;

  const originalJson = res.json.bind(res);
  res.json = (body: any) => {
    responseBody = body;
    return originalJson(body);
  };

  res.on("finish", () => {
    if (path.startsWith("/api")) {
      const duration = Date.now() - start;
      log(
        `${req.method} ${path} ${res.statusCode} in ${duration}ms` +
          (responseBody ? ` :: ${JSON.stringify(responseBody)}` : "")
      );
    }
  });

  next();
});

/* ================= BOOTSTRAP SERVER ================= */
(async () => {
  try {
    /* ---------- Register API + Auth Routes ---------- */
    // await registerRoutes(httpServer, app);
    await registerRoutes(httpServer, app);

// 🔥 ADD THIS LINE
registerImageRoutes(app);

    /* ---------- Global Error Handler ---------- */
    app.use(
      (err: any, _req: Request, res: Response, _next: NextFunction) => {
        const status = err.status || err.statusCode || 500;
        const message = err.message || "Internal Server Error";
        console.error("❌ Error:", err);
        res.status(status).json({ message });
      }
    );

    /* ---------- Dev vs Production ---------- */
    if (process.env.NODE_ENV === "production") {
      serveStatic(app);
    } else {
      const { setupVite } = await import("./vite");
      await setupVite(httpServer, app);
    }

    /* ---------- Start Server ---------- */
    const port = Number(process.env.PORT) || 5000;

    httpServer.listen(port, () => {
      log(`serving on port ${port}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
})();
