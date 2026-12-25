// Configuration is loaded from assets/js/config.js.

const $ = id => document.getElementById(id);
const signinTab = $("signinTab"), signupTab = $("signupTab");
const signinForm = $("signinForm"), signupForm = $("signupForm"), message = $("authMessage");

function showTab(tab){
  signinTab.classList.toggle("active",tab==="signin");
  signupTab.classList.toggle("active",tab==="signup");
  signinForm.classList.toggle("active",tab==="signin");
  signupForm.classList.toggle("active",tab==="signup");
  message.textContent="";
  message.className="auth-message";
}
signinTab.onclick=()=>showTab("signin"); signupTab.onclick=()=>showTab("signup");
if(location.hash === "#signup") showTab("signup");

document.querySelectorAll("[data-toggle-password]").forEach(button=>{
  button.onclick=()=>{
    const input=$(button.dataset.togglePassword);
    input.type=input.type==="password"?"text":"password";
    button.textContent=input.type==="password"?"Show":"Hide";
  };
});

function getClient(){
  if(!window.TEAM15_SUPABASE_URL || !window.TEAM15_SUPABASE_ANON_KEY){
    throw new Error("Authentication is not configured yet. Add the Supabase project URL and anonymous key.");
  }
  if(!window.supabase) throw new Error("The Supabase authentication library could not be loaded.");
  return window.supabase.createClient(window.TEAM15_SUPABASE_URL,window.TEAM15_SUPABASE_ANON_KEY);
}
function setMessage(text,type=""){
  message.textContent=text; message.className=`auth-message ${type}`;
}
signinForm.onsubmit=async event=>{
  event.preventDefault();
  try{
    const client=getClient();
    const {data,error}=await client.auth.signInWithPassword({email:$("signinEmail").value.trim(),password:$("signinPassword").value});
    if(error) throw error;
    if(!data.user?.email_confirmed_at){
      await client.auth.signOut();
      throw new Error("Please verify your email address before signing in.");
    }
    setMessage("Signed in successfully. Opening the hub…","success");
    location.href="dashboard.html";
  }catch(error){setMessage(error.message,"error");}
};
signupForm.onsubmit=async event=>{
  event.preventDefault();
  if($("signupPassword").value !== $("confirmPassword").value){setMessage("Passwords do not match.","error");return;}
  if($("signupPassword").value.length<8){setMessage("Password must contain at least 8 characters.","error");return;}
  try{
    const client=getClient();
    const {error}=await client.auth.signUp({email:$("signupEmail").value.trim(),password:$("signupPassword").value,options:{data:{full_name:$("fullName").value.trim()}}});
    if(error) throw error;
    setMessage("Account created. Check your email to confirm your address before signing in.","success");
  }catch(error){setMessage(error.message,"error");}
};
$("forgotPassword").onclick=async event=>{
  event.preventDefault();
  const email=$("signinEmail").value.trim();
  if(!email){setMessage("Enter your email address first.","error");return;}
  try{
    const client=getClient();
    const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:location.href.replace(/auth\.html.*$/,"auth.html#reset")});
    if(error) throw error;
    setMessage("Password recovery email sent.","success");
  }catch(error){setMessage(error.message,"error");}
};
