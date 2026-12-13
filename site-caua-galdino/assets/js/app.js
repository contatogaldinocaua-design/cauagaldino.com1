/* Site behavior: language, theme, filters, gallery and lightbox. Needs data.js loaded first. */
var LANG="en",lb=null,lbImg,lbCap,lbStage,lbList,lbI,lbPv,lbNx,fcur=["all",""],fb=[];
function T(k){return UI[LANG][k]}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function slug(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function hl(li,s){s.split(/\[\[(.+?)\]\]/).forEach(function(t,i){if(!t)return;if(i%2)li.appendChild(el("mark",null,t));else li.appendChild(document.createTextNode(t))});return li}
function cap(s){return LANG==="pt"?s.replace(/ of (\d+)$/," de $1"):s}
/* lightbox + gallery */
function lbShow(){var it=lbList[lbI];lbImg.src=it[1];lbImg.alt=it[2]||(T("alt")+cap(it[0]));lbCap.textContent=cap(it[0]);lbStage.classList.remove("zoom");lbStage.scrollTo(0,0);var sd=lbList.length>1?"":"none";lbPv.style.display=sd;lbNx.style.display=sd}
function lbStep(d){var n=lbList.length;lbI=(lbI+d+n)%n;lbShow()}
function lbClose(){lb.hidden=true;document.documentElement.style.overflow=""}
function lbBuild(){
lb=el("div","lb");lb.hidden=true;lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");
var top=el("div","lbtop"),box=el("div");lbCap=el("strong");box.appendChild(lbCap);box.appendChild(el("small",null,T("zoom")));
var x=el("button","lbx",T("close"));x.type="button";x.onclick=lbClose;top.appendChild(box);top.appendChild(x);
lbStage=el("div","stage");lbImg=el("img","lbimg");lbImg.onclick=function(){lbStage.classList.toggle("zoom")};lbStage.appendChild(lbImg);
lbPv=el("button","lbnav prev","‹");lbNx=el("button","lbnav next","›");lbPv.type=lbNx.type="button";lbPv.setAttribute("aria-label",T("prev"));lbNx.setAttribute("aria-label",T("next"));lbPv.onclick=function(){lbStep(-1)};lbNx.onclick=function(){lbStep(1)};
lb.appendChild(top);lb.appendChild(lbStage);lb.appendChild(lbPv);lb.appendChild(lbNx);
lbStage.onclick=function(e){if(e.target===lbStage)lbClose()};
document.body.appendChild(lb)}
function lbOpen(L,i){if(!lb)lbBuild();lbList=L;lbI=i;lbShow();lb.hidden=false;document.documentElement.style.overflow="hidden"}
addEventListener("keydown",function(e){if(!lb||lb.hidden)return;if(e.key==="Escape")lbClose();else if(e.key==="ArrowLeft")lbStep(-1);else if(e.key==="ArrowRight")lbStep(1)});
function carousel(L){
var w=el("div","car"),tr=el("div","track");
L.forEach(function(it,i){var b=el("button","slide");b.type="button";b.setAttribute("aria-label",T("enlarge")+cap(it[0]));
var im=el("img");im.loading="lazy";im.decoding="async";im.src=it[1];im.alt=T("alt")+cap(it[0]);b.appendChild(im);b.appendChild(el("span","cap",cap(it[0])+T("open")));
b.onclick=function(){lbOpen(L,i)};tr.appendChild(b)});
w.appendChild(tr);
if(L.length>1){var pv=el("button","nav prev","‹"),nx=el("button","nav next","›");pv.type=nx.type="button";pv.setAttribute("aria-label",T("prev"));nx.setAttribute("aria-label",T("next"));
pv.onclick=function(){tr.scrollBy({left:-tr.clientWidth,behavior:"smooth"})};nx.onclick=function(){tr.scrollBy({left:tr.clientWidth,behavior:"smooth"})};w.appendChild(pv);w.appendChild(nx)}
return w}
function gallery(k){var G=GAL[k],w=el("div","gal"),bar=el("div","tabs"),body=el("div"),btns=[];
w.appendChild(el("div","lbl",T("shotsBy")));bar.setAttribute("role","group");
function show(i){body.textContent="";body.appendChild(carousel(G[i][1]));btns.forEach(function(b,j){b.setAttribute("aria-pressed",String(i===j))})}
G.forEach(function(t,i){var b=el("button","tab"),d=el("i","dot");d.style.background=t[2];b.type="button";b.appendChild(d);b.appendChild(document.createTextNode(t[0]+" · "+t[1].length));b.onclick=function(){show(i)};btns.push(b);bar.appendChild(b)});
w.appendChild(bar);w.appendChild(body);show(0);return w}
/* roadmap */
var PCOL={"Meta Ads":"#1877f2","Google Ads":"#f2b705","TikTok Ads":"#fe2c55","Apple Ads":"#8e8e93"};
var CAT={"E-commerce":["ecom","general"],"E-commerce · Beauty":["ecom","beauty"],"DTC e-commerce · Beauty":["ecom","beauty"],"E-commerce · Home & décor":["ecom","home"],"E-commerce · Jewelry":["ecom","general"],"E-commerce · Handmade":["ecom","food"],"E-commerce · Food":["ecom","food"],"Product launch":["info","lanc"],"Courses & mentoring":["info","subs"],"Subscription":["info","subs"],"Event":["info","subs"],"B2B SaaS":["app",""],"B2C SaaS":["app",""],"Local business":["local",""],"Local business + e-commerce":["local",""]};
var TREE=[["all",{en:"All",pt:"Todos"},[]],
["ecom",{en:"E-commerce",pt:"E-commerce"},[["beauty",{en:"Beauty",pt:"Beleza"}],["home",{en:"Home & décor",pt:"Casa e decoração"}],["general",{en:"Jewelry & general",pt:"Joias e geral"}],["food",{en:"Food & artisan",pt:"Alimentos e artesanato"}]]],
["info",{en:"Info products",pt:"Infoprodutos"},[["subs",{en:"Subscriptions, mentoring & events",pt:"Assinaturas, mentorias e eventos"}],["lanc",{en:"Product launches",pt:"Lançamentos digitais"}]]],
["app",{en:"SaaS",pt:"SaaS"},[]],["local",{en:"Local businesses",pt:"Negócios locais"},[]]];
function renderRoad(){
var road=document.getElementById("road");
road.textContent="";
var yr=null,box=null;
P.forEach(function(p,i){
var q=LANG==="pt"?P_PT[i]:[p[1],p[2],p[5],p[10]||"",p[11]||[]];
if(yr!==p[0]){yr=p[0];var b=el("div","yb");b.id="y"+p[0];b.appendChild(el("h3","y",p[0]));box=el("div","ents");b.appendChild(box);road.appendChild(b);}
var n=el("article","entry"+(p[2]==="Milestone"?" m":"")+((p[8]||p[1]==="BoomBuy")?" bb":""));n.id="e-"+slug(p[1]);
var cc=CAT[p[2]]||["outro",""];n.dataset.cat=cc[0];n.dataset.sub=cc[1];
var c1=el("div","c1"),hd=el("div","eh"),nm=el("div","nm");nm.appendChild(el("h4",null,q[0]));
if(p[6]){var ig=/instagram\.com/.test(p[6]),l=el("a","ext",(ig?T("instagram"):T("website"))+" ↗");l.href=p[6];l.target="_blank";l.rel="noopener";l.setAttribute("aria-label",q[0]+(ig?T("on"):T("site"))+T("newtab"));nm.appendChild(l)}
hd.appendChild(nm);hd.appendChild(el("span","tag",q[1]));c1.appendChild(hd);
if(p[8])c1.appendChild(el("div","via",p[8]));
if(q[2])c1.appendChild(el("p","d",q[2]));
var ctxBtn=null,ik=IMGK[p[1]];if(ik){var cb=el("button","ctx"),ci=el("img"),cc2=ICAP[ik][LANG];cb.type="button";ci.loading="lazy";ci.decoding="async";ci.src=IMG[ik][LANG];ci.alt=cc2;cb.appendChild(ci);cb.appendChild(el("span",null,cc2+T("open")));cb.setAttribute("aria-label",T("enlarge")+cc2);cb.onclick=function(){lbOpen([[cc2,IMG[ik][LANG],cc2]],0)};ctxBtn=cb}
n.appendChild(c1);
if((p[9]&&p[9].length)||q[3]){var c2=el("div","c2"),mt=el("div","mt2");(p[9]||[]).forEach(function(s){var c=el("span","pl"),d=el("i","dot");d.style.background=PCOL[s]||"#888";c.appendChild(d);c.appendChild(document.createTextNode(s));mt.appendChild(c)});if(q[3])mt.appendChild(el("span","ten",q[3]));c2.appendChild(mt);n.appendChild(c2)}
if(q[4]&&q[4].length){var c3=el("div","c3"),ul=el("ul","bl");q[4].forEach(function(x){ul.appendChild(hl(el("li"),x))});c3.appendChild(ul);n.appendChild(c3)}
if(ctxBtn)c1.appendChild(ctxBtn);
box.appendChild(n)})}
function cnt(par,sub){var n=0;document.querySelectorAll(".entry").forEach(function(e){if(e.classList.contains("m"))return;if(par==="all"||(e.dataset.cat===par&&(!sub||e.dataset.sub===sub)))n++});return n}
function applyFilter(){
var ents=document.querySelectorAll(".entry"),flt2=document.getElementById("flt2");
ents.forEach(function(e){var ok=fcur[0]==="all"||(e.dataset.cat===fcur[0]&&(!fcur[1]||e.dataset.sub===fcur[1]));e.classList.toggle("hide",!ok)});
document.querySelectorAll(".yb").forEach(function(b){b.classList.toggle("hide",!b.querySelector(".entry:not(.hide)"))});
fb.forEach(function(b,j){b.setAttribute("aria-pressed",String(TREE[j][0]===fcur[0]))});
flt2.textContent="";
var t=TREE.filter(function(x){return x[0]===fcur[0]})[0];
flt2.classList.toggle("hide",!t||!t[2].length);
if(t&&t[2].length){flt2.appendChild(el("span",null,T("within")+t[1][LANG]+":"));
t[2].forEach(function(s){var b=el("button","tab",s[1][LANG]+" · "+cnt(fcur[0],s[0]));b.type="button";b.setAttribute("aria-pressed",String(fcur[1]===s[0]));b.onclick=function(){fcur=[fcur[0],fcur[1]===s[0]?"":s[0]];applyFilter()};flt2.appendChild(b)})}}
function buildFilter(){var flt=document.getElementById("flt");flt.textContent="";fb=[];flt.appendChild(el("span",null,T("filter")));
TREE.forEach(function(t){var b=el("button","tab",t[1][LANG]+" · "+cnt(t[0]));b.type="button";b.onclick=function(){fcur=[t[0],""];applyFilter()};fb.push(b);flt.appendChild(b)});applyFilter()}
function renderExp(){var tl=document.getElementById("tl");tl.textContent="";(LANG==="pt"?J_PT:J).forEach(function(j){var d=el("div","job"),l=el("div");l.appendChild(el("h3",null,j[0]));l.appendChild(el("div","meta",j[1]));var u=el("ul");j[2].forEach(function(x){u.appendChild(hl(el("li"),x))});d.appendChild(l);d.appendChild(u);tl.appendChild(d)})}
function renderSkills(){var dl=document.getElementById("sk");dl.textContent="";SK[LANG].forEach(function(r){var d=el("div"),dd=el("dd","tags");r[1].forEach(function(x){dd.appendChild(el("span",null,x))});d.appendChild(el("dt",null,r[0]));d.appendChild(dd);dl.appendChild(d)})}
function applyStatic(){document.querySelectorAll("[data-i]").forEach(function(e){if(e.dataset.en===undefined)e.dataset.en=e.innerHTML;e.innerHTML=LANG==="pt"?PTD[e.dataset.i]:e.dataset.en})}
/* theme + language */
var root=document.documentElement;
function setTheme(t){root.setAttribute("data-theme",t);document.getElementById("theme").setAttribute("aria-label",t==="dark"?T("themeL"):T("themeD"));try{localStorage.setItem("theme",t)}catch(e){}}
function setLang(l){
LANG=l;try{localStorage.setItem("lang",l)}catch(e){}
root.lang=l==="pt"?"pt-BR":"en";document.title=T("title");var md=document.querySelector('meta[name="description"]');if(md)md.content=T("desc");
document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.l===l))});
applyStatic();renderRoad();buildFilter();renderExp();renderSkills();
var sh=document.getElementById("shots");sh.textContent="";sh.appendChild(gallery("shots"));
if(lb){lb.remove();lb=null;root.style.overflow=""}
document.getElementById("cp").textContent=T("copy");["dl","dl2"].forEach(function(i){var x=document.getElementById(i);if(x){x.href=T("pdf");x.setAttribute("download",T("file"))}});
setTheme(root.getAttribute("data-theme")||"light")}
(function(){
var sv=null,sl=null;try{sv=localStorage.getItem("theme");sl=localStorage.getItem("lang")}catch(e){}
root.setAttribute("data-theme",sv||"light");
document.getElementById("theme").onclick=function(){setTheme(root.getAttribute("data-theme")==="dark"?"light":"dark")};
document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
setLang(sl==="pt"?"pt":"en");
/* current section in the top bar */
var links={};document.querySelectorAll(".top nav a").forEach(function(a){links[a.getAttribute("href").slice(1)]=a});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)Object.keys(links).forEach(function(k){links[k].classList.toggle("on",k===e.target.id)})})},{rootMargin:"-30% 0px -60% 0px"});
Object.keys(links).forEach(function(k){var s=document.getElementById(k);if(s)so.observe(s)});
/* copy email */
var cp=document.getElementById("cp");
cp.onclick=function(){var t="contatogaldinocaua@gmail.com";function m(x){cp.textContent=x;setTimeout(function(){cp.textContent=T("copy")},2000)}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){m(T("copied"))},function(){m(T("selcopy"))});else m(T("selcopy"))};
})();
