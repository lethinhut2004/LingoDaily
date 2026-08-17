const currentUser=(()=>{try{return JSON.parse(localStorage.getItem("lingodaily_current_user")||"null")}catch{return null}})();
if(!currentUser){window.location.replace("login.html");}else{
  const $=id=>document.getElementById(id);
  const name=$("welcomeName"),menuName=$("profileMenuName"),avatar=$("profileAvatar");
  const streak=$("streakValue"),points=$("pointsValue"),label=$("streakLabel"),day=$("streakDay");
  if(name)name.textContent=`${currentUser.name||"bạn"}!`;
  if(menuName)menuName.textContent=currentUser.name||"Tài khoản";
  if(avatar)avatar.textContent=currentUser.avatar||"👦🏻";
  const state=JSON.parse(localStorage.getItem("lingodaily_progress")||"{}");
  const s=Number(state.streak ?? currentUser.streak ?? 0), p=Number(state.points ?? currentUser.points ?? 0);
  if(streak)streak.textContent=s;if(points)points.textContent=p;if(label)label.textContent=`${s} ngày`;if(day)day.textContent=s||0;
}

document.querySelectorAll(".menu-item").forEach(item=>item.addEventListener("click",e=>{
  document.querySelectorAll(".menu-item").forEach(m=>m.classList.remove("active")); item.classList.add("active");
  if(item.classList.contains("nav-soon")){e.preventDefault(); alert("Tính năng này sẽ được mở ở bước tiếp theo 🌸");}
}));

document.querySelector(".btn.chinese")?.addEventListener("click",()=>document.querySelector('a[href="vocab.html"]')?.click());
document.querySelector(".btn.english")?.addEventListener("click",()=>alert("Khu vực tiếng Anh sẽ được xây dựng ở bước tiếp theo 🇬🇧"));
document.querySelector(".learning-card.vocab button")?.addEventListener("click",()=>location.href="vocab.html");
document.querySelectorAll(".learning-card:not(.vocab) button").forEach(b=>b.addEventListener("click",()=>alert("Khu vực bài học sẽ được xây dựng ở bước tiếp theo 📚")));

const search=document.querySelector(".search-box input");
search?.addEventListener("keydown",e=>{if(e.key!=="Enter")return; const q=search.value.trim().toLowerCase(); if(!q)return; if(q.includes("từ")||q.includes("vocab")||q.includes("hsk")) location.href="vocab.html"; else alert(`Đang tìm: ${search.value}\nTính năng tìm kiếm nâng cao sẽ được mở ở bước tiếp theo 🔎`);});

const profileButton=$("profileButton"),profileMenu=$("profileMenu");
profileButton?.addEventListener("click",e=>{e.stopPropagation();profileMenu?.classList.toggle("show")});
document.addEventListener("click",()=>profileMenu?.classList.remove("show"));
$("logoutButton")?.addEventListener("click",e=>{e.stopPropagation();localStorage.removeItem("lingodaily_current_user");location.replace("login.html")});

const timerElement=document.querySelector(".timer"),timerButton=$("timerButton");let seconds=900,timer=null;
timerButton?.addEventListener("click",()=>{
 if(timer){clearInterval(timer);timer=null;timerButton.textContent="Tiếp tục";return;}
 timerButton.textContent="Tạm dừng";
 timer=setInterval(()=>{seconds--;const m=Math.floor(seconds/60),s=seconds%60;if(timerElement)timerElement.textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;if(seconds<=0){clearInterval(timer);timer=null;timerButton.textContent="Hoàn thành 🎉";const u=JSON.parse(localStorage.getItem("lingodaily_current_user")||"{}");u.points=Number(u.points||0)+20;u.streak=Math.max(1,Number(u.streak||0));localStorage.setItem("lingodaily_current_user",JSON.stringify(u));alert("Bạn đã hoàn thành 15 phút học! +20 điểm 🎉");location.reload();}},1000);
});
