
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  const groqKey = process.env.GROQ_API_KEY;

  if (!supabaseUrl || !supabaseKey || !groqKey) {
    return res.status(503).json({
      ok: false,
      error: "Engine is not configured"
    });
  }

  const authorization = req.headers.authorization || "";
  const tokenMatch = authorization.match(/^Bearer\s+(\S+)$/i);
  const accessToken = tokenMatch?.[1];

  if (!accessToken) {
    return res.status(401).json({
      ok: false,
      error: "Authentication required"
    });
  }

  try {
    const authResponse = await fetch(
      supabaseUrl.replace(/\/+$/, "") + "/auth/v1/user",
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${accessToken}`
        },
        signal: AbortSignal.timeout(10000)
      }
    );

    if (!authResponse.ok) {
      return res.status(401).json({
        ok: false,
        error: "Invalid or expired session"
      });
    }

    const user = await authResponse.json();

    if (!user?.id) {
      return res.status(401).json({
        ok: false,
        error: "Invalid user"
      });
    }

    const body = req.body || {};
    const message = body.message;

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 10000
    ) {
      return res.status(400).json({
        ok: false,
        error: "Message must be between 1 and 10000 characters"
      });
    }

    const conversation = Array.isArray(body.messages)
      ? body.messages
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

    const savedMemories = Array.isArray(body.memories)
      ? body.memories
          .filter(item =>
            typeof item === "string" &&
            item.trim()
          )
          .slice(0, 20)
          .map(item => item.trim().slice(0, 500))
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

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    let response;

    try {
      response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`
          },
          body: JSON.stringify({
            model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
            messages: [
              {
                role: "system",
                content: systemPrompt +
                  (savedMemories.length
                    ? "\n\nSaved user memories:\n- " +
                      savedMemories.join("\n- ")
                    : "")
              },
              ...conversation
            ],
            temperature: 0.5
          }),
          signal: controller.signal
        }
      );
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        error: "AI provider request failed"
      });
    }

    const data = await response.json();
    const replyContent = data?.choices?.[0]?.message?.content;

    if (typeof replyContent !== "string" || !replyContent.trim()) {
      return res.status(502).json({
        ok: false,
        error: "AI provider returned an invalid response"
      });
    }

    let reply = replyContent;

    const memoryMatch = reply.match(
      /\[\[PEYIA_MEMORY:\s*([\s\S]*?)\]\]/
    );

    const memorySuggestion = memoryMatch
      ? memoryMatch[1].trim().slice(0, 500)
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

  } catch (error) {
    console.error("PeyIA engine error:", error);

    return res.status(
      error.name === "TimeoutError" || error.name === "AbortError"
        ? 504
        : 500
    ).json({
      ok: false,
      error: "Engine request failed or timed out"
    });
  }
}
