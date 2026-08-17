const DATA=[{"title": "Chào hỏi", "level": "HSK 1", "q": "“你好” có nghĩa là gì?", "options": ["Cảm ơn", "Xin chào", "Tạm biệt", "Xin lỗi"], "answer": 1, "explain": "你好 (nǐ hǎo) = xin chào."}, {"title": "Giới thiệu", "level": "HSK 1", "q": "Câu nào có nghĩa “Tôi là sinh viên”?", "options": ["我是老师。", "我是学生。", "我叫学生。", "我在学校。"], "answer": 1, "explain": "我是学生 (wǒ shì xuéshēng) = Tôi là sinh viên."}, {"title": "Số đếm", "level": "HSK 1", "q": "“三” là số mấy?", "options": ["1", "2", "3", "4"], "answer": 2, "explain": "三 (sān) = 3."}, {"title": "Thời gian", "level": "HSK 1", "q": "“今天” có nghĩa là gì?", "options": ["Hôm qua", "Ngày mai", "Hôm nay", "Buổi tối"], "answer": 2, "explain": "今天 (jīntiān) = hôm nay."}, {"title": "Gia đình", "level": "HSK 1", "q": "“妈妈” nghĩa là gì?", "options": ["Bố", "Mẹ", "Anh trai", "Bạn"], "answer": 1, "explain": "妈妈 (māma) = mẹ."}, {"title": "Động từ", "level": "HSK 1", "q": "Câu “我喜欢看书” nghĩa là gì?", "options": ["Tôi thích đọc sách.", "Tôi thích mua sách.", "Tôi đang viết sách.", "Tôi không có sách."], "answer": 0, "explain": "我喜欢看书 = Tôi thích đọc sách."}, {"title": "Ngữ pháp", "level": "HSK 2", "q": "Chọn từ thích hợp: 我___学习汉语。", "options": ["每天", "昨天是", "很吗", "谁"], "answer": 0, "explain": "每天 (mỗi ngày) phù hợp với câu: 我每天学习汉语。"}, {"title": "Từ vựng", "level": "HSK 2", "q": "“越来越好” có nghĩa gần nhất là gì?", "options": ["Ngày càng tốt", "Rất tốt hôm qua", "Không tốt", "Tốt một lần"], "answer": 0, "explain": "越来越好 = ngày càng tốt hơn."}, {"title": "Nghe hiểu", "level": "HSK 2", "q": "Nghe câu “我喜欢喝茶”，người nói thích uống gì?", "options": ["Cà phê", "Nước", "Trà", "Sữa"], "answer": 2, "audio": "我喜欢喝茶。", "explain": "我喜欢喝茶 = Tôi thích uống trà."}, {"title": "Tổng hợp", "level": "HSK 2", "q": "Câu nào đúng ngữ pháp?", "options": ["我很喜欢汉语。", "我汉语很喜欢。", "很我喜欢汉语。", "喜欢我很汉语。"], "answer": 0, "explain": "我很喜欢汉语 = Tôi rất thích tiếng Trung."}];
let idx=0, answers=Array(DATA.length).fill(-1), started=false;
const user=(()=>{try{return JSON.parse(localStorage.getItem("lingodaily_current_user")||"null")}catch{return null}})();
if(!user)location.href="login.html";
const $=id=>document.getElementById(id);
function points(){return Number(user.points||0)+Number(localStorage.getItem("lingodaily_listen_points")||0)+Number(localStorage.getItem("lingodaily_speaking_points")||0)+Number(localStorage.getItem("lingodaily_reading_points")||0)+Number(localStorage.getItem("lingodaily_writing_points")||0)+Number(localStorage.getItem("lingodaily_test_points")||0)}
$("streak").textContent=user.streak||0;$("points").textContent=points();$("avatar").textContent=user.avatar||"👦🏻";
function render(){
 let x=DATA[idx];$("level").textContent=x.level;$("qTitle").textContent=x.title;$("q").textContent=x.q;$("num").textContent=idx+1;$("progress").style.width=((idx+1)/DATA.length*100)+"%";
 $("answers").innerHTML=x.options.map((o,i)=>`<button class="answer ${answers[idx]===i?"selected":""}" data-i="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("");
 document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>{answers[idx]=Number(b.dataset.i);render();});
 $("explain").classList.add("hidden");$("explain").textContent="";
 $("prev").disabled=idx===0;$("next").textContent=idx===DATA.length-1?"Nộp bài ✓":"Câu tiếp →";
}
$("start").onclick=()=>{$("intro").classList.add("hidden");$("exam").classList.remove("hidden");started=true;render()};
$("prev").onclick=()=>{if(idx>0){idx--;render()}};
$("next").onclick=()=>{
 if(answers[idx]===-1){$("explain").textContent="💡 Hãy chọn một đáp án trước khi tiếp tục.";$("explain").classList.remove("hidden");return}
 if(idx<DATA.length-1){idx++;render()}else finish()
};
$("listen").onclick=()=>{let x=DATA[idx];speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(x.audio||x.q);u.lang="zh-CN";u.rate=.8;speechSynthesis.speak(u)};
function finish(){
 localStorage.setItem("lingodaily_test_attempts",Number(localStorage.getItem("lingodaily_test_attempts")||0)+1);
 let correct=answers.reduce((n,a,i)=>n+(a===DATA[i].answer?1:0),0),score=correct*10,pct=score;
 $("exam").classList.add("hidden");$("result").classList.remove("hidden");$("score").textContent=score;$("correct").textContent=correct;$("wrong").textContent=DATA.length-correct;$("percent").textContent=pct+"%";
 let pass=pct>=70;$("resultIcon").textContent=pass?"🏆":"💪";$("resultTitle").textContent=pass?"Chúc mừng! Bạn đã vượt qua!":"Cố gắng thêm một chút nhé!";$("resultText").textContent=pass?"Bạn đã đạt từ 70% trở lên. Hãy tiếp tục luyện tập để tiến bộ hơn.":"Bạn chưa đạt 70%. Hãy xem lại từ vựng và làm lại bài nhé.";
 localStorage.setItem("lingodaily_test_last_score",score);
 if(pass){localStorage.setItem("lingodaily_test_passes",Number(localStorage.getItem("lingodaily_test_passes")||0)+1);localStorage.setItem("lingodaily_test_points",Number(localStorage.getItem("lingodaily_test_points")||0)+score);$("points").textContent=points()+score}
}
$("retry").onclick=()=>{idx=0;answers=Array(DATA.length).fill(-1);$("result").classList.add("hidden");$("exam").classList.remove("hidden");render()};

if(new URLSearchParams(location.search).get("dailyQuest")==="3"){localStorage.setItem("lingodaily_dailyquest_return","3");}
