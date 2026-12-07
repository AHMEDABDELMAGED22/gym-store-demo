(function(){
const ar=n=>String(n).replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
function target(){const d=new Date();const t=new Date(d);t.setHours(21,0,0,0);const add=(5-t.getDay()+7)%7;t.setDate(t.getDate()+add);if(t<d)t.setDate(t.getDate()+7);return t}
const T=target();
function tick(){let s=Math.max(0,Math.floor((T-Date.now())/1000));const d=Math.floor(s/86400);s-=d*86400;const h=Math.floor(s/3600);s-=h*3600;const m=Math.floor(s/60);s-=m*60;
const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
set("d",ar(d));set("h",ar(String(h).padStart(2,"0")));set("m",ar(String(m).padStart(2,"0")));set("s",ar(String(s).padStart(2,"0")))}
tick();setInterval(tick,1000);
const wl=document.getElementById("wl"),name=document.getElementById("wlName"),inp=document.getElementById("wlIn");
let cur="";
function toast(m){let t=document.getElementById("dtoast");if(!t){t=document.createElement("div");t.id="dtoast";document.body.append(t)}t.textContent=m;t.className="on";clearTimeout(t._t);t._t=setTimeout(()=>t.className="",1800)}
document.addEventListener("click",e=>{
 const w=e.target.closest("[data-wait]");
 if(w){cur=w.dataset.wait;name.textContent=cur;wl.classList.add("on");document.body.style.overflow="hidden";setTimeout(()=>inp.focus(),200);return}
 if(e.target.closest("#wlClose")||e.target.id==="wl"){wl.classList.remove("on");document.body.style.overflow="";return}
 if(e.target.closest("#wlGo")){
   const v=inp.value.replace(/\D/g,"");
   if(v.length<10){inp.classList.add("bad");inp.focus();return}
   const L=JSON.parse(localStorage.waitlist||"[]");L.push({p:cur,phone:v,at:Date.now()});localStorage.waitlist=JSON.stringify(L);
   wl.classList.remove("on");document.body.style.overflow="";inp.value="";inp.classList.remove("bad");toast("سجلناك على "+cur+". هنكلمك قبل الدروب.")
 }
});
if(inp)inp.addEventListener("input",()=>inp.classList.remove("bad"));
})();
