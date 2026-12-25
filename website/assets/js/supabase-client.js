(function () {
  let client = null;

  function getSupabaseUrl() {
    return String(window.TEAM15_SUPABASE_URL || "").trim();
  }

  function getPublishableKey() {
    return String(window.TEAM15_SUPABASE_ANON_KEY || "").trim();
  }

  function getClient() {
    if (client) return client;

    const url = getSupabaseUrl();
    const key = getPublishableKey();
    if (!url || !key) {
      throw new Error("Supabase is not configured. Add the GitHub Actions secrets or the local runtime configuration.");
    }
    if (!window.supabase) {
      throw new Error("The official Supabase JavaScript library could not be loaded.");
    }

    client = window.supabase.createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
    return client;
  }

  window.Team15Supabase = { getClient, getSupabaseUrl, getPublishableKey };
})();
