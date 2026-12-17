/* Exercise demo pages. Animations from free-exercise-db (public domain): https://github.com/yuhonas/free-exercise-db */
const DEMO_BASE="https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/";
const EXDB={"pushup-backpack":{"t":"Push-up (Backpack, slow lower)","ids":["Pushups"],"a":"Add a loaded backpack and lower for 4 seconds.","p":["chest"],"x":["shoulders","triceps"]},"db-floor-press":{"t":"Single-arm DB Floor Press","ids":["Dumbbell_Floor_Press"],"a":"The animation shows both arms. Yours is single-arm: same lowering path, but resist torso rotation and pause with your upper arm on the floor.","p":["chest","triceps"],"x":["shoulders"]},"db-shoulder-press":{"t":"DB Shoulder Press","ids":["Dumbbell_Shoulder_Press"],"p":["shoulders"],"x":["triceps"]},"lateral-raise":{"t":"DB Lateral Raise","ids":["Side_Lateral_Raise"],"p":["shoulders"],"x":[]},"overhead-triceps":{"t":"Two-hand Overhead Triceps Extension","ids":["Standing_Dumbbell_Triceps_Extension"],"p":["triceps"],"x":[]},"hammer-curl":{"t":"Hammer Curl","ids":["Hammer_Curls"],"p":["biceps"],"x":[]},"goblet-squat":{"t":"Goblet Squat","ids":["Goblet_Squat"],"a":"Hold both dumbbells (or a loaded backpack) at your chest.","p":["quadriceps"],"x":["calves","glutes","hamstrings","shoulders"]},"single-leg-rdl":{"t":"Single-leg RDL","ids":["Kettlebell_One-Legged_Deadlift"],"a":"The animation uses a kettlebell in one hand. Same movement with your dumbbell; use light support for balance.","p":["hamstrings"],"x":["glutes","lower back"]},"hip-thrust":{"t":"Hip Thrust","ids":["Barbell_Hip_Thrust"],"a":"The animation uses a barbell. You use dumbbells resting on your lap.","p":["glutes"],"x":["calves","hamstrings"]},"single-leg-calf-raise":{"t":"Single-leg Calf Raise","ids":["Standing_Dumbbell_Calf_Raise"],"a":"The animation shows a two-leg raise. Yours is on one foot, same motion with a full range and a pause at the top.","p":["calves"],"x":[]},"suitcase-carry":{"t":"Suitcase Carry","ids":["Farmers_Walk"],"a":"The animation shows a two-handed farmer's walk. For a suitcase carry hold one dumbbell on one side and stay tall without leaning.","p":["forearms"],"x":["abdominals","glutes","hamstrings","lower back","quadriceps","traps"]},"dead-bug":{"t":"Dead Bug","ids":["Dead_Bug"],"p":["abdominals"],"x":[]},"side-plank":{"t":"Side Plank (Top Leg Raise)","ids":["Side_Bridge"],"a":"Lift the top leg to make it harder.","p":["abdominals"],"x":["shoulders"]},"one-arm-row":{"t":"One-arm DB Row","ids":["One-Arm_Dumbbell_Row"],"p":["middle back"],"x":["biceps","lats","shoulders"]},"renegade-row":{"t":"Renegade Row","ids":["Alternating_Renegade_Row"],"p":["middle back"],"x":["abdominals","biceps","chest","lats","triceps"]},"db-pullover":{"t":"DB Pullover","ids":["Bent-Arm_Dumbbell_Pullover"],"a":"You hold one dumbbell with both hands and pause 3 seconds at the stretch.","p":["chest"],"x":["lats","shoulders","triceps"]},"pike-pushup":{"t":"Pike Push-up","ids":[],"a":"No matching animation in the library for this one.","s":["Start in a downward-dog shape: hands shoulder-width apart, hips high, legs straight.","Bend your elbows and lower the top of your head forward, between your hands, for 3 seconds.","Press back up to the start with your hips still high.","To make it harder, put your feet on a chair."],"p":["shoulders","triceps"],"x":["chest"]},"rear-delt-fly":{"t":"Rear-delt Fly","ids":["Reverse_Flyes"],"a":"The animation shows an incline bench. A bent-over version works the same way.","p":["shoulders"],"x":[]},"concentration-curl":{"t":"Concentration Curl","ids":["Concentration_Curls"],"p":["biceps"],"x":["forearms"]},"db-complex":{"t":"DB Complex (RDL, Row, Squat, Press)","ids":["Stiff-Legged_Dumbbell_Deadlift","Bent_Over_Two-Dumbbell_Row","Dumbbell_Squat","Dumbbell_Shoulder_Press"],"a":"One round = all four movements back to back with no rest, holding the same dumbbells.","l":["1. Romanian deadlift","2. Bent-over row","3. Squat","4. Overhead press"],"s":["Hold a dumbbell in each hand (about 10 kg). Do all four movements without putting the weights down.","Romanian deadlift: hinge at the hips with a flat back, then stand tall.","Bent-over row: from the hinge, row both dumbbells to your ribs.","Squat: stand up, squat down and drive back up.","Overhead press: press both dumbbells overhead. That completes 1 round."],"p":["hamstrings","middle back","quadriceps","shoulders"],"x":["glutes","lower back","biceps","lats","calves","triceps"]},"pushup-feet-elevated":{"t":"Push-up (Feet Elevated)","ids":["Push-Ups_With_Feet_Elevated"],"p":["chest"],"x":["shoulders","triceps"]}};
const EX_RULES=[[/^Push-ups — Backpack/,"pushup-backpack"],[/^Single-arm DB Floor Press/,"db-floor-press"],[/^DB Shoulder Press/,"db-shoulder-press"],[/^DB Lateral Raise/,"lateral-raise"],[/^Two-hand Overhead Triceps/,"overhead-triceps"],[/^Hammer Curl/,"hammer-curl"],[/^Goblet Squat/,"goblet-squat"],[/^Single-leg RDL/,"single-leg-rdl"],[/^Hip Thrust/,"hip-thrust"],[/^Single-leg Calf Raise/,"single-leg-calf-raise"],[/^Suitcase Carry/,"suitcase-carry"],[/^Dead Bug/,"dead-bug"],[/^Side Plank/,"side-plank"],[/^One-arm DB Row/,"one-arm-row"],[/^Renegade Row/,"renegade-row"],[/^DB Pullover/,"db-pullover"],[/^Pike Push-up/,"pike-pushup"],[/^Rear-delt Fly/,"rear-delt-fly"],[/^Concentration Curl/,"concentration-curl"],[/^DB Complex/,"db-complex"],[/^Push-ups — Feet Elevated/,"pushup-feet-elevated"]];
function exSlug(name){const r=EX_RULES.find(x=>x[0].test(name));return r?r[1]:null}
function demoLink(name,label){const s=exSlug(name);return s?`<a class="demo-link" href="#ex-${s}">${label||"▶ Demo"}</a>`:""}
function demoFrames(slug){const ex=EXDB[slug];return ex.ids.flatMap((id,k)=>[0,1].map(n=>({src:DEMO_BASE+id+"/"+n+".jpg",label:ex.l?ex.l[k]:""})))}
function planUsage(slug){
  const out=[];
  Object.entries(PLAN).forEach(([day,p])=>p.exercises.forEach(e=>{if(exSlug(e[0])===slug)out.push({day,e})}));
  return out;
}

/* ---------- Exercises list ---------- */
function renderExercises(){
  const used=new Set();
  Object.values(PLAN).forEach(p=>p.exercises.forEach(e=>{const s=exSlug(e[0]);if(s)used.add(s)}));
  const list=Object.keys(EXDB).filter(s=>used.has(s));
  document.getElementById("exerciseGrid").innerHTML=list.map(s=>{
    const ex=EXDB[s],days=[...new Set(planUsage(s).map(u=>u.day.slice(0,3)))].join(" · ");
    const thumb=ex.ids.length?`<img loading="lazy" crossorigin="anonymous" alt="" src="${DEMO_BASE+ex.ids[0]}/0.jpg">`:`<div class="thumb-empty">No animation</div>`;
    return `<a class="ex-card" href="#ex-${s}"><div class="thumb">${thumb}</div><div class="ex-card-body"><div class="exercise-name">${esc(ex.t)}</div><div class="meta">${esc(ex.p.join(", "))}${days?" · ":""}${days}</div></div></a>`;
  }).join("");
}
async function cacheDemos(){
  const btn=document.getElementById("cacheBtn"),msg=document.getElementById("cacheMsg");
  const urls=[...new Set(Object.keys(EXDB).flatMap(s=>demoFrames(s).map(f=>f.src)))];
  btn.disabled=true;let done=0,fail=0;
  for(const u of urls){
    try{const r=await fetch(u,{mode:"cors"});if(!r.ok)throw 0}catch(e){fail++}
    done++;msg.textContent=`Saving ${done}/${urls.length}…`;
  }
  btn.disabled=false;
  msg.textContent=fail?`Saved ${urls.length-fail} of ${urls.length}. Try again when you have a better connection.`:`All ${urls.length} images saved. Demos now work offline.`;
}


const DEMO_CSS=`
.demo-link{display:inline-block;margin-top:6px;padding:4px 10px;border-radius:999px;background:#eef2ff;color:#3730a3;font-size:12px;font-weight:700;text-decoration:none;white-space:nowrap}
.ex-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.ex-card{display:block;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;text-decoration:none;color:inherit;box-shadow:var(--shadow)}
.ex-card .thumb{aspect-ratio:3/2;background:#fff;display:flex;align-items:center;justify-content:center}
.ex-card .thumb img{width:100%;height:100%;object-fit:contain}.thumb-empty{font-size:12px;color:var(--muted)}
.ex-card-body{padding:10px}.ex-card .exercise-name{font-size:14px}
.d-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.player{position:relative;aspect-ratio:3/2;background:#fff;border-radius:12px;overflow:hidden;border:1px solid var(--line)}
.player img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .35s}.player img.on{opacity:1}
.player-label{min-height:20px;margin-top:8px;font-weight:700;font-size:13px;text-align:center}
.muscle-wrap{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.muscle-wrap svg{width:100%;max-width:300px;margin:auto;display:block}
.mus{fill:#e3e8f0;stroke:#fff;stroke-width:1}.mus.x{fill:#fca5a5}.mus.p{fill:#dc2626;animation:musPulse 1.3s ease-in-out infinite}
@keyframes musPulse{50%{fill:#f87171}}
.body-base{fill:#f1f4f9;stroke:#dfe5ee;stroke-width:1}
.legend{display:flex;gap:14px;font-size:12px;color:var(--muted);justify-content:center;margin-top:6px;flex-wrap:wrap}.legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}
.cnt-set{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:10px 0}
.cnt-set button{padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--text);font-weight:700;font-size:13px}
.cnt-set button.cur{border-color:var(--accent);color:var(--accent)}.cnt-set button.done{background:#ecfdf3;border-color:#86efac;color:#166534}
.cnt-big{display:block;margin:6px auto;width:190px;height:190px;border-radius:50%;border:8px solid #dbeafe;background:#fff;color:var(--text);font-size:64px;font-weight:800;line-height:1;touch-action:manipulation;user-select:none}
.cnt-big small{display:block;font-size:13px;font-weight:600;color:var(--muted);margin-top:6px}
.cnt-big.hit{border-color:#22c55e;background:#f0fdf4}.cnt-big.run{border-color:#2563eb}
.cnt-row{display:flex;gap:8px;justify-content:center;align-items:center;margin-top:8px;flex-wrap:wrap}
.cnt-row input,.cnt-row select{width:84px;padding:8px}.cnt-row label{font-size:12px;color:var(--muted);margin:0}
`;
document.head.appendChild(Object.assign(document.createElement("style"),{textContent:DEMO_CSS}));

/* ---------- Muscle map ---------- */
const MUSCLE_SHAPES={
 front:{shoulders:[["e",30,38,9,8],["e",70,38,9,8]],chest:[["e",42,49,10,8],["e",58,49,10,8]],abdominals:[["r",41,59,18,28,6]],biceps:[["e",21,55,6,12],["e",79,55,6,12]],forearms:[["e",16,81,5,12],["e",84,81,5,12]],abductors:[["e",33,101,4,7],["e",67,101,4,7]],adductors:[["e",50,113,4,12]],quadriceps:[["e",41,124,9,23],["e",59,124,9,23]],calves:[["e",40,172,6,18],["e",60,172,6,18]]},
 back:{traps:[["e",50,38,16,7]],shoulders:[["e",30,40,9,8],["e",70,40,9,8]],lats:[["e",37,61,8,14],["e",63,61,8,14]],"middle back":[["r",43,48,14,16,5]],"lower back":[["r",43,66,14,14,5]],triceps:[["e",21,55,6,12],["e",79,55,6,12]],forearms:[["e",16,81,5,12],["e",84,81,5,12]],glutes:[["e",41,98,10,9],["e",59,98,10,9]],hamstrings:[["e",41,129,9,21],["e",59,129,9,21]],calves:[["e",40,172,6,18],["e",60,172,6,18]]}
};
function shapeSvg(s,cls,m){
  const c=`class="mus ${cls}" data-m="${m}"`;
  return s[0]==="e"?`<ellipse ${c} cx="${s[1]}" cy="${s[2]}" rx="${s[3]}" ry="${s[4]}"/>`:`<rect ${c} x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="${s[5]}"/>`;
}
function bodySvg(view,ex,ox){
  const base=`<circle class="body-base" cx="50" cy="14" r="10"/><rect class="body-base" x="45" y="24" width="10" height="9" rx="3"/><rect class="body-base" x="29" y="32" width="42" height="62" rx="12"/><rect class="body-base" x="31" y="90" width="38" height="16" rx="6"/><rect class="body-base" x="14" y="44" width="14" height="52" rx="7"/><rect class="body-base" x="72" y="44" width="14" height="52" rx="7"/><rect class="body-base" x="32" y="100" width="17" height="100" rx="8"/><rect class="body-base" x="51" y="100" width="17" height="100" rx="8"/>`;
  const parts=Object.entries(MUSCLE_SHAPES[view]).map(([m,shapes])=>{
    const cls=ex.p.includes(m)?"p":ex.x.includes(m)?"x":"";
    return shapes.map(s=>shapeSvg(s,cls,m)).join("");
  }).join("");
  return `<g transform="translate(${ox},0)">${base}${parts}</g>`;
}
function muscleMap(ex){
  return `<svg viewBox="0 0 230 204" role="img" aria-label="Muscles worked">${bodySvg("front",ex,5)}${bodySvg("back",ex,125)}</svg><div class="legend"><span><i style="background:#dc2626"></i>Main</span><span><i style="background:#fca5a5"></i>Helps</span><span>Front · Back</span></div>`;
}

/* ---------- Exercise page + player ---------- */
const player={timer:null,i:0,paused:false,slow:false,frames:[]};
function stopPlayer(){clearInterval(player.timer);player.timer=null}
function playerTick(){
  const imgs=document.querySelectorAll("#player img");
  if(!imgs.length)return;
  imgs.forEach((im,k)=>im.classList.toggle("on",k===player.i));
  const lab=document.getElementById("playerLabel");
  if(lab)lab.textContent=player.frames[player.i]?.label||"";
  player.i=(player.i+1)%imgs.length;
}
function startPlayer(){
  stopPlayer();
  if(player.paused||!player.frames.length)return;
  playerTick();
  player.timer=setInterval(playerTick,player.slow?2000:1100);
}
function togglePlay(){
  player.paused=!player.paused;
  document.getElementById("playBtn").textContent=player.paused?"▶ Play":"⏸ Pause";
  if(!player.paused)startPlayer();else stopPlayer();
}
function toggleSpeed(){
  player.slow=!player.slow;
  document.getElementById("speedBtn").textContent=player.slow?"Speed: slow":"Speed: normal";
  startPlayer();
}
function playerFail(){stopPlayer();const m=document.getElementById("playerMsg");if(m)m.style.display="block"}

/* ---------- Rep counter ---------- */
const ctr={slug:"",ctx:null,cur:0,done:[],count:0,timed:false,running:false,t:null};
function ctxList(slug){return planUsage(slug)}
function pickCtx(slug,dayName){
  const u=ctxList(slug);if(!u.length)return null;
  const today=new Date().toLocaleDateString("en-US",{weekday:"long"});
  return u.find(x=>x.day===(dayName||today))||u[0];
}
function stopTimedCounter(){clearInterval(ctr.t);ctr.t=null;ctr.running=false}
function initCounter(slug,dayName){
  stopTimedCounter();
  ctr.slug=slug;ctr.ctx=pickCtx(slug,dayName);
  if(!ctr.ctx){ctr.cur=0;ctr.done=[];return}
  ctr.done=[];ctr.cur=0;ctr.count=0;ctr.timed=ctr.ctx.e[3]>=30;
}
function ctrTarget(){const e=ctr.ctx.e;return {min:e[3],max:e[4],sets:e[2],rest:e[5]||60}}
function renderCounter(){
  const box=document.getElementById("counterBox");if(!box)return;
  if(!ctr.ctx){box.innerHTML=`<div class="muted small">This exercise isn't in your weekly plan yet.</div>`;return}
  const T=ctrTarget(),days=ctxList(ctr.slug).map(u=>u.day);
  const sug=suggestion(ctr.ctx.e[0],T.min,T.max);
  const sets=Array.from({length:T.sets},(_,i)=>`<button class="${i===ctr.cur?"cur":""} ${ctr.done[i]!=null?"done":""}" onclick="selectSet(${i})">S${i+1}${ctr.done[i]!=null?" · "+ctr.done[i]:""}</button>`).join("");
  const hit=ctr.count>=T.max;
  const bigBtn=ctr.timed
    ?`<button class="cnt-big ${ctr.running?"run":""} ${ctr.count>=T.min?"hit":""}" onclick="toggleTimed()">${ctr.count}<small>${ctr.running?"seconds · tap to stop":"seconds · tap to start"}</small></button>`
    :`<button class="cnt-big ${hit?"hit":""}" onclick="tapRep()">${ctr.count}<small>reps · target ${T.min}–${T.max}</small></button>`;
  box.innerHTML=`
    ${days.length>1?`<div class="cnt-row"><label>Log to</label><select onchange="initCounter('${ctr.slug}',this.value);renderCounter()">${days.map(d=>`<option ${d===ctr.ctx.day?"selected":""}>${d}</option>`).join("")}</select></div>`:""}
    <div class="cnt-set">${sets}</div>
    ${bigBtn}
    <div class="cnt-row">${ctr.timed?"":`<button class="btn secondary" onclick="adjRep(-1)">− 1</button>`}<button class="btn secondary" onclick="resetCount()">Reset</button>${ctr.timed?"":`<button class="btn secondary" onclick="adjRep(1)">+ 1</button>`}</div>
    <div class="cnt-row"><div><label>Weight (kg)</label><br><input id="ctrW" type="number" step="0.5" value="${esc(sug.weight)}" placeholder="kg"></div><div><label>Reps left in tank</label><br><select id="ctrRir">${[0,1,2,3,4].map(n=>`<option ${n===2?"selected":""}>${n}</option>`).join("")}</select></div></div>
    <div class="cnt-row"><button class="btn" onclick="logCounterSet()">Log set ${ctr.cur+1} &amp; start ${T.rest}s rest</button></div>
    <div id="ctrMsg" class="small muted" style="text-align:center;margin-top:8px">Sets are saved into today's workout.</div>`;
}
function selectSet(i){stopTimedCounter();ctr.cur=i;ctr.count=ctr.done[i]??0;renderCounter()}
function tapRep(){unlockAudio();ctr.count++;if(navigator.vibrate)navigator.vibrate(ctr.count===ctrTarget().max?[60,40,60]:15);renderCounter()}
function adjRep(n){ctr.count=Math.max(0,ctr.count+n);renderCounter()}
function resetCount(){stopTimedCounter();ctr.count=0;renderCounter()}
function toggleTimed(){
  unlockAudio();
  if(ctr.running){stopTimedCounter()}
  else{ctr.running=true;ctr.t=setInterval(()=>{ctr.count++;renderCounter()},1000)}
  renderCounter();
}
function logCounterSet(){
  stopTimedCounter();
  if(!ctr.count){document.getElementById("ctrMsg").textContent="Count at least 1 first.";return}
  const c=ctr.ctx,day=c.day,name=c.e[0],i=ctr.cur;
  const w=document.getElementById("ctrW").value,rir=document.getElementById("ctrRir").value;
  const sel=document.getElementById("woDay");
  if(!sel.options.length)initWorkout();
  document.getElementById("woDate").value=today();
  sel.value=day;renderWorkoutForm();
  const idx=PLAN[day].exercises.findIndex(e=>e[0]===name);
  const put=(cls,v)=>{const el=document.querySelectorAll(`.${cls}[data-ex="${idx}"]`)[i];if(el)el.value=v};
  put("set-weight",w);put("set-reps",ctr.count);put("set-rir",rir);
  scheduleWorkoutAutosave();
  ctr.done[i]=ctr.count;
  startRest(ctrTarget().rest);
  const next=ctr.done.findIndex((v,k)=>v==null&&k>i);
  const nx=next>=0?next:ctr.done.length<ctrTarget().sets?ctr.done.length:i;
  ctr.cur=Math.min(nx,ctrTarget().sets-1);ctr.count=ctr.done[ctr.cur]??0;
  renderCounter();
  document.getElementById("ctrMsg").textContent=`Set ${i+1} saved: ${ctr.done[i]} ${ctr.timed?"sec":"reps"}${w?" @ "+w+" kg":""}`;
}

/* ---------- Page ---------- */
function lastForSlug(slug){
  const rows=state.workouts.filter(x=>exSlug(x.exercise)===slug).sort((a,b)=>String(b.date).localeCompare(String(a.date))||Number(a.set)-Number(b.set));
  if(!rows.length)return "";
  const d=rows[0].date,set=rows.filter(x=>x.date===d);
  return `<div class="card" style="margin-top:12px"><h3>Last session · ${esc(d)}</h3><div>${set.map(x=>`${x.weight!=null&&x.weight!==""?x.weight+" kg":"BW"} × ${x.reps??"—"}`).join(" · ")}</div></div>`;
}
function showExercise(slug){
  const ex=EXDB[slug];
  if(!ex){showTab("exercises");return}
  stopPlayer();stopTimedCounter();
  document.querySelectorAll("section").forEach(s=>s.classList.toggle("active",s.id==="exercise"));
  document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab==="exercises"));
  player.frames=ex.ids.length?demoFrames(slug):[];player.i=0;player.paused=false;player.slow=false;
  const media=player.frames.length?`<div id="player" class="player">${player.frames.map(f=>`<img crossorigin="anonymous" alt="${esc(ex.t)}" src="${f.src}" onerror="playerFail()">`).join("")}</div><div id="playerLabel" class="player-label"></div><div class="d-actions" style="margin-top:8px;justify-content:center"><button id="playBtn" class="btn secondary" onclick="togglePlay()">⏸ Pause</button><button id="speedBtn" class="btn secondary" onclick="toggleSpeed()">Speed: normal</button></div><div id="playerMsg" class="notice warning" style="display:none;margin-top:10px">Animation unavailable. Open the Exercises tab once while online and tap “Save demos for offline”.</div>`:`<div class="notice">No animation available for this exercise.</div>`;
  const uses=planUsage(slug);
  document.getElementById("exerciseView").innerHTML=`
    <button class="btn ghost" onclick="exitExercise()">← Back</button>
    <h1 style="margin:12px 0 6px">${esc(ex.t)}</h1>
    <div class="card">${media}${ex.a?`<div class="small muted" style="margin-top:10px">${esc(ex.a)}</div>`:""}</div>
    <div class="card" style="margin-top:12px"><h3>Muscles worked</h3><div class="muscle-wrap">${muscleMap(ex)}</div><div style="margin-top:8px"><b>Main:</b> ${esc(ex.p.join(", "))}${ex.x.length?`<br><span class="muted"><b>Helping:</b> ${esc(ex.x.join(", "))}</span>`:""}</div></div>
    <div class="card" style="margin-top:12px"><h3>Rep counter</h3><div id="counterBox"></div></div>
    ${uses.length?`<div class="card" style="margin-top:12px"><h3>In your plan</h3>${uses.map(u=>`<div style="margin-bottom:8px"><span class="pill">${u.day}</span> <b>${esc(u.e[0])}</b><div class="meta">${esc(u.e[1])} · ${u.e[2]} sets × ${u.e[3]}–${u.e[4]} · rest ${u.e[5]}s</div></div>`).join("")}</div>`:""}
    ${ex.s?`<div class="card" style="margin-top:12px"><h3>How to</h3><ol style="margin:0;padding-left:20px">${ex.s.map(t=>`<li style="margin-bottom:6px">${esc(t)}</li>`).join("")}</ol></div>`:""}
    ${lastForSlug(slug)}`;
  initCounter(slug);renderCounter();
  window.scrollTo(0,0);
  startPlayer();
}
function exitExercise(){showTab(lastTab||"exercises")}
function routeHash(){
  const m=location.hash.match(/^#ex-([a-z0-9-]+)$/);
  if(m)showExercise(m[1]);
  else if(document.getElementById("exercise").classList.contains("active"))showTab(lastTab||"exercises");
}
window.addEventListener("hashchange",routeHash);
routeHash();
