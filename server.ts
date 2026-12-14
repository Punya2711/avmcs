import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ImageTask, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

function createImageBetaClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      apiVersion: "v1beta",
      timeout: 300_000,
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "4mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      hasApiKey: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  app.post("/api/layered-svg", async (req, res) => {
    const promptInput = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
    const aspectRatio =
      typeof req.body?.aspectRatio === "string" && req.body.aspectRatio.trim()
        ? req.body.aspectRatio.trim()
        : "16:9";

    if (!promptInput) {
      res.status(400).json({ error: "Please enter a graphic prompt before generating." });
      return;
    }

    const imageBetaAi = createImageBetaClient();
    if (!imageBetaAi) {
      res.status(403).json({
        code: "MISSING_API_KEY",
        error:
          "No paid Gemini API key is configured. Add a billing-enabled GEMINI_API_KEY in Settings > Secrets to generate new Nano Banana 3 layered SVGs, or edit the built-in AVMCS templates.",
      });
      return;
    }

    try {
      const response = await imageBetaAi.models.generateContent({
        model: "gemini-nano-banana-3",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Create a clean, editorial layered vector graphic with distinct named <g> groups and editable <text> labels using deep navy (#0B0958), red (#E60000), ice blue (#EEF2FF), and white. Subject: ${promptInput}`,
              },
            ],
          },
        ],
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.MEDIUM,
          },
          imageConfig: {
            task: ImageTask.SVG_LAYERING,
            aspectRatio,
          },
        },
      });

      let svgContent = "";
      let previewDataUrl = "";
      const notes: string[] = [];

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (part.thought) continue;
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? "";
          if (mime === "image/svg+xml" || mime.includes("svg")) {
            svgContent = Buffer.from(part.inlineData.data, "base64").toString("utf-8");
          } else if (mime.startsWith("image/")) {
            previewDataUrl = `data:${mime};base64,${part.inlineData.data}`;
          }
        } else if (part.text) {
          notes.push(part.text);
        }
      }

      if (!svgContent) {
        res.status(502).json({
          error:
            "Nano Banana 3 did not return an image/svg+xml layer payload for this prompt. Please refine the prompt and try again.",
          previewDataUrl,
        });
        return;
      }

      res.json({
        svg: svgContent,
        previewDataUrl,
        notes: notes.join("\n"),
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to generate layered SVG.";
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? Number((err as { status?: number }).status) || 500
          : 500;

      if (status === 403 || status === 400 || message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED")) {
        res.status(403).json({
          code: "API_KEY_ERROR",
          error:
            "Gemini API key rejected or lacks permissions for Nano Banana 3. Please verify your paid API key in Settings > Secrets.",
        });
        return;
      }

      if (status === 429 || message.includes("RESOURCE_EXHAUSTED")) {
        res.status(429).json({
          code: "QUOTA_EXHAUSTED",
          error:
            "Quota exhausted or paid tier required for Nano Banana 3. Please select a billing-enabled API key in Settings > Secrets.",
        });
        return;
      }

      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AVMCS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
