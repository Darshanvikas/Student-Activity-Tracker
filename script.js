let db = JSON.parse(localStorage.getItem("tasks")) || [];
let currentPercent=0;

const langData={
  en:{welcome:"Welcome Buddy 👋",add:"Add",active:"Active Tasks",completed:"Completed Tasks",popup:"Task Completed ✅",low:"Low",medium:"Medium",high:"High",study:"Study",fitness:"Fitness",personal:"Personal"},
  ta:{welcome:"வணக்கம் நண்பா 👋",add:"சேர்",active:"செயலில் உள்ளவை",completed:"முடிந்தவை",popup:"பணி முடிந்தது ✅",low:"குறைவு",medium:"நடுத்தரம்",high:"அதிகம்",study:"படிப்பு",fitness:"உடற்பயிற்சி",personal:"தனிப்பட்ட"},
  hi:{welcome:"नमस्ते दोस्त 👋",add:"जोड़ें",active:"सक्रिय कार्य",completed:"पूर्ण कार्य",popup:"कार्य पूरा हुआ ✅",low:"कम",medium:"मध्यम",high:"उच्च",study:"पढ़ाई",fitness:"फिटनेस",personal:"व्यक्तिगत"}
};

function applyLang(lang){
let t=langData[lang];
welcome.innerText=t.welcome;
addBtn.innerText=t.add;
activeTitle.innerText=t.active;
completedTitle.innerText=t.completed;
popup.innerText=t.popup;

priority.options[0].text=t.low;
priority.options[1].text=t.medium;
priority.options[2].text=t.high;

category.options[0].text=t.study;
category.options[1].text=t.fitness;
category.options[2].text=t.personal;
}

langSelect.onchange=()=>applyLang(langSelect.value);

themeBtn.onclick=()=>{
document.body.classList.toggle("light");
themeBtn.innerText=document.body.classList.contains("light")?"☀️":"🌙"
};

function showPopup(){
popup.style.display="block";
setTimeout(()=>popup.style.display="none",1000)
}

function animateCircle(newPercent){
let step=newPercent>currentPercent?1:-1;
let i=setInterval(()=>{
if(currentPercent===newPercent){clearInterval(i);return}
currentPercent+=step;
circle.innerText=currentPercent+"%";
circle.style.background=`conic-gradient(#10b981 ${currentPercent}%, #1e293b ${currentPercent}%)`
},10)
}

addBtn.onclick=()=>{
let val=taskInput.value.trim();
if(!val)return;

db.push({name:val,done:false,priority:priority.value,category:category.value});
taskInput.value="";
save();
};

function save(){
localStorage.setItem("tasks",JSON.stringify(db));
render();
}

function render(){
activeList.innerHTML="";
completedList.innerHTML="";
let a=0,c=0;

db.forEach((t,i)=>{
let div=document.createElement("div");
div.className="task "+t.priority;

let span=document.createElement("span");
span.innerText=t.name+" ("+t.category+")";

let btns=document.createElement("div");

if(t.done){
let undo=document.createElement("button");
undo.innerText="↩";
undo.className="btn-blue";
undo.onclick=()=>{t.done=false;save()};

let del=document.createElement("button");
del.innerText="X";
del.className="btn-red";
del.onclick=()=>{db.splice(i,1);save()};

btns.append(undo,del);
completedList.appendChild(div);
c++;
}else{
let check=document.createElement("button");
check.innerText="✔";
check.className="btn-green";
check.onclick=()=>{t.done=true;showPopup();save()};

let del=document.createElement("button");
del.innerText="X";
del.className="btn-red";
del.onclick=()=>{db.splice(i,1);save()};

btns.append(check,del);
activeList.appendChild(div);
a++;
}

div.append(span,btns);
});

let percent=(a+c)?Math.round((c/(a+c))*100):0;
animateCircle(percent);
}

applyLang("en");
render();