const SEED = [{"id": 1, "phrase": "Come up with something", "meaning": "Придумать что-либо; предложить идею", "example": "We need to come up with a better solution.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 2, "phrase": "Figure something out", "meaning": "Разобраться; найти решение", "example": "I'll figure it out.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 3, "phrase": "Put something off", "meaning": "Откладывать что-либо", "example": "Don't put off important tasks.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 4, "phrase": "Get around to doing something", "meaning": "Наконец найти время на что-либо", "example": "I never got around to reviewing my notes.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 5, "phrase": "Keep up with something", "meaning": "Не отставать; быть в курсе", "example": "I struggle to keep up with the news.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 6, "phrase": "Run into someone", "meaning": "Случайно встретить кого-либо", "example": "I ran into an old colleague.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 7, "phrase": "Sort something out", "meaning": "Уладить; разобраться с чем-либо", "example": "We need to sort out the paperwork.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 8, "phrase": "Bring something up", "meaning": "Поднять тему; упомянуть", "example": "She brought up an interesting point.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 9, "phrase": "Look forward to something", "meaning": "С нетерпением ждать чего-либо", "example": "I'm looking forward to the holidays.", "category": "Phrase", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 10, "phrase": "Get the hang of something", "meaning": "Освоить; разобраться, как что-то работает", "example": "I'm getting the hang of this system.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 11, "phrase": "Be on the same page", "meaning": "Одинаково понимать ситуацию; быть на одной волне", "example": "Let's make sure we're on the same page.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 12, "phrase": "Get the ball rolling", "meaning": "Дать старт; запустить процесс", "example": "Let's get the ball rolling.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 13, "phrase": "A long shot", "meaning": "Маловероятная попытка или возможность", "example": "Winning this contract is a long shot.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 14, "phrase": "Go the extra mile", "meaning": "Сделать больше ожидаемого", "example": "We always go the extra mile for our clients.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 15, "phrase": "Be swamped with work", "meaning": "Быть заваленным работой", "example": "I'm swamped with work today.", "category": "Business English", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 16, "phrase": "Fall behind", "meaning": "Отставать от графика", "example": "I'm falling behind on my tasks.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 17, "phrase": "Iron out the details", "meaning": "Уладить мелкие вопросы; согласовать детали", "example": "We need to iron out the details.", "category": "Business English", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 18, "phrase": "Make the most of something", "meaning": "Использовать что-либо максимально эффективно", "example": "Let's make the most of our time.", "category": "Phrase", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 19, "phrase": "Cut corners", "meaning": "Экономить время или деньги в ущерб качеству", "example": "We can't afford to cut corners.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 20, "phrase": "Pay off", "meaning": "Окупиться; принести результат", "example": "All our hard work will pay off.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}];
const SEED_DEFINITIONS = {"Come up with something": "To think of or produce an idea, plan, or solution.", "Figure something out": "To understand something or find a way to solve a problem.", "Put something off": "To delay doing something until a later time.", "Get around to doing something": "To finally find the time to do something you have intended to do.", "Keep up with something": "To stay informed about something or move at the same pace as it.", "Run into someone": "To meet someone unexpectedly or by chance.", "Sort something out": "To deal with a problem or organize something successfully.", "Bring something up": "To mention a subject or start talking about it.", "Look forward to something": "To feel happy or excited about something that is going to happen.", "Get the hang of something": "To learn how to do something or understand how it works.", "Be on the same page": "To have the same understanding or agree about something.", "Get the ball rolling": "To start an activity or process.", "A long shot": "Something that is unlikely to succeed but is still worth trying.", "Go the extra mile": "To make more effort than is expected or required.", "Be swamped with work": "To have so much work that it is difficult to manage.", "Fall behind": "To fail to make as much progress as expected or to be late with tasks.", "Iron out the details": "To resolve small problems and agree on the final details.", "Make the most of something": "To use an opportunity, situation, or resource as effectively as possible.", "Cut corners": "To do something in the easiest or cheapest way, often sacrificing quality.", "Pay off": "To produce a good result or be worth the effort."};
const KEY="evt_phrases_v1", DAY=86400000, REVIEW_LOG_KEY="ec_review_log_v3";
const EXTRA=[{"phrase": "Get carried away", "meaning": "Увлечься; потерять чувство меры или контроль из-за сильного волнения", "definition": "To become so excited or involved in something that you lose control or forget to be careful.", "example": "The cats got carried away and started fighting.", "category": "Phrasal verb"}, {"phrase": "Break up", "meaning": "Разнять дерущихся; прекратить ссору или драку", "definition": "To stop a fight or argument, or to separate people who are fighting.", "example": "I had to break them up before anyone got hurt.", "category": "Phrasal verb"}, {"phrase": "Pull apart", "meaning": "Разнять; физически раздвинуть или разделить", "definition": "To physically separate people or things by pulling them away from each other.", "example": "I had to pull the two cats apart.", "category": "Phrasal verb"}, {"phrase": "Separate", "meaning": "Разделять; разнимать; держать отдельно", "definition": "To move people or things apart or keep them apart.", "example": "I separated the cats before the fight got worse.", "category": "Vocabulary"}, {"phrase": "Separation", "meaning": "Разделение; разлука; разъединение", "definition": "The act or state of moving apart or being kept apart.", "example": "A little separation helped them calm down.", "category": "Vocabulary"}, {"phrase": "Proceed with something", "meaning": "Продолжить; приступить к выполнению чего-либо (более формально)", "definition": "To continue with an action or plan.", "example": "We can proceed with the file generation once the source is ready.", "category": "Business English"}, {"phrase": "Go ahead with something", "meaning": "Продолжить; дать делу ход; приступить (более разговорный вариант)", "definition": "To begin or continue with a plan or action, often after deciding it is okay to do so.", "example": "We can go ahead with the updated ZIP once everything is tested.", "category": "Phrase"}];
let phrases=loadData(), activeFilter="All", currentQueue=[],currentIndex=0,editingId=null;
function normalize(p,i=0){return {id:p.id??Date.now()+i,phrase:p.phrase||"",meaning:p.meaning||"",definition:p.definition||"",example:p.example||"",ownSentence:p.ownSentence||"",category:p.category||"Phrase",level:Number(p.level)||0,due:Number(p.due)||Date.now(),reviews:Number(p.reviews)||0,known:!!p.known,createdAt:Number(p.createdAt)||0,intervalDays:Number(p.intervalDays)||0,easeFactor:Number(p.easeFactor)||2.5,memoryList:!!p.memoryList}}
function loadData(){try{let a=JSON.parse(localStorage.getItem(KEY)||"null");if(Array.isArray(a)&&a.length){let list=a.map(p=>normalize({...p,definition:p.definition||SEED_DEFINITIONS[p.phrase]||""}));EXTRA.forEach((x,i)=>{if(!list.some(p=>p.phrase.toLowerCase()===x.phrase.toLowerCase()))list.push(normalize({...x,id:Date.now()+i,due:Date.now(),level:0,reviews:0,known:false},i))});return list}}catch(e){}let base=SEED.map(p=>normalize({...p,definition:p.definition||SEED_DEFINITIONS[p.phrase]||""}));EXTRA.forEach((x,i)=>base.push(normalize({...x,id:Date.now()+i,level:0,due:Date.now(),reviews:0,known:false},i)));return base}
function save(){localStorage.setItem(KEY,JSON.stringify(phrases));renderAll()}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function dueItems(){return phrases.filter(p=>p.memoryList||(p.due||0)<=Date.now())}
function mastered(){return phrases.filter(p=>p.known).length}
function localDay(ts=Date.now()){const d=new Date(ts);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function reviewLog(){try{return JSON.parse(localStorage.getItem(REVIEW_LOG_KEY)||"[]")}catch(e){return []}}
function recordReview(rating){const log=reviewLog();log.push({date:localDay(),at:Date.now(),rating});localStorage.setItem(REVIEW_LOG_KEY,JSON.stringify(log.slice(-5000)))}
function goalLabel(){const g=Number(localStorage.getItem("ec_goal")??10);return g===0?"NO LIMIT":`${g} PHRASES`}
function updateGoalLabel(){document.getElementById("goalPill").textContent=goalLabel()}
function toast(s){let t=document.getElementById("toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function go(v){document.querySelectorAll(".view").forEach(x=>x.classList.toggle("active",x.id===v+"View"));document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.view===v));if(v==="review")startReview();renderAll();window.scrollTo(0,0)}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));document.getElementById("settingsShortcut").addEventListener("click",()=>{history.pushState({ecView:"settings"},"");go("settings")});document.getElementById("closeSettings").addEventListener("click",()=>go("home"));document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));document.getElementById("startReview").onclick=()=>go("review");
function renderAll(){renderHome();renderBank();renderProgress();document.getElementById("dueCount").textContent=dueItems().length}
function renderHome(){updateGoalLabel();document.getElementById("totalCount").textContent=phrases.length;let cats=["Phrasal verb","Idiom","Business English","Phrase","Vocabulary"];document.getElementById("homeCategories").innerHTML=cats.map(c=>`<button class="category-tile" data-cat="${esc(c)}"><strong><i class="category-dot"></i>${esc(c==="Phrasal verb"?"Phrasal verbs":c)}</strong><span>${phrases.filter(p=>p.category===c).length} expressions</span></button>`).join("");document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{go("bank");setFilter(b.dataset.cat)})}
function setFilter(f){activeFilter=f;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));renderBank()}
function renderBank(){let q=(document.getElementById("searchInput")?.value||"").toLowerCase();let a=phrases.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&[p.phrase,p.meaning,p.definition,p.example,p.ownSentence,p.category].join(" ").toLowerCase().includes(q));document.getElementById("bankCount").textContent=`${a.length} phrase${a.length===1?"":"s"}`;document.getElementById("phraseList").innerHTML=a.map(p=>`<button class="phrase-item" data-id="${p.id}"><span class="phrase-initial">${esc(p.phrase.charAt(0).toUpperCase())}</span><span class="phrase-info"><strong>${esc(p.phrase)}</strong><span>${esc(p.category)} · ${p.known?"Known":"Learning"}</span></span><span class="item-arrow">›</span></button>`).join("")||`<div class="empty-state"><h2>No phrases found</h2><p>Try another search or add a new expression.</p></div>`;document.querySelectorAll(".phrase-item").forEach(b=>b.onclick=()=>editPhrase(Number(b.dataset.id)))}
document.getElementById("searchInput").addEventListener("input",renderBank);document.getElementById("filters").addEventListener("click",e=>{let b=e.target.closest("[data-filter]");if(b)setFilter(b.dataset.filter)});
function startReview(){let goal=Number(localStorage.getItem("ec_goal")||10);currentQueue=dueItems().sort((a,b)=>(a.due||0)-(b.due||0)).slice(0,goal||undefined);currentIndex=0;document.getElementById("reviewEmpty").classList.toggle("hidden",!!currentQueue.length);document.getElementById("reviewArea").classList.toggle("hidden",!currentQueue.length);if(currentQueue.length)showCard();updateReviewProgress()}
function showCard(){let p=currentQueue[currentIndex];if(!p)return;document.getElementById("reviewCategory").textContent=p.category.toUpperCase();document.getElementById("cardCounter").textContent=String(currentIndex+1).padStart(2,"0");document.getElementById("reviewPhrase").textContent=p.phrase;document.getElementById("reviewMeaning").textContent=p.meaning;document.getElementById("reviewDefinition").textContent=p.definition||"";document.getElementById("reviewExample").textContent=p.example||"Try making your own sentence.";document.getElementById("cardAnswer").classList.add("hidden");document.getElementById("revealBtn").classList.remove("hidden");}
function updateReviewProgress(){let n=currentQueue.length,d=Math.min(currentIndex,n);document.getElementById("reviewPosition").textContent=`${d} / ${n}`;document.getElementById("reviewPercent").textContent=`${n?Math.round(d/n*100):100}% complete`;document.getElementById("reviewBar").style.width=`${n?d/n*100:100}%`}
document.getElementById("revealBtn").onclick=()=>{document.getElementById("cardAnswer").classList.remove("hidden");document.getElementById("revealBtn").classList.add("hidden");};
function rate(rating){let p=currentQueue[currentIndex];if(!p)return;const now=Date.now();p.reviews++;p.easeFactor=p.easeFactor||2.5;let previous=p.intervalDays||0;
  if(rating==="again"){p.level=0;p.known=false;p.intervalDays=0;p.memoryList=true;p.due=now;p.easeFactor=Math.max(1.3,p.easeFactor-0.2)}
  else if(rating==="hard"){p.memoryList=false;p.level=Math.max(1,p.level);p.known=false;p.intervalDays=Math.max(1,Math.round((previous||1)*1.2));p.easeFactor=Math.max(1.3,p.easeFactor-0.15);p.due=now+p.intervalDays*DAY}
  else if(rating==="good"){p.memoryList=false;p.level=Math.min((p.level||0)+1,8);p.intervalDays=previous===0?1:previous===1?3:Math.max(1,Math.round(previous*p.easeFactor));p.known=p.level>=3;p.due=now+p.intervalDays*DAY}
  else if(rating==="easy"){p.memoryList=false;p.level=Math.min((p.level||0)+1,8);p.easeFactor=Math.min(3.2,p.easeFactor+0.15);p.intervalDays=previous===0?4:Math.max(2,Math.round(previous*p.easeFactor*1.5));p.known=p.level>=2;p.due=now+p.intervalDays*DAY}
  recordReview(rating);save();currentIndex++;if(currentIndex>=currentQueue.length){document.getElementById("reviewArea").classList.add("hidden");document.getElementById("reviewEmpty").classList.remove("hidden");document.getElementById("reviewEmpty").querySelector("h2").textContent="Review session complete!";document.getElementById("reviewEmpty").querySelector("p").textContent="Great work. Your next review is scheduled."}else showCard();updateReviewProgress()}
document.querySelectorAll("[data-rating]").forEach(b=>b.onclick=()=>rate(b.dataset.rating));document.getElementById("speakExample").onclick=()=>{let t=document.getElementById("reviewExample").textContent;if("speechSynthesis"in window){let u=new SpeechSynthesisUtterance(t);u.lang="en-US";speechSynthesis.speak(u)}};
function dictionarySlug(value){return String(value||"").trim().toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function updateDictionaryLinks(){const phrase=document.getElementById("phraseField").value.trim(),slug=dictionarySlug(phrase),q=encodeURIComponent(phrase+" English meaning definition");document.getElementById("cambridgeLink").href="https://dictionary.cambridge.org/dictionary/english/"+(slug?encodeURIComponent(slug):"");document.getElementById("oxfordLink").href="https://www.oxfordlearnersdictionaries.com/definition/english/"+(slug?encodeURIComponent(slug):"");document.getElementById("googleLink").href="https://www.google.com/search?q="+q}
async function fetchEnglishDefinition(force=false){const phrase=document.getElementById("phraseField").value.trim(),field=document.getElementById("definitionField"),status=document.getElementById("definitionStatus"),btn=document.getElementById("getDefinitionBtn");if(!phrase){status.textContent="Enter an English word first.";return}if(field.value.trim()&&!force){status.textContent="Definition already entered. Use Get Definition to replace it.";return}if(phrase.split(/\\s+/).length>1){status.textContent="This free dictionary mainly supports single words. Try Google for this expression.";return}btn.disabled=true;status.textContent="Looking up definition…";try{const response=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(phrase),{headers:{Accept:"application/json"}});if(!response.ok)throw new Error(response.status===404?"No definition found for this word.":"Dictionary service unavailable.");const data=await response.json(),defs=[];(data||[]).forEach(entry=>(entry.meanings||[]).forEach(meaning=>(meaning.definitions||[]).forEach(d=>{if(d.definition&&!defs.includes(d.definition))defs.push(d.definition)})));if(!defs.length)throw new Error("No definition found.");field.value=defs[0];field.dispatchEvent(new Event("input",{bubbles:true}));status.textContent="Definition added · Free Dictionary API";}catch(err){status.textContent=(err.message||"Lookup failed.")+" You can search Google instead.";}finally{btn.disabled=false}}

function syncVisibleViewport(){
  const vv=window.visualViewport;
  const height=vv?.height||window.innerHeight;
  const top=vv?.offsetTop||0;
  document.documentElement.style.setProperty("--visible-height",`${Math.round(height)}px`);
  document.documentElement.style.setProperty("--viewport-top",`${Math.round(top)}px`);
  const keyboardOpen=!!vv && (window.innerHeight-height)>120;
  document.getElementById("phraseModal")?.classList.toggle("keyboard-open",keyboardOpen);
}
if(window.visualViewport){
  window.visualViewport.addEventListener("resize",syncVisibleViewport);
  window.visualViewport.addEventListener("scroll",syncVisibleViewport);
}
window.addEventListener("resize",syncVisibleViewport);

let modal=document.getElementById("phraseModal");function openModal(p=null){editingId=p?.id||null;document.getElementById("modalTitle").textContent=p?"Edit phrase":"Add a phrase";["phrase","meaning","definition","example","category"].forEach(k=>{let id={phrase:"phraseField",meaning:"meaningField",definition:"definitionField",example:"exampleField",category:"categoryField"}[k];document.getElementById(id).value=p?.[k]|| (k==="category"?"Phrasal verb":"")});updateDictionaryLinks();modal.classList.remove("hidden");requestAnimationFrame(()=>{modal.scrollTop=0;modal.querySelector(".modal").scrollTop=0;syncVisibleViewport()})}
document.getElementById("phraseField").addEventListener("input",updateDictionaryLinks);
document.getElementById("getDefinitionBtn").addEventListener("click",()=>fetchEnglishDefinition(true));
document.getElementById("phraseField").addEventListener("blur",()=>{if(!document.getElementById("definitionField").value.trim())fetchEnglishDefinition(false)});
function editPhrase(id){let p=phrases.find(x=>x.id===id);if(!p)return;openModal(p)}function closeModal(){modal.classList.add("hidden")}document.getElementById("addBtn").onclick=()=>openModal();document.getElementById("closeModal").onclick=closeModal;document.getElementById("cancelPhrase").onclick=closeModal;modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
function phraseKey(value){return String(value||"").trim().replace(/\s+/g," ").toLocaleLowerCase("en-US")}
document.getElementById("phraseForm").onsubmit=e=>{e.preventDefault();let item={phrase:phraseField.value.trim().replace(/\s+/g," "),meaning:meaningField.value.trim(),definition:definitionField.value.trim(),example:exampleField.value.trim(),category:categoryField.value};if(!item.phrase||!item.meaning)return;const key=phraseKey(item.phrase);const duplicate=phrases.find(p=>phraseKey(p.phrase)===key&&p.id!==editingId);if(duplicate){const openExisting=confirm(`This phrase already exists in your Phrase Bank:\n\n“${duplicate.phrase}”\n\nWould you like to open the existing card instead?`);if(openExisting){closeModal();editPhrase(duplicate.id)}return;}if(editingId)Object.assign(phrases.find(x=>x.id===editingId),item);else phrases.unshift({id:Date.now(),...item,ownSentence:"",level:0,due:Date.now(),reviews:0,known:false,createdAt:Date.now(),intervalDays:0,easeFactor:2.5});closeModal();save();toast(editingId?"Phrase updated.":"Phrase added.")};

function renderProgress(){let n=phrases.length,k=mastered(),pct=n?Math.round(k/n*100):0,rv=phrases.reduce((s,p)=>s+(p.reviews||0),0);document.getElementById("masteryPercent").textContent=pct+"%";document.getElementById("masteredCount").textContent=`${k} of ${n}`;document.getElementById("masteryRing").style.background=`conic-gradient(#60d5cb ${pct*3.6}deg,#273b56 0deg)`;document.getElementById("progressTotal").textContent=n;document.getElementById("learningCount").textContent=n-k;document.getElementById("reviewTotal").textContent=rv;
  const log=reviewLog(),today=localDay(),daySet=new Set(log.map(x=>x.date));let streak=0,d=new Date();if(!daySet.has(today))d.setDate(d.getDate()-1);while(daySet.has(localDay(d.getTime()))){streak++;d.setDate(d.getDate()-1)}
  document.getElementById("streakStat").textContent=streak;
  const weekAgo=Date.now()-7*DAY;document.getElementById("newWeekStat").textContent=phrases.filter(p=>p.createdAt>=weekAgo).length;
  const valid=log.filter(x=>["again","hard","good","easy"].includes(x.rating));const correct=valid.filter(x=>x.rating!=="again").length;document.getElementById("accuracyStat").textContent=valid.length?Math.round(correct/valid.length*100)+"%":"—";
  const chartDays=[];for(let i=6;i>=0;i--){const dt=new Date();dt.setDate(dt.getDate()-i);const key=localDay(dt.getTime());chartDays.push({key,label:dt.toLocaleDateString("en-US",{weekday:"short"}),count:log.filter(x=>x.date===key).length})}const max=Math.max(1,...chartDays.map(x=>x.count));document.getElementById("weeklyActivity").innerHTML=chartDays.map(x=>`<div class="weekly-day"><div class="weekly-bar-wrap"><div class="weekly-bar" style="height:${Math.max(4,x.count/max*58)}px"></div></div><strong>${x.count}</strong><span>${x.label}</span></div>`).join("");
  let cats=["Phrasal verb","Idiom","Business English","Phrase","Vocabulary"];document.getElementById("categoryProgress").innerHTML=cats.map(c=>{let a=phrases.filter(p=>p.category===c),z=a.filter(p=>p.known).length,pc=a.length?Math.round(z/a.length*100):0;return a.length?`<div class="cat-progress-row"><div class="cat-progress-head"><span>${esc(c)}</span><span>${z}/${a.length} known</span></div><div class="progress-track"><div style="width:${pc}%"></div></div></div>`:""}).join("")}
// Backup: JSON contains the full collection and schema version.
document.getElementById("exportBackup").onclick=()=>{let blob=new Blob([JSON.stringify({app:"English Coach",version:3,exportedAt:new Date().toISOString(),phrases,reviewLog:reviewLog()},null,2)],{type:"application/json"});download(blob,`english-coach-backup-${new Date().toISOString().slice(0,10)}.json`);toast("Backup exported.")};
function download(blob,name){let a=document.createElement("a"),u=URL.createObjectURL(blob);a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
document.getElementById("importBackup").onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let raw=JSON.parse(await f.text()),list=Array.isArray(raw)?raw:raw.phrases;if(!Array.isArray(list))throw Error("This file does not contain a phrase backup.");if(!list.every(x=>x&&typeof x.phrase==="string"))throw Error("The backup contains an invalid phrase entry.");if(!confirm(`Restore ${list.length} phrases from this backup? Your current collection will be replaced. A safety backup will be downloaded first.`))return;let currentBlob=new Blob([JSON.stringify({app:"English Coach",version:3,exportedAt:new Date().toISOString(),phrases,reviewLog:reviewLog()},null,2)],{type:"application/json"});download(currentBlob,`english-coach-before-restore-${new Date().toISOString().slice(0,10)}.json`);phrases=list.map((x,i)=>normalize({...x,id:x.id??Date.now()+i}));if(Array.isArray(raw.reviewLog))localStorage.setItem(REVIEW_LOG_KEY,JSON.stringify(raw.reviewLog));save();toast(`Backup restored: ${phrases.length} phrases.`)}catch(err){alert("Could not restore this backup: "+err.message)}finally{e.target.value=""}};
document.getElementById("exportCsv").onclick=()=>{let cols=["phrase","meaning","definition","example","ownSentence","category","level","due","reviews","known"],q=s=>'"'+String(s??"").replace(/"/g,'""')+'"',csv=[cols.join(","),...phrases.map(p=>cols.map(k=>q(p[k])).join(","))].join("\r\n");download(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),"english-coach-phrases.csv");toast("CSV exported.")};
document.getElementById("dailyGoal").value=localStorage.getItem("ec_goal")||"10";document.getElementById("dailyGoal").onchange=e=>{localStorage.setItem("ec_goal",e.target.value);updateGoalLabel();toast("Daily goal saved.")};
document.getElementById("openDictionary").onclick=()=>window.open("https://dictionary.cambridge.org/","_blank","noopener");document.getElementById("openTranslator").onclick=()=>window.open("https://translate.google.com/","_blank","noopener");

// Single shared speech-recognition session. iOS Safari can leave a recognition
// service occupied when one field is switched to another; never run two sessions
// concurrently. Each field gets a live status message.
let activeVoiceSession=null;
let voiceRequestId=0;
function setVoiceButton(button,on){
  button.dataset.listening=on?"true":"false";
  button.classList.toggle("listening",on);
  button.setAttribute("aria-pressed",on?"true":"false");
}
function stopVoiceSession(message="Запись остановлена."){
  const old=activeVoiceSession;
  if(!old)return Promise.resolve();
  activeVoiceSession=null;
  old.stopRequested=true;
  clearTimeout(old.restartTimer);
  clearTimeout(old.noResultTimer);
  setVoiceButton(old.button,false);
  if(old.hint)old.hint.textContent=message;
  // iOS Safari may keep its speech service busy after abort(). Ask it to stop
  // gracefully and wait for the actual onend event before opening another session.
  return new Promise(resolve=>{
    let settled=false;
    const done=()=>{if(settled)return;settled=true;clearTimeout(old.handoffTimer);resolve();};
    old.resolveHandoff=done;
    old.handoffTimer=setTimeout(()=>{
      try{old.recognition?.abort?.()}catch(e){}
      setTimeout(done,350);
    },2200);
    try{
      if(old.recognition)old.recognition.stop();
      else setTimeout(done,250);
    }catch(e){
      try{old.recognition?.abort?.()}catch(_){}
      setTimeout(done,350);
    }
  });
}
function isIOSWebKit(){
  return /iPhone|iPad|iPod/i.test(navigator.userAgent)||
    (navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
}
// iOS WebKit can leave SpeechRecognition occupied between editor sessions.
// A silent speechSynthesis warm-up helps reinitialize its audio service before
// each one-shot recognition session. Sessions are explicitly released when the
// user taps the active mic or closes the editor, so stale sessions cannot lock
// every subsequent card.
let iosVoiceLastEndAt=0;
let iosVoiceStartTimer=null;
function releaseIOSVoiceSession(session,message="Запись остановлена."){
  if(!session)return Promise.resolve();
  if(activeVoiceSession===session)activeVoiceSession=null;
  session.stopRequested=true;
  clearTimeout(session.watchdog);clearTimeout(session.finishTimer);clearTimeout(session.startTimer);
  setVoiceButton(session.button,false);
  if(session.hint)session.hint.textContent=message;
  return new Promise(resolve=>{
    let settled=false;
    const settle=()=>{
      if(settled)return;settled=true;
      clearTimeout(session.releaseTimer);
      iosVoiceLastEndAt=Date.now();
      session.resolveRelease=null;
      resolve();
    };
    session.resolveRelease=settle;
    if(!session.recognition){settle();return;}
    try{session.recognition.stop();}catch(_e){
      try{session.recognition.abort();}catch(__e){}
      session.releaseTimer=setTimeout(settle,250);return;
    }
    // WebKit sometimes omits onend after stop(); bound the hand-off, but do not
    // start another recognizer until the previous one has had time to release.
    session.releaseTimer=setTimeout(()=>{
      try{session.recognition?.abort?.()}catch(_e){}
      settle();
    },1100);
  });
}
function startIOSDictation(targetId,lang,button,hint,SpeechRecognition,requestId=null){
  const target=document.getElementById(targetId);
  if(!target)return;
  if(requestId===null)requestId=++voiceRequestId;
  if(activeVoiceSession){
    const previous=activeVoiceSession;
    if(previous.button===button){
      ++voiceRequestId;
      releaseIOSVoiceSession(previous,"Запись остановлена. Можно исправить текст или снова нажать микрофон.");
      return;
    }
    const nextRequest=requestId;
    releaseIOSVoiceSession(previous,"Переключаюсь на другое поле…").then(()=>{
      const wait=Math.max(300,380-(Date.now()-iosVoiceLastEndAt));
      clearTimeout(iosVoiceStartTimer);
      iosVoiceStartTimer=setTimeout(()=>{
        if(nextRequest===voiceRequestId)startIOSDictation(targetId,lang,button,hint,SpeechRecognition,nextRequest);
      },wait);
    });
    return;
  }
  const wait=Math.max(0,320-(Date.now()-iosVoiceLastEndAt));
  if(wait>0){
    const nextRequest=requestId;
    clearTimeout(iosVoiceStartTimer);
    iosVoiceStartTimer=setTimeout(()=>{if(nextRequest===voiceRequestId)startIOSDictation(targetId,lang,button,hint,SpeechRecognition,nextRequest)},wait);
    return;
  }
  const session={target,button,hint,lang,stopRequested:false,recognition:null,baseValue:target.value||"",interimText:"",finalText:"",gotResult:false,watchdog:null,finishTimer:null,releaseTimer:null,resolveRelease:null,startTimer:null,startAttempts:0};
  activeVoiceSession=session;
  const status=message=>{if(activeVoiceSession===session&&hint)hint.textContent=message};
  const setValue=()=>{
    const parts=[session.baseValue,session.finalText,session.interimText].map(x=>(x||"").trim()).filter(Boolean);
    target.value=parts.join(" ");
    target.dispatchEvent(new Event("input",{bubbles:true}));
  };
  const finish=message=>{
    if(activeVoiceSession!==session)return;
    activeVoiceSession=null;session.stopRequested=true;
    clearTimeout(session.watchdog);clearTimeout(session.finishTimer);
    setVoiceButton(button,false);
    if(hint)hint.textContent=message;
  };
  const armWatchdog=()=>{
    clearTimeout(session.watchdog);
    session.watchdog=setTimeout(()=>{
      if(activeVoiceSession!==session)return;
      const rec=session.recognition;
      finish("Время ожидания истекло. Нажми микрофон и попробуй ещё раз.");
      try{rec?.stop?.()}catch(_e){}
      setTimeout(()=>{try{rec?.abort?.()}catch(_e){};iosVoiceLastEndAt=Date.now()},900);
    },14000);
  };
  const startInstance=()=>{
    if(activeVoiceSession!==session||session.stopRequested)return;
    let rec;
    try{
      rec=new SpeechRecognition();session.recognition=rec;
      rec.lang=lang;rec.continuous=false;rec.interimResults=true;rec.maxAlternatives=1;
      rec.onstart=()=>{
        if(activeVoiceSession!==session||session.stopRequested){try{rec.abort()}catch(_e){};return;}
        armWatchdog();setVoiceButton(button,true);
        status(lang==="ru-RU"?"СЛУШАЮ — говори по-русски…":"LISTENING — speak now…");
      };
      rec.onresult=event=>{
        if(activeVoiceSession!==session||session.stopRequested)return;
        let interim="";
        for(let i=event.resultIndex;i<event.results.length;i++){
          const result=event.results[i],transcript=result?.[0]?.transcript||"";
          if(result.isFinal)session.finalText=[session.finalText,transcript].filter(Boolean).join(" ");
          else interim=[interim,transcript].filter(Boolean).join(" ");
        }
        session.interimText=interim;session.gotResult=!!(session.finalText||interim);
        armWatchdog();setValue();
        if(session.finalText){
          status(lang==="ru-RU"?"РАСПОЗНАНО — сохраняю текст…":"RECOGNIZED — saving text…");
          clearTimeout(session.finishTimer);
          // A short final-result grace period replaces the old 9-second wait.
          session.finishTimer=setTimeout(()=>{
            if(activeVoiceSession!==session)return;
            try{rec.stop()}catch(_e){finish("Текст добавлен.");}
          },850);
        }else if(interim)status((lang==="ru-RU"?"РАСПОЗНАЮ: ":"RECOGNIZING: ")+interim);
      };
      rec.onerror=event=>{
        if(activeVoiceSession!==session||session.stopRequested||event.error==="aborted")return;
        const messages={
          "not-allowed":"ОШИБКА: Safari не получил доступ к микрофону. Проверь разрешения сайта.",
          "service-not-allowed":"ОШИБКА: сервис распознавания речи недоступен.",
          "no-speech":"РЕЧЬ НЕ ОБНАРУЖЕНА. Нажми микрофон и говори сразу после включения.",
          "audio-capture":"ОШИБКА: не удалось подключить микрофон.",
          "network":"ОШИБКА СЕТИ: Safari не смог связаться с сервисом распознавания.",
          "language-not-supported":"ОШИБКА: выбранный язык не поддерживается."
        };
        const message=messages[event.error]||("ОШИБКА РАСПОЗНАВАНИЯ: "+event.error);
        iosVoiceLastEndAt=Date.now();finish(message);
        try{rec.stop()}catch(_e){}
      };
      rec.onend=()=>{
        iosVoiceLastEndAt=Date.now();
        clearTimeout(session.watchdog);clearTimeout(session.finishTimer);
        if(session.stopRequested){session.resolveRelease?.();return;}
        if(activeVoiceSession!==session)return;
        if(session.interimText.trim()){
          session.finalText=[session.finalText,session.interimText].filter(Boolean).join(" ");
          session.interimText="";setValue();
        }
        finish(session.gotResult
          ?(lang==="ru-RU"?"ГОТОВО — текст добавлен. Можно переходить к следующему полю.":"DONE — text added. You can move to the next field.")
          :(lang==="ru-RU"?"ТЕКСТ НЕ РАСПОЗНАН. Нажми микрофон и попробуй ещё раз.":"NO TEXT RECOGNIZED. Tap the mic and try again."));
      };
      rec.start();
      armWatchdog();
    }catch(error){
      // One bounded retry helps with transient WebKit 'service busy' starts.
      if(session.startAttempts<1&&activeVoiceSession===session){
        session.startAttempts++;
        session.startTimer=setTimeout(startInstance,450);
      }else finish("НЕ УДАЛОСЬ ЗАПУСТИТЬ МИКРОФОН. Подожди секунду и попробуй снова.");
    }
  };
  setVoiceButton(button,true);
  status(lang==="ru-RU"?"ПОДКЛЮЧАЮ МИКРОФОН…":"CONNECTING TO MICROPHONE…");
  // Start immediately in the original tap handler; delaying this call can make
  // iOS Safari lose the user's activation and silently reject the microphone.
  startInstance();
}
function startDictation(targetId,lang,button,hint=null){
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(isIOSWebKit()){
    if(!SpeechRecognition){if(hint)hint.textContent="Распознавание речи не поддерживается. Используй микрофон клавиатуры.";return;}
    startIOSDictation(targetId,lang,button,hint,SpeechRecognition);
    return;
  }
  const target=document.getElementById(targetId);
  if(!target)return;
  if(!SpeechRecognition){
    if(hint)hint.textContent="Распознавание речи не поддерживается этим браузером. Используй микрофон клавиатуры.";
    return;
  }
  // Tapping the currently active microphone stops it. Tapping another field
  // cleanly releases the previous recognizer before starting the new language.
  if(activeVoiceSession&&activeVoiceSession.button===button){
    stopVoiceSession(lang==="ru-RU"?"Запись остановлена.":"Voice input stopped.");
    return;
  }
  const previous=activeVoiceSession;
  const handoff=previous?stopVoiceSession("Переключаюсь на другое поле…"):Promise.resolve();
  const requestId=++voiceRequestId;
  const begin=()=>{
    if(requestId!==voiceRequestId)return;
    const session={id:requestId,target,button,hint,lang,stopRequested:false,recognition:null,restarts:0,baseValue:target.value||"",finalText:"",interimText:"",restartTimer:null,noResultTimer:null,gotResult:false};
    activeVoiceSession=session;
    const status=(message)=>{if(hint)hint.textContent=message};
    const join=(...parts)=>parts.map(x=>(x||"").trim()).filter(Boolean).join(" ");
    const render=()=>{
      target.value=join(session.baseValue,session.finalText,session.interimText);
      target.dispatchEvent(new Event("input",{bubbles:true}));
    };
    const finish=(message)=>{
      if(activeVoiceSession!==session)return;
      activeVoiceSession=null;
      session.stopRequested=true;
      clearTimeout(session.restartTimer);clearTimeout(session.noResultTimer);
      setVoiceButton(button,false);
      status(message);
    };
    const startInstance=()=>{
      if(activeVoiceSession!==session||session.stopRequested)return;
      let rec;
      try{
        rec=new SpeechRecognition();session.recognition=rec;
        rec.lang=lang;rec.continuous=true;rec.interimResults=true;rec.maxAlternatives=1;
        rec.onstart=()=>{
          if(activeVoiceSession!==session||session.stopRequested){try{rec.abort()}catch(e){};return;}
          clearTimeout(session.noResultTimer);
          setVoiceButton(button,true);
          status(lang==="ru-RU"?"СЛУШАЮ — говори по-русски…":"LISTENING — speak now…");
          session.noResultTimer=setTimeout(()=>{
            if(activeVoiceSession===session&&!session.gotResult)status(lang==="ru-RU"?"Микрофон включён, но речь пока не распознана. Проверь язык и попробуй говорить ближе к микрофону.":"Microphone is on, but no speech has been recognized yet. Try speaking closer to the mic.");
          },10000);
        };
        rec.onresult=(event)=>{
          if(activeVoiceSession!==session||session.stopRequested)return;
          let interim="";
          for(let i=event.resultIndex;i<event.results.length;i++){
            const result=event.results[i];const transcript=result?.[0]?.transcript||"";
            if(result.isFinal)session.finalText=join(session.finalText,transcript);
            else interim=join(interim,transcript);
          }
          session.interimText=interim;session.gotResult=!!(session.finalText||interim);
          clearTimeout(session.noResultTimer);render();
          if(session.finalText)status(lang==="ru-RU"?"РАСПОЗНАНО — текст добавлен. Можно продолжать или нажать микрофон для остановки.":"RECOGNIZED — text added. Keep speaking or tap the mic to stop.");
          else if(interim)status((lang==="ru-RU"?"РАСПОЗНАЮ: ":"RECOGNIZING: ")+interim);
        };
        rec.onerror=(event)=>{
          if(activeVoiceSession!==session||session.stopRequested||event.error==="aborted")return;
          const messages={
            "not-allowed":"ОШИБКА: Safari не получил доступ к микрофону. Проверь разрешения сайта.",
            "service-not-allowed":"ОШИБКА: сервис распознавания речи недоступен в Safari.",
            "no-speech":"РЕЧЬ НЕ ОБНАРУЖЕНА. Попробуй ещё раз и говори сразу после включения микрофона.",
            "audio-capture":"ОШИБКА: не удалось подключить микрофон.",
            "network":"ОШИБКА СЕТИ: Safari не смог связаться с сервисом распознавания.",
            "language-not-supported":"ОШИБКА: выбранный язык не поддерживается браузером."
          };
          const message=messages[event.error]||("ОШИБКА РАСПОЗНАВАНИЯ: "+event.error);
          status(message);
          if(["not-allowed","service-not-allowed","audio-capture","language-not-supported"].includes(event.error))finish(message);
          else if(event.error==="network")session.networkErrors=(session.networkErrors||0)+1;
        };
        rec.onend=()=>{
          if(session.resolveHandoff){session.resolveHandoff();session.resolveHandoff=null;}
          if(activeVoiceSession!==session||session.stopRequested)return;
          clearTimeout(session.noResultTimer);
          if(session.interimText.trim()){
            session.finalText=join(session.finalText,session.interimText);session.interimText="";render();session.gotResult=true;
          }
          session.restarts++;
          if((session.networkErrors||0)>=2){finish("ОШИБКА СЕТИ: распознавание не удалось продолжить. Проверь интернет и попробуй снова.");return;}
          if(session.restarts>2){finish(session.gotResult?"РАСПОЗНАВАНИЕ ЗАВЕРШЕНО — текст сохранён.":"НЕ УДАЛОСЬ ПОЛУЧИТЬ ТЕКСТ. Safari завершил распознавание без результата. Нажми микрофон ещё раз или используй микрофон клавиатуры.");return;}
          status(session.gotResult?(lang==="ru-RU"?"ТЕКСТ СОХРАНЁН — продолжаю слушать…":"TEXT SAVED — continuing to listen…"):(lang==="ru-RU"?"ПОКА НЕТ РЕЗУЛЬТАТА — повторяю подключение…":"NO RESULT YET — reconnecting…"));
          session.restartTimer=setTimeout(()=>{if(activeVoiceSession===session&&!session.stopRequested)startInstance();},650);
        };
        rec.start();
      }catch(error){
        session.restarts++;
        if(session.restarts<=2){status("ПОВТОРНОЕ ПОДКЛЮЧЕНИЕ К МИКРОФОНУ…");session.restartTimer=setTimeout(startInstance,700);}
        else finish("ОШИБКА: не удалось запустить распознавание. Нажми микрофон и попробуй снова.");
      }
    };
    setVoiceButton(button,true);
    status(lang==="ru-RU"?"ПОДКЛЮЧАЮ МИКРОФОН…":"CONNECTING TO MICROPHONE…");
    startInstance();
  };
  // Do not guess a fixed delay: wait for Safari's actual onend signal (with a
  // bounded fallback) before starting the next field's recognizer.
  handoff.then(()=>{if(requestId===voiceRequestId)begin();});
}
const phraseVoiceHint=document.getElementById("voiceHint");
document.getElementById("voiceAdd").addEventListener("click",()=>startDictation("phraseField","en-US",document.getElementById("voiceAdd"),phraseVoiceHint));
document.querySelectorAll(".field-voice").forEach(btn=>{
  const row=btn.closest(".voice-input-row");
  let status=row?.nextElementSibling;
  if(!status||!status.classList.contains("field-voice-hint")){
    status=document.createElement("span");status.className="voice-hint field-voice-hint";status.setAttribute("role","status");status.setAttribute("aria-live","polite");row?.after(status);
  }
  btn.addEventListener("click",()=>startDictation(btn.dataset.voiceTarget,btn.dataset.voiceLang,btn,status));
});
// Always release the shared recognizer when the phrase editor is dismissed.
function stopVoiceWhenModalCloses(){if(!activeVoiceSession)return;if(isIOSWebKit())releaseIOSVoiceSession(activeVoiceSession,"Запись остановлена: карточка закрыта.");else stopVoiceSession("Запись остановлена: окно закрыто.");}
const modalBackdrop=document.getElementById("phraseModal");
new MutationObserver(()=>{if(modalBackdrop.classList.contains("hidden"))stopVoiceWhenModalCloses();}).observe(modalBackdrop,{attributes:true,attributeFilter:["class"]});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.classList.contains("hidden"))closeModal()});
// Do not call scrollIntoView on focus: iOS visualViewport + smooth scrolling made
// the editor jump vertically. The modal itself is the only scroll container.
modal.addEventListener("focusin",e=>{
  if(!e.target.matches("input,textarea,select"))return;
  syncVisibleViewport();
  const field=e.target;
  // Let iOS finish resizing the visual viewport, then move only the modal's
  // scroll position enough to expose the focused field above the keyboard.
  [120,320].forEach(delay=>setTimeout(()=>{
    if(modal.classList.contains("hidden")||document.activeElement!==field)return;
    const box=modal.querySelector(".modal");if(!box)return;
    const rect=field.getBoundingClientRect();
    const visibleBottom=(window.visualViewport?.offsetTop||0)+(window.visualViewport?.height||window.innerHeight)-14;
    const visibleTop=(window.visualViewport?.offsetTop||0)+8;
    if(rect.bottom>visibleBottom)box.scrollTop+=rect.bottom-visibleBottom+12;
    else if(rect.top<visibleTop)box.scrollTop-=visibleTop-rect.top+8;
  },delay));
});

renderAll();if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));

window.addEventListener("popstate",()=>{const settingsOpen=!document.getElementById("settingsView").classList.contains("active");if(!settingsOpen)go("home")});
