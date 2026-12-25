(function () {
  document.documentElement.style.visibility = "hidden";
  const signinUrl = location.pathname.includes("/projects/") ? "../auth.html#signin" : "auth.html#signin";

  async function checkSession() {
    const url = window.TEAM15_SUPABASE_URL || "";
    const key = window.TEAM15_SUPABASE_ANON_KEY || "";

    if (!url || !key) {
      location.replace(signinUrl);
      return false;
    }
    if (!window.supabase) {
      location.replace(signinUrl);
      return false;
    }

    const client = window.supabase.createClient(url, key);
    const { data, error } = await client.auth.getSession();
    if (error || !data.session) {
      location.replace(signinUrl);
      return false;
    }

    const user = data.session.user;
    if (!user.email_confirmed_at) {
      await client.auth.signOut();
      location.replace("auth.html#signin");
      return false;
    }

    document.documentElement.style.visibility = "visible";
    window.Team15Auth = { client, session: data.session, user };
    window.dispatchEvent(new CustomEvent("team15-auth-ready", { detail: { user } }));
    return true;
  }

  window.Team15AuthCheck = checkSession;
  window.addEventListener("pageshow", () => checkSession());
  window.addEventListener("popstate", () => checkSession());
  checkSession();
})();
