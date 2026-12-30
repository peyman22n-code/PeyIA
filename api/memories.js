  
import { randomUUID } from "node:crypto";

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function validUUID(value) {
  return (
    typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
  );
}

function validContent(content) {
  if (typeof content !== "string") return null;

  const value = content.trim();

  if (!value || value.length > 10000) return null;

  return value;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (!["GET", "POST", "PATCH", "DELETE"].includes(req.method)) {
    res.setHeader("Allow", "GET, POST, PATCH, DELETE");

    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return res.status(503).json({
      ok: false,
      error: "Supabase not configured"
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

  const baseUrl = url.replace(/\/+$/, "");

  const headers = {
    apikey: key,
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json"
  };

  try {
    const authResponse = await fetch(
      baseUrl + "/auth/v1/user",
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    if (!authResponse.ok) {
      return res.status(401).json({
        ok: false,
        error: "Invalid or expired session"
      });
    }

    const user = await readJson(authResponse);

    if (!user?.id) {
      return res.status(401).json({
        ok: false,
        error: "Invalid user"
      });
    }

    const endpoint = baseUrl + "/rest/v1/peyia_memories";

    // LOAD MEMORIES
    if (req.method === "GET") {
      const response = await fetch(
        endpoint + "?select=id,user_id,content,created_at&order=created_at.desc",
        { headers }
      );

      const data = await readJson(response);

      if (!response.ok || !Array.isArray(data)) {
        return res.status(502).json({
          ok: false,
          error: "Could not load memories"
        });
      }

      return res.status(200).json({
        ok: true,
        memories: data
      });
    }

    // CREATE MEMORY
    if (req.method === "POST") {
      const content = validContent(req.body?.content);

      if (!content) {
        return res.status(400).json({
          ok: false,
          error: "Valid memory content is required"
        });
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          ...headers,
          Prefer: "return=representation"
        },
        body: JSON.stringify({
          id: randomUUID(),
          user_id: user.id,
          content,
          created_at: new Date().toISOString()
        })
      });

      const data = await readJson(response);

      if (!response.ok || !Array.isArray(data) || !data[0]) {
        return res.status(502).json({
          ok: false,
          error: "Could not save memory"
        });
      }

      return res.status(201).json({
        ok: true,
        memory: data[0]
      });
    }

    // UPDATE OR DELETE
    const { id } = req.body || {};

    if (!validUUID(id)) {
      return res.status(400).json({
        ok: false,
        error: "Valid memory ID is required"
      });
    }

    const target =
      endpoint + "?id=eq." + encodeURIComponent(id);

    // UPDATE MEMORY
    if (req.method === "PATCH") {
      const content = validContent(req.body?.content);

      if (!content) {
        return res.status(400).json({
          ok: false,
          error: "Valid memory content is required"
        });
      }

      const response = await fetch(target, {
        method: "PATCH",
        headers: {
          ...headers,
          Prefer: "return=representation"
        },
        body: JSON.stringify({ content })
      });

      const data = await readJson(response);

      if (!response.ok) {
        return res.status(502).json({
          ok: false,
          error: "Could not update memory"
        });
      }

      if (!Array.isArray(data) || !data[0]) {
        return res.status(404).json({
          ok: false,
          error: "Memory not found"
        });
      }

      return res.status(200).json({
        ok: true,
        memory: data[0]
      });
    }

    // DELETE MEMORY
    const response = await fetch(target, {
      method: "DELETE",
      headers: {
        ...headers,
        Prefer: "return=representation"
      }
    });

    const data = await readJson(response);

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        error: "Could not delete memory"
      });
    }

    if (!Array.isArray(data) || data.length === 0) {
      return res.status(404).json({
        ok: false,
        error: "Memory not found"
      });
    }

    return res.status(200).json({
      ok: true,
      deleted: true
    });

  } catch (error) {
    console.error("PeyIA memory service error:", error);

    return res.status(500).json({
      ok: false,
      error: "Memory service connection failed"
    });
  }
}
