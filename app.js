const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=irisLoad();
/* perf: foto da capa vem em hero.js; o resto (fotos.js) carrega após o primeiro paint e troca os placeholders */
const PH="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const pend=v=>typeof v==="string"&&v.startsWith("assets/");
const srcA=v=>pend(v)?'src="'+PH+'" data-asset="'+esc(v)+'"':'src="'+esc(v)+'"';
const setImg=(el,v)=>{if(pend(v)){el.dataset.asset=v;el.src=PH;}else{delete el.dataset.asset;el.src=v;}};
const waNum=()=>String(D.whatsapp||"").replace(/\D/g,"");
const waLink=t=>"https://wa.me/"+waNum()+"?text="+encodeURIComponent(t);
document.title=D.brand+" — "+D.tag;
const rich=s=>esc(s).replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/\n/g,"<br>");
$("#cta1").textContent=D.cta1;$("#cta1").href=D.cta1Link||"#pacotes";$("#cta2").textContent=D.cta2;$("#cta2").href=D.cta2Link||"#marcar";$("#waLink").textContent=D.waBtn;
$("#titCasamentos").innerHTML=rich(D.titCasamentos);$("#titDetalhes").textContent=D.titDetalhes;$("#titPacotes").innerHTML=rich(D.titPacotes);$("#titMarcar").innerHTML=rich(D.titMarcar);$("#footNote").textContent=D.footNote;
$("#brandName").textContent=D.brand;$("#masthead").textContent=D.brand;$("#footMast").textContent=D.brand;$("#signature").textContent="— "+D.brand;
if(D.logo)$("#logoBox").innerHTML='<img src="'+esc(D.logo)+'" alt="">';
$("#manifesto").innerHTML=esc(D.manifesto).replace(/\*([^*]+)\*/g,"<em>$1</em>");
$("#stats").innerHTML=D.stats.map(s=>"<div><b>"+esc(s[0])+"</b><span>"+esc(s[1])+"</span></div>").join("");
$("#aboutTitle").textContent=D.aboutTitle;$("#aboutText").textContent=D.aboutText;setImg($("#aboutImg"),D.aboutPhoto);
$("#packsNote").textContent="Taxa de deslocação: "+fmtMT(D.taxa)+", somada no orçamento. 40% guardam a data.";
$("#footContact").innerHTML=esc(D.tag)+"<br>"+esc(D.address)+" · "+esc(D.city)+"<br>"+esc(D.hours)+"<br>"+esc(D.email)+" · "+esc(D.phone)+" · WhatsApp "+esc(String(D.whatsapp).replace(/^258/,""));
$("#imContact").innerHTML=esc(D.email)+"<br>WhatsApp "+esc(String(D.whatsapp).replace(/^258/,""));
setImg($("#imPhoto"),(D.gallery[1]||D.gallery[0]||{}).img||D.aboutPhoto);
$("#photoStrip").innerHTML=Array(2).fill(D.gallery.slice(0,8).map(g=>'<img '+srcA(g.img)+' alt="">').join("")).join("");
/* capa rotativa */
let ci=0;const photos=D.heroPhotos.filter(Boolean);
$("#coverImgs").innerHTML=(D.heroVideo?'<video src="'+esc(D.heroVideo)+'" autoplay muted loop playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>':"")+photos.map((p,i)=>'<img '+srcA(p)+' alt="Casal no dia do casamento" class="'+(i===0?"on":"")+'">').join("");
function coverGo(n){const imgs=$$("#coverImgs img");if(imgs.some(im=>im.dataset.asset)&&imgs[(n+photos.length)%photos.length]&&imgs[(n+photos.length)%photos.length].dataset.asset)return;ci=(n+photos.length)%photos.length;
 $$("#coverImgs img").forEach((im,i)=>im.classList.toggle("on",i===ci));}
let coverTimer=setInterval(()=>coverGo(ci+1),4200);
let tx=0;const cover=$(".cover");
cover.addEventListener("touchstart",e=>tx=e.touches[0].clientX,{passive:true});
cover.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>46)coverGo(ci+(dx<0?1:-1));},{passive:true});
/* índice */
const MENU=[["Capa","#inicio","a fotografia"],["Casamentos","#casamentos","histórias reais"],["Detalhes","#detalhes","alianças & ramo"],["O fotógrafo","#sobre","por trás da câmara"],["Pacotes","#pacotes","preços claros"],["Marcação","#marcar","guardar a data"],["Conversa","#conversa","dúvidas & chat"]];
$("#imList").innerHTML=MENU.map((m,i)=>'<li><a class="im-item" href="'+m[1]+'" style="transition-delay:'+(i*55)+'ms"><small>'+String(i+1).padStart(2,"0")+'</small><b>'+m[0]+'</b><span>'+m[2]+'</span></a></li>').join("");
const menu=$("#indexMenu");
$("#menuBtn").onclick=()=>{menu.classList.add("open");menu.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";};
const closeMenu=()=>{menu.classList.remove("open");menu.setAttribute("aria-hidden","true");document.body.style.overflow="";};
$("#menuClose").onclick=closeMenu;$$(".im-item").forEach(a=>a.onclick=closeMenu);
/* galeria spreads */
const cats=["Todos",...new Set([...(D.categorias||[]),...D.gallery.map(g=>g.cat)])];
let curCat="Todos",curList=D.gallery;
$("#filters").innerHTML=cats.map(c=>'<button data-c="'+esc(c)+'" class="'+(c==="Todos"?"on":"")+'">'+esc(c)+"</button>").join("");
const widths=["w-full","w-inset","w-left","w-wide","w-inset","w-full","w-left","w-inset"];
function renderSpreads(){
 curList=curCat==="Todos"?D.gallery:D.gallery.filter(g=>g.cat===curCat);
 $("#spreads").innerHTML=curList.map((g,i)=>'<figure class="spread '+widths[i%widths.length]+'" data-i="'+i+'"><div class="ph"><img loading="lazy" '+srcA(g.img)+' alt="'+esc(g.cap)+'"></div><figcaption><b>'+esc(g.cap)+'</b><span>'+esc(g.cat)+" · "+String(i+1).padStart(2,"0")+"</span></figcaption></figure>").join("");
 $$(".spread").forEach(el=>{io.observe(el);el.onclick=()=>openLB(curList,+el.dataset.i);
  const im=el.querySelector("img"),fit=()=>{if(!im.naturalWidth)return;const r=im.naturalWidth/im.naturalHeight;
   if(r>1.15){el.classList.remove("w-full","w-inset","w-left");el.classList.add("w-wide");}
   else if(r<0.9&&el.classList.contains("w-wide")){el.classList.remove("w-wide");el.classList.add("w-full");}};
  if(im.complete)fit();else im.addEventListener("load",fit);});
}
$$("#filters button").forEach(b=>b.onclick=()=>{curCat=b.dataset.c;$$("#filters button").forEach(x=>x.classList.toggle("on",x===b));renderSpreads();});
/* detalhes strip */
const det=D.gallery.filter(g=>g.cat==="Detalhes").concat(D.gallery.filter(g=>g.cat==="Noiva")).slice(0,7);
$("#detailsStrip").innerHTML=det.map((g,i)=>'<figure data-i="'+i+'"><img loading="lazy" '+srcA(g.img)+' alt="'+esc(g.cap)+'"><figcaption>'+esc(g.cap)+"</figcaption></figure>").join("");
$$("#detailsStrip figure").forEach(el=>el.onclick=()=>openLB(det,+el.dataset.i));
/* lightbox */
if(D.gallery[0])setImg($("#lbImg"),D.gallery[0].img);
let lbList=[],lbI=0;
function openLB(list,i){lbList=list;lbI=i;showLB();$("#lightbox").classList.add("open");document.body.style.overflow="hidden";}
function showLB(){const g=lbList[lbI];setImg($("#lbImg"),g.img);$("#lbCap").textContent=g.cap;$("#lbNo").textContent=(lbI+1)+" / "+lbList.length+" · "+g.cat;}
$("#lbClose").onclick=()=>{$("#lightbox").classList.remove("open");document.body.style.overflow="";};
$("#lbPrev").onclick=()=>{lbI=(lbI-1+lbList.length)%lbList.length;showLB();};
$("#lbNext").onclick=()=>{lbI=(lbI+1)%lbList.length;showLB();};
/* pacotes */
$("#packList").innerHTML=D.packages.map((p,i)=>'<article class="pack'+(i===1?" open":"")+'" data-id="'+p.id+'"><div class="pack-head"><span class="pack-no">'+String(i+1).padStart(2,"0")+'</span><h3>'+esc(p.name)+'</h3><span class="pack-price">'+fmtMT(p.price).replace(" MT","")+' <small>MT</small></span></div><p class="pack-desc">'+esc(p.desc)+(p.cat?' · '+esc(p.cat):'')+'</p><div class="pack-body"><div>'+(p.img?'<img loading="lazy" '+srcA(p.img)+' alt="'+esc(p.name)+'">':"")+"<ul>"+p.items.map(x=>"<li>"+esc(x)+"</li>").join("")+'</ul><a class="choose" href="#marcar" data-pack="'+p.id+'">Escolher '+esc(p.name)+" →</a></div></div></article>").join("");
$$(".pack").forEach(el=>el.addEventListener("click",e=>{if(e.target.closest(".choose"))return;const was=el.classList.contains("open");$$(".pack").forEach(x=>x.classList.remove("open"));if(!was)el.classList.add("open");}));
$("#packSelect").innerHTML=D.packages.map(p=>'<option value="'+p.id+'">'+esc(p.name)+" — "+fmtMT(p.price)+"</option>").join("");
$$(".choose").forEach(a=>a.onclick=()=>{$("#packSelect").value=a.dataset.pack;updateTotal();});
/* depoimentos */
let qi=0;
function showQ(){$("#quoteBox").innerHTML="“"+esc(D.testimonials[qi].text)+"”"+'<p class="quote-who">'+esc(D.testimonials[qi].who)+"</p>";$("#qNo").textContent=(qi+1)+" / "+D.testimonials.length;}
$("#qPrev").onclick=()=>{qi=(qi-1+D.testimonials.length)%D.testimonials.length;showQ();};
$("#qNext").onclick=()=>{qi=(qi+1)%D.testimonials.length;showQ();};
showQ();setInterval(()=>{qi=(qi+1)%D.testimonials.length;showQ();},6000);
/* marcação */
const form=$("#bookForm");form.date.min=new Date().toISOString().slice(0,10);
function selPack(){return D.packages.find(p=>p.id===$("#packSelect").value)||D.packages[0];}
function updateTotal(){const p=selPack();$("#bookTotal").innerHTML="Total estimado: "+fmtMT(p.price+ +D.taxa)+"<small>"+esc(p.name)+" "+fmtMT(p.price)+" + deslocação "+fmtMT(D.taxa)+" · 40% guardam a data ("+fmtMT(Math.round((p.price+ +D.taxa)*.4))+")</small>";
 $("#waLink").href=waLink("Olá "+D.brand+"! Queremos orçamento do pacote "+p.name+" ("+fmtMT(p.price+ +D.taxa)+" com deslocação) para o nosso casamento.");}
$("#packSelect").onchange=updateTotal;updateTotal();
form.date.onchange=()=>{const taken=irisList("bookings").some(b=>b.date===form.date.value&&b.status!=="Cancelada");
 $("#bookWarn").textContent=taken?"Atenção: já há uma marcação nesta data. Enviem na mesma — confirmo disponibilidade no WhatsApp.":"";};
form.onsubmit=e=>{e.preventDefault();const p=selPack();
 if(form.date.value<new Date().toISOString().slice(0,10)){$("#bookWarn").textContent="Essa data já passou — escolham uma data futura.";return;}
 if(form.phone.value.replace(/\D/g,"").length<9){$("#bookWarn").textContent="Confirmem o número de WhatsApp (9 dígitos).";return;}
 $("#bookWarn").textContent="";
 const b={id:Date.now(),names:form.names.value.trim(),date:form.date.value,pack:p.name,place:form.place.value.trim(),phone:form.phone.value.trim(),msg:form.msg.value.trim(),total:p.price+ +D.taxa,status:"Nova",at:new Date().toISOString()};
 const list=irisList("bookings");list.unshift(b);irisSetList("bookings",list);
 const clients=irisList("clients");if(!clients.some(c=>c.phone===b.phone)){clients.unshift({id:Date.now(),name:b.names,phone:b.phone,note:"Casamento "+b.date+" · "+b.pack});irisSetList("clients",clients);}
 $("#bookOk").textContent="Recebido, "+b.names.split("&")[0].trim()+"! Guardei o vosso pedido — respondo hoje no WhatsApp.";
 $("#waLink").href=waLink("Olá "+D.brand+"! Somos "+b.names+". Casamento a "+b.date+", pacote "+b.pack+", total estimado "+fmtMT(b.total)+". "+b.msg);
 form.reset();$("#packSelect").value=p.id;updateTotal();};
/* chat */
let chat=irisList("chat");
if(!chat.length)chat=[{from:"them",text:"Olá! Sou o fotógrafo da "+D.brand+". Perguntem preços, datas ou pacotes — respondo já."}];
function renderChat(){$("#chatMsgs").innerHTML=chat.map(m=>'<div class="msg '+m.from+'">'+esc(m.text)+"</div>").join("");$("#chatMsgs").scrollTop=1e6;}
renderChat();
function botReply(q){q=q.toLowerCase();
 if(/preç|preco|quanto|custa|pacote/.test(q))return "Os pacotes: "+D.packages.map(p=>p.name+" "+fmtMT(p.price)).join(" · ")+". Com deslocação de "+fmtMT(D.taxa)+". Querem que guarde uma data?";
 if(/data|dispon|agenda|sábado|sabado/.test(q))return "Digam-me a data do casamento e confirmo já. Sábados esgotam depressa — podem também marcar no formulário acima.";
 if(/entrega|quando|prazo|fotos/.test(q))return "Entrego a galeria editada em até 14 dias, com prévia de 20 fotos em 48 horas.";
 if(/pagar|prest|mpesa|m-pesa/.test(q))return "40% guardam a data e o resto até à semana do casamento. Falamos dos detalhes no WhatsApp.";
 return "Obrigado! Para resposta rápida, falem comigo no WhatsApp "+String(D.whatsapp).replace(/^258/,"")+" — ou deixem a data e o pacote aqui.";}
$("#chatForm").onsubmit=e=>{e.preventDefault();const v=$("#chatInput").value.trim();if(!v)return;
 chat.push({from:"me",text:v});$("#chatInput").value="";renderChat();irisSetList("chat",chat);
 setTimeout(()=>{chat.push({from:"them",text:botReply(v)});renderChat();irisSetList("chat",chat);},650);};
/* faq */
$("#faqList").innerHTML=D.faqs.map(f=>'<div class="faq"><button>'+esc(f.q)+"<span>+</span></button><p>"+esc(f.a)+"</p></div>").join("");
$$(".faq button").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("open"));
addEventListener("keydown",e=>{if(e.key==="Escape"){closeMenu();$("#lightbox").classList.remove("open");document.body.style.overflow="";}
 if($("#lightbox").classList.contains("open")){if(e.key==="ArrowRight")$("#lbNext").click();if(e.key==="ArrowLeft")$("#lbPrev").click();}});
/* scroll/reveal */
addEventListener("scroll",()=>$("#topbar").classList.toggle("scrolled",scrollY>innerHeight*.82),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");}),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));
renderSpreads();

/* perf: resto das fotos após o primeiro paint; resolve D e troca placeholders pela mesma foto exacta */
(function(){if(!$$("img[data-asset]").length&&!pend(D.aboutPhoto))return;
 const go=()=>{const s=document.createElement("script");s.src="fotos.js";
  s.onload=()=>{const F=window.IRIS_FOTOS||{};
   (function walk(o){if(Array.isArray(o))o.forEach((v,i)=>{if(pend(v)&&F[v.slice(7)])o[i]=F[v.slice(7)];else walk(v);});
    else if(o&&typeof o==="object")Object.keys(o).forEach(k=>{const v=o[k];if(pend(v)&&F[v.slice(7)])o[k]=F[v.slice(7)];else walk(v);});})(D);
   $$("img[data-asset]").forEach(im=>{const f=F[im.dataset.asset.slice(7)];if(f){im.src=f;delete im.dataset.asset;}});};
  document.body.appendChild(s);};
 requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(go,30)));})();
