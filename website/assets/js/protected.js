document.querySelectorAll(".year").forEach(node=>node.textContent=new Date().getFullYear());
async function protect(){
  if(!window.Team15Supabase){document.body.innerHTML='<main class="dashboard"><h1>Authentication not configured</h1><p>Add the GitHub Actions Supabase secrets, then enable email confirmation and open registration.</p><a href="auth.html">Return to account page</a></main>';return;}
  let client;
  try{client=window.Team15Supabase.getClient()}catch(error){document.body.innerHTML='<main class="dashboard"><h1>Authentication not configured</h1><p>'+error.message+'</p><a href="auth.html">Return to account page</a></main>';return;}
  const {data:{session}}=await client.auth.getSession();
  if(!session){location.replace("auth.html#signin");return;}
  if(!session.user.email_confirmed_at){await client.auth.signOut();location.replace("auth.html#signin");return;}
  const accountEmail=document.getElementById("accountEmail");
  if(accountEmail) accountEmail.textContent=session.user.email||"";
  document.getElementById("signout").onclick=async()=>{await client.auth.signOut();location.replace("index.html");};
}
protect();
