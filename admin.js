const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let D=irisLoad();$("#aBrand").textContent=D.brand;
const TABS=["Marca & Capa","Galeria","Pacotes","Textos","Marcações","Clientes","Chat","Definições"];
let tab=TABS[0];
$("#tabs").innerHTML=TABS.map(t=>'<button data-t="'+t+'" class="'+(t===tab?"on":"")+'">'+t+"</button>").join("");
$$("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.t;$$("#tabs button").forEach(x=>x.classList.toggle("on",x===b));render();});
function fileToData(input,cb){const f=input.files[0];if(!f)return;
 if(f.type==="image/png"||f.type==="image/svg+xml"){const r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(f);return;}
 const img=new Image();img.onload=()=>{const k=Math.min(1,1200/Math.max(img.width,img.height));
  const c=document.createElement("canvas");c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.85));};
 img.onerror=()=>alert("Não consegui ler essa imagem.");img.src=URL.createObjectURL(f);}
const fld=(label,id,val,type)=>'<label>'+label+'<input id="'+id+'" type="'+(type||"text")+'" value="'+esc(val)+'"></label>';
const area=(label,id,val)=>'<label>'+label+'<textarea id="'+id+'" rows="4">'+esc(val)+"</textarea></label>";
function save(msg){irisSave(D);const o=$("#ok");if(o)o.textContent=msg||"Guardado. Já está no site.";}
function render(){
 const m=$("#main");
 if(tab==="Marca & Capa"){m.innerHTML=
  '<div class="a-card"><h3>Marca & contactos</h3><div class="a-grid">'
  +fld("Nome da marca","f_brand",D.brand)+fld("Frase da marca","f_tag",D.tag)
  +fld("WhatsApp (com 258)","f_wa",D.whatsapp)+fld("Email","f_email",D.email)
  +fld("Taxa de deslocação (MT)","f_taxa",D.taxa,"number")+fld("Telefone","f_phone",D.phone)+fld("Morada","f_address",D.address)+fld("Cidade","f_city",D.city)+fld("Horário","f_hours",D.hours)+fld("Botão 1 do hero","f_cta1",D.cta1)+fld("Link do botão 1","f_cta1Link",D.cta1Link)+fld("Botão 2 do hero","f_cta2",D.cta2)+fld("Link do botão 2","f_cta2Link",D.cta2Link)+fld("Texto do botão WhatsApp","f_waBtn",D.waBtn)
  +'<label>Logo (ficheiro)<input type="file" id="f_logo" accept="image/*"></label><label>Vídeo do hero (ficheiro, leve)<input type="file" id="f_hvideo" accept="video/*"></label>'
  +(D.logo?'<img class="a-thumb" src="'+esc(D.logo)+'" alt="Logo">':"")
  +'</div></div>'
  +'<div class="a-card"><h3>Capa (hero)</h3><div class="a-grid">'
  +D.heroPhotos.map((p,i)=>'<label>Foto da capa '+(i+1)+' (ficheiro)<input type="file" accept="image/*" data-hero="'+i+'"></label><img class="a-thumb" src="'+esc(p)+'" alt="">').join("")
  +'</div><div class="a-row"><button class="a-btn ghost" id="heroAdd">+ Foto da capa</button>'
  +(D.heroPhotos.length>1?'<button class="a-btn ghost" id="heroDel">− Última foto</button>':"")
  +'<button class="a-btn wine" id="saveBtn">Guardar</button></div><p class="a-ok" id="ok"></p></div>';
  $("#f_hvideo").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{D.heroVideo=r.result;save("Vídeo do hero guardado.");};r.readAsDataURL(f);};
  $("#f_logo").onchange=e=>fileToData(e.target,v=>{D.logo=v;save("Logo guardado.");render();});
  $$("[data-hero]").forEach(inp=>inp.onchange=()=>fileToData(inp,v=>{D.heroPhotos[+inp.dataset.hero]=v;save("Foto da capa guardada.");render();}));
  $("#heroAdd").onclick=()=>{D.heroPhotos.push(D.heroPhotos[0]||D.aboutPhoto);save("Foto adicionada — troca o ficheiro dela.");render();};
  const hd=$("#heroDel");if(hd)hd.onclick=()=>{D.heroPhotos.pop();save("Foto da capa removida.");render();};
  $("#saveBtn").onclick=()=>{D.brand=$("#f_brand").value;D.tag=$("#f_tag").value;D.whatsapp=$("#f_wa").value;D.email=$("#f_email").value;D.taxa=+$("#f_taxa").value||0;D.phone=$("#f_phone").value;D.address=$("#f_address").value;D.city=$("#f_city").value;D.hours=$("#f_hours").value;D.cta1=$("#f_cta1").value;D.cta1Link=$("#f_cta1Link").value;D.cta2=$("#f_cta2").value;D.cta2Link=$("#f_cta2Link").value;D.waBtn=$("#f_waBtn").value;$("#aBrand").textContent=D.brand;save();};
 }
 if(tab==="Galeria"){if(!D.categorias||!D.categorias.length)D.categorias=[...new Set(D.gallery.map(g=>g.cat))];
  m.innerHTML='<div class="a-card"><h3>Categorias</h3>'
  +D.categorias.map((c,i)=>'<div class="a-row"><input data-catname="'+i+'" value="'+esc(c)+'" style="flex:1;font:inherit;padding:10px;border:1px solid var(--line);min-width:0"><button class="a-btn ghost" data-catdel="'+i+'">Apagar</button></div>').join("")
  +'<div class="a-row"><input id="cat_new" placeholder="Nova categoria" style="flex:1;font:inherit;padding:10px;border:1px solid var(--line);min-width:0"><button class="a-btn wine" id="cat_add">+ Categoria</button></div><p class="a-ok" id="okCat"></p></div>'
  +'<div class="a-card"><h3>Adicionar fotografia</h3><div class="a-grid">'
  +'<label>Ficheiro<input type="file" id="g_file" accept="image/*"></label>'
  +fld("Legenda","g_cap","")+ '<label>Categoria<select id="g_cat">'+D.categorias.map(c=>'<option>'+esc(c)+'</option>').join("")+'</select></label>'
  +'</div><div class="a-row"><button class="a-btn wine" id="g_add">Adicionar</button></div><p class="a-ok" id="ok"></p></div>'
  +'<div class="a-card"><h3>Galeria ('+D.gallery.length+')</h3>'
  +D.gallery.map((g,i)=>'<div class="a-item"><img src="'+esc(g.img)+'" alt=""><div>'
   +'<input data-cap="'+i+'" value="'+esc(g.cap)+'" style="width:100%;font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);padding:8px;margin-bottom:6px">'
   +'<select data-gcat="'+i+'" style="font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);padding:8px">'
   +D.categorias.map(c=>'<option'+(c===g.cat?" selected":"")+'>'+c+"</option>").join("")+"</select>"
   +'<br><label style="font-size:.64rem;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--wine)">Trocar ficheiro <input type="file" accept="image/*" data-swap="'+i+'" style="display:block;margin-top:4px"></label></div><button data-del="'+i+'">Apagar</button></div>').join("")+"</div>";
  $$("[data-catname]").forEach(inp=>inp.onchange=()=>{const i=+inp.dataset.catname,old=D.categorias[i],nv=inp.value.trim();if(!nv||nv===old)return;D.categorias[i]=nv;D.gallery.forEach(g=>{if(g.cat===old)g.cat=nv;});D.packages.forEach(p=>{if(p.cat===old)p.cat=nv;});save("Categoria renomeada em tudo.");render();});
  $$("[data-catdel]").forEach(b=>b.onclick=()=>{const i=+b.dataset.catdel,old=D.categorias[i];if(D.categorias.length<2){alert("Tem de ficar pelo menos uma categoria.");return;}if(!confirm("Apagar a categoria "+old+"? Fotos e pacotes passam para a primeira categoria."))return;D.categorias.splice(i,1);D.gallery.forEach(g=>{if(g.cat===old)g.cat=D.categorias[0];});D.packages.forEach(p=>{if(p.cat===old)p.cat=D.categorias[0];});save("Categoria apagada.");render();});
  $("#cat_add").onclick=()=>{const v=$("#cat_new").value.trim();if(!v)return;if(D.categorias.includes(v)){$("#okCat").textContent="Essa categoria já existe.";return;}D.categorias.push(v);save("Categoria criada — atribui-a a uma foto ou pacote.");render();};
  let pending="";$("#g_file").onchange=e=>fileToData(e.target,v=>pending=v);
  $("#g_add").onclick=()=>{if(!pending){$("#ok").textContent="Escolhe primeiro o ficheiro da foto.";return;}
   D.gallery.unshift({id:"g"+Date.now(),img:pending,cap:$("#g_cap").value||"Sem legenda",cat:$("#g_cat").value});save("Foto adicionada à galeria.");render();};
  $$("[data-swap]").forEach(inp=>inp.onchange=()=>fileToData(inp,v=>{D.gallery[+inp.dataset.swap].img=v;save("Foto trocada.");render();}));
  $$("[data-cap]").forEach(inp=>inp.onchange=()=>{D.gallery[+inp.dataset.cap].cap=inp.value;save("Legenda guardada.");});
  $$("[data-gcat]").forEach(inp=>inp.onchange=()=>{D.gallery[+inp.dataset.gcat].cat=inp.value;save("Categoria guardada.");});
  $$("[data-del]").forEach(b=>b.onclick=()=>{if(!confirm("Apagar esta fotografia da galeria?"))return;D.gallery.splice(+b.dataset.del,1);save("Foto apagada.");render();});
 }
 if(tab==="Pacotes"){m.innerHTML=D.packages.map((p,i)=>'<div class="a-card"><h3>'+esc(p.name)+" · "+fmtMT(p.price)+'</h3>'
  +(p.img?'<img class="a-thumb" src="'+esc(p.img)+'" alt="">':"")
  +'<div class="a-grid" style="margin-top:12px">'+fld("Nome","p_name"+i,p.name)+fld("Preço (MT)","p_price"+i,p.price,"number")
  +fld("Frase","p_desc"+i,p.desc)+'<label>Categoria<select id="p_cat'+i+'"><option value="">(sem categoria)</option>'+(D.categorias||[]).map(c=>'<option'+(c===p.cat?" selected":"")+'>'+esc(c)+'</option>').join("")+'</select></label>'+area("Inclui (uma linha por item)","p_items"+i,p.items.join("\n"))
  +'<label>Foto do pacote (ficheiro)<input type="file" accept="image/*" data-pimg="'+i+'"></label></div>'
  +'<div class="a-row"><button class="a-btn" data-psave="'+i+'">Guardar pacote</button><button class="a-btn ghost" data-pdel="'+i+'">Apagar</button></div></div>').join("")
  +'<div class="a-card"><h3>Novo pacote</h3><div class="a-row"><button class="a-btn wine" id="p_new">+ Adicionar pacote</button></div><p class="a-ok" id="ok"></p></div>';
  $$("[data-pimg]").forEach(inp=>inp.onchange=()=>fileToData(inp,v=>{D.packages[+inp.dataset.pimg].img=v;save("Foto do pacote guardada.");render();}));
  $$("[data-psave]").forEach(b=>b.onclick=()=>{const i=+b.dataset.psave,p=D.packages[i];
   p.name=$("#p_name"+i).value;p.price=+$("#p_price"+i).value||0;p.desc=$("#p_desc"+i).value;p.cat=$("#p_cat"+i).value;
   p.items=$("#p_items"+i).value.split("\n").map(s=>s.trim()).filter(Boolean);save("Pacote guardado.");render();});
  $$("[data-pdel]").forEach(b=>b.onclick=()=>{if(!confirm("Apagar este pacote?"))return;D.packages.splice(+b.dataset.pdel,1);save("Pacote apagado.");render();});
  $("#p_new").onclick=()=>{D.packages.push({id:"p"+Date.now(),name:"Novo pacote",price:20000,img:"",desc:"",items:["Item um"]});save();render();};
 }
 if(tab==="Textos"){m.innerHTML='<div class="a-card"><h3>Editorial & sobre</h3><div class="a-grid">'
  +area("Manifesto (*palavra* = itálico)","t_man",D.manifesto)+area("Título — Casamentos (Enter = nova linha, *palavra* = itálico)","t_titCas",D.titCasamentos)+area("Texto — Detalhes","t_titDet",D.titDetalhes)+area("Título — Pacotes","t_titPac",D.titPacotes)+area("Título — Marcação","t_titMar",D.titMarcar)+fld("Nota do rodapé","t_foot",D.footNote)
  +fld("Título do sobre","t_atitle",D.aboutTitle)+area("Texto do sobre","t_atext",D.aboutText)
  +'<label>Foto do fotógrafo (ficheiro)<input type="file" id="t_aphoto" accept="image/*"></label><img class="a-thumb" src="'+esc(D.aboutPhoto)+'" alt="">'
  +D.stats.map((s,i)=>fld("Número "+(i+1),"t_sv"+i,s[0])+fld("Legenda "+(i+1),"t_sl"+i,s[1])).join("")
  +'</div></div>'
  +'<div class="a-card"><h3>Depoimentos</h3><div class="a-grid">'
  +D.testimonials.map((t,i)=>area("Depoimento "+(i+1),"t_q"+i,t.text)+fld("Quem disse","t_qw"+i,t.who)).join("")
  +'</div><div class="a-row"><button class="a-btn ghost" id="q_add">+ Depoimento</button>'
  +(D.testimonials.length>1?'<button class="a-btn ghost" id="q_del">− Último depoimento</button>':"")+"</div></div>"
  +'<div class="a-card"><h3>Perguntas frequentes</h3><div class="a-grid">'
  +D.faqs.map((f,i)=>fld("Pergunta "+(i+1),"t_fq"+i,f.q)+area("Resposta "+(i+1),"t_fa"+i,f.a)).join("")
  +'</div><div class="a-row"><button class="a-btn ghost" id="f_add">+ Pergunta</button>'
  +(D.faqs.length>1?'<button class="a-btn ghost" id="f_del">− Última pergunta</button>':"")
  +'<button class="a-btn wine" id="t_save">Guardar textos</button></div><p class="a-ok" id="ok"></p></div>';
  const grabTextos=()=>{D.testimonials=D.testimonials.map((x,i)=>({text:$("#t_q"+i).value,who:$("#t_qw"+i).value}));
   D.faqs=D.faqs.map((x,i)=>({q:$("#t_fq"+i).value,a:$("#t_fa"+i).value}));};
  $("#q_add").onclick=()=>{grabTextos();D.testimonials.push({text:"",who:""});save();render();};
  const qd=$("#q_del");if(qd)qd.onclick=()=>{grabTextos();D.testimonials.pop();save();render();};
  $("#f_add").onclick=()=>{grabTextos();D.faqs.push({q:"",a:""});save();render();};
  const fd=$("#f_del");if(fd)fd.onclick=()=>{grabTextos();D.faqs.pop();save();render();};
  $("#t_aphoto").onchange=e=>fileToData(e.target,v=>{D.aboutPhoto=v;save("Foto guardada.");render();});
  $("#t_save").onclick=()=>{D.manifesto=$("#t_man").value;D.titCasamentos=$("#t_titCas").value;D.titDetalhes=$("#t_titDet").value;D.titPacotes=$("#t_titPac").value;D.titMarcar=$("#t_titMar").value;D.footNote=$("#t_foot").value;D.aboutTitle=$("#t_atitle").value;D.aboutText=$("#t_atext").value;
   D.stats=D.stats.map((s,i)=>[$("#t_sv"+i).value,$("#t_sl"+i).value]);
   D.testimonials=D.testimonials.map((t,i)=>({text:$("#t_q"+i).value,who:$("#t_qw"+i).value}));
   D.faqs=D.faqs.map((f,i)=>({q:$("#t_fq"+i).value,a:$("#t_fa"+i).value}));save("Textos guardados.");};
 }
 if(tab==="Marcações"){const list=irisList("bookings");
  m.innerHTML='<div class="a-card"><h3>Marcações ('+list.length+')</h3>'
  +(list.length?list.map((b,i)=>'<div class="a-item"><div><b>'+esc(b.names)+'</b><small>'+esc(b.date)+" · "+esc(b.pack)+" · "+fmtMT(b.total)+"<br>"+esc(b.place||"")+" · "+esc(b.phone)+"<br>"+esc(b.msg||"")+'</small><br><span class="badge">'+esc(b.status)+'</span></div>'
   +'<div><button data-bwa="'+i+'">WhatsApp</button><br><button data-bst="'+i+'">Mudar estado</button><br><button data-bdel="'+i+'">Apagar</button></div></div>').join("")
   :"<p>Ainda sem marcações. Quando um casal pedir orçamento no site, aparece aqui.</p>")+'<p class="a-ok" id="ok"></p></div>';
  $$("[data-bwa]").forEach(b=>b.onclick=()=>{const x=list[+b.dataset.bwa];open("https://wa.me/258"+String(x.phone).replace(/\D/g,"").replace(/^258/,"")+"?text="+encodeURIComponent("Olá "+x.names+"! Daqui "+D.brand+", sobre o vosso casamento a "+x.date+"."),"_blank");});
  $$("[data-bst]").forEach(b=>b.onclick=()=>{const x=list[+b.dataset.bst];const order=["Nova","Confirmada","Paga","Cancelada"];x.status=order[(order.indexOf(x.status)+1)%order.length];irisSetList("bookings",list);render();});
  $$("[data-bdel]").forEach(b=>b.onclick=()=>{list.splice(+b.dataset.bdel,1);irisSetList("bookings",list);render();});
 }
 if(tab==="Clientes"){const list=irisList("clients");
  m.innerHTML='<div class="a-card"><h3>Adicionar cliente</h3><div class="a-grid">'+fld("Nome","c_name","")+fld("WhatsApp","c_phone","")+fld("Nota","c_note","")
  +'</div><div class="a-row"><button class="a-btn wine" id="c_add">Adicionar</button></div><p class="a-ok" id="ok"></p></div>'
  +'<div class="a-card"><h3>Clientes ('+list.length+')</h3>'
  +(list.length?list.map((c,i)=>'<div class="a-item"><div><b>'+esc(c.name)+'</b><small>'+esc(c.phone)+"<br>"+esc(c.note||"")+'</small></div><button data-cdel="'+i+'">Apagar</button></div>').join(""):"<p>Sem clientes ainda.</p>")+"</div>";
  $("#c_add").onclick=()=>{if(!$("#c_name").value.trim())return;list.unshift({id:Date.now(),name:$("#c_name").value,phone:$("#c_phone").value,note:$("#c_note").value});irisSetList("clients",list);render();};
  $$("[data-cdel]").forEach(b=>b.onclick=()=>{list.splice(+b.dataset.cdel,1);irisSetList("clients",list);render();});
 }
 if(tab==="Chat"){const chat=irisList("chat");
  m.innerHTML='<div class="a-card"><h3>Conversa do site</h3><div id="chatMsgs" style="max-height:none">'
  +(chat.length?chat.map(x=>'<div class="msg '+(x.from==="me"?"them":"me")+'">'+esc(x.text)+"</div>").join(""):"<p>Sem mensagens.</p>")
  +'</div><form id="aChatForm" style="display:flex;border:1px solid var(--line);margin-top:14px"><input id="aChatInput" placeholder="Responder ao casal…" style="flex:1;border:0;padding:14px;font:inherit;outline:none;min-width:0"><button class="a-btn wine">Enviar</button></form><p class="a-ok" id="ok"></p></div>';
  $("#aChatForm").onsubmit=e=>{e.preventDefault();const v=$("#aChatInput").value.trim();if(!v)return;chat.push({from:"them",text:v});irisSetList("chat",chat);render();};
 }
 if(tab==="Definições"){m.innerHTML='<div class="a-card"><h3>Cópia de segurança</h3>'
  +'<p style="color:var(--grey);line-height:1.6">Exporta todas as edições (marca, fotos, pacotes, textos) num ficheiro. Importa para restaurar.</p>'
  +'<div class="a-row"><button class="a-btn" id="exp">Exportar JSON</button>'
  +'<label class="a-btn ghost" style="cursor:pointer">Importar<input type="file" id="imp" accept="application/json" hidden></label>'
  +'<button class="a-btn ghost" id="reset">Repor de fábrica</button></div><p class="a-ok" id="ok"></p></div>'
  +'<div class="a-card"><h3>Acesso ao admin</h3><div class="a-grid">'
  +'<label>Nova senha do admin<input id="newPass" type="password" autocomplete="new-password"></label></div>'
  +'<div class="a-row"><button class="a-btn wine" id="passSave">Guardar senha</button>'
  +'<button class="a-btn ghost" id="logout">Sair</button></div></div>';
  $("#exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:"application/json"}));a.download="iris-backup.json";a.click();};
  $("#imp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{D=Object.assign(irisLoad(),JSON.parse(t));save("Importado e guardado.");render();}catch(err){$("#ok").textContent="Ficheiro inválido.";}});};
  $("#reset").onclick=()=>{if(!confirm("Repor tudo de fábrica? As edições guardadas neste aparelho perdem-se."))return;localStorage.removeItem(IRIS_KEY);D=irisLoad();save("Reposto. Site como novo.");render();};
  $("#passSave").onclick=()=>{const v=$("#newPass").value.trim();if(v.length<4){$("#ok").textContent="Senha demasiado curta (mínimo 4).";return;}
   D.adminPass=v;save("Senha do admin guardada.");$("#newPass").value="";};
  $("#logout").onclick=()=>{sessionStorage.removeItem("iris_admin");location.reload();};
 }
}
function loginGate(){
 const m=$("#main");$("#tabs").innerHTML="";
 m.innerHTML='<div class="a-card" style="max-width:420px;margin:8vh auto 0"><h3>Entrar no admin</h3>'
 +'<form id="loginForm" class="a-grid"><label>Senha<input id="loginPass" type="password" autocomplete="current-password" required></label>'
 +'<button class="a-btn wine" type="submit">Entrar</button><p class="a-ok" id="loginErr"></p></form></div>';
 $("#loginForm").onsubmit=e=>{e.preventDefault();
  if($("#loginPass").value===(D.adminPass||"admin123")){sessionStorage.setItem("iris_admin","1");location.reload();}
  else $("#loginErr").textContent="Senha errada. Tenta outra vez.";};
}
if(sessionStorage.getItem("iris_admin")==="1")render();else loginGate();
