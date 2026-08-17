const KEY="lingodaily_current_user";let user=(()=>{try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch{return null}})();if(!user)location.href="login.html";const $=id=>document.getElementById(id);
const xp=()=>Number(user.points||0)+Number(localStorage.getItem("lingodaily_listen_points")||0)+Number(localStorage.getItem("lingodaily_speaking_points")||0)+Number(localStorage.getItem("lingodaily_reading_points")||0)+Number(localStorage.getItem("lingodaily_writing_points")||0)+Number(localStorage.getItem("lingodaily_test_points")||0);
const today=new Date().toISOString().slice(0,10);const stateKey="lingodaily_daily_quests_"+today;
let state=(()=>{try{return JSON.parse(localStorage.getItem(stateKey)||"null")}catch{return null}})()||{done:[false,false,false,false],claimed:[false,false,false,false]};
const quests=[
["📕","Ôn từ vựng","Ôn 10 từ vựng hôm nay",10,"vocab.html"],
["🎧","Luyện nghe","Nghe 1 bài hội thoại",10,"listening.html"],
["✏️","Luyện viết","Hoàn thành 1 bài viết",10,"writing.html"],
["📋","Kiểm tra","Làm 1 bài kiểm tra",10,"test.html"]
];
$("streak").textContent=user.streak||0;$("points").textContent=xp();$("avatar").textContent=user.avatar||"👦🏻";$("greeting").textContent="Chào "+(user.name||user.username||"bạn")+"!";
function save(){localStorage.setItem(stateKey,JSON.stringify(state))}
function render(){
 let count=state.done.filter(Boolean).length;$("doneText").textContent=count+"/4 hoàn thành";$("dailyXP").textContent=state.done.reduce((n,d,i)=>n+(d?quests[i][3]:0),0);
 $("questList").innerHTML=quests.map((q,i)=>`<div class="quest-item ${state.done[i]?"done":""}"><div class="q-icon">${q[0]}</div><div class="q-body"><b>${q[1]}</b><small>${q[2]}</small></div><span class="q-xp">+${q[3]} XP</span>${state.done[i]?'<button class="check">✓</button>':`<button class="quest-action" data-i="${i}">Bắt đầu</button>`}</div>`).join("");
 document.querySelectorAll(".quest-action").forEach(b=>b.onclick=()=>start(Number(b.dataset.i)));
}
function start(i){
 if(i===0){state.done[i]=true;localStorage.setItem("lingodaily_vocab_quest_done",today);addXP(10);save();render();return}
 location.href=quests[i][4]+"?dailyQuest="+i;
}
function addXP(n){let k="lingodaily_daily_xp_"+today;localStorage.setItem(k,Number(localStorage.getItem(k)||0)+n);localStorage.setItem("lingodaily_daily_quest_points",Number(localStorage.getItem("lingodaily_daily_quest_points")||0)+n)}
$("resetDay").onclick=()=>{if(confirm("Làm mới nhiệm vụ hôm nay? Các nhiệm vụ đã hoàn thành sẽ được giữ nguyên.")){render()}};
let notices=[["🌸","Chào mừng trở lại!","Nhiệm vụ hôm nay đã sẵn sàng."],["🔥","Giữ streak nhé!","Học một bài ngắn hôm nay để duy trì thói quen."],["🏆","Thành tích","Bạn có thể xem XP và huy hiệu trong Thành tích."]];
function renderNotices(){let read=localStorage.getItem("lingodaily_notifications_read")==="yes";$("noticeDot").classList.toggle("show",!read);$("noticeList").innerHTML=notices.map(n=>`<div class="notice"><div class="notice-icon">${n[0]}</div><div><b>${n[1]}</b><small>${n[2]}</small></div></div>`).join("")}
$("clearNotice").onclick=()=>{localStorage.setItem("lingodaily_notifications_read","yes");renderNotices()};$("bell").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});render();renderNotices();
