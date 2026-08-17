const DATA=[{"title": "你好！", "pinyin": "Nǐ hǎo!", "vi": "Xin chào!", "text": "你好！很高兴认识你。", "tp": "Nǐ hǎo! Hěn gāoxìng rènshi nǐ.", "tv": "Xin chào! Rất vui được làm quen với bạn."}, {"title": "我叫小美。", "pinyin": "Wǒ jiào Xiǎoměi.", "vi": "Tôi tên là Tiểu Mỹ.", "text": "我叫小美，我是学生。", "tp": "Wǒ jiào Xiǎoměi, wǒ shì xuéshēng.", "tv": "Tôi tên là Tiểu Mỹ, tôi là sinh viên."}, {"title": "我喜欢学习汉语。", "pinyin": "Wǒ xǐhuan xuéxí Hànyǔ.", "vi": "Tôi thích học tiếng Trung.", "text": "我每天都喜欢学习汉语。", "tp": "Wǒ měitiān dōu xǐhuan xuéxí Hànyǔ.", "tv": "Mỗi ngày tôi đều thích học tiếng Trung."}, {"title": "你叫什么名字？", "pinyin": "Nǐ jiào shénme míngzi?", "vi": "Bạn tên là gì?", "text": "你好，你叫什么名字？", "tp": "Nǐ hǎo, nǐ jiào shénme míngzi?", "tv": "Xin chào, bạn tên là gì?"}, {"title": "我在学校。", "pinyin": "Wǒ zài xuéxiào.", "vi": "Tôi ở trường.", "text": "我现在在学校学习。", "tp": "Wǒ xiànzài zài xuéxiào xuéxí.", "tv": "Bây giờ tôi đang học ở trường."}, {"title": "谢谢你的帮助。", "pinyin": "Xièxie nǐ de bāngzhù.", "vi": "Cảm ơn sự giúp đỡ của bạn.", "text": "谢谢你的帮助，我很开心。", "tp": "Xièxie nǐ de bāngzhù, wǒ hěn kāixīn.", "tv": "Cảm ơn sự giúp đỡ của bạn, tôi rất vui."}, {"title": "我想喝水。", "pinyin": "Wǒ xiǎng hē shuǐ.", "vi": "Tôi muốn uống nước.", "text": "天气很热，我想喝水。", "tp": "Tiānqì hěn rè, wǒ xiǎng hē shuǐ.", "tv": "Thời tiết rất nóng, tôi muốn uống nước."}, {"title": "现在几点？", "pinyin": "Xiànzài jǐ diǎn?", "vi": "Bây giờ mấy giờ?", "text": "现在几点？我们几点出发？", "tp": "Xiànzài jǐ diǎn? Wǒmen jǐ diǎn chūfā?", "tv": "Bây giờ mấy giờ? Mấy giờ chúng ta xuất phát?"}];
let idx=0,mediaRecorder=null,chunks=[],seconds=0,timer=null,stream=null;
let done=new Set(JSON.parse(localStorage.getItem("lingodaily_speaking_done")||"[]"));
const user=(()=>{try{return JSON.parse(localStorage.getItem("lingodaily_current_user")||"null")}catch{return null}})();
if(!user)location.href="login.html";
const $=id=>document.getElementById(id);
function stats(){ $("streak").textContent=user.streak||0; $("points").textContent=Number(user.points||0)+Number(localStorage.getItem("lingodaily_speaking_points")||0); $("avatar").textContent=user.avatar||"👦🏻"; $("done").textContent=done.size; $("bar").style.width=Math.round(done.size/DATA.length*100)+"%"; $("pct").textContent=Math.round(done.size/DATA.length*100)+"% hoàn thành"; $("speakPoints").textContent=Number(localStorage.getItem("lingodaily_speaking_points")||0); }
function speak(t){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang="zh-CN";u.rate=.82;speechSynthesis.speak(u)}
function render(){let x=DATA[idx];$("tag").textContent=`BÀI NÓI ${String(idx+1).padStart(2,"0")} · HSK 1`;$("title").textContent=x.title;$("meaning").textContent=x.vi;$("sentence").innerHTML=`<b>${x.text}</b><small id="pinyin">${x.tp}</small><span id="trans">${x.tv}</span>`;$("counter").textContent=`${idx+1} / ${DATA.length}`;$("audioWrap").innerHTML="";$("status").textContent="Chưa ghi âm";$("timer").textContent="00:00";seconds=0}
function startTimer(){clearInterval(timer);seconds=0;timer=setInterval(()=>{seconds++;$("timer").textContent=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`},1000)}
function stopTimer(){clearInterval(timer)}
$("sample").onclick=()=>speak(DATA[idx].text);
$("record").onclick=async()=>{
 if(mediaRecorder&&mediaRecorder.state==="recording"){mediaRecorder.stop();return}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert("Trình duyệt không hỗ trợ ghi âm. Hãy mở bằng Chrome/Edge.");return}
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];
  mediaRecorder=new MediaRecorder(stream);
  mediaRecorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  mediaRecorder.onstop=()=>{
   stopTimer();stream.getTracks().forEach(t=>t.stop());
   const blob=new Blob(chunks,{type:"audio/webm"}),url=URL.createObjectURL(blob);
   $("audioWrap").innerHTML=`<audio controls src="${url}"></audio>`;$("status").textContent="✓ Đã ghi âm — hãy nghe lại";
   $("record").textContent="🎙 Ghi âm lại";$("record").classList.remove("recording");
  };
  mediaRecorder.start();startTimer();$("record").textContent="⏹ Dừng ghi âm";$("record").classList.add("recording");$("status").textContent="🔴 Đang ghi âm...";
 }catch(e){alert("Không thể truy cập micro. Hãy cho phép trình duyệt sử dụng microphone.")}
};
$("complete").onclick=()=>{
 if(!done.has(idx)){done.add(idx);localStorage.setItem("lingodaily_speaking_done",JSON.stringify([...done]));localStorage.setItem("lingodaily_speaking_points",Number(localStorage.getItem("lingodaily_speaking_points")||0)+10);$("complete").textContent="✓ Đã hoàn thành";stats()}
};
$("prev").onclick=()=>{idx=(idx-1+DATA.length)%DATA.length;render()};
$("next").onclick=()=>{idx=(idx+1)%DATA.length;render()};
document.onkeydown=e=>{if(e.code==="Space"){e.preventDefault();speak(DATA[idx].text)}if(e.key==="ArrowRight")$("next").click();if(e.key==="ArrowLeft")$("prev").click()};
stats();render();
