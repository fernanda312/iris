window.IRIS_DEFAULT={
brand:"ÍRIS",tag:"Fotografia de Casamentos",logo:"",
whatsapp:"258840000000",email:"ola@iris.co.mz",phone:"+258 84 000 0000",address:"Avenida Exemplo, nº 00",city:"Moçambique",hours:"Seg–Sáb · 08:00–18:00",taxa:1500,adminPass:"admin123",
categorias:["Casamentos","Noiva","Noivo","Detalhes","Noivados"],heroVideo:"",cta1:"Ver pacotes →",cta1Link:"#pacotes",cta2:"Pedir orçamento",cta2Link:"#marcar",waBtn:"ou falar já no WhatsApp",
titCasamentos:"Histórias\n*reais.*",titDetalhes:"As alianças, o ramo, as mãos. O que fica quando a festa acaba.",titPacotes:"Preços\n*claros.*",titMarcar:"Guardem\n*a vossa data.*",footNote:"Fotografia editorial de casamentos · Moçambique",
heroPhotos:["assets/foto-02.jpg","assets/foto-18.jpg","assets/foto-11.jpg","assets/foto-01.jpg"],
manifesto:"Não enceno o vosso dia. *Espero* por ele — o olhar antes do sim, a mão que treme, a gargalhada que ninguém planeou. E entrego-vos uma revista que é só vossa.",
stats:[["180+","casamentos"],["9","anos de câmara"],["14 dias","entrega da galeria"]],
aboutTitle:"Por trás da câmara",
aboutText:"Sou fotógrafo de casamentos há nove anos. Trabalho como uma revista trabalha: observo primeiro, intervenho pouco e escolho cada fotografia como se fosse para a capa. Chego cedo, fico até ao fim da festa e entrego uma galeria editada, pronta a imprimir e a guardar para sempre.",
aboutPhoto:"assets/foto-24.jpg",
gallery:[
["assets/foto-07.jpg","O beijo no altar","Casamentos"],["assets/foto-10.jpg","A noiva e o ramo","Noiva"],
["assets/foto-22.jpg","O noivo, pronto","Noivo"],["assets/foto-08.jpg","Sob o arco de flores","Casamentos"],
["assets/foto-11.jpg","Retrato da noiva","Noiva"],["assets/foto-16.jpg","Primeira dança","Casamentos"],
["assets/foto-19.jpg","As alianças","Detalhes"],["assets/foto-17.jpg","Riso a dois","Noivados"],
["assets/foto-13.jpg","Os padrinhos","Casamentos"],["assets/foto-12.jpg","Flores na cabeça","Noiva"],
["assets/foto-23.jpg","Ajustar o laço","Noivo"],["assets/foto-04.jpg","Festa sob as luzes","Casamentos"],
["assets/foto-20.jpg","O ramo, de perto","Detalhes"],["assets/foto-05.jpg","Tradição e cor","Casamentos"],
["assets/foto-03.jpg","Depois do sim","Noivados"],["assets/foto-14.jpg","Toda a gente","Casamentos"],
["assets/foto-21.jpg","Mãos que prometem","Detalhes"],["assets/foto-06.jpg","Entrada triunfal","Casamentos"],
["assets/foto-15.jpg","A família inteira","Casamentos"],["assets/foto-09.jpg","Quase a beijar","Noivados"]
].map((g,i)=>({id:"g"+i,img:g[0],cap:g[1],cat:g[2]})),
packages:[
{id:"p1",name:"Essencial",price:18500,img:"assets/foto-08.jpg",cat:"",desc:"A cerimónia e os retratos, sem complicar.",items:["Até 5 horas de cobertura","250 fotografias editadas","Galeria online privada","Entrega em 14 dias"]},
{id:"p2",name:"Completo",price:28500,img:"assets/foto-02.jpg",cat:"",desc:"Do arranjo à festa — a história inteira.",items:["Até 10 horas de cobertura","500 fotografias editadas","Sessão de noivados incluída","Álbum digital de autor","Entrega em 14 dias"]},
{id:"p3",name:"Premium",price:42000,img:"assets/foto-18.jpg",cat:"",desc:"Dois fotógrafos e álbum impresso de luxo.",items:["Dia inteiro, sem limite de horas","800 fotografias editadas","Dois fotógrafos","Álbum impresso 30×30","Sessão de noivados + pós-casamento"]}
],
testimonials:[
{text:"Parece uma revista. Chorámos a ver a galeria — ele apanhou coisas que nem nós vimos no dia.",who:"Lúcia & Mário"},
{text:"Discreto, calmo e com um olho incrível. As fotos da minha mãe a rir valem o pacote inteiro.",who:"Ana & Jorge"},
{text:"Reservámos pelo site, pagámos sem stress e em duas semanas tínhamos tudo. Impecável.",who:"Célia & Tomás"}],
faqs:[
{q:"Com quanta antecedência devemos reservar?",a:"O ideal é 3 a 6 meses. Datas de sábado esgotam depressa — confirmem a vossa no formulário e respondo no mesmo dia."},
{q:"Viaja para fora da cidade?",a:"Sim. A taxa de deslocação aparece no orçamento e cobre transporte dentro da província. Para outras províncias, falamos no WhatsApp."},
{q:"Quando recebemos as fotografias?",a:"Galeria online editada em até 14 dias. Uma prévia com as 20 melhores chega em 48 horas."},
{q:"Podemos pagar em prestações?",a:"Sim: 40% para guardar a data e o restante até à semana do casamento."}]
};
window.IRIS_KEY="iris_editorial_v1";
window.irisLoad=function(){let d;try{const s=localStorage.getItem(window.IRIS_KEY);d=s?Object.assign(JSON.parse(JSON.stringify(window.IRIS_DEFAULT)),JSON.parse(s)):JSON.parse(JSON.stringify(window.IRIS_DEFAULT));}catch(e){d=JSON.parse(JSON.stringify(window.IRIS_DEFAULT));}const F=window.IRIS_FOTOS||{};(function walk(o){if(Array.isArray(o))o.forEach((v,i)=>{if(typeof v==="string"&&v.startsWith("assets/")&&F[v.slice(7)])o[i]=F[v.slice(7)];else walk(v);});else if(o&&typeof o==="object")Object.keys(o).forEach(k=>{const v=o[k];if(typeof v==="string"&&v.startsWith("assets/")&&F[v.slice(7)])o[k]=F[v.slice(7)];else walk(v);});})(d);return d;};
window.irisSave=function(d){try{const rev={};Object.keys(window.IRIS_FOTOS||{}).forEach(k=>rev[window.IRIS_FOTOS[k]]="assets/"+k);const c=JSON.parse(JSON.stringify(d));(function walk(o){if(Array.isArray(o))o.forEach((v,i)=>{if(typeof v==="string"&&rev[v])o[i]=rev[v];else walk(v);});else if(o&&typeof o==="object")Object.keys(o).forEach(k=>{const v=o[k];if(typeof v==="string"&&rev[v])o[k]=rev[v];else walk(v);});})(c);localStorage.setItem(window.IRIS_KEY,JSON.stringify(c));return true;}catch(e){alert("Imagem demasiado grande para guardar neste aparelho. Usa uma imagem mais leve.");return false;}};
window.irisList=function(k){try{return JSON.parse(localStorage.getItem("iris_"+k)||"[]");}catch(e){return[];}};
window.irisSetList=function(k,v){localStorage.setItem("iris_"+k,JSON.stringify(v));};
window.fmtMT=function(n){return Number(n||0).toLocaleString("pt-PT").replace(/,/g," ")+" MT";};
window.esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));};
