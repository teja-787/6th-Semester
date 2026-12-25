(function () {
  document.documentElement.style.visibility = "hidden";
  const signinUrl = location.pathname.includes("/projects/") ? "../auth.html#signin" : "auth.html#signin";

  async function checkSession() {
    if (!window.Team15Supabase) {
      location.replace(signinUrl);
      return false;
    }

    let client;
    try {
      client = window.Team15Supabase.getClient();
    } catch (error) {
      location.replace(signinUrl);
      return false;
    }
    const { data, error } = await client.auth.getSession();
    if (error || !data.session) {
      location.replace(signinUrl);
      return false;
    }

    const user = data.session.user;
    if (!user.email_confirmed_at) {
      await client.auth.signOut();
      location.replace(signinUrl);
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
