(function(){const p=location.pathname;let base=p.replace(/(rhythm|forge|pulse|spec|drop)\/(index\.html)?$/,"");base=base.replace(/[^\/]*$/,"");
const L=[["rhythm/","ريتم","/rhythm/"],["forge/","فورج","/forge/"],["pulse/","نبض","/pulse/"],["spec/","سبيك","/spec/"],["drop/","دروب","/drop/"],["references.html","مراجع","references"],["admin.html","لوحة المالك","admin"]];
const b=document.createElement("div");b.id="sw";
b.innerHTML=`<a href="${base}" class="sw0">الأشكال</a>`+L.map(([u,n,k])=>`<a href="${base+u}" class="${p.includes(k)?"on":""}">${n}</a>`).join("");
document.body.prepend(b);
const st=document.createElement("style");st.textContent="#sw{position:sticky;top:0;z-index:200;display:flex;gap:6px;overflow-x:auto;padding:6px 10px;background:#111;font:600 12px Cairo,system-ui,sans-serif;direction:rtl;scrollbar-width:none}#sw::-webkit-scrollbar{display:none}#sw a{color:#bbb;padding:5px 12px;border-radius:14px;white-space:nowrap;border:1px solid #333}#sw a.on{background:#fff;color:#111;border-color:#fff}#sw .sw0{color:#fff;border:0;padding-inline-end:4px}";
document.head.append(st)})();
