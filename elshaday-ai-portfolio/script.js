/* ---------- EDIT ME: content lives here ---------- */
// Paste a hosted demo URL into `demo` ("" shows "Demo coming soon").
const PROJECTS = [
 {t:"Tigrinya Speech Recognition",k:"SPEECH AI · TIGRINYA",c:"Speech",d:"ASR for Tigrinya by fine-tuning pretrained multilingual speech models.",tags:["ASR","PyTorch","Fine-tuning"],gh:"Automatic_Speech_Recognition_For_Tigrinya",demo:""},
 {t:"Lacuna: Afar Speech Fine-Tuning",k:"SPEECH AI · AFAR",c:"Speech",d:"Fine-tuning speech models for Afar, a language with very little speech data.",tags:["ASR","Afar","Low-resource"],gh:"lacuna-afar-finetuning",demo:""},
 {t:"Amharic Legal QA with RAG",k:"NLP · GENERATIVE AI",c:"NLP",d:"Retrieval-augmented generation that answers Amharic legal questions from retrieved legal text. Published in Knowledge-Based Systems.",tags:["RAG","LLMs","QA"],gh:"Amharic_Legal_Question_Answering_Using_RAG",demo:""},
 {t:"Amharic Sentiment Analysis",k:"NLP · SENTIMENT",c:"NLP",d:"Sentiment classification for Amharic text, with model and evaluation exploration.",tags:["Sentiment","Amharic"],gh:"Sentiment-Analysis-for-Amharic-language",demo:""},
 {t:"Amharic Named Entity Recognition",k:"NLP · INFORMATION EXTRACTION",c:"NLP",d:"Token-level NER for people, places and organizations in Amharic.",tags:["NER","Transformers"],gh:"Amharic_Named_Entity_Recognition",demo:""},
 {t:"Amharic News Classification",k:"NLP · TEXT CLASSIFICATION",c:"NLP",d:"Classifying Amharic news articles into topical categories.",tags:["Classification","Amharic"],gh:"Amharic-News-Classification",demo:""},
 {t:"YouTube Comment Sentiment",k:"NLP · SOCIAL MEDIA",c:"NLP",d:"Sentiment analysis of Amharic YouTube comments and informal language.",tags:["Sentiment","Social media"],gh:"Youtube_Comment_Sentiment_Analysis_For_Amharic",demo:""},
 {t:"SimCLR: Medical vs Non-Medical",k:"SELF-SUPERVISED · VISION",c:"Vision",d:"Linear evaluation of SimCLR features, comparing transfer between medical and non-medical images.",tags:["SimCLR","Representation learning"],gh:"SimCLR_Linear_Evaluation-Medical-vs-Non-Medical-Data-",demo:""},
];
const JOBS = [
 {d:"Jul 2026 – Present",r:"AI Researcher",o:"Addis Ababa University",x:"ASR for low-resource Ethiopian languages (Tigrinya, Somali, Wolaytta, Afar). Fine-tuning multilingual speech models with PyTorch and Hugging Face; comparing approaches via WER and CER."},
 {d:"Nov 2022 – Present",r:"Data Science Researcher",o:"INSA, Ethiopia",x:"Built an ML risk-management system for the Ministry of Revenue and contributed to an Ethiopian-language NLP suite: POS tagging, sentiment, translation, QA and summarization."},
 {d:"Jun 2023 – Feb 2024",r:"Amharic LLM Evaluator",o:"Cohere",x:"Evaluated and corrected Amharic LLM output for accuracy, fluency and grammar; feedback fed model training."},
 {d:"Mar 2021 – Dec 2022",r:"Data Analyst Intern",o:"NeoDocto Inc",x:"EDA on customer reviews and scraped healthcare data to surface trends."},
 {d:"Nov 2024 – Jul 2026",r:"MSc, Information & Data Science",o:"Addis Ababa University",x:"NLP, applied machine learning and data science."},
];
const SKILLS=["Python","PyTorch","Hugging Face","Scikit-learn","Pandas","NumPy","SQL","C++","Java","NLP","ASR","Deep Learning","RAG","Model Evaluation","Technical Writing"];
const WORDS=["Tigrinya","Amharic","Afar","Somali","Wolaytta"];
const GH="https://github.com/ElshadayD/";
/* ------------------------------------------------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();

// theme
const root=document.documentElement;
root.dataset.theme=localStorage.getItem('theme')||'dark';
$('#themeBtn').onclick=()=>{const n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;localStorage.setItem('theme',n)};
// mobile menu
$('#menuBtn').onclick=e=>{const o=$('#navLinks').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
$$('#navLinks a').forEach(a=>a.onclick=()=>$('#navLinks').classList.remove('open'));

// ticker, skills, timeline
$('#track').innerHTML=[...SKILLS,...SKILLS].map(s=>`<span>${s.toUpperCase()}</span><b>✳</b>`).join('');
$('#chips').innerHTML=SKILLS.map(s=>`<span>${s}</span>`).join('');
$('#timeline').innerHTML=JOBS.map(j=>`<div class="job rv"><time>${j.d}</time><h3>${j.r}</h3><h4>${j.o}</h4><p>${j.x}</p></div>`).join('');

// projects + filters
const cats=['All',...new Set(PROJECTS.map(p=>p.c))];
function render(f){
  $('#grid').innerHTML=PROJECTS.filter(p=>f==='All'||p.c===f).map((p,i)=>`
  <article class="card" style="animation-delay:${i*60}ms"><p class="kicker">${p.k}</p><h3>${p.t}</h3><p>${p.d}</p>
  <div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
  <div class="links"><a href="${GH+p.gh}" target="_blank" rel="noopener">GitHub ↗</a>
  ${p.demo?`<a href="${p.demo}" target="_blank" rel="noopener">Live demo ↗</a>`:`<span class="soon">Demo coming soon</span>`}</div></article>`).join('');
  $$('.card').forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});
}
$('#filters').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('');
$$('#filters button').forEach(b=>b.onclick=()=>{$$('#filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(b.textContent)});
render('All');

// typing headline
let wi=0,ci=0,del=false;const rot=$('#rot');
(function type(){const w=WORDS[wi];ci+=del?-1:1;rot.textContent=w.slice(0,ci);let t=del?60:110;
  if(!del&&ci===w.length){del=true;t=1400}else if(del&&ci===0){del=false;wi=(wi+1)%WORDS.length;t=300}setTimeout(type,t)})();

// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
  e.target.querySelectorAll('[data-n]').forEach(n=>{const to=+n.dataset.n;let v=0;const s=setInterval(()=>{n.textContent=++v;if(v>=to)clearInterval(s)},180)});io.unobserve(e.target)}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));

// scroll progress + cursor glow
addEventListener('scroll',()=>$('#progress').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%');
addEventListener('pointermove',e=>{const g=$('#glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});

// neural-network canvas
const cv=$('#net'),cx=cv.getContext('2d');let W,H,pts=[],m={x:-999,y:-999};
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;pts=Array.from({length:Math.min(90,W/14)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
size();addEventListener('resize',size);cv.parentElement.onpointermove=e=>{const r=cv.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function draw(){cx.clearRect(0,0,W,H);const col=getComputedStyle(root).getPropertyValue('--acc').trim();cx.fillStyle=col;
  pts.forEach((p,i)=>{if(!reduce){p.x+=p.vx;p.y+=p.vy}if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    cx.globalAlpha=.7;cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill();
    for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){cx.globalAlpha=(1-d/120)*.25;cx.strokeStyle=col;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}
    const dm=Math.hypot(p.x-m.x,p.y-m.y);if(dm<160){cx.globalAlpha=(1-dm/160)*.6;cx.strokeStyle=col;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(m.x,m.y);cx.stroke()}});
  requestAnimationFrame(draw)})();
