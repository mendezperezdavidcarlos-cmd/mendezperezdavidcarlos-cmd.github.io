// Solo se envía el pedido junto con el comprobante de pago
$('#snd').hidden=true;
$('#pw').textContent='Ya pagué · Enviar pedido y comprobante por WhatsApp';
$('#pw').insertAdjacentHTML('afterend','<small>Se abrirá WhatsApp con tu pedido ya escrito. Adjunta tu comprobante de transferencia antes de enviar.</small>');
// Las leches no tienen costo extra
MK.forEach(k=>k[1]=0);
// Nota pequeña (por ejemplo "Solo por temporada")
{const s=document.createElement('style');s.textContent='li small.tmp{font:italic 500 .72rem Jost,sans-serif;opacity:.8;white-space:nowrap}';document.head.appendChild(s)}
