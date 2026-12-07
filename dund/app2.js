function build(name,steps,kind,lbl,fr){
 const id=++bid,dsh=!!kind,L=$('#L'),st=$('#st'),out=$('#out'),shown=lbl||name,T=$(dsh?'#DT':'#T'),K=$('#DK'),B=$('#DB');
 [L,T,$('#T'),K,B,st,$('#GD')].forEach(g=>g.innerHTML='');
 $('#cup').style.display=dsh?'none':'';$('#dish').style.display=dsh?'':'none';
 $('#nm').textContent=shown;cur={n:name,l:shown,food:!!kind};qn=1;upd();$('#bb').textContent='Preparando tu '+shown+'…';
 const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
 const an=(e,kf,d,o={})=>e.animate(kf,{duration:600,delay:d,fill:'backwards',easing:'cubic-bezier(.3,1.4,.5,1)',...o});
 const base=e=>{e.style.transformOrigin='50% 100%';e.style.transformBox='fill-box'};
 const chip=(t,d)=>{const li=document.createElement('li');li.textContent=t;st.appendChild(li);an(li,[{opacity:0,transform:'translateY(8px) scale(.8)'},{opacity:1,transform:'none'}],d)};
 const draw=p=>{const n=p.getTotalLength();p.style.strokeDasharray=n;an(p,[{strokeDashoffset:n},{strokeDashoffset:0}],0,{duration:700,easing:'ease-out'})};
 const dl=dsh?650:800,drop=(e,y,d)=>an(e,[{opacity:0,translate:`0 ${y}px`},{opacity:1,translate:'0 0'}],d);
 chip(dsh?(kind=='sa'?'Bowl':'Plato'):'Vaso',0);
 let top=0;
 if(!dsh){draw(out);let cum=0,cream=0;
  steps.forEach(([k,n,c,h],i)=>{const d=(i+1)*dl,s=322-cum*2.5;chip(n,d);
   if(k=='f'){const sf=n=='Matcha';if(sf){const g=mk('linearGradient',{id:'gm',x1:0,y1:0,x2:0,y2:1},$('#GD'));[[0,1],[.5,1],[1,0]].forEach(([o,p])=>mk('stop',{offset:o,'stop-color':c,'stop-opacity':p},g))}const r=mk('rect',{x:30,width:180,y:s-h*2.5,height:h*2.5+2+(sf?40:0),fill:sf?'url(#gm)':c},L);cum+=h;base(r);an(r,[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],d,{easing:'ease-out',duration:700})}
   if(k=='i')[[80,-6,-8],[113,-18,10],[146,-4,-6]].forEach(([x,y,r],j)=>drop(mk('rect',{x,y:s+y-20,width:30,height:30,rx:7,fill:'#fff','fill-opacity':.45,stroke:'currentColor','stroke-width':3,transform:`rotate(${r} ${x+15} ${s+y-5})`},T),-170,d+j*150));
   if(k=='c'){cream=1;const e=mk('path',{d:`M54 ${s} C50 ${s-32} 92 ${s-64} 120 ${s-62} C150 ${s-64} 192 ${s-32} 186 ${s} Z`,fill:'#FFF7EA',stroke:'currentColor','stroke-width':3.5,'stroke-linejoin':'round'},T);base(e);an(e,[{transform:'scale(.3)',opacity:0},{transform:'scale(1)',opacity:1}],d)}
   if(k=='t')[[80,6],[104,-8],[128,4],[152,-4],[96,16],[140,14],[118,-16]].forEach(([x,y],j)=>drop(mk('circle',{cx:x,cy:s-(cream?32:0)+y,r:h||5,fill:c,stroke:'currentColor','stroke-width':1.5},T),-100,d+j*90))})}
 const ln=(e)=>{e.setAttribute('stroke','currentColor');e.setAttribute('stroke-width',3);e.setAttribute('stroke-linejoin','round');return e};
 if(kind=='sw'||kind=='pi'){const pl=mk('ellipse',{cx:120,cy:300,rx:104,ry:20,fill:'var(--glass)',stroke:'var(--navy)','stroke-width':4},K);an(pl,[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'none'}],0);
  let y=298;steps.forEach(([k,n,c,h,w=130],i)=>{const d=(i+1)*dl;chip(n,d);y-=h;const x=120-w/2;
   drop(ln(k=='l'?mk('path',{d:wavy(x,w,y,h),fill:c},T):mk('rect',{x,y,width:w,height:h+1,rx:k=='b'?11:4,fill:c},T)),-230,d)});top=y}
 if(kind=='sa'){mk('ellipse',{cx:120,cy:196,rx:84,ry:13,fill:'var(--glass)',stroke:'var(--navy)','stroke-width':4},K);
  draw(mk('path',{d:'M36 196 Q120 222 204 196 Q202 312 120 312 Q38 312 36 196Z',fill:'var(--card)',stroke:'var(--navy)','stroke-width':5,'stroke-linejoin':'round'},B));
  const S={v:[[70,190,-20],[100,180,15],[130,176,-10],[165,186,25],[85,164,30],[118,158,-15],[150,164,10],[122,144,0]],o:[[78,172],[110,160],[142,170],[168,186]],r:[[92,174,-12],[128,166,8],[154,180,-18]],a:[[100,150,-20],[140,152,20],[122,138,0]],q:[[84,158],[116,144],[148,154],[170,170],[100,176]]};
  steps.forEach(([k,n,c],i)=>{const d=(i+1)*dl;chip(n,d);
   if(k=='z'){const e=mk('path',{d:'M66 168q14-16 28 0t28 0t28 0t28 0',fill:'none',stroke:c,'stroke-width':6,'stroke-linecap':'round',pathLength:1},T);e.style.strokeDasharray=1;an(e,[{strokeDashoffset:1},{strokeDashoffset:0}],d,{duration:900,easing:'ease-out'});return}
   S[k].forEach(([x,y,r],j)=>{const a={fill:c,stroke:'currentColor','stroke-width':2.5},tr=`rotate(${r} ${x} ${y})`;
    drop(k=='v'?mk('ellipse',{cx:x,cy:y,rx:26,ry:14,transform:tr,...a},T):k=='o'?mk('circle',{cx:x,cy:y,r:11,...a},T):k=='r'?mk('rect',{x:x-15,y:y-8,width:30,height:16,rx:6,transform:tr,...a},T):k=='a'?mk('ellipse',{cx:x,cy:y,rx:15,ry:8,transform:tr,...a},T):mk('rect',{x:x-6,y:y-6,width:12,height:12,rx:2,transform:`rotate(${j*20} ${x} ${y})`,...a},T),-190,d+j*110)})})}
 const E=(steps.length+1)*dl;
 if(!dsh){$('#lidS').style.display=fr?'none':'';$('#lidF').style.display=fr?'':'none';drop($(fr?'#lidF':'#lidS'),-60,E);if(fr){const sw=mk('g',{},T),sp={x1:130,y1:140,x2:150,y2:-14,'stroke-linecap':'round',fill:'none'};
  mk('line',{...sp,stroke:'currentColor','stroke-width':11},sw);mk('line',{...sp,stroke:'#fff','stroke-width':5},sw);drop(sw,-80,E-300)}}
 if(kind=='sw')[96,144].forEach((x,j)=>{const g=mk('g',{},T);mk('line',{x1:x,y1:top-30,x2:x,y2:top+44,stroke:'currentColor','stroke-width':3.5,'stroke-linecap':'round'},g);mk('circle',{cx:x,cy:top-32,r:7,fill:'#E5503F',stroke:'currentColor','stroke-width':3},g);drop(g,-70,E+j*150)});
 const sk=mk('g',{stroke:'currentColor','stroke-width':4,'stroke-linecap':'round'},T);
 mk('line',{x1:208,y1:20,x2:226,y2:6},sk);mk('line',{x1:214,y1:42,x2:236,y2:34},sk);an(sk,[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'none'}],E+250);
 if(!dsh)chip(fr?'Tapa y popote':'Tapa',E);chip('¡Listo!',E+500);
 setTimeout(()=>{if(id==bid)$('#bb').textContent=name=='Secret Drink'?'¡Shh! Es un secreto.':'¡Listo! Tu '+shown+' está servido.'},E+1000)}
const find=(g,k)=>D.find(x=>x[0]==g)[2][k];
$('#menu').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
 document.querySelectorAll('li button.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const [n,s,k,l]=find(b.dataset.g,b.dataset.k);build(n,s,k,l,b.dataset.g=='Frappes');
 if(innerWidth<=860)$('.stage').scrollIntoView({behavior:'smooth',block:'start'})});
const WA='';// número de WhatsApp con lada de país, ej. '5219511234567'
const BANK={banco:'',titular:'',clabe:''};// datos para recibir transferencias
const cart=[],M=v=>'$'+v.toFixed(2),bump=()=>$('#fab').animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:350}),line=x=>`${x.q} × ${x.n}${x.s?' ('+x.s+' oz)':''}`;
function sum(){let t=0,m=0;cart.forEach(x=>{const p=gp(x.pn,x.s);p==null?m=1:t+=p*x.q});return{t,m}}
function upd(){const f=cur.food,p=gp(cur.n,f?0:sz);$('#sz').style.display=f?'none':'';$('#pr').textContent=(f?'':sz+' oz · ')+(p==null?'$00.00':M(p));$('#qn').textContent=qn;document.querySelectorAll('#sz button').forEach(b=>b.classList.toggle('on',+b.dataset.s==sz))}
function draw(){const{t,m}=sum();$('#fc').textContent=cart.reduce((a,x)=>a+x.q,0);$('#ci').innerHTML=cart.map((x,i)=>{const p=gp(x.pn,x.s);return `<div class="ci"><span>${line(x)}</span><b>${p==null?'$00.00':M(p*x.q)}</b><i><button data-i="${i}" data-d="-1" aria-label="Quitar uno">−</button><button data-i="${i}" data-d="1" aria-label="Agregar uno">+</button></i></div>`}).join('')||'<div class="emp">Aún no agregas nada.</div>';$('#tt').textContent=m?'Por confirmar':M(t);$('#snd').disabled=$('#pay').disabled=!cart.length}
$('#sz').onclick=e=>{const b=e.target.closest('button');if(b){sz=+b.dataset.s;upd()}};
$('#qm').onclick=()=>{qn=Math.max(1,qn-1);upd()};$('#qp').onclick=()=>{qn=Math.min(20,qn+1);upd()};
$('#add').onclick=()=>{const s=cur.food?0:sz,k=cur.n+'|'+s,it=cart.find(x=>x.k==k);it?it.q+=qn:cart.push({k,n:cur.l,pn:cur.n,s,q:qn});qn=1;upd();draw();bump()};
$('#ci').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;cart[i].q+=+b.dataset.d;if(cart[i].q<1)cart.splice(i,1);draw()};
$('#fab').onclick=()=>$('#cart').classList.add('open');$('#cx').onclick=()=>$('#cart').classList.remove('open');
$('#snd').onclick=()=>{const nm=$('#cn').value.trim();if(!nm){$('#cn').focus();$('#cn').placeholder='Escribe tu nombre para el pedido';return}
 const{t,m}=sum(),no=$('#cno').value.trim(),txt=[`Hola, soy ${nm}. Quiero hacer este pedido en DUND:`,...cart.map(x=>'• '+line(x)),m?'Total: por confirmar':'Total: '+M(t),no&&'Notas: '+no].filter(Boolean).join('\n');
 if(WA)open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank');else(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>$('#msg').textContent='Pedido copiado. Aún falta configurar el WhatsApp de la cafetería.',()=>$('#msg').textContent=txt)};
$('#menu button').classList.add('on');build(...find('Matcha',0));draw();$('#pay').onclick=()=>{const{t,m}=sum(),nm=$('#cn').value.trim();if(!nm){$('#cn').focus();$('#cn').placeholder='Escribe tu nombre para el pedido';return}
 $('#pm').classList.add('open');$('#pt').textContent=m?'Por confirmar':M(t);$('#pmsg').textContent='';
 $('#pb').innerHTML=BANK.clabe?`<div><small>Banco</small><b>${BANK.banco}</b></div><div><small>Titular</small><b>${BANK.titular}</b></div><div><small>CLABE</small><b>${BANK.clabe}</b><button id="cp">Copiar CLABE</button></div>`:'<div class="emp">Datos de transferencia por configurar.</div>'};
$('#pb').onclick=e=>{if(e.target.id=='cp'){(navigator.clipboard?navigator.clipboard.writeText(BANK.clabe):Promise.reject()).then(()=>e.target.textContent='CLABE copiada',()=>e.target.textContent=BANK.clabe)}};
$('#pk').onclick=()=>$('#pm').classList.remove('open');
$('#pw').onclick=()=>{const{t,m}=sum(),nm=$('#cn').value.trim(),no=$('#cno').value.trim(),txt=[`Hola, soy ${nm}. Ya realicé el pago por transferencia de ${m?'mi pedido':M(t)} y te comparto mi comprobante. Mi pedido en DUND:`,...cart.map(x=>'• '+line(x)),no&&'Notas: '+no].filter(Boolean).join('\n');
 if(WA)open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank');else(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>$('#pmsg').textContent='Mensaje copiado. Aún falta configurar el WhatsApp de la cafetería.',()=>$('#pmsg').textContent=txt)};
{const q=new URLSearchParams(location.search).get('pago'),t={ok:'¡Gracias! Recibimos tu pago y ya estamos preparando tu pedido.',pendiente:'Tu pago está pendiente. Te avisaremos cuando se confirme.',error:'El pago no se completó. Puedes intentarlo de nuevo.'}[q];if(t)$('.hero p').textContent=t}
