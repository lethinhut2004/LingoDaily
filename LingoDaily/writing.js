const DATA=[{"title": "Xin chào", "level": "HSK 1", "prompt": "你好！很高兴认识你。", "pinyin": "Nǐ hǎo! Hěn gāoxìng rènshi nǐ.", "vi": "Xin chào! Rất vui được làm quen với bạn."}, {"title": "Giới thiệu bản thân", "level": "HSK 1", "prompt": "我叫小美，我是学生。", "pinyin": "Wǒ jiào Xiǎoměi, wǒ shì xuéshēng.", "vi": "Tôi tên là Tiểu Mỹ, tôi là sinh viên."}, {"title": "Sở thích", "level": "HSK 1", "prompt": "我喜欢学习汉语。", "pinyin": "Wǒ xǐhuan xuéxí Hànyǔ.", "vi": "Tôi thích học tiếng Trung."}, {"title": "Gia đình", "level": "HSK 1", "prompt": "我家有四个人。", "pinyin": "Wǒ jiā yǒu sì ge rén.", "vi": "Gia đình tôi có bốn người."}, {"title": "Đi học", "level": "HSK 1", "prompt": "我每天去学校学习。", "pinyin": "Wǒ měitiān qù xuéxiào xuéxí.", "vi": "Mỗi ngày tôi đi trường học."}, {"title": "Cảm ơn", "level": "HSK 1", "prompt": "谢谢你的帮助。", "pinyin": "Xièxie nǐ de bāngzhù.", "vi": "Cảm ơn sự giúp đỡ của bạn."}, {"title": "Thời tiết", "level": "HSK 2", "prompt": "今天的天气很好。", "pinyin": "Jīntiān de tiānqì hěn hǎo.", "vi": "Thời tiết hôm nay rất đẹp."}, {"title": "Học tiếng Trung", "level": "HSK 2", "prompt": "我每天听中文，也练习说中文。", "pinyin": "Wǒ měitiān tīng Zhōngwén, yě liànxí shuō Zhōngwén.", "vi": "Mỗi ngày tôi nghe tiếng Trung và cũng luyện nói tiếng Trung."}];
let idx=0;
let done=new Set(JSON.parse(localStorage.getItem("lingodaily_writing_done")||"[]"));
const user=(()=>{try{return JSON.parse(localStorage.getItem("lingodaily_current_user")||"null")}catch{return null}})();
if(!user)location.href="login.html";
const $=id=>document.getElementById(id);
function stats(){
 $("streak").textContent=user.streak||0;
 $("points").textContent=Number(user.points||0)+Number(localStorage.getItem("lingodaily_listen_points")||0)+Number(localStorage.getItem("lingodaily_speaking_points")||0)+Number(localStorage.getItem("lingodaily_reading_points")||0)+Number(localStorage.getItem("lingodaily_writing_points")||0);
 $("avatar").textContent=user.avatar||"👦🏻"; $("done").textContent=done.size;
 $("bar").style.width=Math.round(done.size/DATA.length*100)+"%"; $("pct").textContent=Math.round(done.size/DATA.length*100)+"% hoàn thành";
 $("writingPoints").textContent=Number(localStorage.getItem("lingodaily_writing_points")||0);
}
function render(){
 let x=DATA[idx];
 $("tag").textContent=`BÀI VIẾT ${String(idx+1).padStart(2,"0")} · ${x.level}`;
 $("title").textContent=x.title; $("sample").textContent=x.prompt; $("pinyin").textContent=x.pinyin; $("meaning").textContent=x.vi;
 $("counter").textContent=`${idx+1} / ${DATA.length}`; $("answer").value=""; $("count").textContent="0"; $("feedback").textContent=""; $("feedback").className="feedback"; $("hintBox").classList.add("hidden"); $("hintBox").textContent="";
}
$("answer").addEventListener("input",()=>{$("count").textContent=[...$("answer").value].length});
$("listen").onclick=()=>{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(DATA[idx].prompt);u.lang="zh-CN";u.rate=.8;speechSynthesis.speak(u)};
$("hint").onclick=()=>{let h=$("hintBox");h.textContent=`提示：${DATA[idx].prompt.slice(0,Math.max(1,Math.ceil(DATA[idx].prompt.length/2)))}……`;h.classList.toggle("hidden")};
$("clear").onclick=()=>{$("answer").value="";$("count").textContent="0";$("feedback").textContent="";$("feedback").className="feedback"};
$("check").onclick=()=>{
 let input=$("answer").value.trim().replace(/\s+/g,""); let target=DATA[idx].prompt.trim().replace(/\s+/g,"");
 if(!input){$("feedback").textContent="✏️ Hãy nhập câu trước nhé.";$("feedback").className="feedback bad";return}
 if(input===target){
  $("feedback").textContent="🎉 Chính xác! +10 điểm";$("feedback").className="feedback ok";
  if(!done.has(idx)){done.add(idx);localStorage.setItem("lingodaily_writing_done",JSON.stringify([...done]));localStorage.setItem("lingodaily_writing_points",Number(localStorage.getItem("lingodaily_writing_points")||0)+10);stats()}
 }else{
  let same=0; for(let i=0;i<Math.min(input.length,target.length);i++)if(input[i]===target[i])same++;
  let pct=Math.round(same/Math.max(input.length,target.length)*100);
  $("feedback").textContent=`💡 Chưa chính xác (${pct}% khớp). Hãy kiểm tra lại câu mẫu và thử lại.`;$("feedback").className="feedback bad";
 }
};
$("prev").onclick=()=>{idx=(idx-1+DATA.length)%DATA.length;render()};
$("next").onclick=()=>{idx=(idx+1)%DATA.length;render()};
document.onkeydown=e=>{if(e.key==="ArrowRight")$("next").click();if(e.key==="ArrowLeft")$("prev").click();if((e.ctrlKey||e.metaKey)&&e.key==="Enter")$("check").click()};
stats();render();

if(new URLSearchParams(location.search).get("dailyQuest")==="2"){localStorage.setItem("lingodaily_dailyquest_return","2");}
