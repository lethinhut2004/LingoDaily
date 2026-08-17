const DATA=[{"title": "你好", "pinyin": "Nǐ hǎo", "vi": "Xin chào", "text": "你好！你叫什么名字？", "textPinyin": "Nǐ hǎo! Nǐ jiào shénme míngzi?", "textVi": "Xin chào! Bạn tên là gì."}, {"title": "谢谢", "pinyin": "Xièxie", "vi": "Cảm ơn", "text": "谢谢你的帮助。", "textPinyin": "Xièxie nǐ de bāngzhù.", "textVi": "Cảm ơn sự giúp đỡ của bạn."}, {"title": "你好吗？", "pinyin": "Nǐ hǎo ma?", "vi": "Bạn khỏe không?", "text": "你好！你好吗？", "textPinyin": "Nǐ hǎo! Nǐ hǎo ma?", "textVi": "Xin chào! Bạn khỏe không?"}, {"title": "我叫……", "pinyin": "Wǒ jiào...", "vi": "Tôi tên là...", "text": "我叫小美。", "textPinyin": "Wǒ jiào Xiǎoměi.", "textVi": "Tôi tên là Tiểu Mỹ."}, {"title": "我喜欢学习汉语。", "pinyin": "Wǒ xǐhuan xuéxí Hànyǔ.", "vi": "Tôi thích học tiếng Trung.", "text": "我每天都喜欢学习汉语。", "textPinyin": "Wǒ měitiān dōu xǐhuan xuéxí Hànyǔ.", "textVi": "Mỗi ngày tôi đều thích học tiếng Trung."}, {"title": "今天星期一。", "pinyin": "Jīntiān xīngqīyī.", "vi": "Hôm nay là thứ Hai.", "text": "今天是星期一。", "textPinyin": "Jīntiān shì xīngqīyī.", "textVi": "Hôm nay là thứ Hai."}, {"title": "现在几点？", "pinyin": "Xiànzài jǐ diǎn?", "vi": "Bây giờ mấy giờ?", "text": "现在八点。", "textPinyin": "Xiànzài bā diǎn.", "textVi": "Bây giờ là tám giờ."}, {"title": "我在学校。", "pinyin": "Wǒ zài xuéxiào.", "vi": "Tôi ở trường.", "text": "我现在在学校学习。", "textPinyin": "Wǒ xiànzài zài xuéxiào xuéxí.", "textVi": "Bây giờ tôi đang học ở trường."}, {"title": "我想喝水。", "pinyin": "Wǒ xiǎng hē shuǐ.", "vi": "Tôi muốn uống nước.", "text": "天气很热，我想喝水。", "textPinyin": "Tiānqì hěn rè, wǒ xiǎng hē shuǐ.", "textVi": "Thời tiết rất nóng, tôi muốn uống nước."}, {"title": "你喜欢什么？", "pinyin": "Nǐ xǐhuan shénme?", "vi": "Bạn thích gì?", "text": "你喜欢什么水果？", "textPinyin": "Nǐ xǐhuan shénme shuǐguǒ?", "textVi": "Bạn thích loại trái cây nào?"}, {"title": "这是我的朋友。", "pinyin": "Zhè shì wǒ de péngyou.", "vi": "Đây là bạn của tôi.", "text": "她是我的好朋友。", "textPinyin": "Tā shì wǒ de hǎo péngyou.", "textVi": "Cô ấy là bạn thân của tôi."}, {"title": "请再说一遍。", "pinyin": "Qǐng zài shuō yí biàn.", "vi": "Xin hãy nói lại một lần.", "text": "我没听懂，请再说一遍。", "textPinyin": "Wǒ méi tīng dǒng, qǐng zài shuō yí biàn.", "textVi": "Tôi chưa nghe hiểu, xin hãy nói lại."}];
let idx=0,rate=.85,selected=-1;
let done=new Set(JSON.parse(localStorage.getItem("lingodaily_listen_done")||"[]"));
const user=(()=>{try{return JSON.parse(localStorage.getItem("lingodaily_current_user")||"null")}catch{return null}})();
if(!user) location.href="login.html";
const $=id=>document.getElementById(id);
function stats(){
  $("streak").textContent=user.streak||0;
  $("points").textContent=Number(user.points||0)+Number(localStorage.getItem("lingodaily_listen_points")||0);
  $("avatar").textContent=user.avatar||"👦🏻";
  $("done").textContent=done.size;
  $("bar").style.width=Math.round(done.size/DATA.length*100)+"%";
  $("pct").textContent=Math.round(done.size/DATA.length*100)+"% hoàn thành";
}
function speak(t){
  speechSynthesis.cancel();
  let u=new SpeechSynthesisUtterance(t); u.lang="zh-CN"; u.rate=rate;
  $("wave").classList.add("playing"); speechSynthesis.speak(u);
  u.onend=()=> $("wave").classList.remove("playing");
}
function render(){
  const x=DATA[idx];
  $("tag").textContent=`BÀI NGHE ${String(idx+1).padStart(2,"0")} · HSK 1`;
  $("title").textContent=x.title; $("titleVi").textContent=x.vi;
  $("counter").textContent=`${idx+1} / ${DATA.length}`;
  $("cn").textContent=x.text; $("py").textContent=x.textPinyin; $("vi").textContent=x.textVi;
  $("transcriptText").classList.add("hidden"); $("show").textContent="👁 Hiện transcript";
  selected=-1; $("submit").disabled=true; $("result").textContent="";
  const pool=DATA.map((z,i)=>({i,text:z.textVi})).filter(z=>z.i!==idx).sort(()=>Math.random()-.5).slice(0,2);
  const opts=[{i:idx,text:x.textVi},...pool].sort(()=>Math.random()-.5);
  $("answers").innerHTML=opts.map(o=>`<button class="answer" data-i="${o.i}">${o.text}</button>`).join("");
  document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>{
    document.querySelectorAll(".answer").forEach(a=>a.classList.remove("selected"));
    b.classList.add("selected"); selected=Number(b.dataset.i); $("submit").disabled=false;
  });
}
$("play").onclick=()=>speak(DATA[idx].text);
$("show").onclick=()=>{let e=$("transcriptText");e.classList.toggle("hidden");$("show").textContent=e.classList.contains("hidden")?"👁 Hiện transcript":"🙈 Ẩn transcript"};
$("prev").onclick=()=>{idx=(idx-1+DATA.length)%DATA.length;render()};
$("next").onclick=()=>{idx=(idx+1)%DATA.length;render()};
document.querySelectorAll("[data-rate]").forEach(b=>b.onclick=()=>{rate=Number(b.dataset.rate);document.querySelectorAll("[data-rate]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")});
$("submit").onclick=()=>{
  if(selected<0)return;
  const ok=selected===idx;
  document.querySelectorAll(".answer").forEach(a=>{let i=Number(a.dataset.i);if(i===idx)a.classList.add("correct");if(i===selected&&!ok)a.classList.add("wrong")});
  $("result").textContent=ok?"🎉 Chính xác! +10 điểm":"💡 Chưa đúng. Hãy nghe lại và thử lại.";
  if(ok&&!done.has(idx)){done.add(idx);localStorage.setItem("lingodaily_listen_done",JSON.stringify([...done]));localStorage.setItem("lingodaily_listen_points",Number(localStorage.getItem("lingodaily_listen_points")||0)+10);}
  stats();
};
document.onkeydown=e=>{if(e.code==="Space"){e.preventDefault();speak(DATA[idx].text)}if(e.key==="ArrowRight")$("next").click();if(e.key==="ArrowLeft")$("prev").click()};
stats();render();

if(new URLSearchParams(location.search).get("dailyQuest")==="1"){localStorage.setItem("lingodaily_dailyquest_return","1");}
