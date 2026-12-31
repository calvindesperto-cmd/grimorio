const IMG={v0:"assets/5242359f7d11.jpg",t2:"assets/95e888321c78.jpg",t3:"assets/a29637ba163d.jpg",t1:"assets/5242359f7d11.jpg",t0:"assets/e155b9349d9e.jpg",r0:"assets/949e9fb96308.jpg",r1:"assets/801c4ab1a779.jpg",r2:"assets/5a70ac7a9c03.jpg",r3:"assets/c2ee7400211b.jpg",r4:"assets/397060250818.jpg",r5:"assets/a678704b3d61.jpg",r6:"assets/a968c97824dc.jpg",r7:"assets/8985bdae9cb8.jpg",q0:"assets/6215f4a87db7.jpg",q1:"assets/0cd1553a430f.jpg",q2:"assets/151986d6226f.jpg",q3:"assets/ad1d0464bfff.jpg",n0:"assets/379026ca489d.jpg",n1:"assets/ee9841cfa2f7.jpg",n2:"assets/42d411db129f.jpg",n3:"assets/135d948c6ce2.jpg",n4:"assets/c5f975ddde85.jpg",m0:"assets/8f4fdd492dad.jpg",m1:"assets/3386dad1771b.jpg",m2:"assets/75af330499b0.jpg",m3:"assets/8ec63bc7f13b.jpg",k0:"assets/b7a59871245e.jpg",k1:"assets/b1fea4428dd5.jpg",k2:"assets/aa93daf02b66.jpg",k3:"assets/c52f2f60e2c1.jpg",k4:"assets/a42a47b92657.jpg",k5:"assets/b7e71eb0dfca.jpg",1:"assets/203e7e904c87.webp",10:"assets/658b44dcaf63.webp",11:"assets/7b89e628c1db.webp",14:"assets/15f4c9612956.webp",15:"assets/ec16c69dbc24.webp",16:"assets/ec460382b525.webp",18:"assets/456a20f4a83d.webp",19:"assets/8a24e63c2ac7.webp",2:"assets/aa6d86fac472.webp",20:"assets/f39a0f7f1031.webp",21:"assets/4ad6dfb81edf.webp",22:"assets/5d309dd436f2.webp",23:"assets/29e502d88667.webp",24:"assets/be524eadbc40.webp",26:"assets/2cacc39b60f7.webp",27:"assets/c5385962c382.webp",28:"assets/807c7be3cd0d.webp",29:"assets/3ad997e13c61.webp",3:"assets/b07bb0c20103.webp",34:"assets/5f09bb7abba4.webp",4:"assets/777346bab19d.webp",5:"assets/0dd63fa27ba3.webp",6:"assets/cf9114a48ee7.webp",7:"assets/99438c664bc1.webp",8:"assets/f9780e3d45d2.webp",9:"assets/d2ea1f117946.webp"};
document.querySelectorAll('img[data-n]').forEach(i=>i.src=IMG[i.dataset.n]);

const b=document.getElementById('b'),capa=document.getElementById('capa'),acervo=document.getElementById('acervo');
let t;
const eds=document.getElementById('edicoes'),outros=[...document.querySelectorAll('.acv:not(#acervo)')],cards=[...document.querySelectorAll('.ed')];
let tocando=false;
function mostrar(){
const h=location.hash.slice(1);
clearTimeout(t);tocando=false;capa.classList.remove('on');b.hidden=false;
cards.forEach(c=>{const m=c.firstChild;if(m.dataset.parado)m.src=m.dataset.parado});
capa.style.display=h===''||h==='capa'?'':'none';
eds.style.display=h==='edicoes'?'block':'none';
acervo.style.display=h==='acervo'?'block':'none';
outros.forEach(x=>x.style.display=x.id===h?'block':'none');
scrollTo(0,0)}
b.onclick=()=>{b.hidden=true;capa.classList.add('on');t=setTimeout(()=>location.hash='edicoes',4000)};
cards.forEach(c=>c.onclick=e=>{e.preventDefault();if(tocando)return;tocando=true;const m=c.firstChild;m.dataset.parado=m.dataset.parado||m.src;m.src=m.dataset.anim;t=setTimeout(()=>location.hash=c.hash,3000)});

function atualizarContadores(){
  const secoes=[...document.querySelectorAll('.acv:not(#audio)')];
  const cards=secoes.flatMap(secao=>[...secao.querySelectorAll('.liv')]);
  const publicados=cards.length;
  const traduzidos=cards.filter(card=>card.tagName==='A' && /^https?:\/\//.test(card.getAttribute('href')||'')).length;
  const publicado=document.querySelector('.contador:nth-child(1) strong');
  const traduzido=document.querySelector('.contador:nth-child(2) strong');
  if(publicado) publicado.textContent=publicados;
  if(traduzido) traduzido.textContent=traduzidos;
}

function focoNaSecao(){
  const h=location.hash.slice(1);
  if(!h) return;
  const alvo=document.getElementById(h);
  if(alvo){
    alvo.setAttribute('tabindex','-1');
    alvo.focus({preventScroll:true});
  }
}

addEventListener('hashchange',()=>{mostrar();focoNaSecao();});
mostrar();
atualizarContadores();
focoNaSecao();
