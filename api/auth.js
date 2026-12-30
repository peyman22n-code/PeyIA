", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { action, email, password } = req.body || {};
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return res.status(503).json({ ok: false, error: "Supabase not configured" });
  }

  if (!["signup", "login", "recover"].includes(action)) {
    return res.status(400).json({ ok: false, error: "Invalid action" });
  }

  if (!email || (action !== "recover" && (!password || password.length < 8))) {
    return res.status(400).json({ ok: false, error: "Invalid email or password" });
  }

  try {
    const endpoint = action === "signup"
      ? "/auth/v1/signup"
      : action === "login"
        ? "/auth/v1/token?grant_type=password"
        : "/auth/v1/recover?redirect_to=" + encodeURIComponent("https://peyia.vercel.app/");

    const response = await fetch(url.replace(/\/$/, "") + endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": key
      },
      body: JSON.stringify(action === "recover" ? { email } : { email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.msg || data.message || data.error_description || "Authentication failed"
      });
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
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Connection failed"
    });
  }
}
