
import { randomUUID } from "node:crypto";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (!["GET", "POST", "PATCH", "DELETE"].includes(req.method)) {
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  const authorization = req.headers.authorization || "";
  const accessToken = authorization.replace(/^Bearer\s+/i, "");

  if (!url || !key) {
    return res.status(503).json({
      ok: false,
      error: "Supabase not configured"
    });
  }

  if (!accessToken) {
    return res.status(401).json({
      ok: false,
      error: "Authentication required"
    });
  }

  const baseUrl = url.replace(/\/$/, "");
  const headers = {
    "apikey": key,
    "Authorization": `Bearer ${accessToken}`,
    "Content-Type": "application/json"
  };

  try {
    const authResponse = await fetch(baseUrl + "/auth/v1/user", {
      headers: {
        "apikey": key,
        "Authorization": `Bearer ${accessToken}`
      }
    });

    if (!authResponse.ok) {
      return res.status(401).json({
        ok: false,
        error: "Invalid or expired session"
      });
    }

    const user = await authResponse.json();

    if (!user.id) {
      return res.status(401).json({
        ok: false,
        error: "Invalid user"
      });
    }

    const endpoint = baseUrl + "/rest/v1/peyia_memories";

    if (req.method === "GET") {
      const response = await fetch(
        endpoint + "?select=id,user_id,content,created_at&order=created_at.desc",
        { headers }
      );

      const data = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          ok: false,
          error: "Could not load memories"
        });
      }

      return res.status(200).json({
        ok: true,
        memories: data
      });
    }

    if (req.method === "POST") {
      const { content } = req.body || {};

      if (typeof content !== "string" || !content.trim()) {
        return res.status(400).json({
          ok: false,
          error: "Memory content is required"
        });
      }

      if (content.length > 10000) {
        return res.status(400).json({
          ok: false,
          error: "Memory is too long"
        });
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          ...headers,
          "Prefer": "return=representation"
        },
        body: JSON.stringify({
          id: randomUUID(),
          user_id: user.id,
          content: content.trim(),
          created_at: new Date().toISOString()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          ok: false,
          error: "Could not save memory"
        });
      }

      return res.status(201).json({
        ok: true,
        memory: data[0] || null
      });
    }

    const { id, content } = req.body || {};

    if (
      typeof id !== "string" ||
      !/^[0-9a-f-]{36}$/i.test(id)
    ) {
      return res.status(400).json({
        ok: false,
        error: "Valid memory ID is required"
      });
    }

    const target = endpoint + "?id=eq." + encodeURIComponent(id);

    if (req.method === "PATCH") {
      if (typeof content !== "string" || !content.trim()) {
        return res.status(400).json({
          ok: false,
          error: "Memory content is required"
        });
      }

      if (content.length > 10000) {
        return res.status(400).json({
          ok: false,
          error: "Memory is too long"
        });
      }

      const response = await fetch(target, {
        method: "PATCH",
        headers: {
          ...headers,
          "Prefer": "return=representation"
        },
        body: JSON.stringify({
          content: content.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          ok: false,
          error: "Could not update memory"
        });
      }

      return res.status(200).json({
        ok: true,
        memory: data[0] || null
      });
    }

    const response = await fetch(target, {
      method: "DELETE",
      headers
    });

    if (!response.ok) {
      return res.status(response.status).json({
        ok: false,
        error: "Could not delete memory"
      });
    }

    return res.status(200).json({
      ok: true
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Memory service connection failed"
    });
  }
}
