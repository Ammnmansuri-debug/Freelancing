const CATS=[["Web Development","💻"],["UI/UX Design","🎨"],["Graphic Design","🖌️"],["Digital Marketing","📣"],["Content Writing","✍️"],["Video Editing","🎬"]];
const FL=[
{n:"Sarah Chen",r:"UI/UX Designer",c:"UI/UX Design",s:4.9,k:["Figma","Web Design"],p:85,col:"#4f46e5",b:"Product designer with 8 years of experience in SaaS and mobile apps."},
{n:"Marcus Johnson",r:"Full-stack Developer",c:"Web Development",s:4.8,k:["React","Node.js"],p:95,col:"#0891b2",b:"Builds fast, accessible web apps from prototype to launch."},
{n:"Emily Park",r:"Brand & Graphic Designer",c:"Graphic Design",s:4.9,k:["Logo Design","Branding"],p:65,col:"#db2777",b:"Creates memorable brand identities for startups and small businesses."},
{n:"Alex Morgan",r:"Digital Marketing Expert",c:"Digital Marketing",s:4.7,k:["SEO","Marketing"],p:75,col:"#d97706",b:"Grows traffic and leads with data-driven SEO and paid campaigns."},
{n:"Priya Shah",r:"Content Writer",c:"Content Writing",s:4.8,k:["Blogs","Copywriting"],p:45,col:"#059669",b:"Writes clear, engaging copy for websites, blogs and newsletters."},
{n:"Liam Carter",r:"Video Editor",c:"Video Editing",s:4.9,k:["Premiere","Motion"],p:70,col:"#7c3aed",b:"Edits promo videos, reels and YouTube content with a sharp eye for pacing."}];
const PJ=[
{t:"Design a better banking experience",o:"Nova",tag:"UI/UX Design",b:"$2,300 – $4,000",d:"14 days",x:"Redesign the mobile app onboarding and dashboard."},
{t:"Build an e-commerce website",o:"Arc Studio",tag:"Web Development",b:"$3,000 – $5,000",d:"30 days",x:"Responsive online store with checkout and admin."},
{t:"Create an identity that stands out",o:"Bloom",tag:"Graphic Design",b:"$1,200 – $2,000",d:"10 days",x:"Logo, colors and a basic brand guide for a new café."},
{t:"Launch a product video",o:"Pixel Co",tag:"Video Editing",b:"$800 – $1,500",d:"7 days",x:"Edit a 60-second promo from supplied footage."},
{t:"Write 10 SEO blog posts",o:"Greenly",tag:"Content Writing",b:"$600 – $1,000",d:"21 days",x:"Research-based articles of around 1,200 words each."},
{t:"Grow our newsletter",o:"Fable",tag:"Digital Marketing",b:"$1,500 – $2,500",d:"30 days",x:"Plan and run a campaign to double subscribers."}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let cat="",term="",showAllFl=false,showAllPj=false;
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2600)}
function openD(id){$$("dialog[open]").forEach(d=>d.close());$("#"+id).showModal()}
function go(id){document.getElementById(id).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
function renderCats(){ $("#cats").innerHTML=CATS.map(([n,i])=>`<button class="cat ${cat===n?"on":""}" data-cat="${n}"><b>${i}</b><span><strong>${n}</strong><small>${FL.filter(f=>f.c===n).length} experts</small></span></button>`).join("")}
function renderFl(){
  const t=term.toLowerCase();
  let l=FL.filter(f=>(!cat||f.c===cat)&&(!t||[f.n,f.r,f.c,...f.k].join(" ").toLowerCase().includes(t)));
  const lim=(cat||t||showAllFl)?l.length:4; 
  $("#flSub").textContent=cat||t?`${l.length} result${l.length===1?"":"s"} for ${[cat,t&&`“${term}”`].filter(Boolean).join(" · ")}`:"Start with trusted professionals who care about your success.";
  $("#fl").innerHTML=l.slice(0,lim).map(f=>`<div class="card fl"><div class="top"><div class="av" style="background:${f.col}">${f.n.split(" ").map(x=>x[0]).join("")}</div><div><b>${f.n}</b><div style="color:var(--mute);font-size:13px">${f.r}</div></div></div>
  <div style="font-size:13px">★ <b>${f.s}</b> · Available now</div><div class="tags">${f.k.map(k=>`<span class="tag">${k}</span>`).join("")}</div>
  <div class="rate">$${f.p}<small>/hr</small></div><button class="btn sm" data-prof="${f.n}">View Profile</button></div>`).join("")||`<div class="empty">No freelancers match yet. <button class="link" id="clear">Clear filters</button></div>`;
  $("#allFl").textContent=showAllFl?"Show fewer":"View all freelancers";
}
function renderPj(){
  const l=showAllPj?PJ:PJ.slice(0,3);
  $("#pj").innerHTML=l.map((p,i)=>`<div class="card proj"><div class="tags"><span class="tag">${p.tag}</span></div><h3 style="margin:12px 0 6px;font-size:18px">${p.t}</h3><p style="color:var(--mute);font-size:14px;margin:0">${p.o}</p>
  <div class="meta"><span><b style="color:var(--ink)">${p.b}</b><br>Budget</span><span style="text-align:right"><b style="color:var(--ink)">${p.d}</b><br>Deadline</span></div>
  <button class="btn ghost sm" style="margin-top:14px;width:100%" data-proj="${PJ.indexOf(p)}">View Project</button></div>`).join("");
  $("#moreProj").textContent=showAllPj?"Show fewer":"Browse all projects";
}
function applySearch(v){term=v.trim();cat="";renderCats();renderFl();go("freelancers")}
document.addEventListener("click",e=>{
  const t=e.target.closest("button,a");if(!t)return;
  if(t.dataset.open){e.preventDefault();openD(t.dataset.open);return}
  if(t.dataset.toast){e.preventDefault();toast(t.dataset.toast);return}
  if(t.hasAttribute("data-close")){t.closest("dialog").close();return}
  if(t.dataset.cat){cat=cat===t.dataset.cat?"":t.dataset.cat;term="";$("#q").value="";renderCats();renderFl();if(cat)go("freelancers");return}
  if(t.dataset.q){$("#q").value=t.dataset.q;applySearch(t.dataset.q);return}
  if(t.dataset.prof){const f=FL.find(x=>x.n===t.dataset.prof);
    $("#infoBody").innerHTML=`<div class="fl"><div class="top"><div class="av" style="background:${f.col}">${f.n.split(" ").map(x=>x[0]).join("")}</div><div><h3>${f.n}</h3><div style="color:var(--mute)">${f.r}</div></div></div><p>${f.b}</p><div class="tags">${f.k.map(k=>`<span class="tag">${k}</span>`).join("")}</div><div class="rate">$${f.p}<small>/hr · ★ ${f.s}</small></div><button class="btn" data-hire="${f.n}">Hire ${f.n.split(" ")[0]}</button></div>`;openD("info");return}
  if(t.dataset.hire){$("#info").close();toast(`Request sent to ${t.dataset.hire}`);return}
  if(t.dataset.proj){const p=PJ[+t.dataset.proj];
    $("#infoBody").innerHTML=`<div class="fl"><span class="tag" style="align-self:start">${p.tag}</span><h3>${p.t}</h3><p style="color:var(--mute);margin:0">Posted by ${p.o}</p><p>${p.x}</p><div><b>${p.b}</b> · ${p.d}</div><button class="btn" data-apply="1">Apply to Project</button></div>`;openD("info");return}
  if(t.dataset.apply){$("#info").close();toast("Application sent");return}
  if(t.id==="allCats"){cat="";term="";renderCats();renderFl();go("freelancers");return}
  if(t.id==="allFl"){showAllFl=!showAllFl;renderFl();return}
  if(t.id==="moreProj"){showAllPj=!showAllPj;renderPj();return}
  if(t.id==="clear"){cat="";term="";$("#q").value="";renderCats();renderFl();return}
  if(t.id==="burger"){const o=$("#links").classList.toggle("open");t.setAttribute("aria-expanded",o)}
  if(t.closest("#links")||t.closest(".fg")){$("#links").classList.remove("open")}
});
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();applySearch($("#q").value)});
$$("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
$$("form[data-form]").forEach(f=>f.addEventListener("submit",e=>{
  e.preventDefault();const [a,b,c]=f.querySelectorAll("input"),err=f.querySelector(".err"),signup=f.dataset.form==="signup";
  const em=signup?b:a,pw=signup?c:b;
  if(signup&&!a.value.trim())return err.textContent="Enter your full name.";
  if(!/^\S+@\S+\.\S+$/.test(em.value))return err.textContent="Enter a valid email address.";
  if(pw.value.length<8)return err.textContent="Password must be at least 8 characters.";
  err.textContent="";f.reset();f.closest("dialog").close();
  toast(signup?"Account created. Welcome to FreelanceHub!":"Logged in successfully");
}));
const secs=["home","freelancers","projects","categories","about"];
addEventListener("scroll",()=>{let cur="home";secs.forEach(s=>{if(document.getElementById(s).getBoundingClientRect().top<140)cur=s});
 $$("#links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+cur))},{passive:true});
renderCats();renderFl();renderPj();
