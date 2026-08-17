function getUsers(){try{return JSON.parse(localStorage.getItem("lingodaily_users")||"[]")}catch{return[]}}
function saveUsers(users){localStorage.setItem("lingodaily_users",JSON.stringify(users))}
function setCurrentUser(user){localStorage.setItem("lingodaily_current_user",JSON.stringify(user))}

const registerForm=document.getElementById("registerForm");
if(registerForm){registerForm.addEventListener("submit",function(e){
e.preventDefault();
const name=document.getElementById("registerName").value.trim();
const email=document.getElementById("registerEmail").value.trim().toLowerCase();
const password=document.getElementById("registerPassword").value;
const confirm=document.getElementById("registerPasswordConfirm").value;
const error=document.getElementById("registerError"); error.textContent="";
if(name.length<2){error.textContent="Tên tài khoản phải có ít nhất 2 ký tự.";return}
if(password.length<6){error.textContent="Mật khẩu phải có ít nhất 6 ký tự.";return}
if(password!==confirm){error.textContent="Mật khẩu nhập lại không khớp.";return}
const users=getUsers();
if(users.some(u=>u.email===email)){error.textContent="Email này đã được đăng ký.";return}
const user={id:Date.now().toString(),name,email,password,avatar:"👦🏻",points:0,streak:0,createdAt:new Date().toISOString()};
users.push(user);saveUsers(users);setCurrentUser(user);window.location.href="index.html";
})}

const loginForm=document.getElementById("loginForm");
if(loginForm){loginForm.addEventListener("submit",function(e){
e.preventDefault();
const email=document.getElementById("loginEmail").value.trim().toLowerCase();
const password=document.getElementById("loginPassword").value;
const error=document.getElementById("loginError");error.textContent="";
const user=getUsers().find(u=>u.email===email&&u.password===password);
if(!user){error.textContent="Email hoặc mật khẩu không chính xác.";return}
setCurrentUser(user);window.location.href="index.html";
})}