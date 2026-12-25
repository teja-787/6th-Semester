// Supabase configuration must match assets/js/auth.js.
const url=window.TEAM15_SUPABASE_URL||""; const key=window.TEAM15_SUPABASE_ANON_KEY||"";
document.querySelectorAll(".year").forEach(node=>node.textContent=new Date().getFullYear());
async function protect(){
  if(!url||!key||!window.supabase){document.body.innerHTML='<main class="dashboard"><h1>Authentication not configured</h1><p>Add the Supabase URL and anonymous key in assets/js/auth.js, then enable email confirmation and open registration.</p><a href="auth.html">Return to account page</a></main>';return;}
  const client=window.supabase.createClient(url,key);
  const {data:{session}}=await client.auth.getSession();
  if(!session){location.replace("auth.html#signin");return;}
  if(!session.user.email_confirmed_at){await client.auth.signOut();location.replace("auth.html#signin");return;}
  const accountEmail=document.getElementById("accountEmail");
  if(accountEmail) accountEmail.textContent=session.user.email||"";
  document.getElementById("signout").onclick=async()=>{await client.auth.signOut();location.replace("index.html");};
}
protect();
