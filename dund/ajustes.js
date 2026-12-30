// Pedido: el cliente arma su pedido, ve el aviso de pago anticipado con los datos de transferencia y lo envía por WhatsApp
const WA2='529514697587';// número de WhatsApp de la cafetería con lada de país, ej. '5219511234567'
CUENTA.numero='5428785139230063';
{const s=document.createElement('style');s.textContent='li small.tmp{font:italic 500 .72rem Jost,sans-serif;opacity:.8;white-space:nowrap}';document.head.appendChild(s)}
MK.length=0;MK.push(['Leche deslactosada',0],['Leche de avena',10],['Leche de almendra',10],['Leche de coco',10],['Leche de soya',10]);// la deslactosada viene incluida; las demás suman $10
{const _u=upd;upd=function(){if(cur.n=='Expreso')cur.food=true;_u();if(cur.n=='Secret Drink')$('#pr').textContent=sz+' oz · $??';document.querySelectorAll('#opts .og small').forEach(s=>{if(s.textContent=='Tipo de leche')s.textContent='Tipo de leche · $10 extra si no es deslactosada'})}}
{const _d=draw;draw=function(){_d();document.querySelectorAll('#ci .ci').forEach(r=>{if(/Secret Drink/.test(r.querySelector('span').textContent))r.querySelector('b').textContent='$??'})}}
upd();
// Estilo del menú físico: precios en dos columnas, mascota sobre el logo y títulos 12oz / 16oz
document.querySelectorAll('#menu .grp').forEach(g=>{
 g.querySelectorAll('li button').forEach(b=>{const p=b.querySelector('b'),t=p.textContent.trim(),v=t==='$00.00'?[]:t.split(' / ');p.outerHTML='<span class="pp">'+v.map(x=>'<b>'+x+'</b>').join('')+'</span>'});
 if(g.querySelector('h2').textContent!='Extras')g.querySelector('.gh').insertAdjacentHTML('afterend','<div class="cols"><span>12oz</span><span>16oz</span></div>')});
$('header.hero').insertAdjacentHTML('afterbegin','<div class="fig s mascota"><i class="ch"></i><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>');
$('#pay').hidden=true;
$('#snd').textContent='Realizar pedido';
$('#snd').onclick=$('#pay').onclick;
$('#pm h2').textContent='Pago anticipado';
$('#pm p').innerHTML='Para poder trabajar tu pedido necesitamos tu <b>pago por anticipado</b>.<br>1. Haz tu transferencia con los datos de arriba.<br>2. Toca el botón de abajo: se abrirá WhatsApp con tu pedido ya escrito.<br>3. Adjunta tu comprobante de pago y envía el mensaje.';
$('#pw').textContent='Enviar pedido por WhatsApp';
$('#pw').insertAdjacentHTML('afterend','<small>Se abrirá WhatsApp con tu pedido ya escrito. Adjunta tu comprobante de transferencia antes de enviar.</small>');
$('#pw').onclick=()=>{const nm=$('#cn').value.trim(),{t,m}=sum(),no=$('#cno').value.trim(),txt=[`Hola, soy ${nm}. Ya realicé mi pago por transferencia${m?'':' de '+M(t)} y te comparto mi comprobante. Este es mi pedido en DUND:`,...cart.map(x=>'• '+ln2(x)),no&&'Notas: '+no].filter(Boolean).join('\n');
 if(WA2)open('https://wa.me/'+WA2+'?text='+encodeURIComponent(txt),'_blank');else(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>$('#pmsg').textContent='Mensaje copiado. Aún falta configurar el WhatsApp de la cafetería.',()=>$('#pmsg').textContent=txt)};
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
