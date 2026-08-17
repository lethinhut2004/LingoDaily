const KEY="lingodaily_current_user";
let user=(()=>{try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch{return null}})();
if(!user)location.href="login.html";
const $=id=>document.getElementById(id);
const xp=()=>Number(user.points||0)+Number(localStorage.getItem("lingodaily_listen_points")||0)+Number(localStorage.getItem("lingodaily_speaking_points")||0)+Number(localStorage.getItem("lingodaily_reading_points")||0)+Number(localStorage.getItem("lingodaily_writing_points")||0)+Number(localStorage.getItem("lingodaily_test_points")||0);
const avatars=["👦🏻","👧🏻","🧑🏻","👩🏻","🧑🏻‍💻","👩🏻‍💻","🐱","🐼","🐰","🦊","🐻","🌸"];
let selected=user.avatar||"👦🏻";
function render(){
 $("displayName").textContent=user.name||user.username||"Người học";$("email").textContent=user.username||"Tài khoản LingoDaily";$("nameInput").value=user.name||user.username||"";$("emailInput").value=user.username||"";
 $("bigAvatar").textContent=selected;$("topAvatar").textContent=selected;$("streak").textContent=user.streak||0;$("points").textContent=xp();$("pStreak").textContent=user.streak||0;$("pXP").textContent=xp();
 let lv=xp()>=1500?6:xp()>=900?5:xp()>=500?4:xp()>=250?3:xp()>=100?2:1;$("levelPill").textContent="LV "+lv;
 $("avatars").innerHTML=avatars.map(a=>`<button class="avatar-choice ${a===selected?"selected":""}" data-a="${a}">${a}</button>`).join("");
 document.querySelectorAll(".avatar-choice").forEach(b=>b.onclick=()=>{selected=b.dataset.a;render()});
}
$("editBtn").onclick=()=>{$("nameInput").focus();$("nameInput").select()};
$("saveBtn").onclick=()=>{let n=$("nameInput").value.trim();if(!n){$("saved").textContent="Tên không được để trống.";return}user.name=n;user.avatar=selected;localStorage.setItem(KEY,JSON.stringify(user));$("saved").textContent="✓ Đã lưu";render();setTimeout(()=>$("saved").textContent="",1800)};
$("notify").checked=localStorage.getItem("lingodaily_notify")!=="off";$("sound").checked=localStorage.getItem("lingodaily_sound")!=="off";
$("notify").onchange=e=>localStorage.setItem("lingodaily_notify",e.target.checked?"on":"off");$("sound").onchange=e=>localStorage.setItem("lingodaily_sound",e.target.checked?"on":"off");
$("logout").onclick=()=>{localStorage.removeItem(KEY);location.href="login.html"};
$("reset").onclick=()=>{if(confirm("Đặt lại toàn bộ tiến độ học tập trên trình duyệt này?")){Object.keys(localStorage).filter(k=>k.startsWith("lingodaily_")&&k!=="lingodaily_current_user").forEach(k=>localStorage.removeItem(k));location.reload()}};
render();
