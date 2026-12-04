 
function R(id,h){document.getElementById(id).innerHTML=h}
var EJ='<div class="ej">Esta pantalla todavía tiene datos de ejemplo</div>';
var RU=window.RUMBO||null;
function fm(n){return String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function U(n){return n==null?'Sin dato':(Math.round(n)<0?'− ':'')+'USD '+fm(n)}
function P(n){return n==null?'Sin dato':(Math.round(n)<0?'− ':'')+'$ '+fm(n)}
function S(n){return n==null?'Sin dato':(Math.round(n)<0?'− ':'+ ')+fm(n)}
function N(n){return n==null?'Sin dato':(Math.round(n)<0?'− ':'')+fm(n)}
function dc(x,d){return Math.abs(x).toFixed(d).replace('.',',')}
function pc(x,d){return x==null?'Sin dato':(x<0?'− ':'')+dc(x*100,d||0)+'%'}
function pcs(x,d){return x==null?'Sin dato':(x<0?'− ':'+ ')+dc(x*100,d||0)+'%'}
function flecha(x){return x<0?'▼':'▲'}
function clase(x){return x<0?'baja':'sube'}
var MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
function mesN(ym){return ym?MESES[+ym.slice(5,7)-1]:''}
function cap(s){return s?s[0].toUpperCase()+s.slice(1):s}
function inicial(ym){return 'EFMAMJJASOND'[+ym.slice(5,7)-1]}
function fecha(iso){var d=new Date(iso.slice(0,10)+'T12:00:00');return d}
function diaCorto(iso){var d=fecha(iso);return DIAS[d.getDay()].slice(0,3)+' '+d.getDate()}
function ddmmm(iso){return +iso.slice(8,10)+'-'+MESES[+iso.slice(5,7)-1].slice(0,3)}
var PAL=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte'];
function pal(n){return n<PAL.length?PAL[n]:String(n)}
function fraccion(r){return r<0.2?'menos de un quinto':r<0.29?'un cuarto':r<0.42?'un tercio':r<0.58?'la mitad':r<0.8?'dos tercios':'casi todo'}
function mesesTxt(m){return m==null?'Sin dato':Math.round(m)+(Math.round(m)===1?' mes':' meses')}
var TXT={coachInv:'',coachPrev:'',dorsoPrev:'',endeudar:'',restaurantes:''};
if(window.RUMBO&&window.RUMBO.textos)Object.assign(TXT,window.RUMBO.textos);
var NOMBRE=window.RUMBO&&window.RUMBO.hogar?window.RUMBO.hogar.nombre:'';
var CASA=!(window.RUMBO&&window.RUMBO.hogar&&window.RUMBO.hogar.metas&&window.RUMBO.hogar.metas.casa===false);
if(RU){
var M=RU.meses,UC=RU.ultimo_cerrado,PV=RU.previsto,INV=RU.inversiones,PA=RU.pais,AF=RU.afuera||{},IN=RU.indemnizacion,
    LI=RU.libertad,PS=RU.pasivos,TJ=RU.tarjetas,mUC=mesN(M[UC]),mPV=PV!=null?mesN(M[PV]):null,
    MI_IND=IN?M.indexOf(IN.mes):-1,HOY=fecha(RU.hoy),DUC=TJ.por_mes[M[UC]]||null;
function rubroDe(det,nombre){return det?det.rubros.filter(function(r){return r.rubro===nombre})[0]:null}
var invRend=INV?INV.rend:null,invRes=INV?INV.resultado:null;
var ahoInd=RU.anio.ahorro_mes;
var RE_RENTA=(RU.real_estate.items.filter(function(x){return !x.es_lote})[0]||{nombre:'Real estate'}).nombre;
var vence=RU.tarjetas_a_pagar.filter(function(t){return t.vence>RU.hoy});
var infl=PA.inflacion,inflU=infl.length?infl[infl.length-1]:null;
var prevE=PV!=null?RU.ingresos[PV]:null,prevS=PV!=null?RU.egresos[PV]:null;
function tesoro(k,t){var d=AF[k];return '<div class="blanca"><span class="et">'+t+'</span><div class="num" style="font-size:26px">'+(d?dc(d.hoy,2)+'%':'Sin dato')+'</div>'+
 (d?'<span class="chip">1 de enero: '+dc(d.inicio,2)+'%</span>':'')+'</div>'}
function indice(k,t){var d=AF[k];return '<div class="blanca"><span class="et">'+t+'</span><div class="num" style="font-size:26px">'+(d?pcs(d.anio,1):'Sin dato')+'</div>'+
 (d?'<p class="nota" style="margin:4px 0 0">Si comprabas el 1 de enero, hoy tendrías '+pcs(d.anio,1)+'.</p>':'')+'</div>'}
var afLect=(function(){var T=AF.tesoro_3m,I=AF.inflacion_eeuu;if(!T||!I)return null;var d=T.hoy-I.anual*100,a=dc(Math.abs(d),1);
 return {t:T.hoy,i:I.anual,txt:Math.abs(d)<0.05?'La tasa más segura empata con la inflación: guarda el valor y nada más.'
  :d>0?'La tasa más segura le gana a la inflación por '+a+(a==='1,0'?' punto.':' puntos.')
  :'La tasa más segura queda '+a+(a==='1,0'?' punto':' puntos')+' abajo de la inflación: ahí un dólar pierde poder de compra.'}})();
function rango(k,t){var d=AF[k];return d?t+': mínimo '+dc(d.minimo,2)+'% y máximo '+dc(d.maximo,2)+'% en el año.':t+': sin dato.'}
var afFecha=['tesoro_3m','tesoro_10a','nasdaq','sp500'].map(function(k){return AF[k]&&AF[k].fecha}).filter(Boolean).sort().pop();
R('v-inicio',`
<header><small>${DIAS[HOY.getDay()]} ${HOY.getDate()} de ${MESES[HOY.getMonth()]} · cierre de ${mUC}</small><h1>Buen día, ${NOMBRE}</h1></header>
<div class="glass" id="pn" style="cursor:pointer">
 <div class="fila"><span class="et">Patrimonio neto</span>${invRend!=null?`<span class="${clase(invRend)}">${flecha(invRend)} ${dc(invRend*100,1)}% lo invertido, en el año</span>`:''}</div>
 <div class="num" data-usd="${Math.round(RU.patrimonio)}">${U(RU.patrimonio)}</div>
 <div class="tres"><span data-ir="caja">Disponible ›<b data-usd="${Math.round(RU.disponible.total)}">${U(RU.disponible.total)}</b></span><span data-ir="inv">Invertido ›<b data-usd="${Math.round(RU.invertido)}">${U(RU.invertido)}</b></span><span data-ir="balance">Real estate ›<b data-usd="${Math.round(RU.real_estate.total)}">${U(RU.real_estate.total)}</b></span></div>
 <div class="acciones">
  <button data-h="anotar"><i>＋</i>Cargar</button><button data-h="foto"><i>◎</i>Tickets</button><button data-h="moneda"><i>⇄</i><span id="mon-t">Ver en pesos</span></button><button data-h="coach"><i>✦</i>Coach</button>
 </div>
</div>
<div class="tira">
 ${IN?`<div class="tj t1"><div><span class="et">Indemnización</span><div class="num">${pc(IN.queda_pct)} queda</div></div>
  <div><div class="barra"><b style="width:${Math.round((1-IN.queda_pct)*100)}%"></b></div><p>Desde ${mesN(RU.rojo_desde)} salieron <b>${U(IN.salio)}</b>. A este ritmo alcanza unos <b>${mesesTxt(IN.meses)}</b>.</p></div></div>`:''}
 <div class="tj t4"><div><span class="et">Colchón total</span><div class="num">${dc(RU.liquido/RU.gasto_promedio,1)} meses</div></div>
  <div><div class="barra"><b style="width:${Math.min(100,Math.round(RU.liquido/RU.gasto_promedio/24*100))}%"></b></div><p>${U(RU.liquido)} líquidos contra ${U(RU.gasto_promedio)} de gasto por mes, sin ningún ingreso.</p></div></div>
 ${PV!=null?`<div class="tj t5"><div><span class="et">${cap(mPV)}, estimado</span><div class="num">${prevE-prevS<0?'− ':'+ '}USD ${fm(prevE-prevS)}</div></div>
  <div><div class="duo"><span>Entra</span><div class="barra"><b style="width:${Math.round(prevE/Math.max(prevE,prevS)*100)}%"></b></div><b>${N(prevE)}</b></div>
  <div class="duo"><span>Sale</span><div class="barra"><b style="width:${Math.round(prevS/Math.max(prevE,prevS)*100)}%;background:#F6C445"></b></div><b>${N(prevS)}</b></div></div></div>`:''}
 <div class="tj t2"><div><span class="et">Libertad · estimado</span><div class="num">${pc(LI.pct)}</div></div>
  <div><div class="barra"><b style="width:${Math.round(LI.pct*100)}%"></b></div><p>Tus activos pagan unos ${U(LI.total)} de los ${N(RU.gasto_promedio)} que gastás por mes.</p></div></div>
 <div class="tj t3"><div><span class="et">Ahorro del año</span><div class="num">${pc(RU.anio.ahorro)}</div></div>
  <div><div class="barra"><b style="width:${Math.max(0,Math.min(100,Math.round(RU.anio.ahorro/0.3*100)))}%"></b></div><p>${IN?'Es por la liquidación de '+mesN(IN.mes)+'. Desde '+mesN(RU.rojo_desde)+', cada mes da negativo.':'Entraron '+U(RU.anio.entro)+' y salieron '+U(RU.anio.salio)+' en el año.'}</p></div></div>
 <div class="tj t6 gira" id="m2"${CASA?'':' hidden style="display:none"'}>
  <div class="cara frente"><div><span class="et">La casa, hoy</span><div class="num"><span id="m2-n">${RU.casa.m2==null?'?':dc(RU.casa.m2,1)}</span> m²</div></div>
   <div><div class="barra"><b id="m2-b" style="width:25%"></b></div><p id="m2-f">Falta el valor del lote: tocá para cargarlo.</p></div></div>
  <div class="cara dorso"><span class="et">Tus supuestos</span>
   <label>Cuánto de tus activos usarías: <b id="m2-pt">${Math.round(RU.casa.pct)}%</b>
    <div class="desl"><input id="m2-p" type="range" min="0" max="100" step="1" value="${Math.round(RU.casa.pct)}" list="m2-tr"><input id="m2-pn" type="number" inputmode="numeric" min="0" max="100" value="${Math.round(RU.casa.pct)}"></div>
    <datalist id="m2-tr"><option value="0"><option value="10"><option value="20"><option value="30"><option value="40"><option value="50"><option value="60"><option value="70"><option value="80"><option value="90"><option value="100"></datalist></label>
   <div class="dos"><label>Valor del m² (USD)<input id="m2-v" type="number" inputmode="numeric" value="${Math.round(RU.casa.m2_usd)}" step="50"></label>
   <label>Valor del lote (USD)<input id="m2-l" type="number" inputmode="numeric" value="${Math.round(RU.casa.lote)}" step="1000"></label></div>
   <p><span id="m2-d"></span> Lo que no usás queda de colchón. <u id="m2-ok">Listo ↻</u></p></div>
 </div>
</div>
<p class="nota" id="tj-n">Deslizá para ver las tarjetas. Mantené apretada una para ordenarlas.</p>
<div class="coach">
 <span class="et">Tu coach · ${mUC}</span>
 <p>${cap(mUC)} cerró ${RU.ingresos[UC]<RU.egresos[UC]?'en rojo':'en verde'}: entraron ${U(RU.ingresos[UC])} y salieron ${N(RU.egresos[UC])}. ${RU.rojo>0?`Desde ${mesN(RU.rojo_desde)}, el ahorro pone unos ${U(RU.rojo)} por mes.`:`Desde ${mesN(RU.rojo_desde)}, quedan unos ${U(-RU.rojo)} por mes.`}</p>
 <div class="pasos">
  ${INV?`<div><b>1.</b> Lo invertido ${invRend<0?'pierde':'gana'} ${dc(invRend*100,1)}% en el año (${invRes<0?'− ':'+ '}USD ${fm(invRes)}). ${TXT.coachInv}</div>`:''}
  ${INV?`<div><b>2.</b> El ${pc(RU.fondos_valor/INV.total)} de lo invertido está en fondos de liquidez. Es tu colchón y rinde poco: ${dc(INV.bloques.filter(function(b){return b.k==='IOLDOLD'})[0].rend*100,1)}% en dólares.</div>`:''}
  ${PV!=null?`<div><b>3.</b> ${cap(mPV)} viene parecido: unos ${U(Math.abs(prevE-prevS))} en ${prevE<prevS?'rojo':'verde'}. ${TXT.coachPrev}</div>`:''}
 </div>
</div>
<h2>Vence pronto</h2>
<div class="blanca lista">
 ${vence.map(function(t){return '<div class="it"><div class="ic">💳</div><div class="tx"><b>'+t.tarjeta+'</b><span>'+diaCorto(t.vence)+' · '+(t.usd?'pesos netos de percepciones':'sin dólares')+'</span></div><div class="mt">'+P(t.ars)+(t.usd?'<span>+ USD '+fm(t.usd)+'</span>':'')+'</div></div>'}).join('')||'<p class="nota" style="margin:0">No vence ninguna tarjeta.</p>'}
</div>
<h2>El país</h2>
<div class="pub"><div class="par">
 <div class="blanca" data-hoja="g-dolar" style="cursor:pointer"><span class="et">Dólar MEP ›</span><div class="num" style="font-size:26px">${P(PA.mep)}</div><span class="chip al">${flecha(PA.dolar_anio)} ${dc(PA.dolar_anio*100,1)}% en el año</span></div>
 <div class="blanca" data-hoja="g-infl" style="cursor:pointer"><span class="et">Inflación${inflU?' de '+mesN(inflU.mes):''} ›</span><div class="num" style="font-size:26px">${inflU?dc(inflU.valor,1)+'%':'Sin dato'}</div>${inflU?`<span class="chip al">${dc(PA.inflacion_anio*100,1)}% de ${mesN(infl[0].mes)} a ${mesN(inflU.mes)}</span>`:''}</div>
</div>
<div class="par" style="margin-top:12px">
 <div class="blanca" data-hoja="g-cons" style="cursor:pointer"><span class="et">Construcción ›</span><div class="num" style="font-size:26px">${dc(PA.construccion_anio*100,1)}%</div><p class="nota" style="margin:4px 0 0">De enero a ${mesN(PA.construccion_hasta)}, según tu planilla.</p></div>
 <div class="blanca" data-hoja="g-dolar" style="cursor:pointer"><span class="et">Dólar oficial ›</span><div class="num" style="font-size:26px">${P(PA.oficial)}</div><p class="nota" style="margin:4px 0 0">Precio de venta.</p></div>
</div>
${inflU?`<div class="coach">
 <span class="et">Pesos contra dólares, en ${RU.hoy.slice(0,4)}</span>
 <p>Los precios subieron ${pc(PA.inflacion_anio)} y el dólar ${pc(PA.dolar_anio)}. Un dólar guardado compra hoy un ${pc(1-(1+PA.dolar_anio)/(1+PA.inflacion_anio))} menos que en enero.</p>
 <div class="pasos"><div>Para no perder contra los precios, los pesos tenían que rendir más de <b>${pc(PA.inflacion_anio)}</b> en ${pal(infl.length)} meses.</div></div>
</div>`:''}
<div class="blanca" style="margin-top:12px">
 <div class="fila"><b>Inflación de cada mes</b><span style="font-size:13px;color:var(--ink3)">en %</span></div>
 <div class="meses" id="pa-i" style="height:96px"></div>
 <div class="fila" style="margin-top:14px"><b>Dólar de cada mes</b><span style="font-size:13px;color:var(--ink3)">en pesos</span></div>
 <div class="meses" id="pa-d" style="height:96px"></div>
 <p class="nota">Dólar de hoy: ${PA.dolar_fuente==='dolarapi'?'dolarapi.com, '+ddmmm(PA.dolar_fecha)+' '+PA.dolar_fecha.slice(11,16):'tu planilla, porque dolarapi no respondió'}. Inflación: ${PA.inflacion_fuente==='INDEC'?'INDEC':'tu planilla'}${inflU?', hasta '+mesN(inflU.mes)+(inflU.mes<M[UC]?'; '+mesN(M[UC])+' todavía no salió':''):''}. Dólar de cada mes y construcción: tu planilla.</p>
</div>
<h2>Contexto internacional</h2>
<div class="par" data-hoja="g-tesoro" style="cursor:pointer">
 ${tesoro('tesoro_3m','Tesoro de Estados Unidos, a 3 meses ›')}
 ${tesoro('tesoro_10a','Tesoro de Estados Unidos, a 10 años ›')}
</div>
<div class="par" style="margin-top:12px;cursor:pointer" data-hoja="g-bolsa">
 ${indice('nasdaq','Nasdaq en el año ›')}
 ${indice('sp500','S&amp;P 500 en el año ›')}
</div>
<div class="blanca" data-hoja="g-infl-us" style="margin-top:12px;cursor:pointer"><span class="et">Inflación de Estados Unidos ›</span><div class="num" style="font-size:26px">${AF.inflacion_eeuu?pc(AF.inflacion_eeuu.anual,1):'Sin dato'}</div><p class="nota" style="margin:4px 0 0">${AF.inflacion_eeuu?'En un año, a '+mesN(AF.inflacion_eeuu.mes)+'.':'La fuente no respondió.'}</p></div>
${afLect?`<div class="coach">
 <span class="et">Dólares contra precios de Estados Unidos</span>
 <p>El Tesoro a 3 meses paga ${dc(afLect.t,1)}% por año y los precios allá subieron ${pc(afLect.i,1)} en un año. ${afLect.txt}</p>
 <div class="pasos"><div>Un dólar que rinde menos de <b>${pc(afLect.i,1)}</b> por año compra cada vez menos, aunque siga siendo un dólar.</div>${AF.sp500?`<div>La bolsa lleva ${pcs(AF.sp500.anio,1)} en lo que va del año (S&amp;P 500). Es otro plazo y otro riesgo: sube y baja.</div>`:''}</div>
</div>`:''}
<p class="nota">Tocá una tarjeta para ver su gráfico. Yahoo Finance${afFecha?', último cierre del '+ddmmm(afFecha):': sin dato'}.</p>
</div>
${RU.avisos.length?'<p class="nota">Datos que faltan: '+RU.avisos.join(' ')+'</p>':''}`);
var bl=function(k){return INV?INV.bloques.filter(function(b){return b.k===k})[0]:null};
var acc=INV?(INV.cedears.valor*INV.cedears.rend+INV.binance.valor*INV.binance.rend)/(INV.cedears.valor+INV.binance.valor):null;
var reNota=function(x){var p=(x.nota||'').split('. '),r=p.slice(1).join('. ').replace(/; /g,', ');return 'Tu estimación del '+ddmmm(RU.real_estate.leida)+(r?' · '+r.charAt(0).toLowerCase()+r.slice(1):'')};
var otrosIng=RU.ingresos[UC]-RU.renta[UC];
var parteRE=RU.real_estate.total/RU.activos;
var ZONAS=window.ZONAS=[{d:0,h:.25,c:'#D5452E',n:'Aprendiz'},{d:.25,h:.5,c:'#E6B93C',n:'Constructor'},
 {d:.5,h:.75,c:'#9CC56F',n:'Inversor'},{d:.75,h:1,c:'#3B7A4B',n:'Maestro'}];
var LIBRE={d:1,n:'Libre'};
var zHoy=LI.pct>=1?LIBRE:ZONAS.filter(function(z){return LI.pct<z.h})[0],
    zSig=LI.pct>=1?null:(ZONAS[ZONAS.indexOf(zHoy)+1]||LIBRE);
var ZCMP=[LI.anterior,LI.inicio&&LI.anterior&&LI.inicio.mes!==LI.anterior.mes?LI.inicio:null].filter(Boolean).map(function(a){
 var d=Math.round(LI.pct*100)-Math.round(a.pct*100);
 return {p:Math.max(0,Math.min(1,a.pct)),d:d,t:d===0?'Igual que en '+mesN(a.mes):(d>0?'▲ ':'▼ ')+Math.abs(d)+(Math.abs(d)===1?' punto':' puntos')+' desde '+mesN(a.mes)}});
function medidor(v){var cx=75,cy=74,r=58,p=Math.max(0,Math.min(1,v)),
  pt=function(x,rr){var t=Math.PI*(1-x);return (cx+rr*Math.cos(t)).toFixed(1)+' '+(cy-rr*Math.sin(t)).toFixed(1)};
 var arcos=ZONAS.map(function(z){return '<path d="M'+pt(z.d+.006,r)+' A'+r+' '+r+' 0 0 1 '+pt(z.h-.006,r)+'" fill="none" stroke="'+z.c+'" stroke-width="15"/>'}).join('');
 return '<svg viewBox="0 0 150 86" role="img" aria-label="Medidor: '+Math.round(p*100)+'% del gasto cubierto">'+
  '<mask id="med-m" maskUnits="userSpaceOnUse" x="0" y="0" width="150" height="86"><path class="rec" pathLength="100" style="--o:'+(100-p*100).toFixed(1)+'" d="M'+pt(0,r)+' A'+r+' '+r+' 0 0 1 '+pt(1,r)+'" fill="none" stroke="#fff" stroke-width="17"/></mask>'+
  '<g opacity=".26">'+arcos+'</g><g mask="url(#med-m)">'+arcos+'</g>'+
  ZCMP.map(function(c,i){return Math.abs(c.p-p)>=.005?'<g class="marca c'+i+'"><path d="M'+pt(c.p,r-10)+' L'+pt(c.p,r+10)+'" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M'+pt(c.p,r-10)+' L'+pt(c.p,r+10)+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></g>':''}).join('')+
  (zSig?'<text class="meta" x="'+pt(zSig.d,r+1).split(' ')[0]+'" y="'+pt(zSig.d,r+1).split(' ')[1]+'" text-anchor="middle" dominant-baseline="central" font-size="17">🏆</text>':'')+
  '<g class="ag" style="--a:'+(p*180).toFixed(1)+'deg"><g class="tb"><path d="M'+(cx-(r-12))+' '+cy+' L'+cx+' '+cy+'" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></g></g>'+
  '<circle cx="'+cx+'" cy="'+cy+'" r="7" fill="currentColor"/></svg>'}
R('v-activos',`
<header><small>A lo Padre Rico</small><h1>Activos y pasivos</h1></header>
<div class="glass fila">
 <div class="medidor cmp-0"${ZCMP.length>1?' id="med-cmp" role="button" aria-label="Cambiar la comparación" style="cursor:pointer"':''}>${medidor(LI.pct)}<b>${pc(LI.pct)}</b><small>del gasto cubierto</small>${ZCMP.map(function(c,i){return '<small class="cartel c'+i+' '+(c.d>0?'sube':c.d<0?'baja':'')+'" data-p="'+c.p+'">'+c.t.replace(' desde ','<br>desde ')+(ZCMP.length>1?' ⇄':'')+'</small>'}).join('')}</div>
 <div><span class="et">Salida de la carrera · estimado <span class="info" data-hoja="a-medidor" aria-label="Cómo se lee el medidor">i</span></span>
 <p style="margin:6px 0 0;font-size:15px">Tus activos generan unos <b>${U(LI.total)}</b> por mes. Tu gasto promedio es <b>${U(RU.gasto_promedio)}</b>.</p>
 <p style="margin:6px 0 0;font-size:14px">${zSig?'<b>Nivel '+zHoy.n+'.</b> Con '+U(Math.ceil(zSig.d*RU.gasto_promedio-LI.total))+' más por mes pasás a '+zSig.n+'.':'<b>'+zHoy.n+'.</b> Tus activos cubren todo el gasto.'}</p></div>
</div>
<h2>El cuadro de Padre Rico <span class="info" data-abre="ayuda" aria-label="Cómo se lee">i</span></h2>
<div class="cuadro">
 <div class="q qi"><span class="et">Ingresos</span><b>${U(RU.ingresos[UC])}</b><small>${cap(mUC)}</small></div>
 <div class="q qg"><span class="et">Gastos</span><b>${U(RU.egresos[UC])}</b><small>${cap(mUC)}</small></div>
 <div class="q qa"><span class="et">Activos</span><b>${U(RU.activos)}</b><small>Sin auto ni muebles</small></div>
 <div class="q qp"><span class="et">Pasivos</span><b>${U(PS.total)}</b><small>Tarjetas y cuotas que siguen</small></div>
</div>
<div class="seg" id="per" style="margin-top:22px"><button class="on" data-k="1">Por mes</button><button data-k="12">Por año</button></div>
<h2 style="margin-top:6px">Ponen plata en tu bolsillo <span class="info" data-hoja="a-ponen" aria-label="Cómo hacer que suba">i</span></h2>
<div class="blanca lista gen">
 <div class="it"><div class="ic">🏢</div><div class="tx"><b>${RE_RENTA}</b><span><i class="chip inv">Activo</i> Renta, desde ${mesN(RU.renta_desde)}</span></div><div class="mt"><em data-m="${Math.round(LI.renta)}" data-s="+"></em></div></div>
 <div class="it"><div class="ic">💧</div><div class="tx"><b>Fondos de liquidez</b><span><i class="chip inv">Activo</i> ${U(RU.fondos_valor)} · promedio del año</span></div><div class="mt"><em data-m="${Math.round(LI.fondos||0)}" data-s="+"></em></div></div>
 <div class="it"><div class="ic">🏛️</div><div class="tx"><b>Cupones de bonos</b><span><i class="chip inv">Activo</i> Galicia · promedio desde ${mesN(LI.cupones_desde)}</span></div><div class="mt"><em data-m="${Math.round(LI.cupones||0)}" data-s="+"></em></div></div>
 <div class="it" data-ir="inv" style="cursor:pointer"><div class="ic">📈</div><div class="tx"><b>Acciones y cripto ›</b><span><i class="chip inv">Activo</i> No pagan renta: suben o bajan</span></div><div class="mt" style="color:var(--${acc<0?'bad':'go'})">${pc(acc,1)}<span>en el año</span></div></div>
 <div class="it"><div class="ic">💼</div><div class="tx"><b>Otros ingresos del mes</b><span><i class="chip al">Trabajo</i> Según tu planilla, en pesos</span></div><div class="mt"><em data-m="${Math.round(otrosIng)}" data-s="+"></em></div></div>
</div>
<p class="nota">Los marcados Activo son los que mueven la aguja del medidor.</p>
<h2>Sacan plata de tu bolsillo <span class="info" data-hoja="a-sacan" aria-label="Qué hacer con el gasto">i</span></h2>
<div class="blanca lista con">
 <div class="it"><div class="ic">🧾</div><div class="tx"><b>Gasto del hogar</b><span>Promedio de ${M[0].slice(0,4)}</span></div><div class="mt"><em data-m="${Math.round(RU.gasto_promedio)}" data-s="−"></em></div></div>
</div>
<p class="nota">El detalle por rubro está en Mes, con los resúmenes de las tarjetas.</p>
<h2>No generan todavía</h2>
<div class="blanca lista">
 ${RU.real_estate.items.filter(function(x){return x.es_lote}).map(function(x){return '<div class="it"><div class="ic">🌳</div><div class="tx"><b>'+x.nombre+'</b><span>Tu estimación · hoy no hay compradores</span></div><div class="mt">'+U(x.usd)+'</div></div>'}).join('')}
 ${RU.opciones_planilla!=null?`<div class="it"><div class="ic">📜</div><div class="tx"><b>Acciones de tu empresa</b><span>Bloqueadas hasta ${INV&&INV.opciones?(INV.opciones.bloqueo_hasta.match(/\d{4}/)||[''])[0]:'Sin dato'}</span></div><div class="mt">${U(RU.opciones_planilla)}<span>en tu planilla</span></div></div>`:''}
</div>
<div class="atajo" data-ver="caja"><span>💵 Ver la caja, cuenta por cuenta</span><span>›</span></div>
<h2>A lo largo de los años</h2>
<div class="blanca">
 <div class="seg" id="hist"><button class="on" data-s="pn">Patrimonio</button><button data-s="ac">Activos</button><button data-s="pa">Pasivos</button></div>
 <div class="meses" id="hist-b" style="height:170px"></div>
 <p class="nota" id="hist-t"></p>
</div>
<h2 id="balance">Tu balance</h2>
<div class="blanca">
 <table class="bal">
  <tr class="gr"><td>Activo corriente</td><td></td></tr>
  <tr><td>Disponible<small>Efectivo y cuentas · planilla, ${mUC}</small></td><td>${N(RU.disponible.total)}</td></tr>
  <tr><td>Invertido<small>${['IOL','Galicia','Binance'].concat(RU.otros_invertidos.map(function(x){return x.nombre.split(' ')[0]})).join(', ')} · valor de hoy</small></td><td>${N(RU.invertido_balance+RU.otros_invertidos.reduce(function(s,x){return s+x.usd},0))}</td></tr>
  <tr><td>Renta por cobrar<small>${RE_RENTA}</small></td><td>${N(RU.renta_por_cobrar)}</td></tr>
  <tr class="gr"><td>Real estate y otros activos de largo plazo</td><td></td></tr>
  ${RU.real_estate.items.map(function(x){return '<tr><td>'+x.nombre+'<small>'+reNota(x)+'</small></td><td>'+N(x.usd)+'</td></tr>'}).join('')}
  ${RU.opciones_planilla!=null?`<tr><td>Acciones de tu empresa<small>Tu planilla${INV&&INV.opciones?' · al costo son '+N(INV.opciones.costo_usd):''}</small></td><td>${N(RU.opciones_planilla)}</td></tr>`:''}
  <tr class="gr"><td>Pasivo</td><td></td></tr>
  <tr><td>Tarjetas de ${mesN(PS.tarjetas_resumen)}<small>${cap(pal(PS.tarjetas_n))} resúmenes, al dólar de ${N(PS.tarjetas_dolar)}</small></td><td>− ${fm(PS.tarjetas)}</td></tr>
  <tr><td>Cuotas ya comprometidas<small>${PS.cuotas_n===1?'Una compra':cap(pal(PS.cuotas_n))+' compras'} en cuotas que ${PS.cuotas_n===1?'sigue':'siguen'} de ${mesN(PS.cuotas_desde)} en adelante</small></td><td>− ${fm(PS.cuotas)}</td></tr>
  <tr class="tot"><td>Patrimonio neto (USD)</td><td>${N(RU.patrimonio)}</td></tr>
  <tr class="gr"><td>Bienes de uso, fuera de la cuenta</td><td></td></tr>
  ${RU.bienes_de_uso.map(function(x){return '<tr><td>'+x.nombre+'<small>'+cap((x.fuente||'').replace('balance de la planilla','tu balance'))+'</small></td><td style="font-weight:400;color:var(--ink3)">'+N(x.usd)+'</td></tr>'}).join('')}
 </table>
 <p class="nota">El auto y los muebles se usan, no se venden: se muestran pero no suman al patrimonio. ${parteRE>0.5?'Algo más de la mitad':'Un '+pc(parteRE)} es real estate${RU.real_estate.lote>0?': el departamento, que se vende rápido, y el lote, que hoy no.':'.'}</p>
</div>
<h2>Qué tan sano está</h2>
<div class="par">
 <div class="blanca"><span class="et">Capital de trabajo <span class="info" data-hoja="a-capital" aria-label="Qué es el capital de trabajo">i</span></span><div class="num">${U(RU.capital_trabajo)}</div><p class="nota" style="margin:4px 0 0">Lo corriente menos tarjetas y cuotas.</p></div>
 <div class="blanca"><span class="et">Endeudamiento <span class="info" data-hoja="a-endeuda" aria-label="Qué es el endeudamiento">i</span></span><div class="num">${pc(RU.endeudamiento,1)}</div><p class="nota" style="margin:4px 0 0">Pasivo sobre activos.${RU.endeudamiento<0.05?' Casi nada.':''}</p></div>
</div>
<div class="blanca" style="margin-top:12px">
 <span class="et">Cuánto te podés endeudar <span class="info" data-hoja="a-cuota" aria-label="Cómo se calcula">i</span></span>
 <div class="num" style="font-size:30px">${TXT.endeudarTitulo||'Hoy conviene esperar'}</div>
 <p class="nota" style="margin:4px 0 0">${TXT.endeudar}</p>
</div>`);
var ICD={'Efectivo':'💵','Billetera virtual':'📱'},IP=RU.invertido_planilla||{};
function dice(k){return IP[k]!=null?' · tu planilla dice '+N(IP[k]):''}
var difPl=(IP.iol!=null&&IP.galicia!=null&&IP.binance!=null&&INV)?IP.iol+IP.galicia+IP.binance-INV.total:null;
R('v-caja',`
<header><small>Dónde está cada peso y cada dólar</small><h1>Caja</h1></header>
<div class="par">
 <div class="glass"><span class="et">Disponible ya</span><div class="num" style="font-size:28px">${U(RU.disponible.total)}</div><span class="chip">${dc(RU.disponible.total/RU.gasto_promedio,1)} meses</span></div>
 <div class="glass"><span class="et">Invertido</span><div class="num" style="font-size:28px">${U(RU.invertido)}</div><span class="chip inv">a 24 h o más</span></div>
</div>
<p class="nota" style="color:var(--ink2)">Dólar de referencia: ${P(RU.tc)} · el de tu planilla para ${mesN(RU.tc_mes)}</p>
<h2>Disponible</h2>
<div class="blanca lista">
 ${RU.disponible.items.map(function(x){return '<div class="it"><div class="ic">'+(ICD[x.nombre]||'🏦')+'</div><div class="tx"><b>'+x.nombre+'</b><span>'+x.quien+' · '+x.fuente+'</span></div><div class="mt">'+U(x.usd)+'</div></div>'}).join('')}
</div>
<h2>Invertido</h2>
<div class="blanca lista">
 ${INV?`<div class="it" data-ir="inv" style="cursor:pointer"><div class="ic">📈</div><div class="tx"><b>IOL ›</b><span>Valor de hoy${dice('iol')}</span></div><div class="mt">${U(INV.iol.valor)}</div></div>
 <div class="it"><div class="ic">🏛️</div><div class="tx"><b>Galicia, bonos</b><span>Valor de hoy${dice('galicia')}</span></div><div class="mt">${U(INV.galicia.valor)}</div></div>
 <div class="it"><div class="ic">🪙</div><div class="tx"><b>Binance</b><span>Valor de hoy${dice('binance')}</span></div><div class="mt">${U(INV.binance.valor)}</div></div>`:'<p class="nota" style="margin:0">Falta el balance de inversiones.</p>'}
 ${RU.opciones_planilla!=null?`<div class="it"><div class="ic">📜</div><div class="tx"><b>Acciones de tu empresa</b><span>Tu planilla · bloqueadas hasta ${INV&&INV.opciones?(INV.opciones.bloqueo_hasta.match(/\d{4}/)||[''])[0]:'Sin dato'}</span></div><div class="mt">${U(RU.opciones_planilla)}</div></div>`:''}
 ${RU.otros_invertidos.map(function(x){return '<div class="it"><div class="ic">🏦</div><div class="tx"><b>'+x.nombre+'</b><span>'+cap(x.fuente)+'</span></div><div class="mt">'+U(x.usd)+'</div></div>'}).join('')}
</div>
${difPl!=null?`<p class="nota">Lo invertido en tu planilla suma ${U(Math.abs(difPl))} ${difPl>0?'más':'menos'} que el valor de hoy. Acá va el de hoy.</p>`:''}`);
var ME=RU.ingresos,MS=RU.egresos;
var hb=TJ.habitos,CMs=TJ.consumo_meses,corte=CMs.indexOf(TJ.corte);
function antesDespues(v){if(corte<1)return null;var a=v.slice(0,corte),d=v.slice(corte),f=function(x){return x.reduce(function(s,y){return s+y},0)/x.length};return [Math.round(f(a)),Math.round(f(d))]}
function chipHab(v){var r=antesDespues(v);if(!r)return '';return '<span class="'+(r[1]<=r[0]?'sube':'baja')+'">'+(r[1]<=r[0]?'▼':'▲')+' de '+r[0]+' a '+r[1]+' por mes</span>'}
var mCorte=mesN(TJ.corte),mAntes=corte>0?mesN(CMs[corte-1]):'';
function picoTxt(v){var mx=Math.max.apply(null,v);return v[v.length-1]===mx&&mx>0?' '+cap(mesN(CMs[CMs.length-1]))+' fue el mes más alto del año, con '+mx+'.':''}
var cambio=['delivery','uber','restaurantes'].map(function(k){var r=antesDespues(hb[k]);return [k,r&&r[0]?Math.abs(r[1]-r[0])/r[0]:0]}).sort(function(a,b){return b[1]-a[1]})[0][0];
var hd=antesDespues(hb.delivery)||[0,0];
var liqM=IN?M.indexOf(IN.mes):-1;
var difSin=ME.map(function(e,i){return i===liqM?0:Math.abs(e-MS[i])});
var MONICO='<span class="mon-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8.5h15M15.5 5 19 8.5 15.5 12"/><path d="M20 15.5H5M8.5 12 5 15.5 8.5 19"/></svg></span>';
R('v-mes',`
<header><small id="mes-sub">Mes cerrado</small><h1>Tu mes</h1></header>
<div class="selm"><b id="mes-a" role="button" aria-label="Mes anterior">‹</b><span id="mes-n">${cap(mUC)}</span><b id="mes-p" role="button" aria-label="Mes siguiente">›</b></div>
<div class="blanca" style="margin-bottom:12px"><span class="et">Lo que salió cada mes · miles de dólares</span><div class="meses" id="mes-ctx" style="height:104px"></div><p class="nota" id="mes-ctx-n" style="margin:8px 0 0"></p></div>
<div class="glass">
 <div class="tresm"><div><span class="et">Entró</span><div class="num" id="mes-e">${N(ME[UC])}</div></div>
 <div><span class="et">Salió</span><div class="num" id="mes-s">${N(MS[UC])}</div></div>
 <div><span class="et">Quedó</span><div class="num" id="mes-q">${S(ME[UC]-MS[UC])}</div></div></div>
 <p class="nota" style="margin:8px 0 0">En dólares.</p>
</div>
<div id="mes-sin" hidden><h2 id="mes-st">Dónde se fue</h2><div class="blanca"><p style="margin:0;font-size:15px" id="mes-sx"></p></div></div>
<div id="mes-det">
<div class="coach" id="mes-co-b" hidden><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="et" id="mes-co-e">Tu coach</span><button type="button" id="mes-co-t" aria-expanded="true" style="background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff;border-radius:999px;padding:4px 12px;font:600 12px/1.4 system-ui,sans-serif;cursor:pointer">Plegar</button></div><p id="mes-co-pl" hidden style="margin:6px 0 0;font:400 14px/1.4 system-ui,sans-serif;color:rgba(255,255,255,.8)"></p><div id="mes-co"></div><p class="nota" id="mes-co-n" style="color:rgba(255,255,255,.7);margin:10px 0 0;font:400 13px/1.4 system-ui,sans-serif"></p></div>
<h2 id="mes-dt">Dónde se fue en ${mUC}</h2>
<div class="blanca">
 <div class="seg" id="origen"><button class="on" data-o="todo"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 3.5 8.5 12 13l8.5-4.5z"/><path d="M3.5 12.5 12 17l8.5-4.5"/><path d="M3.5 16.5 12 21l8.5-4.5"/></svg>Todo</button><button data-o="tarjeta"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/></svg>Con tarjeta</button><button data-o="sin"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>Sin tarjeta</button></div>
 <div class="seg" id="vista"><button class="on" data-v="mes" id="vista-m">${cap(mUC)}</button><button data-v="anio">Todo el año</button></div>
 <div id="vista-mes">
 <div class="fila" style="align-items:flex-start"><div><span class="et" id="mon2-e"></span><div class="num" style="font-size:28px" id="mon2-t"></div><span class="chip inv" id="mon2-c"></span></div>
  <div style="display:flex;align-items:center;gap:4px;flex:0 0 auto"><button type="button" class="monb" id="mon2" aria-label="Cambiar entre pesos y dólares">${MONICO}<span id="mon2-l">$</span></button><span class="info" data-hoja="m-efe" aria-label="Cómo se arma lo que va sin tarjeta">i</span></div></div>
 <p class="nota" style="margin:2px 0 8px" id="mon2-n"></p>
 <div class="lista" id="mes-rub"></div>
 <p class="nota" id="mes-ast"></p>
 </div>
 <div id="vista-anio" hidden><p class="nota" id="anio-rub-n" style="margin-top:0"></p><div class="lista" id="anio-rub"></div></div>
</div>
<div id="vista-mes2">
<div id="mes-rei-b" hidden><h2>Reintegros del mes</h2><div class="blanca"><span class="et" id="mes-rei-e"></span><div class="num" style="font-size:28px;color:#3B7A4B" id="mes-rei-t"></div><p class="nota" style="margin:2px 0 8px" id="mes-rei-n"></p><div class="lista" id="mes-rei"></div></div></div>
<div id="mes-nr-b"><h2>No reconozco</h2><div class="blanca lista" id="mes-nr"></div><p class="nota" id="mes-nr-n">Quedan anotados como pendientes.</p></div>
<div id="mes-pm-b"><h2>Para mirar</h2><div class="blanca lista" id="mes-pm"></div></div>
</div>
</div>
<div id="mes-cal-b" hidden><h2>Cierres y vencimientos</h2><div class="blanca lista" id="mes-cal"></div><p class="nota" id="mes-cal-n"></p></div>
<div id="mes-efe-b" hidden><h2>Sin tarjeta <span class="info" data-hoja="m-efe" aria-label="Cómo se arma">i</span></h2>
<div class="blanca">
 <span class="et">Efectivo, débito y transferencias</span><div class="num" style="font-size:28px" id="mes-efe-t"></div>
 <p class="nota" style="margin:2px 0 8px" id="mes-efe-n"></p>
 <div class="lista" id="mes-efe"></div>
</div></div>
<h2>Hábitos</h2>
<div class="blanca">
 <div class="seg" id="hb-seg"><button class="on" data-h="veces">Veces</button><button data-h="ticket">Ticket promedio</button><button data-h="monto">Monto</button></div>
 <div class="fila"><b>Delivery</b>${chipHab(hb.delivery)}</div>
 <div class="meses" id="hb-d" style="height:92px"></div>
 <p class="nota" style="margin:6px 0 14px">${RU.demo?'Pedidos por apps de delivery.':'Pedidos por apps de delivery.'}${corte>0?` Unos ${hd[0]} por mes hasta ${mAntes}; unos ${hd[1]} desde ${mCorte}.`:''}${cambio==='delivery'?' Es el hábito que más cambió.':''}</p>
 <div class="fila"><b>Uber y Cabify</b>${chipHab(hb.uber)}</div>
 <div class="meses" id="hb-u" style="height:92px"></div>
 <p class="nota" style="margin:6px 0 14px">Viajes.${picoTxt(hb.uber)}${cambio==='uber'?' Es el hábito que más cambió.':''}</p>
 <div class="fila"><b>Restaurantes y cafés</b>${chipHab(hb.restaurantes)}</div>
 <div class="meses" id="hb-r" style="height:92px"></div>
 <p class="nota" style="margin:6px 0 0">Cuenta los lugares que tu índice conoce y los que ubiqué por el nombre; puede faltar alguno nuevo.${picoTxt(hb.restaurantes)}${cambio==='restaurantes'?' Es el hábito que más cambió.':''}</p>
 <p class="nota" id="hb-n">Cada barra es un mes en que se pagó la tarjeta (las compras son casi todas del mes anterior), de${mesN(CMs[0])} de ${CMs[0].slice(0,4)} a ${mesN(CMs[CMs.length-1])} de ${CMs[CMs.length-1].slice(0,4)}.</p>
</div>
<h2>El año, mes a mes</h2>
<div class="blanca"><div class="dif" id="dif2" style="cursor:pointer"></div>
 <p class="nota">Lo que quedó cada mes, en dólares. Tocá un mes para verlo.${IN?' '+cap(mesN(IN.mes))+' es la liquidación ('+S(ME[liqM]-MS[liqM]).replace(/^([+−]) /,'$1 USD ')+'), cortado para que se vean los demás.':''}${PV!=null?' '+cap(mPV)+' es lo previsto.':''}</p></div>
<div class="par" style="margin-top:12px">
 <div class="blanca"><span class="et">Entró en el año</span><div class="num" style="font-size:24px">${U(RU.anio.entro)}</div></div>
 <div class="blanca"><span class="et">Salió en el año</span><div class="num" style="font-size:24px">${U(RU.anio.salio)}</div></div>
</div>
<div class="atajo" data-ver="forecast"><span>🔭 Ver el forecast del año</span><span>›</span></div>
<h2>Viajes del año</h2>
<div class="blanca">
 <div class="fila" style="margin-bottom:4px"><span class="et">En ${M[0].slice(0,4)}, ${pal(RU.viajes.length)} viajes</span><b class="mt">${U(RU.viajes.reduce(function(s,v){return s+v.usd},0))}</b></div>
 ${RU.viajes.map(function(v){var ic={'Praia do Forte':'🏖️','Ushuaia':'🏔️','Mendoza':'🍷'}[v.nombre]||'✈️';
  return '<details class="viaje"><summary><div class="ic">'+ic+'</div><div class="tx"><b>'+v.nombre+'</b><span>'+v.cuando+'</span></div><div class="mt">'+U(v.usd)+'</div></summary>'+
  '<table class="bal">'+v.detalle.map(function(d){return '<tr><td>'+d[0]+'</td><td>'+N(d[1])+'</td></tr>'}).join('')+'</table>'+
  (v.nota?'<p class="nota" style="margin:0 0 10px">'+v.nota+'.</p>':'')+'</details>'}).join('')}
 <p class="nota">De tu pestaña de viajes. Carilo, de diciembre de 2025, está en la planilla sin montos.</p>
</div>`);
var NOM={SPY:'S&P 500',AAPL:'Apple',KO:'Coca-Cola'};
var TES={trading:['Trading','Apuestas de semanas en tecnología. Es lo que más se mueve.'],core:['Core','Empresas grandes para tener de 6 a 12 meses.'],defensivos:['Defensivos','Oro, cobre y servicios públicos.']};
function tesis(k){var b=bl(k);if(!b)return '';return '<div class="tesis"><div class="fila"><h4>'+TES[k][0]+'</h4><b class="'+clase(b.rend)+'">'+pcs(b.rend,1)+'</b></div>'+
 '<p>'+TES[k][1]+' <b>'+pc(b.pct)+' de lo invertido · '+U(b.valor)+' · '+(b.resultado<0?'− ':'+ ')+'USD '+fm(b.resultado)+'.</b></p>'+
 b.top3.map(function(t){return '<div class="ins"><b>'+t.t+'</b><span>'+(NOM[t.t]||t.t)+'</span><span>'+U(t.valor)+'</span><b>'+pc(t.pct_bloque)+'</b></div>'}).join('')+'</div>'}
var LQ=INV?[['IOLDOLD','IOLDOLD','Fondo en dólares'],['galicia','Bono','Bonos en Galicia'],['bonos','Bonos','Bonos en IOL'],['IOLCAMA','IOLCAMA','Fondo en pesos']].map(function(x){return [bl(x[0]),x[1],x[2]]}).filter(function(x){return x[0]}):[];
var lqV=LQ.reduce(function(s,x){return s+x[0].valor},0),lqR=lqV?LQ.reduce(function(s,x){return s+x[0].valor*x[0].rend},0)/lqV:null;
var grp=INV?[['Fondos y bonos en IOL','#3B7A4B','💧',['IOLDOLD','IOLCAMA','bonos']],['Acciones (CEDEARs)','#2D6A8E','💻',['trading','core','defensivos']],['Bonos en Galicia','#6E3E7A','🏛️',['galicia']],['Cripto','#C9801A','🪙',['binance']]].map(function(g){
 var bs=g[3].map(bl).filter(Boolean),v=bs.reduce(function(s,b){return s+b.valor},0),r=bs.reduce(function(s,b){return s+b.resultado},0);
 return {n:g[0],c:g[1],ic:g[2],v:v,r:r,rend:v?bs.reduce(function(s,b){return s+b.valor*b.rend},0)/v:0,p:v/INV.total}}):[];
grp.forEach(function(g){if(g.n.indexOf('Acciones')===0){g.rend=INV.cedears.rend;g.r=INV.cedears.resultado}if(g.n==='Cripto'){g.rend=INV.binance.rend}if(g.n.indexOf('Bonos en Galicia')===0){g.rend=INV.galicia.rend}});
var acu=0,cono=grp.map(function(g,i){acu+=g.p;return g.c+' 0 '+(i===grp.length-1?'':Math.round(acu*100)+'%')}).join(',').replace(/ 0 $/,' 0');
var rp=INV&&INV.opciones;
var precios=INV?ddmmm(INV.generado)+', '+INV.generado.slice(11,16):'';
R('v-inv',INV?`
<header><small>Del 1 de enero a hoy · en dólares</small><h1>Inversiones</h1></header>
<div class="glass">
 <div class="fila"><span class="et">Total invertido</span><span class="${clase(INV.rend)}">${flecha(INV.rend)} ${dc(INV.rend*100,1)}% en el año</span></div>
 <div class="num">${U(INV.total)}</div>
 <p style="margin:2px 0 0;font-size:14px;color:var(--ink2)">${INV.resultado<0?'Perdiste':'Ganaste'} <b>${U(Math.abs(INV.resultado))}</b> en el año. IOL, Binance y Galicia.</p>
 <div class="fila" style="margin-top:10px;justify-content:flex-start"><button class="refr" aria-label="Actualizar precios">↻</button><span class="refr-t" style="font-size:13px;color:var(--ink3)">Precios del ${precios}</span></div>
</div>
<div class="tira">
 <div class="tj t3" style="flex-basis:46%;min-height:120px"><span class="et">IOL</span><div><div class="num" style="font-size:28px">${pcs(INV.iol.rend,1)}</div><p>${S(INV.iol.resultado).replace(/^([+−]) /,'$1 USD ')}</p></div></div>
 <div class="tj t5" style="flex-basis:46%;min-height:120px"><span class="et">Binance</span><div><div class="num" style="font-size:28px">${pcs(INV.binance.rend,1)}</div><p>${S(INV.binance.resultado).replace(/^([+−]) /,'$1 USD ')}</p></div></div>
 <div class="tj t4" style="flex-basis:46%;min-height:120px"><span class="et">Galicia</span><div><div class="num" style="font-size:28px">${pcs(INV.galicia.rend,1)}</div><p>${S(INV.galicia.resultado).replace(/^([+−]) /,'$1 USD ')}</p></div></div>
 ${rp?`<div class="tj t1" data-hoja="s-opciones" style="flex-basis:46%;min-height:120px;cursor:pointer"><span class="et">Acciones de tu empresa ›</span><div><div class="num" style="font-size:28px">Sin precio</div><p>Al costo ${U(rp.costo_usd)}</p></div></div>`:''}
</div>
<div class="seg" id="modo" style="margin-top:14px"><button class="on" data-a="0">Simple</button><button data-a="1">Avanzado</button></div>
<div class="av">
<h2>La cartera, por tesis</h2>
${tesis('trading')}${tesis('core')}${tesis('defensivos')}
<div class="tesis"><div class="fila"><h4>Liquidez y renta fija</h4><b class="${clase(lqR)}">${pcs(lqR,1)}</b></div>
 <p>Fondos de dinero y bonos. Es la plata del hogar: no se opera. <b>${pc(lqV/INV.total)} de lo invertido · ${U(lqV)}.</b></p>
 ${LQ.map(function(x){return '<div class="ins"><b>'+x[1]+'</b><span>'+x[2]+'</span><span>'+U(x[0].valor)+'</span><b class="'+clase(x[0].rend)+'">'+pcs(x[0].rend,Math.abs(x[0].rend*100)%1<0.05?0:1)+'</b></div>'}).join('')}</div>
<div class="tesis"><div class="fila"><h4>Cripto</h4><b class="${clase(INV.binance.rend)}">${pcs(INV.binance.rend,1)}</b></div>
 <p>Posición en Bitcoin. <b>${pc(INV.binance.valor/INV.total)} de lo invertido · ${S(INV.binance.resultado).replace(/^([+−]) /,'$1 USD ')} en el año.</b></p>
 <div class="ins"><b>BTC</b><span>Bitcoin, en Binance</span><span>${U(INV.binance.valor)}</span><b class="${clase(INV.binance.rend)}">${pcs(INV.binance.rend,1)}</b></div></div>
<p class="nota">En acciones, el último número es cuánto pesa cada sigla dentro de su tesis; se muestran las tres más grandes. En el resto, el resultado del año.</p>
</div>
<h2>Inversiones, mes a mes</h2>
<div class="blanca"><div class="seg" id="mm"><button class="on" data-k="iol">IOL</button><button data-k="galicia">Galicia</button><button data-k="binance">Binance</button></div>
 <div class="dif" id="dif"></div>
 <p class="nota" id="mm-n"></p></div>
<h2>Cómo está repartido</h2>
<div class="blanca">
 <div class="fila" style="align-items:flex-start">
  <div class="dona" style="background:conic-gradient(${cono})"><div>USD<br><b>${N(INV.total)}</b></div></div>
  <div class="lista" style="flex:1;font-size:14px">
   ${grp.map(function(g){return '<div class="fila ley2"><span><i style="background:'+g.c+'"></i>'+g.n+'</span><b>'+pc(g.p)+'</b></div>'}).join('')}
  </div>
 </div>
</div>
<h2 class="si">Por bloque</h2>
<div class="blanca lista si">
 ${grp.map(function(g,i){var r=(g.r<0?'− ':'+ ')+'USD '+fm(g.r);return '<div class="it"><div class="ic">'+g.ic+'</div><div class="tx"><b>'+g.n+'</b><span>'+pc(g.p)+'</span></div><div class="mt">'+U(g.v)+'<span class="'+clase(g.r)+'">'+(i===0?r:pc(g.rend,1)+' · '+r)+'</span></div></div>'}).join('')}
</div>
${rp?`<h2>Acciones de tu empresa</h2>
<div class="blanca" data-hoja="s-opciones" style="cursor:pointer">
 <div class="fila"><div><span class="et">Lo que pagaste</span><div class="num" style="font-size:30px">${U(rp.costo_usd)}</div></div><span class="chip al">Sin precio de mercado</span></div>
 <table class="bal" style="margin-top:6px">
  <tr><td>Acciones${rp.por_confirmar?'<small>Por confirmar</small>':''}</td><td>${N(rp.acciones)}</td></tr>
  <tr><td>Precio al que las ejerciste${rp.por_confirmar?'<small>Por confirmar</small>':''}</td><td>USD ${rp.precio_ejercicio.toFixed(2).replace('.',',')}</td></tr>
  <tr><td>Lo que pagaste<small>${rp.por_confirmar?'Según el comprobante de la transferencia':'Acciones por precio'}</small></td><td>${U(rp.costo_usd)}</td></tr>
  <tr><td>Impuesto descontado<small>No se calcula ninguno</small></td><td>USD 0</td></tr>
  <tr><td>Valor en tu planilla<small>El que suma en Activos</small></td><td>${U(RU.opciones_planilla)}</td></tr>
  <tr><td>Se pueden vender desde</td><td>${(function(m){return m?m[1].slice(0,3)+'. '+m[2]:'Sin dato'})((rp.bloqueo_hasta||'').match(/(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de (\d{4})/))}</td></tr>
 </table>
 <p class="nota">No entran en el total de arriba, ni en el colchón, ni en los metros de la casa. ${Math.abs(RU.opciones_planilla-rp.costo_usd)<1?'Tu planilla tiene el mismo valor que pagaste.':'Tu planilla dice '+U(Math.abs(RU.opciones_planilla-rp.costo_usd))+(RU.opciones_planilla>rp.costo_usd?' más':' menos')+' de lo que pagaste.'}${rp.por_confirmar?' Las acciones por el precio dan '+U(rp.costo_ficha_usd)+', no lo que pagaste: falta confirmar cuántas son o a qué precio.':''}</p>
 <div class="atajo" style="margin:10px 0 0"><span>Probar otro precio</span><span>›</span></div>
</div>`:''}
<div class="par" style="margin-top:22px">
 <div class="blanca"><span class="et">Lo que más suma</span><div class="lista" style="font-size:14px;margin-top:6px">${INV.top.map(function(t){return '<div class="fila"><span>'+t.t.split(' ')[0]+'</span><b class="sube">'+pcs(t.pct,1)+'</b></div>'}).join('')}</div></div>
 <div class="blanca"><span class="et">Lo que más resta</span><div class="lista" style="font-size:14px;margin-top:6px">${INV.bottom.map(function(t){return '<div class="fila"><span>'+t.t.split(' ')[0]+'</span><b class="baja">'+pcs(t.pct,1)+'</b></div>'}).join('')}</div></div>
</div>`:`<header><small>Del 1 de enero a hoy · en dólares</small><h1>Inversiones</h1></header><div class="blanca"><p style="margin:0">Sin dato: falta el balance de inversiones.</p></div><div class="seg" id="modo" hidden></div><div class="dif" id="dif" hidden></div>`);
var rRest=rubroDe(DUC,'Restaurantes y cafés'),rDel=rubroDe(DUC,'Delivery'),emerg=RU.liquido/RU.gasto_promedio;
R('v-metas',`
<header><small>Largo, mediano y corto</small><h1>Tus metas</h1></header>
<div class="glass"><span class="et">Largo plazo</span>
 <div class="it" style="border:0;padding-bottom:4px"><div class="ic">🏔️</div><div class="tx"><b>Independencia</b><span>Que los activos sostengan a la familia</span><div class="barra"><b style="width:${Math.round(LI.pct*100)}%"></b></div></div><div class="mt">${pc(LI.pct)}</div></div>
 ${CASA?`<div class="it"><div class="ic">🏡</div><div class="tx"><b>La casa</b><span>Con ${Math.round(RU.casa.pct)===50?'la mitad':'el '+Math.round(RU.casa.pct)+'%'} de lo disponible, lo invertido y ${RU.demo?'el real estate':'el departamento'}, a USD ${N(RU.casa.m2_usd)} el metro</span></div><div class="mt">${N(RU.casa.m2)} m²</div></div>`:''}
</div>
<h2>Mediano</h2>
<div class="blanca lista">
 ${INV?`<div class="it"><div class="ic">🌱</div><div class="tx"><b>Hacer crecer el capital</b><span>Rendimiento del año</span></div><div class="mt ${clase(INV.rend)}">${pcs(INV.rend,1).replace(/^\+ /,'+ ')}<span>${S(INV.resultado).replace(/^([+−]) /,'$1 USD ')}</span></div></div>`:''}
 <div class="it"><div class="ic">🛟</div><div class="tx"><b>Fondo de emergencia</b><span>Meses de vida sin ingresos</span><div class="barra"><b style="width:${Math.min(100,Math.round(emerg/12*100))}%;background:var(--go)"></b></div></div><div class="mt">${dc(emerg,1)} de 12</div></div>
</div>
<h2>Corto</h2>
<div class="blanca lista">
 <div class="it"><div class="ic">🐖</div><div class="tx"><b>Ahorrar 30% o más</b><span>${pc(RU.anio.ahorro)} en el año${IN?', por la liquidación':''}</span></div><div class="mt ${clase(ahoInd[UC])}">${pc(ahoInd[UC])}<span>en ${mUC}</span></div></div>
 ${IN?`<div class="it"><div class="ic">🧭</div><div class="tx"><b>Cuidar la indemnización</b><span>Queda ${pc(IN.queda_pct)} · ${U(IN.queda)}</span></div><div class="mt">${mesesTxt(IN.meses)}</div></div>`:''}
</div>
<h2>Propuesta de este mes</h2>
<div class="blanca lista">
 ${DUC&&DUC.comision_con_iva?`<div class="it"><div class="ic">💸</div><div class="tx"><b>Comisión de la tarjeta</b><span>Pedir que la bonifiquen</span></div><div class="mt">${P(DUC.comision_con_iva)}<span class="chip al">Reclamar</span></div></div>`:''}
 ${rRest?`<div class="it"><div class="ic">🍽️</div><div class="tx"><b>Restaurantes y cafés</b><span>${rRest.consumos} consumos en el mes. ${TXT.restaurantes}</span></div><div class="mt">${P(rRest.ars)}<span class="chip inv">Reducir</span></div></div>`:''}
 ${rDel?`<div class="it"><div class="ic">🛵</div><div class="tx"><b>Delivery</b><span>En tu índice: reducir consumo</span></div><div class="mt">${P(rDel.ars)}<span class="chip inv">Reducir</span></div></div>`:''}
 <div class="it"><div class="ic">🛒</div><div class="tx"><b>Supermercado y carnicería</b><span>Esencial</span></div><div class="mt"><span class="chip">No se toca</span></div></div>
</div>
<p class="nota">Sale de los resúmenes que vencen en ${DUC?mesN(DUC.resumen):'Sin dato'} y de las prioridades que ya habías puesto en tu índice.</p>
${RU.rojo>0?`<div class="coach"><span class="et">Qué se desalineó</span>
 <p>Desde ${mesN(RU.rojo_desde)} salen unos ${U(RU.rojo)} por mes del ahorro${INV?', y lo invertido '+(INV.rend<0?'bajó':'subió')+' '+dc(INV.rend*100,1)+'% en el año':''}. Las dos cosas alejan la independencia.</p></div>`
 :`<div class="coach"><span class="et">Qué va bien</span>
 <p>Desde ${mesN(RU.rojo_desde)} quedan unos ${U(-RU.rojo)} por mes${INV?', y lo invertido '+(INV.rend<0?'bajó':'subió')+' '+dc(INV.rend*100,1)+'% en el año':''}. Lo que se invierte de ese ahorro acerca la independencia.</p></div>`}`);
document.getElementById('v-coach').insertAdjacentHTML('afterbegin',EJ);
document.getElementById('v-forecast').insertAdjacentHTML('afterbegin','<div class="ej">'+M[0].slice(0,4)+' es real. '+(+M[0].slice(0,4)+1)+' se arma con lo que salió este año</div>');
document.querySelector('.aviso').textContent=RU.demo?'Rumbo · ejemplo con una familia inventada':'Rumbo · tus números reales, a '+mUC;
document.title='Rumbo';
}
