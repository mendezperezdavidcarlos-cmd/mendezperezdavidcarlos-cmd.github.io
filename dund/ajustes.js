// Solo se envía el pedido junto con el comprobante de pago
$('#snd').hidden=true;
$('#pw').textContent='Ya pagué · Enviar pedido y comprobante por WhatsApp';
$('#pw').insertAdjacentHTML('afterend','<small>Se abrirá WhatsApp con tu pedido ya escrito. Adjunta tu comprobante de transferencia antes de enviar.</small>');
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
