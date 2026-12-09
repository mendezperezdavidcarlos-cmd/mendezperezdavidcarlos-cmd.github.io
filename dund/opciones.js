// Opciones de bebida: dulzura y tipo de leche (con costo extra)
const SW=['Sin azúcar','Medio','Muy dulce'],MK=[['Leche entera',0],['Leche deslactosada',0],['Leche de almendra',15],['Leche de coco',10],['Leche de soya',15]];
let dz=1,lc=0,last=null;
{const s=document.createElement('style');s.textContent=`.opts{display:flex;flex-direction:column;gap:8px;margin-top:12px}.og{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center}.og small{width:100%;opacity:.75;font-size:.85rem}.og button{font:500 .9rem Jost,sans-serif;color:var(--brown);background:none;border:2px solid var(--navy);border-radius:99px;padding:4px 12px;cursor:pointer}.og button.on{background:var(--brown);color:var(--cream)}`;document.head.appendChild(s);
const o=document.createElement('div');o.className='opts';o.id='opts';$('.oc').before(o);
o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.w)dz=+b.dataset.w;if(b.dataset.m)lc=+b.dataset.m;upd()}}
const hasMilk=n=>n=='Chocomilk'||['Matcha','Frappes'].includes(D.find(g=>g[2].some(i=>i[0]==n))[0]);
const extra=(f,n,l)=>f||!hasMilk(n)?0:MK[l][1],opt=(f,n,d,l)=>f?'':[SW[d]].concat(hasMilk(n)?[MK[l][0]]:[]).join(', ');
upd=function(){if(cur.n!==last){last=cur.n;dz=1;lc=0}
 const f=cur.food,m=!f&&hasMilk(cur.n),p=gp(cur.n,f?0:sz),ex=m?MK[lc][1]:0;
 $('#sz').style.display=f?'none':'';$('#opts').style.display=f?'none':'';
 $('#pr').textContent=(f?'':sz+' oz · ')+(p==null?'$00.00'+(ex?' + $'+ex:''):M(p+ex));$('#qn').textContent=qn;
 document.querySelectorAll('#sz button').forEach(b=>b.classList.toggle('on',+b.dataset.s==sz));
 $('#opts').innerHTML=`<div class="og"><small>Dulzura</small>${SW.map((t,i)=>`<button data-w="${i}" class="${i==dz?'on':''}">${t}</button>`).join('')}</div>`+(m?`<div class="og"><small>Tipo de leche</small>${MK.map((k,i)=>`<button data-m="${i}" class="${i==lc?'on':''}">${k[0]}${k[1]?' +$'+k[1]:''}</button>`).join('')}</div>`:'')};
const up=x=>{const p=gp(x.pn,x.s);return p==null?null:p+(x.e||0)},ln2=x=>line(x)+(x.o?' · '+x.o:'');
sum=function(){let t=0,m=0;cart.forEach(x=>{const p=up(x);p==null?m=1:t+=p*x.q});return{t,m}};
draw=function(){const{t,m}=sum();$('#fc').textContent=cart.reduce((a,x)=>a+x.q,0);$('#ci').innerHTML=cart.map((x,i)=>{const p=up(x);return `<div class="ci"><span>${ln2(x)}</span><b>${p==null?'$00.00':M(p*x.q)}</b><i><button data-i="${i}" data-d="-1" aria-label="Quitar uno">−</button><button data-i="${i}" data-d="1" aria-label="Agregar uno">+</button></i></div>`}).join('')||'<div class="emp">Aún no agregas nada.</div>';$('#tt').textContent=m?'Por confirmar':M(t);$('#snd').disabled=$('#pay').disabled=!cart.length};
$('#add').onclick=()=>{const f=cur.food,s=f?0:sz,o=opt(f,cur.n,dz,lc),e=extra(f,cur.n,lc),k=cur.n+'|'+s+'|'+o,it=cart.find(x=>x.k==k);it?it.q+=qn:cart.push({k,n:cur.l,pn:cur.n,s,q:qn,o,e});qn=1;upd();draw();bump()};
const go=(txt,out)=>{if(WA)open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank');else(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>out.textContent='Mensaje copiado. Aún falta configurar el WhatsApp de la cafetería.',()=>out.textContent=txt)};
$('#snd').onclick=()=>{const nm=$('#cn').value.trim();if(!nm){$('#cn').focus();$('#cn').placeholder='Escribe tu nombre para el pedido';return}const{t,m}=sum(),no=$('#cno').value.trim();go([`Hola, soy ${nm}. Quiero hacer este pedido en DUND:`,...cart.map(x=>'• '+ln2(x)),m?'Total: por confirmar':'Total: '+M(t),no&&'Notas: '+no].filter(Boolean).join('\n'),$('#msg'))};
$('#pw').onclick=()=>{const nm=$('#cn').value.trim(),{t,m}=sum(),no=$('#cno').value.trim();go([`Hola, soy ${nm}. Ya realicé el pago por transferencia de ${m?'mi pedido':M(t)} y te comparto mi comprobante. Mi pedido en DUND:`,...cart.map(x=>'• '+ln2(x)),no&&'Notas: '+no].filter(Boolean).join('\n'),$('#pmsg'))};
const CUENTA={banco:'',titular:'Carlos David Méndez Pérez',numero:'5428785139230063',etiqueta:'Número de tarjeta / cuenta'},fmt=v=>v.replace(/(.{4})/g,'$1 ').trim();
$('#pay').onclick=()=>{const{t,m}=sum(),nm=$('#cn').value.trim();if(!nm){$('#cn').focus();$('#cn').placeholder='Escribe tu nombre para el pedido';return}
 $('#pm').classList.add('open');$('#pt').textContent=m?'Por confirmar':M(t);$('#pmsg').textContent='';
 $('#pb').innerHTML=(CUENTA.banco?`<div><small>Banco</small><b>${CUENTA.banco}</b></div>`:'')+`<div><small>Titular</small><b>${CUENTA.titular}</b></div><div><small>${CUENTA.etiqueta}</small><b>${fmt(CUENTA.numero)}</b><button id="cp">Copiar número</button></div>`};
$('#pb').onclick=e=>{if(e.target.id=='cp'){(navigator.clipboard?navigator.clipboard.writeText(CUENTA.numero):Promise.reject()).then(()=>e.target.textContent='Número copiado',()=>e.target.textContent=fmt(CUENTA.numero))}};
{const s=document.createElement('style');s.textContent='#menu{order:-1}';document.head.appendChild(s)}
const mixc=(c,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(1-t)+255*t).toString(16).padStart(2,'0')).join('');
D.find(g=>g[0]=='Frappes')[2].forEach(it=>{it[1]=it[1].flatMap(x=>x[1]=='Frappé'?[['f','Leche',mixc(x[2],.2),x[3]/2],['f','Hielo molido',x[2],x[3]/2]]:[x])});
{const lim=()=>$('#st').querySelectorAll('li').forEach(li=>{if(/^(Vaso|Tapa|Tapa y popote|Plato|Bowl)$/.test(li.textContent))li.remove()});new MutationObserver(lim).observe($('#st'),{childList:true});lim()}
upd();draw();
