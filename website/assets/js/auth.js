const $ = id => document.getElementById(id);
const signinTab = $("signinTab"), signupTab = $("signupTab");
const signinForm = $("signinForm"), signupForm = $("signupForm"), resetForm = $("resetForm"), message = $("authMessage");
const productionRedirect = "https://teja-787.github.io/6th-Semester/auth.html";
const localRedirect = "http://localhost:8000/auth.html";

function showTab(tab){
  signinTab.classList.toggle("active",tab==="signin");
  signupTab.classList.toggle("active",tab==="signup");
  signinForm.classList.toggle("active",tab==="signin");
  signupForm.classList.toggle("active",tab==="signup");
  resetForm.classList.remove("active");
  message.textContent="";
  message.className="auth-message";
}
function showReset(){
  signinTab.classList.remove("active"); signupTab.classList.remove("active");
  signinForm.classList.remove("active"); signupForm.classList.remove("active"); resetForm.classList.add("active");
}
signinTab.onclick=()=>showTab("signin"); signupTab.onclick=()=>showTab("signup");
if(location.hash === "#signup") showTab("signup");
if(location.hash === "#reset") showReset();
if(location.hash.includes("type=recovery") || location.hash.includes("access_token")) showReset();

document.querySelectorAll("[data-toggle-password]").forEach(button=>{
  button.onclick=()=>{
    const input=$(button.dataset.togglePassword);
    input.type=input.type==="password"?"text":"password";
    button.textContent=input.type==="password"?"Show":"Hide";
  };
});

function getClient(){
  if(!window.Team15Supabase) throw new Error("Supabase is not configured.");
  return window.Team15Supabase.getClient();
}
function setMessage(text,type=""){
  message.textContent=text; message.className=`auth-message ${type}`;
}
function setLoading(form, loading, text){
  const button=form.querySelector('button[type="submit"]');
  if(!button) return;
  if(!button.dataset.defaultText) button.dataset.defaultText=button.textContent.trim();
  button.disabled=loading;
  button.textContent=loading?text:button.dataset.defaultText;
}
signinForm.onsubmit=async event=>{
  event.preventDefault();
  setLoading(signinForm,true,"Signing in…");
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
  finally{setLoading(signinForm,false,"Sign In")}
};
signupForm.onsubmit=async event=>{
  event.preventDefault();
  const fullName=$("fullName").value.trim();
  if(fullName.length<2){setMessage("Enter your full name.","error");return;}
  if($("signupPassword").value !== $("confirmPassword").value){setMessage("Passwords do not match.","error");return;}
  if($("signupPassword").value.length<8){setMessage("Password must contain at least 8 characters.","error");return;}
  setLoading(signupForm,true,"Creating account…");
  try{
    const client=getClient();
    const redirectTo=location.protocol==="http:"&&location.hostname==="localhost"?localRedirect:productionRedirect;
    const {error}=await client.auth.signUp({
      email:$("signupEmail").value.trim(),
      password:$("signupPassword").value,
      options:{
        data:{full_name:fullName},
        emailRedirectTo:redirectTo
      }
    });
    if(error) throw error;
    setMessage("Account created. Check your email and verify your address before signing in.","success");
  }catch(error){setMessage(error.message,"error");}
  finally{setLoading(signupForm,false,"Create Account")}
};
$("forgotPassword").onclick=async event=>{
  event.preventDefault();
  const email=$("signinEmail").value.trim();
  if(!email){setMessage("Enter your email address first.","error");return;}
  event.currentTarget.textContent="Sending…";
  try{
    const client=getClient();
    const redirectTo=location.protocol==="http:"&&location.hostname==="localhost"?localRedirect:productionRedirect+"#reset";
    const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo});
    if(error) throw error;
    setMessage("Password recovery email sent.","success");
  }catch(error){setMessage(error.message,"error");}
  finally{event.currentTarget.textContent="Forgot password?"}
};

resetForm.onsubmit=async event=>{
  event.preventDefault();
  if($("newPassword").value !== $("confirmNewPassword").value){setMessage("Passwords do not match.","error");return;}
  if($("newPassword").value.length<8){setMessage("Password must contain at least 8 characters.","error");return;}
  setLoading(resetForm,true,"Updating password…");
  try{
    const client=getClient();
    const {data:{session},error:sessionError}=await client.auth.getSession();
    if(sessionError||!session) throw new Error("The recovery link is invalid or expired.");
    const {error}=await client.auth.updateUser({password:$("newPassword").value});
    if(error) throw error;
    setMessage("Password updated successfully. You can now sign in.","success");
    setTimeout(()=>showTab("signin"),1200);
  }catch(error){setMessage(error.message,"error");}
  finally{setLoading(resetForm,false,"Update Password")}
};
