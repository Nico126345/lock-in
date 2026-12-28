const plan=[
 {name:"Lunes",short:"L",tag:"FUERZA A",note:"Entrenamiento de fuerza suave. Haz los movimientos con control y descansa cuando lo necesites.",items:[["Sentadillas","2 × 8–10","Baja como si fueras a sentarte; mantén los pies apoyados y el movimiento cómodo."],["Flexiones en pared","2 × 8–10","Apoya las manos en una pared, flexiona los codos y empuja para volver."],["Puente de glúteos","2 × 10","Tumbado boca arriba, rodillas flexionadas; eleva la cadera suavemente."],["Bird-dog","2 × 6 por lado","A cuatro apoyos, extiende brazo y pierna contrarios sin girar la espalda."]]},
 {name:"Martes",short:"M",tag:"CARDIO + MOVILIDAD",note:"Actividad aeróbica cómoda. Elige caminar, bailar, bicicleta o algún deporte.",items:[["Actividad aeróbica","10–15 min","Mantén un ritmo en el que todavía puedas hablar. Puedes caminar, bailar o montar bicicleta."],["Movilidad suave","5 min","Mueve hombros, tobillos y cadera lentamente, sin forzar rangos."]]},
 {name:"Miércoles",short:"X",tag:"FUERZA B",note:"Segunda sesión de fuerza. Si un ejercicio es nuevo, hazlo despacio y cuida la técnica.",items:[["Zancadas hacia atrás","2 × 6 por pierna","Da un paso atrás y flexiona ambas rodillas solo hasta donde te resulte cómodo. Puedes sujetarte de una pared."],["Flexiones inclinadas","2 × 6–8","Apoya las manos en una superficie firme y estable, más alta que el suelo; acerca el pecho y empuja."],["Elevaciones de talones","2 × 10","De pie, sube los talones lentamente y baja con control."],["Dead bug","2 × 6 por lado","Boca arriba, mueve brazo y pierna contrarios manteniendo el abdomen estable."]]},
 {name:"Jueves",short:"J",tag:"RECUPERACIÓN",note:"Día ligero para moverte sin exigirte. Descansar también forma parte del progreso.",items:[["Paseo tranquilo","10–20 min","Camina a un ritmo relajado, si te apetece."],["Estiramientos suaves","3–5 min","Haz movimientos cómodos y sin rebotes. Detente si algo duele."]]},
 {name:"Viernes",short:"V",tag:"FUERZA A",note:"Repite la rutina A. No tienes que superar tus marcas; céntrate en hacerla con buena técnica.",items:[["Sentadillas","2 × 8–10","Baja como si fueras a sentarte; mantén los pies apoyados y el movimiento cómodo."],["Flexiones en pared","2 × 8–10","Apoya las manos en una pared, flexiona los codos y empuja para volver."],["Puente de glúteos","2 × 10","Tumbado boca arriba, rodillas flexionadas; eleva la cadera suavemente."],["Bird-dog","2 × 6 por lado","A cuatro apoyos, extiende brazo y pierna contrarios sin girar la espalda."]]},
 {name:"Sábado",short:"S",tag:"ACTIVIDAD LIBRE",note:"Elige algo que disfrutes: fútbol, bicicleta, bailar, caminar o jugar al aire libre.",items:[["Actividad que disfrutes","15–30 min","Ajusta el tiempo a cómo te sientas. La idea es disfrutar y moverte, no competir." ]]},
 {name:"Domingo",short:"D",tag:"DESCANSO",note:"Hoy no hay entrenamiento programado. Aprovecha para recuperar energía.",items:[["Descanso","—","Puedes descansar por completo. Si quieres, haz un paseo suave, pero no es obligatorio."]]}
];
const STORE="lockin-v1";
let state=JSON.parse(localStorage.getItem(STORE)||"{}");
let selected=new Date().getDay(); selected=selected===0?6:selected-1;
function weekKey(d=new Date()){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x.toISOString().slice(0,10)}
function current(){const key=weekKey();state[key]??={};return state[key]}
function save(){localStorage.setItem(STORE,JSON.stringify(state))}
function isDone(day){return !!current()[day]?.complete}
function count(day){return current()[day]?.checks?.filter(Boolean).length||0}
function renderWeek(){
 const grid=document.getElementById("weekGrid");grid.innerHTML="";
 plan.forEach((p,i)=>{const b=document.createElement("button");b.className="day-cell"+(selected===i?" selected":"")+(isDone(i)?" done":"");b.innerHTML=`<span class="day-letter">${p.short}</span>${p.name.slice(0,2)}<span class="day-dot"></span>`;b.setAttribute("aria-label",p.name);b.onclick=()=>{selected=i;render()};grid.appendChild(b)});
 const total=plan.filter((_,i)=>isDone(i)).length;const pct=Math.round(total/7*100);
 document.getElementById("progressText").textContent=pct+"%";document.getElementById("progressBar").style.width=pct+"%";document.getElementById("completedText").textContent=`${total} de 7 días completados`;document.getElementById("streakText").textContent=total===7?"SEMANA COMPLETA":total?"SIGUE ASÍ":"A TU RITMO";
 document.getElementById("weekLabel").textContent="SEMANA DEL "+new Date(weekKey()+"T12:00:00").toLocaleDateString("es-MX",{day:"numeric",month:"short"}).toUpperCase();
}
function renderDay(){
 const p=plan[selected],data=current()[selected]||{checks:[]};document.getElementById("dayEyebrow").textContent=`DÍA ${selected+1} · TU PLAN`;document.getElementById("dayTitle").textContent=p.name;document.getElementById("dayTag").textContent=p.tag;document.getElementById("dayNote").textContent=p.note;
 const list=document.getElementById("exerciseList");list.innerHTML="";
 p.items.forEach((item,i)=>{const checked=!!data.checks?.[i];const wrap=document.createElement("div");const card=document.createElement("div");card.className="exercise"+(checked?" done":"");const input=document.createElement("input");input.type="checkbox";input.className="check";input.checked=checked;input.setAttribute("aria-label","Marcar "+item[0]);input.onchange=()=>{const d=current();d[selected]??={checks:[]};d[selected].checks[i]=input.checked;d[selected].complete=d[selected].checks.filter(Boolean).length===p.items.length;save();render()};const main=document.createElement("div");main.className="exercise-main";main.innerHTML=`<div class="exercise-name">${item[0]}</div><div class="exercise-meta">${item[1]}</div>`;const info=document.createElement("button");info.className="info-button";info.textContent="i";info.setAttribute("aria-label","Ver instrucciones");const detail=document.createElement("div");detail.className="exercise-detail";detail.textContent=item[2];info.onclick=()=>detail.classList.toggle("open");card.append(input,main,info);wrap.append(card,detail);list.append(wrap)});
 const done=count(selected),all=p.items.length;document.getElementById("dayProgress").textContent=`${done} / ${all} completados`;const btn=document.getElementById("completeDayBtn");btn.disabled=isDone(selected);btn.textContent=isDone(selected)?"DÍA COMPLETADO ✓":"Completar día";
}
function render(){renderWeek();renderDay()}
document.getElementById("completeDayBtn").onclick=()=>{const d=current();d[selected]??={checks:[]};d[selected].checks=plan[selected].items.map(()=>true);d[selected].complete=true;save();render()};
document.getElementById("todayBtn").onclick=()=>{const d=new Date().getDay();selected=d===0?6:d-1;render();document.querySelector(".routine-section").scrollIntoView({behavior:"smooth"})};
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
