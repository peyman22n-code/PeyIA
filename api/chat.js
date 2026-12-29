export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  try {
    const { message, provider = "groq" } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        ok: false,
        error: "Message is required"
      });
    }

    const providers = {
      groq: {
        url: "https://api.groq.com/openai/v1/chat/completions",
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        key: process.env.GROQ_API_KEY
      }
    };

    const selected = providers[provider];

    if (!selected) {
      return res.status(400).json({
        ok: false,
        error: "Provider not available"
      });
    }

    if (!selected.key) {
      return res.status(503).json({
        ok: false,
        error: "AI provider is not configured yet"
      });
    }

    const response = await fetch(selected.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${selected.key}`
      },
      body: JSON.stringify({
        model: selected.model,
        messages: [
          {
            role: "system",
            content: "You are peyIA, a helpful multilingual AI assistant."
          },
          {
            role: "user",
            content: message
          }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();

  if (!response.ok) {
  return res.status(502).json({
    ok: false,
    error: "Groq API error",
    providerStatus: response.status,
    details: data?.error?.message || "No details returned"
  });
}
    return res.status(200).json({
      ok: true,
      provider,
      reply: data.choices?.[0]?.message?.content || ""
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Internal server error"
    });
  }
}
