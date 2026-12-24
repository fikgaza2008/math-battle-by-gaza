const bank = {
  mixed: [
    {q:"Solve: 2x + 5 = 17",a:["x = 5","x = 6","x = 7","x = 8"],c:1,e:"Subtract 5 from both sides, then divide by 2: x = 6."},
    {q:"Evaluate: 3² × 3³",a:["3⁵ = 243","3⁶ = 729","9⁵","3"],c:0,e:"When multiplying powers with the same base, add indices: 3²⁺³ = 3⁵."},
    {q:"If log₁₀ 1000 = x, find x.",a:["2","3","10","100"],c:1,e:"10³ = 1000, so log₁₀ 1000 = 3."},
    {q:"Find the gradient between (1, 2) and (3, 6).",a:["1","2","3","4"],c:1,e:"Gradient = (6 − 2)/(3 − 1) = 2."}
  ],
  logs: [
    {q:"Evaluate log₂ 8.",a:["2","3","4","8"],c:1,e:"2³ = 8, so log₂ 8 = 3."},
    {q:"Simplify logₐ x + logₐ y.",a:["logₐ(x + y)","logₐ(xy)","logₐ(x/y)","logₐ(x − y)"],c:1,e:"The product law gives logₐ x + logₐ y = logₐ(xy)."},
    {q:"If log₁₀ x = 2, find x.",a:["10","20","100","1000"],c:2,e:"x = 10² = 100."}
  ],
  indices: [
    {q:"Simplify a³ × a⁴.",a:["a¹²","a⁷","a","a⁴"],c:1,e:"Add the powers when multiplying like bases: a³⁺⁴ = a⁷."},
    {q:"Evaluate 16^(1/2).",a:["2","4","8","16"],c:1,e:"A power of 1/2 means the square root: √16 = 4."},
    {q:"Evaluate 2⁻².",a:["−4","−1/4","1/4","4"],c:2,e:"A negative index means reciprocal: 2⁻² = 1/2² = 1/4."}
  ],
  trig: [
    {q:"What is sin 30°?",a:["0","1/2","√2/2","1"],c:1,e:"sin 30° = 1/2."},
    {q:"What is cos 0°?",a:["0","1/2","1","−1"],c:2,e:"cos 0° = 1."},
    {q:"In a right-angled triangle, tan θ equals:",a:["opposite/adjacent","adjacent/hypotenuse","opposite/hypotenuse","hypotenuse/opposite"],c:0,e:"Tangent is opposite divided by adjacent."}
  ]
};
let questions=[], index=0, score=0, locked=false, mode="practice";
const $=id=>document.getElementById(id);
function start(which){mode=which;const topic=$("topic").value;questions=[...bank[topic]];index=0;score=0;locked=false;$("setup").classList.add("hidden");$("result").classList.add("hidden");$("quiz").classList.remove("hidden");render()}
function render(){locked=false;const q=questions[index];$("questionCount").textContent=`QUESTION ${index+1} OF ${questions.length}`;$("scoreLabel").textContent=`SCORE: ${score}`;$("questionText").textContent=q.q;$("progressBar").style.width=`${index/questions.length*100}%`;$("feedback").textContent="";$("nextBtn").classList.add("hidden");$("answers").innerHTML="";q.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=`${String.fromCharCode(65+i)}. ${answer}`;b.onclick=()=>choose(i);$("answers").appendChild(b)})}
function choose(i){if(locked)return;locked=true;const q=questions[index];[...$("answers").children].forEach((b,j)=>{b.disabled=true;if(j===q.c)b.classList.add("correct");else if(j===i)b.classList.add("wrong")});if(i===q.c){score++;$("feedback").textContent="Correct! "+q.e}else{$("feedback").textContent="Not quite. "+q.e}$("scoreLabel").textContent=`SCORE: ${score}`;$("nextBtn").textContent=index===questions.length-1?"See results":"Next question";$("nextBtn").classList.remove("hidden")}
function next(){index++;if(index>=questions.length){$("quiz").classList.add("hidden");$("result").classList.remove("hidden");$("finalScore").textContent=`${score}/${questions.length}`;$("resultTitle").textContent=score===questions.length?"Excellent work!":"Battle complete!";$("resultMessage").textContent=`${$("playerName").value.trim()||"Player"}, you answered ${score} out of ${questions.length} correctly.`}else render()}
$("practiceBtn").onclick=()=>start("practice");$("groupBtn").onclick=()=>{$("modeNote").textContent="Group battle rooms and real-time multiplayer are coming in a future release. For now, try the practice quiz.";$("setup").scrollIntoView({behavior:"smooth"})};$("nextBtn").onclick=next;$("againBtn").onclick=()=>{$("result").classList.add("hidden");$("setup").classList.remove("hidden");$("setup").scrollIntoView({behavior:"smooth"})};
