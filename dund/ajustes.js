// Menú solo para ver cómo se arma cada bebida: sin carrito, sin pago y sin envío de pedidos (el pedido se lleva en el punto de venta)
{const s=document.createElement('style');s.textContent='#fab,#cart,#add,.qty,.pm{display:none!important}li small.tmp{font:italic 500 .72rem Jost,sans-serif;opacity:.8;white-space:nowrap}';document.head.appendChild(s)}
MK.forEach(k=>k[1]=0);
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
