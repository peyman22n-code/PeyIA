
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  const {
    action,
    email,
    password,
    refresh_token,
    access_token
  } = req.body || {};

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return res.status(503).json({
      ok: false,
      error: "Supabase not configured"
    });
  }

  if (!["signup", "login", "recover", "refresh", "logout"].includes(action)) {
    return res.status(400).json({
      ok: false,
      error: "Invalid action"
    });
  }

  if (action === "refresh" && !refresh_token) {
    return res.status(400).json({
      ok: false,
      error: "Refresh token required"
    });
  }

  if (action === "logout" && !access_token) {
    return res.status(400).json({
      ok: false,
      error: "Access token required"
    });
  }

  if (
    !["refresh", "logout"].includes(action) &&
    (!email || (action !== "recover" && (!password || password.length < 8)))
  ) {
    return res.status(400).json({
      ok: false,
      error: "Invalid email or password"
    });
  }

  try {
    let endpoint;
    let body;

    if (action === "logout") {
      endpoint = "/auth/v1/logout";
      body = {};
    } else if (action === "signup") {
      endpoint = "/auth/v1/signup";
      body = { email, password };
    } else if (action === "login") {
      endpoint = "/auth/v1/token?grant_type=password";
      body = { email, password };
    } else if (action === "refresh") {
      endpoint = "/auth/v1/token?grant_type=refresh_token";
      body = { refresh_token };
    } else {
      endpoint = "/auth/v1/recover?redirect_to=" +
        encodeURIComponent("https://peyia.vercel.app/");
      body = { email };
    }

    const response = await fetch(url.replace(/\/$/, "") + endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": key,
        ...(action === "logout"
          ? { "Authorization": "Bearer " + access_token }
          : {})
      },
      body: JSON.stringify(body)
    });

    const raw = await response.text();
    let data = {};

    if (raw) {
      data = JSON.parse(raw);
    }

    if (!response.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.msg || data.message ||
          data.error_description || "Authentication failed"
      });
    }

    if (action === "logout") {
      return res.status(200).json({ ok: true });
    }

    return res.status(200).json({
      ok: true,
      user: data.user || null,
      session: data.access_token ? {
        access_token: data.access_token,
        refresh_token: data.refresh_token
      } : null,
      needsEmailConfirmation: action === "signup" && !data.access_token,
      recoveryEmailSent: action === "recover"
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Connection failed"
    });
  }
}
