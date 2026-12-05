/* ===== Défi du designer : 10 niveaux (œil de designer + mémoire) ===== */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LG=()=>{const l=document.documentElement.lang;return l==="ar"||l==="en"?l:"fr"};
const T3=(fr,en,ar)=>({fr,en,ar});const t=o=>o?o[LG()]||o.fr:"";
const WA="213564628260",rnd=n=>Math.floor(Math.random()*n),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Cadeau final (niveau 10) : à adapter à votre offre réelle */
const REWARD={code:"NOUVURA-LEGENDE",fr:"Un cadeau exclusif NOUVURA sur votre première commande",en:"An exclusive NOUVURA gift on your first order",ar:"هدية حصرية من NOUVURA على أول طلب لك"};
const G={
rank:T3("Rang","Rank","الرتبة"),score:T3("Score","Score","النقاط"),level:T3("Niveau","Level","المستوى"),boss:T3("Boss","Boss","تحدٍّ كبير"),
play:T3("Jouer","Play","العب"),back:T3("Retour","Back","رجوع"),retry:T3("Réessayer","Retry","أعد المحاولة"),next:T3("Niveau suivant","Next level","المستوى التالي"),map:T3("Carte","Map","الخريطة"),
share:T3("Partager mon score","Share my score","شارك نتيجتي"),gift:T3("Mon cadeau","My gift","هديتي"),claim:T3("Réclamer sur WhatsApp","Claim on WhatsApp","اطلب هديتك عبر واتساب"),
rounds:T3("manches","rounds","جولات"),lives:T3("vies","lives","محاولات"),moves:T3("coups max","max moves","أقصى حركات"),sec:T3("s par manche","s per round","ث لكل جولة"),
mode:{color:T3("Couleur","Color","الألوان"),geo:T3("Angle","Angle","الزاوية"),type:T3("Typographie","Typography","الطباعة"),mix:T3("Mix expert","Expert mix","مزيج الخبراء"),mem:T3("Mémoire","Memory","الذاكرة")},
ins:{color:T3("Touchez la couleur différente","Tap the different color","المس اللون المختلف"),geo:T3("Touchez la ligne qui penche autrement","Tap the line at a different angle","المس الخط ذا الميل المختلف"),type:T3("Touchez la lettre de taille différente","Tap the letter of a different size","المس الحرف المختلف الحجم"),mix:T3("Couleur, angle ou lettre : trouvez l’intrus, vite.","Color, angle or letter: find the odd one, fast.","لون أو زاوية أو حرف: جد المختلف بسرعة."),mem:T3("Retrouvez toutes les paires avant la limite de coups","Find every pair before the move limit","جد كل الأزواج قبل نفاد الحركات")},
win:T3("Niveau réussi !","Level cleared!","تم اجتياز المستوى!"),lose:T3("Raté… l’œil se travaille !","Missed… the eye needs training!","لم تنجح… العين تحتاج تدريباً!"),mv:T3("Coups","Moves","الحركات"),
rkn:[[10,T3("Légende NOUVURA","NOUVURA legend","أسطورة NOUVURA")],[8,T3("Directeur de création","Creative director","مدير إبداعي")],[5,T3("Graphiste","Graphic designer","مصمم")],[3,T3("Œil affûté","Sharp eye","عين حادّة")],[1,T3("Apprenti","Apprentice","متدرّب")],[0,T3("Débutant","Beginner","مبتدئ")]],
rwT:T3("Légende NOUVURA !","NOUVURA legend!","أسطورة NOUVURA!"),
shT:T3("J’ai atteint le niveau {l} du Défi du designer NOUVURA avec {s} points !","I reached level {l} of the NOUVURA Designer Challenge with {s} points!","وصلت إلى المستوى {l} في تحدي المصمم من NOUVURA بـ {s} نقطة!"),copied:T3("Copié !","Copied!","تم النسخ!")};
/* m = couleur / angle / typographie / mix ; n = grille ; d = écart (plus petit = plus dur) ; r = manches ; s = secondes ; l = vies */
const LV=[
{m:"color",n:3,d:22,r:6,s:10,l:3},{m:"geo",n:3,d:28,r:6,s:10,l:3},{m:"type",n:3,d:18,r:7,s:9,l:3},{m:"color",n:4,d:13,r:8,s:9,l:3},
{m:"mem",p:6,mv:14,boss:1},
{m:"geo",n:4,d:12,r:8,s:8,l:3},{m:"type",n:5,d:9,r:9,s:8,l:3},{m:"color",n:5,d:7,r:10,s:7,l:3},
{m:"mix",n:6,d:7,r:12,s:7,l:3},{m:"mix",n:6,d:5,r:15,s:6,l:2,boss:1}];
let S={st:{},sc:{},rw:false};try{S=Object.assign(S,JSON.parse(localStorage.getItem("nvg")||"{}"))}catch(e){}
const keep=()=>{try{localStorage.setItem("nvg",JSON.stringify(S))}catch(e){}};
const cleared=()=>LV.reduce((a,_,i)=>S.st[i]>0?i+1:a,0);
const total=()=>Object.values(S.sc).reduce((a,b)=>a+b,0);
const stars=()=>Object.values(S.st).reduce((a,b)=>a+b,0);
const rank=()=>{const c=cleared();return t(G.rkn.find(r=>c>=r[0])[1])};
const unlocked=i=>i===0||S.st[i-1]>0;
let R,raf=0,cur=0,view="map";
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const star=n=>"★".repeat(n)+"☆".repeat(3-n);
const HEART=f=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z" fill="${f?"currentColor":"none"}" stroke="currentColor" stroke-width="2"/></svg>`;
function map(){cancelAnimationFrame(raf);view="map";const nx=Math.min(cleared(),9);
R.innerHTML=`<div class="gstat"><span>${t(G.rank)} <b>${esc(rank())}</b></span><span>${t(G.score)} <b>${total()}</b></span><span>★ <b>${stars()}/30</b></span></div>
<div class="gmap">${LV.map((l,i)=>`<button class="lv ${unlocked(i)?"":"lock"} ${l.boss?"boss":""} ${i===nx&&unlocked(i)?"now":""}" data-i="${i}" ${unlocked(i)?"":"disabled"} aria-label="${t(G.level)} ${i+1}"><b>${i+1}</b><em>${t(G.mode[l.m])}</em><span class="st">${unlocked(i)?star(S.st[i]||0):"🔒"}</span></button>`).join("")}</div>
${S.rw?`<button class="btn y gbtn" id="g-rw"><span>${t(G.gift)}</span><i>★</i></button>`:""}`;
$$(".lv:not(.lock)").forEach(b=>b.onclick=()=>intro(+b.dataset.i));const r=$("#g-rw");if(r)r.onclick=reward}
function intro(i){cur=i;view="intro";const l=LV[i];const tags=l.m==="mem"?[`${l.p*2} ▣`,`${l.mv} ${t(G.moves)}`]:[`${l.n}×${l.n}`,`${l.r} ${t(G.rounds)}`,`${l.s}${t(G.sec)}`,`${l.l} ${t(G.lives)}`];
R.innerHTML=`<div class="gc"><div class="gl">${t(G.level)} ${i+1}${l.boss?" · "+t(G.boss):""}</div><h3>${t(G.mode[l.m])}</h3><p>${t(G.ins[l.m])}</p><div class="gtags">${tags.map(x=>`<span>${x}</span>`).join("")}</div><button class="btn y gbtn" id="g-go"><span>${t(G.play)}</span><i>↗</i></button><button class="btn ghost" id="g-bk">${t(G.back)}</button></div>`;
$("#g-go").onclick=()=>l.m==="mem"?mem(i):eye(i);$("#g-bk").onclick=map}
const cw=()=>{const c=getComputedStyle(R);return R.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)};
function side(){const ov=innerWidth<700?345:440;return Math.max(240,Math.min(cw(),innerHeight-ov,680))}
function eye(i){const L=LV[i];let rd=0,lives=L.l,score=0,streak=0,tEnd=0,tTot=L.s*1000,lock=false;view="play";
R.innerHTML=`<div class="ghud"><span class="gl">${t(G.level)} ${i+1} · <b id="g-rd">1/${L.r}</b></span><span class="hearts" id="g-hp"></span><span class="gsc"><b id="g-sc">0</b> <small id="g-st"></small></span></div><div class="gbarw"><i id="g-bar"></i></div><div class="gpad"><div class="eg" id="g-eg"></div></div><p class="gins" id="g-in" aria-live="polite"></p>`;
const eg=$("#g-eg"),bar=$("#g-bar");
const hp=()=>$("#g-hp").innerHTML=Array.from({length:L.l},(_,k)=>HEART(k<lives)).join("");
function tick(){const left=tEnd-performance.now();bar.style.transform=`scaleX(${Math.max(0,left/tTot)})`;if(left<=0){answer(-1);return}raf=requestAnimationFrame(tick)}
function round(){lock=false;const m=L.m==="mix"?["color","geo","type"][rnd(3)]:L.m;const n=L.n,odd=rnd(n*n),f=1-.22*(rd/Math.max(1,L.r-1)),d=L.d*f;
$("#g-rd").textContent=`${rd+1}/${L.r}`;$("#g-in").textContent=t(G.ins[m]);hp();$("#g-sc").textContent=score;$("#g-st").textContent=streak>1?"×"+streak:"";
const gs=side(),gap=Math.max(4,Math.min(10,gs/60)),cell=(gs-gap*(n-1))/n;eg.style.cssText=`--n:${n};--gs:${gs}px;--gap:${gap}px;--fs:${Math.round(cell*.46)}px`;
const h=rnd(360),a0=rnd(150),dir=Math.random()<.5?-1:1;
eg.innerHTML=Array.from({length:n*n},(_,k)=>{const o=k===odd;let inner="",st="";
if(m==="color"){const sg=(52+d*dir>88||52+d*dir<18)?-dir:dir;st=`background:hsl(${h} 64% ${52+(o?sg*d:0)}%)`}
else if(m==="geo"){const a=a0+(o?d:0);inner=`<svg viewBox="0 0 40 40" aria-hidden="true"><line x1="20" y1="5" x2="20" y2="35" stroke="currentColor" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 20 20)"/></svg>`}
else{const sc=1+(o?d/100:0);inner=`<span style="font-size:calc(var(--fs)*${sc.toFixed(3)})">Ag</span>`}
return `<button class="et ${m}" data-o="${o?1:0}" style="${st}" aria-label="${k+1}">${inner}</button>`}).join("");
$$("#g-eg .et").forEach(b=>b.onclick=()=>answer(+b.dataset.o===1?1:0,b));
tTot=L.s*1000;tEnd=performance.now()+tTot;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function answer(ok,btn){if(lock)return;lock=true;cancelAnimationFrame(raf);const left=Math.max(0,tEnd-performance.now());
if(ok===1){streak++;score+=Math.round((100+50*left/tTot)*(1+Math.min(streak,10)*.1));btn.classList.add("ok");vib(15)}
else{streak=0;lives--;if(btn)btn.classList.add("bad");const od=$("#g-eg .et[data-o='1']");if(od)od.classList.add("ok");vib([30,40,30])}
$("#g-sc").textContent=score;$("#g-st").textContent=streak>1?"×"+streak:"";hp();
setTimeout(()=>{if(ok===1)rd++;if(lives<=0)return finish(false,0,score);if(rd>=L.r)return finish(true,Math.max(1,3-(L.l-lives)),score);round()},ok===1?420:900)}
round()}
function mem(i){const L=LV[i],W=window.NVW;view="play";const ids=["master-events","empire-gym","creche","pet-shop","ramses-travel","escale-menu"].slice(0,L.p),nm=id=>{const w=W&&W.all.find(x=>x.id===id);return w?w.n[LG()]:id};
const d=[...ids,...ids].sort(()=>Math.random()-.5);let a1=null,lock=false,mv=0,fd=0;
R.innerHTML=`<div class="ghud"><span class="gl">${t(G.level)} ${i+1}</span><span class="gsc">${t(G.mv)} <b id="g-mv">0</b>/${L.mv}</span></div><div class="gpad"><div id="board">${d.map(id=>`<button class="mc" data-id="${id}" aria-label="card"><span class="in2"><span class="bk"><img src="logo.png" alt=""></span><span class="ft"><img src="${id}-t.webp" alt=""><span class="cp">${esc(nm(id))}</span></span></span></button>`).join("")}</div></div><p class="gins">${t(G.ins.mem)}</p>`;
const b=$("#board"),w=cw(),h=Math.max(innerHeight-(innerWidth<700?345:445),240),c4=Math.min(w/4,h/3),c3=Math.min(w/3,h/4),cols=c4>=c3?4:3;b.style.gridTemplateColumns=`repeat(${cols},1fr)`;b.style.width=Math.max(Math.min(cols*Math.max(c4,c3),w),cols===4?300:240)+"px";
$$("#board .mc").forEach(c=>c.onclick=()=>{if(lock||c.classList.contains("on"))return;c.classList.add("on");if(!a1){a1=c;return}
mv++;$("#g-mv").textContent=mv;
if(a1.dataset.id===c.dataset.id){[a1,c].forEach(x=>x.classList.add("ok"));fd++;a1=null;vib(15);if(fd===L.p)return setTimeout(()=>finish(true,mv<=Math.round(L.mv*.65)?3:mv<=Math.round(L.mv*.85)?2:1,Math.max(0,(L.mv-mv)*50+500)),600)}
else{lock=true;const a=a1;a1=null;setTimeout(()=>{a.classList.remove("on");c.classList.remove("on");lock=false},800)}
if(mv>=L.mv&&fd<L.p)setTimeout(()=>finish(false,0,0),900)})}
function finish(ok,st,score){cancelAnimationFrame(raf);view="end";const i=cur,first=!(S.st[i]>0);
if(ok){S.st[i]=Math.max(S.st[i]||0,st);S.sc[i]=Math.max(S.sc[i]||0,score);if(i===9&&first)S.rw=true;keep();confetti()}
const last=i===9;
R.innerHTML=`<div class="gc"><div class="gl">${t(G.level)} ${i+1}</div><h3>${ok?t(G.win):t(G.lose)}</h3>${ok?`<div class="big" aria-label="${st}/3">${star(st)}</div><p class="gpts">${t(G.score)} <b>${score}</b></p>`:""}
${ok&&!last?`<button class="btn y gbtn" id="g-nx"><span>${t(G.next)}</span><i>↗</i></button>`:""}${!ok?`<button class="btn y gbtn" id="g-rt"><span>${t(G.retry)}</span><i>↻</i></button>`:`<button class="btn ghost" id="g-rt">${t(G.retry)}</button>`}<button class="btn ghost" id="g-mp">${t(G.map)}</button>${ok?`<button class="btn ghost" id="g-sh">${t(G.share)}</button>`:""}</div>`;
const nx=$("#g-nx");if(nx)nx.onclick=()=>intro(i+1);$("#g-rt").onclick=()=>intro(i);$("#g-mp").onclick=map;const sh=$("#g-sh");if(sh)sh.onclick=share;
if(ok&&last&&first)setTimeout(reward,700)}
function share(){const txt=t(G.shT).replace("{l}",Math.max(1,cleared())).replace("{s}",total())+" "+(location.protocol.startsWith("http")?location.origin+location.pathname.replace(/index\.html$/,""):"");
if(navigator.share){navigator.share({text:txt}).catch(()=>{})}else if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(()=>toast(t(G.copied)))}else toast(txt)}
function toast(m){const e=$("#g-toast");if(!e)return;e.textContent=m;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2400)}
function reward(){let m=$("#g-md");if(!m){m=document.createElement("div");m.id="g-md";m.className="gm";m.innerHTML='<div class="gmc"></div>';document.body.appendChild(m);m.onclick=e=>{if(e.target===m||e.target.classList.contains("gx"))m.hidden=true}}
m.hidden=false;const msg=encodeURIComponent("Bonjour NOUVURA ! J’ai terminé le Défi du designer ("+total()+" points). Mon code : "+REWARD.code);
m.firstChild.innerHTML=`<button class="gx" aria-label="Close">×</button><div class="big">★★★</div><h3>${t(G.rwT)}</h3><p>${esc(REWARD[LG()])}</p><div class="gcode">${REWARD.code}</div><a class="btn y gbtn" target="_blank" rel="noopener noreferrer" href="https://wa.me/${WA}?text=${msg}"><span>${t(G.claim)}</span><i>↗</i></a>`}
function confetti(){if(reduce)return;const c=document.createElement("div");c.className="cf";c.setAttribute("aria-hidden","true");c.innerHTML=Array.from({length:28},()=>`<i style="left:${rnd(100)}%;background:${["#ffd400","#fff","#e30613","#0b0b0b"][rnd(4)]};animation-delay:${rnd(300)}ms;animation-duration:${1400+rnd(1200)}ms;translate:${rnd(120)-60}px 0"></i>`).join("");document.body.appendChild(c);setTimeout(()=>c.remove(),3200)}
function init(){R=$("#gw");if(!R)return;if(!$("#g-toast")){const e=document.createElement("div");e.id="g-toast";e.className="gtoast";document.body.appendChild(e)}map();
addEventListener("nvlang",()=>{if(view==="map")map();else if(view==="intro")intro(cur);else if(view==="end")finish(S.st[cur]>0,S.st[cur]||0,S.sc[cur]||0)})}
window.NVG={init};init();
})();
