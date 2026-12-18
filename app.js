const SEED = [{"id": 1, "phrase": "Come up with something", "meaning": "Придумать что-либо; предложить идею", "example": "We need to come up with a better solution.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 2, "phrase": "Figure something out", "meaning": "Разобраться; найти решение", "example": "I'll figure it out.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 3, "phrase": "Put something off", "meaning": "Откладывать что-либо", "example": "Don't put off important tasks.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 4, "phrase": "Get around to doing something", "meaning": "Наконец найти время на что-либо", "example": "I never got around to reviewing my notes.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 5, "phrase": "Keep up with something", "meaning": "Не отставать; быть в курсе", "example": "I struggle to keep up with the news.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 6, "phrase": "Run into someone", "meaning": "Случайно встретить кого-либо", "example": "I ran into an old colleague.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 7, "phrase": "Sort something out", "meaning": "Уладить; разобраться с чем-либо", "example": "We need to sort out the paperwork.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 8, "phrase": "Bring something up", "meaning": "Поднять тему; упомянуть", "example": "She brought up an interesting point.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 9, "phrase": "Look forward to something", "meaning": "С нетерпением ждать чего-либо", "example": "I'm looking forward to the holidays.", "category": "Phrase", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 10, "phrase": "Get the hang of something", "meaning": "Освоить; разобраться, как что-то работает", "example": "I'm getting the hang of this system.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 11, "phrase": "Be on the same page", "meaning": "Одинаково понимать ситуацию; быть на одной волне", "example": "Let's make sure we're on the same page.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 12, "phrase": "Get the ball rolling", "meaning": "Дать старт; запустить процесс", "example": "Let's get the ball rolling.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 13, "phrase": "A long shot", "meaning": "Маловероятная попытка или возможность", "example": "Winning this contract is a long shot.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 14, "phrase": "Go the extra mile", "meaning": "Сделать больше ожидаемого", "example": "We always go the extra mile for our clients.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 15, "phrase": "Be swamped with work", "meaning": "Быть заваленным работой", "example": "I'm swamped with work today.", "category": "Business English", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 16, "phrase": "Fall behind", "meaning": "Отставать от графика", "example": "I'm falling behind on my tasks.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 17, "phrase": "Iron out the details", "meaning": "Уладить мелкие вопросы; согласовать детали", "example": "We need to iron out the details.", "category": "Business English", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 18, "phrase": "Make the most of something", "meaning": "Использовать что-либо максимально эффективно", "example": "Let's make the most of our time.", "category": "Phrase", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 19, "phrase": "Cut corners", "meaning": "Экономить время или деньги в ущерб качеству", "example": "We can't afford to cut corners.", "category": "Idiom", "level": 0, "due": 0, "reviews": 0, "known": false}, {"id": 20, "phrase": "Pay off", "meaning": "Окупиться; принести результат", "example": "All our hard work will pay off.", "category": "Phrasal verb", "level": 0, "due": 0, "reviews": 0, "known": false}];
const KEY = "evt_phrases_v1";
const DAY = 86400000;
let phrases = loadData();
let activeFilter = "All", currentQueue = [], currentIndex = 0, revealed = false, editingId = null;

function loadData(){try{const saved=localStorage.getItem(KEY);if(saved){const parsed=JSON.parse(saved);if(Array.isArray(parsed)&&parsed.length)return parsed;}}catch(e){}return SEED.map(x=>({...x}));}
function save(){localStorage.setItem(KEY,JSON.stringify(phrases));renderAll();}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function dueItems(){const now=Date.now();return phrases.filter(p=>(p.due||0)<=now);}
function mastered(){return phrases.filter(p=>p.known).length;}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100);}
function go(view){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===view+"View"));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(view==="review")startReview();renderAll();window.scrollTo(0,0);}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
document.getElementById("startReview").addEventListener("click",()=>go("review"));

function renderAll(){renderHome();renderBank();renderProgress();}
function renderHome(){
 document.getElementById("totalCount").textContent=phrases.length;
 document.getElementById("dueCount").textContent=dueItems().length;
 const cats=["Phrasal verb","Idiom","Business English","Phrase"];
 document.getElementById("homeCategories").innerHTML=cats.map(c=>`<button class="category-tile" data-cat="${esc(c)}"><strong><i class="category-dot"></i>${esc(c==="Phrasal verb"?"Phrasal verbs":c)}</strong><span>${phrases.filter(p=>p.category===c).length} expressions</span></button>`).join("");
 document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{go("bank");setFilter(b.dataset.cat);});
}
function setFilter(f){activeFilter=f;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));renderBank();}
function renderBank(){
 const q=(document.getElementById("searchInput")?.value||"").toLowerCase();
 const items=phrases.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&[p.phrase,p.meaning,p.example,p.category].join(" ").toLowerCase().includes(q));
 document.getElementById("bankCount").textContent=`${items.length} phrase${items.length===1?"":"s"}`;
 document.getElementById("phraseList").innerHTML=items.map(p=>`<button class="phrase-item" data-id="${p.id}"><span class="phrase-initial">${esc(p.phrase.charAt(0).toUpperCase())}</span><span class="phrase-info"><strong>${esc(p.phrase)}</strong><span>${esc(p.category)} · ${p.known?"Known":"Learning"}</span></span><span class="item-arrow">›</span></button>`).join("")||`<div class="empty-state"><h2>No phrases found</h2><p>Try another search or add a new expression.</p></div>`;
 document.querySelectorAll(".phrase-item").forEach(b=>b.onclick=()=>editPhrase(Number(b.dataset.id)));
}
document.getElementById("searchInput").addEventListener("input",renderBank);
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)setFilter(b.dataset.filter);});

function startReview(){
 currentQueue=dueItems().sort((a,b)=>(a.due||0)-(b.due||0));currentIndex=0;revealed=false;
 document.getElementById("reviewEmpty").classList.toggle("hidden",currentQueue.length>0);
 document.getElementById("reviewArea").classList.toggle("hidden",currentQueue.length===0);
 document.getElementById("ratingActions").classList.add("hidden");
 if(currentQueue.length)showCard();
 updateReviewProgress();
}
function showCard(){
 const p=currentQueue[currentIndex];if(!p)return;
 document.getElementById("reviewCategory").textContent=p.category.toUpperCase();
 document.getElementById("cardCounter").textContent=String(currentIndex+1).padStart(2,"0");
 document.getElementById("reviewPhrase").textContent=p.phrase;
 document.getElementById("reviewMeaning").textContent=p.meaning;
 document.getElementById("reviewExample").textContent=p.example||"Try making your own sentence.";
 document.getElementById("cardAnswer").classList.add("hidden");
 document.getElementById("revealBtn").classList.remove("hidden");
 document.getElementById("ratingActions").classList.add("hidden");
 revealed=false;
}
function updateReviewProgress(){
 const total=currentQueue.length, done=Math.min(currentIndex,total);
 document.getElementById("reviewPosition").textContent=`${done} / ${total}`;
 document.getElementById("reviewPercent").textContent=`${total?Math.round(done/total*100):100}% complete`;
 document.getElementById("reviewBar").style.width=`${total?done/total*100:100}%`;
}
document.getElementById("revealBtn").onclick=()=>{revealed=true;document.getElementById("cardAnswer").classList.remove("hidden");document.getElementById("revealBtn").classList.add("hidden");document.getElementById("ratingActions").classList.remove("hidden");};
function rate(known){
 const p=currentQueue[currentIndex];if(!p)return;
 p.reviews=(p.reviews||0)+1;
 if(known){p.level=Math.min((p.level||0)+1,4);p.known=p.level>=2;const intervals=[1,3,7,14,30];p.due=Date.now()+intervals[Math.max(0,p.level-1)]*DAY;}
 else{p.level=0;p.known=false;p.due=Date.now()+10*60*1000;}
 save();currentIndex++;updateReviewProgress();
 if(currentIndex>=currentQueue.length){document.getElementById("reviewArea").classList.add("hidden");document.getElementById("reviewEmpty").classList.remove("hidden");document.getElementById("reviewEmpty").innerHTML=`<div class="empty-symbol">✓</div><h2>Review complete.</h2><p>You practiced ${currentQueue.length} phrase${currentQueue.length===1?"":"s"}. Keep it up!</p><button class="primary-btn" onclick="go('home')">Back to home</button>`;showToast("Great work — session complete!");}
 else showCard();
}
document.getElementById("againBtn").onclick=()=>rate(false);
document.getElementById("knowBtn").onclick=()=>rate(true);
function speak(text){if(!("speechSynthesis" in window)){showToast("Speech is not available in this browser.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.88;speechSynthesis.speak(u);}
document.getElementById("speakExample").onclick=()=>{const p=currentQueue[currentIndex];if(p)speak(p.example||p.phrase);};
document.getElementById("soundToggle").onclick=()=>speak("Welcome to your English vocabulary trainer.");

const modal=document.getElementById("phraseModal");
function openModal(){editingId=null;document.getElementById("modalTitle").textContent="Add a phrase";document.getElementById("phraseForm").reset();modal.classList.remove("hidden");}
function closeModal(){modal.classList.add("hidden");}
document.getElementById("addBtn").onclick=openModal;document.getElementById("closeModal").onclick=closeModal;
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
function editPhrase(id){
 const p=phrases.find(x=>x.id===id);if(!p)return;editingId=id;
 document.getElementById("modalTitle").textContent="Edit phrase";
 document.getElementById("phraseField").value=p.phrase;document.getElementById("meaningField").value=p.meaning;document.getElementById("exampleField").value=p.example||"";document.getElementById("categoryField").value=p.category;
 modal.classList.remove("hidden");
}
document.getElementById("phraseForm").onsubmit=e=>{
 e.preventDefault();const item={phrase:document.getElementById("phraseField").value.trim(),meaning:document.getElementById("meaningField").value.trim(),example:document.getElementById("exampleField").value.trim(),category:document.getElementById("categoryField").value};
 if(!item.phrase||!item.meaning)return;
 if(editingId){Object.assign(phrases.find(x=>x.id===editingId),item);showToast("Phrase updated.");}
 else{phrases.unshift({id:Date.now(),...item,level:0,due:Date.now(),reviews:0,known:false});showToast("Phrase added to your bank.");}
 closeModal();save();
};
function renderProgress(){
 const total=phrases.length, known=mastered(), pct=total?Math.round(known/total*100):0, reviews=phrases.reduce((s,p)=>s+(p.reviews||0),0);
 document.getElementById("masteryPercent").textContent=pct+"%";document.getElementById("masteredCount").textContent=`${known} of ${total}`;
 document.getElementById("masteryRing").style.background=`conic-gradient(#60d5cb ${pct*3.6}deg,#273b56 0deg)`;
 document.getElementById("progressTotal").textContent=total;document.getElementById("learningCount").textContent=total-known;document.getElementById("reviewTotal").textContent=reviews;
 const cats=["Phrasal verb","Idiom","Business English","Phrase","Vocabulary"];
 document.getElementById("categoryProgress").innerHTML=cats.map(c=>{const a=phrases.filter(p=>p.category===c),k=a.filter(p=>p.known).length,pc=a.length?Math.round(k/a.length*100):0;return a.length?`<div class="cat-progress-row"><div class="cat-progress-head"><span>${esc(c)}</span><span>${k}/${a.length} known</span></div><div class="progress-track"><div style="width:${pc}%"></div></div></div>`:"";}).join("");
}
renderAll();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
