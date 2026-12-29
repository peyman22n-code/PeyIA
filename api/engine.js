export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  try {
    const { message } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        ok: false,
        error: "Message is required"
      });
    }

    const systemPrompt = `
You are peyIA ENGINE, the central intelligence router of peyIA.

Your responsibilities:
- Understand the user's goal.
- Analyze complex requests.
- Break tasks into clear steps.
- Choose suitable AI models and tools when available.
- Never claim to execute actions that you have not actually performed.
- Ask for permission before sensitive actions.
- Be honest about limitations.
- Respond in the user's language.

You are currently in planning mode.
Do not pretend that external tools are connected.
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message }
          ],
          temperature: 0.5
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        error: "Engine provider request failed",
        details: data?.error?.message || "Unknown error"
      });
    }

    return res.status(200).json({
      ok: true,
      engine: "peyIA ENGINE",
      mode: "planning",
      reply: data.choices?.[0]?.message?.content || ""
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Internal server error"
    });
  }
}
