/* shared cart, product sheet, checkout, orders. Each look sets window.STORE before loading this. */
(function(){
const S=window.STORE,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>n.toLocaleString("ar-EG")+" ج.م";
const K="cart_"+S.key;let cart=JSON.parse(localStorage[K]||"[]"),flt="all",cur=null,sz=null;
const P=S.products,byId=id=>P.find(p=>p.id===id);
const img=p=>"../img/"+p.img;
function save(){localStorage[K]=JSON.stringify(cart);$$(".cnt").forEach(e=>{const n=cart.reduce((a,b)=>a+b.q,0);e.textContent=n;e.style.display=n?"":"none"})}
function toast(m){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";document.body.append(t)}t.textContent=m;t.className="on";clearTimeout(t._t);t._t=setTimeout(()=>t.className="",1700)}
function filters(){const f=$("#filters");if(!f)return;f.innerHTML=S.cats.map(([k,l])=>`<button class="chip ${flt===k?"on":""}" data-k="${k}">${l}</button>`).join("")}
function grid(){$("#grid").innerHTML=P.filter(p=>flt==="all"||p.c===flt).map(S.card).join("")}
function ensure(){if($("#ov"))return;document.body.insertAdjacentHTML("beforeend",`<div id="ov"></div><aside id="drawer"><div class="dh"><b>سلتك</b><button id="close" aria-label="إغلاق"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><div class="db" id="cartBody"></div><div class="df" id="cartFoot"></div></aside><div id="sheet"></div>`)}
function open(el){el.classList.add("on");$("#ov").classList.add("on");document.body.style.overflow="hidden"}
function closeAll(){["#sheet","#drawer"].forEach(s=>$(s).classList.remove("on"));$("#ov").classList.remove("on");document.body.style.overflow=""}
function product(id){cur=byId(id);sz=null;const p=cur;$("#sheet").innerHTML=`<button class="sx" id="close2" aria-label="إغلاق"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="sg"><img src="${img(p)}" alt="${p.n}"></div><div class="sb"><div class="sc">${p.cn||""}</div><h3>${p.n}</h3><div class="sp"><b>${fmt(p.p)}</b>${p.o?`<s>${fmt(p.o)}</s>`:""}</div><p class="sd">${p.d||S.desc}</p><div class="sl">المقاس</div><div class="sizes">${(p.sizes||["S","M","L","XL"]).map(s=>`<button class="sz" data-s="${s}">${s}</button>`).join("")}</div><button class="btn" id="pmAdd">أضف للسلة</button><div class="sn">${S.note}</div></div>`;open($("#sheet"))}
function total(){return cart.reduce((a,c)=>a+byId(c.id).p*c.q,0)}
function renderCart(){const b=$("#cartBody"),f=$("#cartFoot");if(!cart.length){b.innerHTML=`<div class="empty">السلة فاضية</div>`;f.innerHTML="";return}
const s=total(),sh=s>=2500?0:100;
b.innerHTML=cart.map((c,i)=>{const p=byId(c.id);return `<div class="ci"><img src="${img(p)}" alt=""><div class="in"><b>${p.n}</b><span>${c.s} · ${fmt(p.p)}</span><div class="qty"><button data-m="${i}">–</button><i>${c.q}</i><button data-pl="${i}">+</button></div></div></div>`}).join("");
f.innerHTML=`<div class="tr"><span>المجموع</span><span>${fmt(s)}</span></div><div class="tr"><span>الشحن</span><span>${sh?fmt(sh):"مجاني"}</span></div><div class="tr t"><span>الإجمالي</span><span>${fmt(s+sh)}</span></div><button class="btn" id="go">إتمام الطلب</button>`}
function checkout(){const s=total(),sh=s>=2500?0:100;closeAll();$("#sheet").innerHTML=`<button class="sx" id="close2"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="sb ck"><h3>إتمام الطلب</h3><div class="sp"><b>${fmt(s+sh)}</b></div><label class="field">الاسم بالكامل<input id="fn" autocomplete="name"></label><label class="field">رقم الموبايل<input id="fp" type="tel" inputmode="tel"></label><label class="field">المحافظة<select id="fc"><option>القاهرة</option><option>الجيزة</option><option>الإسكندرية</option><option>المنيا</option><option>أسيوط</option><option>الدقهلية</option></select></label><label class="field">العنوان<input id="fa"></label><div class="sl">طريقة الدفع</div><div class="pay"><div class="po on" data-pm="card"><svg class="pi" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>كارت (Paymob)</div><div class="po" data-pm="wallet"><svg class="pi" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>محفظة (فودافون كاش)</div><div class="po" data-pm="cod"><svg class="pi" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/></svg>الدفع عند الاستلام</div></div><button class="btn" id="place">تأكيد الطلب</button><div class="sn">ديمو: مفيش دفع حقيقي بيحصل.</div></div>`;open($("#sheet"))}
function done(){$("#sheet").innerHTML=`<button class="sx" id="close2"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="sb ck" style="text-align:center;padding-top:40px"><svg viewBox="0 0 24 24" style="width:64px;height:64px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;margin:auto"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-7"/></svg><h3>تم تسجيل الطلب</h3><p class="sd">الطلب ظهر في لوحة المالك دلوقتي، افتحها وشوفه.</p><a class="btn" href="../admin.html" style="margin-top:10px">لوحة المالك</a></div>`;open($("#sheet"))}
document.addEventListener("click",e=>{const g=s=>e.target.closest(s);let x;
if(x=g("[data-k]")){flt=x.dataset.k;filters();grid()}
else if(x=g("[data-f]")){flt=x.dataset.f;filters();grid()}
else if(x=g("[data-o]")){product(+x.dataset.o)}
else if(x=g(".sz")){sz=x.dataset.s;$$(".sz").forEach(b=>b.classList.toggle("on",b===x))}
else if(g("#pmAdd")){if(!sz)return toast("اختار المقاس الأول");const f=cart.find(c=>c.id===cur.id&&c.s===sz);f?f.q++:cart.push({id:cur.id,s:sz,q:1});save();closeAll();toast("اتضافت للسلة")}
else if(g(".cartBtn")){renderCart();open($("#drawer"))}
else if(g("#close")||g("#close2")||g("#ov")){closeAll()}
else if(x=g("[data-m]")){const i=+x.dataset.m;if(--cart[i].q<=0)cart.splice(i,1);save();renderCart()}
else if(x=g("[data-pl]")){cart[+x.dataset.pl].q++;save();renderCart()}
else if(g("#go")){checkout()}
else if(x=g("[data-pm]")){$$(".po").forEach(b=>b.classList.toggle("on",b===x))}
else if(g("#place")){const s=total(),o=JSON.parse(localStorage.ko||"[]");o.unshift({id:1042+o.length,n:$("#fn").value||"عميل تجريبي",c:$("#fc").value,t:s+(s>=2500?0:100),pay:$(".po.on").dataset.pm,st:"new",at:Date.now(),items:cart.map(c=>byId(c.id).n+" "+c.s+" ×"+c.q)});localStorage.ko=JSON.stringify(o);cart=[];save();done()}
});
ensure();save();filters();grid();
})();
