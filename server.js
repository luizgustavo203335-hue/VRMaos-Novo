import express from "express";
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = process.cwd();
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(ROOT, "public")));

function readKey() {
  dotenv.config({ override: true });
  return process.env.OPENAI_API_KEY || "";
}

app.get("/api/status", (_req, res) => {
  res.json({ hasKey: Boolean(readKey()) });
});

// Salva a chave no arquivo .env do servidor, nunca no navegador.
app.post("/api/save-key", (req, res) => {
  const key = String(req.body?.apiKey || "").trim();
  if (!key || !key.startsWith("sk-")) {
    return res.status(400).json({ error: "Cole uma chave API válida da OpenAI." });
  }
  const envPath = path.join(ROOT, ".env");
  let existing = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : "";
  const line = `OPENAI_API_KEY=${key}`;
  if (/^OPENAI_API_KEY=.*/m.test(existing)) {
    existing = existing.replace(/^OPENAI_API_KEY=.*/m, line);
  } else {
    existing = `${existing.trimEnd()}\n${line}\n`;
  }
  fs.writeFileSync(envPath, existing, { mode: 0o600 });
  process.env.OPENAI_API_KEY = key;
  res.json({ ok: true, message: "Chave salva com segurança neste servidor." });
});

app.post("/api/generate", async (req, res) => {
  const key = readKey();
  if (!key) return res.status(400).json({ error: "Adicione sua chave API nas configurações primeiro." });

  const prompt = String(req.body?.prompt || "").trim();
  const style = String(req.body?.style || "Anime").trim();
  if (!prompt) return res.status(400).json({ error: "Escreva uma descrição para a imagem." });

  try {
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt: `${prompt}. Estilo visual: ${style}.`,
        size: "1024x1024"
      })
    });
    const data = await response.json();
    if (!response.ok) {
      const message = data?.error?.message || "Não foi possível gerar a imagem.";
      return res.status(response.status).json({ error: message });
    }
    const b64 = data?.data?.[0]?.b64_json;
    if (!b64) return res.status(502).json({ error: "A API não retornou uma imagem." });
    res.json({ image: `data:image/png;base64,${b64}` });
  } catch (_error) {
    res.status(500).json({ error: "Erro de conexão ao chamar o serviço de imagens." });
  }
});

app.listen(PORT, () => console.log(`AI Studio disponível em http://localhost:${PORT}`));
