(async()=>{const C={m1:['m1_0','m1_1','m1_2','m1_3'],m2:['m2_0','m2_1','m2_2'],m3:['m3_0','m3_1','m3_2'],m4:['m4_0'],m5:['m5y']};
try{await Promise.all(Object.keys(C).map(async k=>{let s='';for(const n of C[k])s+=(await(await fetch('c/'+n+'.txt')).text()).trim();
s=s.replace(/\{(\w+):(\d+)\}/g,(_,t,n)=>t.repeat(+n));
document.documentElement.style.setProperty('--'+k,'url("data:image/png;base64,'+s+'")')}));document.documentElement.classList.add('ok')}catch(e){}})();
const P={}; // Precios: agrega aquí, por nombre. Ej: P['Matcha Latte']={12:45,16:55}; P['Sándwich']=70;
const NS='http://www.w3.org/2000/svg',$=s=>document.querySelector(s);
const gp=(n,s)=>{const p=P[n];return p==null?null:typeof p=='object'?(p[s]??null):p};const F=n=>{const p=P[n];return p==null?'$00.00':typeof p=='object'?Object.values(p).map(v=>'$'+v).join(' / '):'$'+p.toFixed(2)};
const fr=['f','Frappé','#D9BC9B',40],ice=['i','Hielo'],cr=['c','Crema batida'];
const D=[
['Matcha','s',[
['Matcha Latte',[['f','Leche','#F4EADA',50],ice,['f','Matcha','#8FAE5A',28]]],
['Strawberry Matcha',[['f','Fresa','#E8667B',20],['f','Leche','#F4EADA',32],ice,['f','Matcha','#8FAE5A',24]]],
['Coconut Matcha',[['f','Crema de coco','#FBF5EA',20],['f','Leche','#F4EADA',32],ice,['f','Matcha','#8FAE5A',24]]],
['Vainilla Matcha',[['f','Vainilla','#F0D79A',20],['f','Leche','#F4EADA',32],ice,['f','Matcha','#8FAE5A',24]]],
['Mango Matcha',[['f','Mango','#F6B52E',24],['f','Leche','#F4EADA',30],ice,['f','Matcha','#8FAE5A',22]],null,null,'Solo por temporada']]],
['Frappes','p',[
['Coffee',[['f','Café','#7B4B30',26],['f','Frappé','#D9BC9B',40],cr]],
['Moka',[['f','Chocolate','#4A2B20',20],['f','Café','#7B4B30',20],['f','Frappé','#CBA886',30],cr,['t','Chocolate rallado','#4A2B20']]],
['Mazapan',[['f','Frappé','#E8CDA0',58],cr,['t','Mazapán','#E9BE7C']]],
['Oreo',[['f','Galleta molida','#3A2A27',18],['f','Frappé','#E9E0D4',40],cr,['t','Galleta Oreo','#3A2A27']]]]],
['Bebidas',null,[
['Smoothies',[['f','Yogurt','#F7C6D4',26],['f','Fruta','#E5638C',36],['t','Fruta fresca','#E5638C',7]]],
['Secret Drink',[['f','???','#B79CE0',26],['f','???','#F2A3C4',26],ice,['f','???','#7FD6C8',18]]],['Chocomilk',[['f','Chocolate','#4A2B20',20],['f','Leche','#F4EADA',40],ice,['f','Chocomilk','#8A5436',28]]]]],
['Extras',null,[
['Ensaladas',[['v','Lechuga','#7DBB4B'],['o','Tomate','#E5503F'],['r','Pollo','#F0CF9A'],['a','Aguacate','#B7CF6B'],['z','Aderezo','#FFF7EA']],'sa','Ensalada'],
['Sándwich',[['b','Pan','#E3B16B',24],['l','Lechuga','#7DBB4B',14],['m','Tomate','#E5503F',12,122],['m','Pollo','#F0CF9A',16],['b','Pan','#E3B16B',22],['m','Queso','#F6C945',8,146],['l','Lechuga','#7DBB4B',14],['b','Pan','#E3B16B',26]],'sw','Club Sándwich'],
['Roles minis',[['b','Masa','#E8B96E',14,104],['m','Canela y azúcar','#B5651D',6,96],['b','Masa','#E8B96E',14,104],['m','Glaseado','#FFF6E5',7,108]],'pi','Roles minis'],
['Roles de canela',[['b','Masa','#E8B96E',20,136],['m','Canela y azúcar','#B5651D',8,126],['b','Masa','#E8B96E',20,136],['m','Glaseado','#FFF6E5',9,140]],'pi','Roles de canela'],
['Panqué de chocolate',[['b','Panqué de chocolate','#5A3220',34,136],['m','Betún de chocolate','#3A2018',9,140]],'pi','Panqué de chocolate']]]];
const FIG={s:`<div class="fig s"><i class="ch"></i><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`,p:`<div class="fig p"><i class="ch"></i><b class="eye" style="left:47%;top:57.8%"></b><b class="eye" style="left:54%;top:53.7%"></b></div>`};
D.forEach(([g,im,items])=>{const s=document.createElement('section');s.className='grp';
 s.innerHTML=`<div class="gh">${FIG[im]||''}<h2>${g}</h2></div><ul>`+items.map(([n,st,,,nt],k)=>`<li>${st?`<button data-g="${g}" data-k="${k}">`:'<div class="row">'}<span>${n}</span>${nt?`<small class="tmp">${nt}</small>`:''}<b>${F(n)}</b>${st?'</button>':'</div>'}</li>`).join('')+'</ul>';
 $('#menu').appendChild(s)});
let bid=0,cur=null,sz=12,qn=1;
const wavy=(x,w,y,h)=>{const n=7,s=w/n;return `M${x} ${y+h}V${y+5}`+Array.from({length:n},(_,i)=>`q${s/2} ${i%2?11:-11} ${s} 0`).join('')+`V${y+h}z`};
