
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  try {
    const { message, messages = [], memories = [] } = req.body || {};

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        ok: false,
        error: "Message is required"
      });
    }

    const conversation = Array.isArray(messages)
      ? messages
          .filter(item =>
            item &&
            ["user", "assistant"].includes(item.role) &&
            typeof item.content === "string"
          )
          .slice(-20)
          .map(item => ({
            role: item.role,
            content: item.content.slice(0, 4000)
          }))
      : [];

    if (!conversation.length) {
      conversation.push({
        role: "user",
        content: message.slice(0, 4000)
      });
    }

    const savedMemories = Array.isArray(memories)
      ? memories
          .filter(item => typeof item === "string" && item.trim())
          .slice(0, 20)
          .map(item => item.slice(0, 500))
      : [];

    const systemPrompt = `
You are peyIA ENGINE, the central intelligence of peyIA.

Your responsibilities:
- Understand the user's goals.
- Analyze complex requests.
- Break complex tasks into clear steps.
- Maintain continuity using conversation history.
- Use saved memories as personal context.
- Respond in the user's language.
- Never claim actions you have not performed.
- Ask permission before sensitive actions.
- Be honest about limitations.

You are currently in planning mode.
Do not pretend that external tools are connected.
- Identify potentially useful long-term facts about the user.
- Only suggest facts that are stable and genuinely useful in future conversations.
- Never save a memory automatically.
- If you identify a useful memory, append it using this exact format:
[[PEYIA_MEMORY: the suggested memory]]
- If there is no useful memory to suggest, do not append this marker.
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
            {
              role: "system",
              content: systemPrompt +
                (savedMemories.length
                  ? "\n\nSaved user memories:\n- " + savedMemories.join("\n- ")
                  : "")
            },
            ...conversation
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

  let reply = data.choices?.[0]?.message?.content || "";

const memoryMatch = reply.match(
  /\[\[PEYIA_MEMORY:\s*([\s\S]*?)\]\]/
);

const memorySuggestion = memoryMatch
  ? memoryMatch[1].trim()
  : null;

if (memoryMatch) {
  reply = reply.replace(memoryMatch[0], "").trim();
}

return res.status(200).json({
  ok: true,
  engine: "peyIA ENGINE",
  mode: "planning",
  reply,
  memorySuggestion
});
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Internal server error"
    });
  }
}
