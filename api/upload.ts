import { Hono } from "hono";
import { serveStatic } from "@hono/node-server/serve-static";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { verifyToken } from "./lib/auth.js";

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_BYTES = 5 * 1024 * 1024;
// Em produção, aponte UPLOAD_DIR para o disco persistente (ex.: volume do Railway).
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), "public", "uploads");

export const uploadRoute = new Hono();

uploadRoute.post("/api/upload", async (c) => {
  const token = c.req.header("authorization")?.replace(/^Bearer /, "");
  if (!token || !verifyToken(token)) {
    return c.json({ error: "Unauthorized - Admin access required" }, 401);
  }
  try {
    const body = await c.req.parseBody();
    const file = body.file;

    if (!(file instanceof File)) {
      return c.json({ error: "Nenhum arquivo recebido" }, 400);
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return c.json({ error: "Tipo de arquivo inválido. Apenas JPG, PNG e WebP são permitidos." }, 400);
    }
    if (file.size > MAX_BYTES) {
      return c.json({ error: "Arquivo muito grande. Máximo 5MB." }, 400);
    }

    const sanitizedName = file.name.replaceAll(" ", "_").replace(/[^a-zA-Z0-9._-]/g, "");
    const filename = `${Date.now()}-${sanitizedName}`;

    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, filename), Buffer.from(await file.arrayBuffer()));

    return c.json({ url: `/uploads/${filename}`, success: true });
  } catch (error) {
    console.error("Erro no upload:", error);
    return c.json({ error: "Erro ao fazer upload" }, 500);
  }
});

uploadRoute.use(
  "/uploads/*",
  serveStatic({ root: UPLOAD_DIR, rewriteRequestPath: (p) => p.replace(/^\/uploads/, "") })
);
