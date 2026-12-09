 
function R(id,h){document.getElementById(id).innerHTML=h}
var EJ='<div class="ej">'+t('Esta pantalla todavía tiene datos de ejemplo')+'</div>';
var RU=window.RUMBO||null;
function fm(n){return tr.num(n)}
function U(n){return n==null?t('Sin dato'):(Math.round(n)<0?'− ':'')+'USD '+fm(n)}
function P(n){return n==null?t('Sin dato'):(Math.round(n)<0?'− ':'')+'$ '+fm(n)}
function S(n){return n==null?t('Sin dato'):(Math.round(n)<0?'− ':'+ ')+fm(n)}
function N(n){return n==null?t('Sin dato'):(Math.round(n)<0?'− ':'')+fm(n)}
function dc(x,d){return tr.dec(x,d)}
function pc(x,d){return x==null?t('Sin dato'):(x<0?'− ':'')+dc(x*100,d||0)+'%'}
function pcs(x,d){return x==null?t('Sin dato'):(x<0?'− ':'+ ')+dc(x*100,d||0)+'%'}
function flecha(x){return x<0?'▼':'▲'}
function clase(x){return x<0?'baja':'sube'}
var MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
function mesN(ym){return ym?tr.mes(+ym.slice(5,7)-1):''}
function mesEs(ym){return ym?MESES[+ym.slice(5,7)-1]:''}
function cap(s){return s?s[0].toUpperCase()+s.slice(1):s}
function inicial(ym){return tr.mes(+ym.slice(5,7)-1)[0].toUpperCase()}
function fecha(iso){var d=new Date(iso.slice(0,10)+'T12:00:00');return d}
function diaCorto(iso){var d=fecha(iso);return tr.dia(d.getDay()).slice(0,3)+' '+d.getDate()}
function ddmmm(iso){return +iso.slice(8,10)+'-'+tr.mes(+iso.slice(5,7)-1).slice(0,3)}
var PAL={es:['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte'],
 en:['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'],pt:[]};
function pal(n){var p=PAL[tr.lengua()]||[];return n<p.length?p[n]:String(n)}
function fraccion(r){return t(r<0.2?'menos de un quinto':r<0.29?'un cuarto':r<0.42?'un tercio':r<0.58?'la mitad':r<0.8?'dos tercios':'casi todo')}
function mesesTxt(m){return m==null?t('Sin dato'):t(Math.round(m)===1?'{0} mes':'{0} meses',Math.round(m))}
var TXT={coachInv:'',coachPrev:'',dorsoPrev:'',endeudar:'',restaurantes:''};
if(window.RUMBO&&window.RUMBO.textos)Object.assign(TXT,window.RUMBO.textos);
for(var k_ in TXT)TXT[k_]=t(TXT[k_]);
var NOMBRE=window.RUMBO&&window.RUMBO.hogar?window.RUMBO.hogar.nombre:(window.PUERTA_PERSONA&&window.PUERTA_PERSONA.nombre||'');
var CASA=!(window.RUMBO&&window.RUMBO.hogar&&window.RUMBO.hogar.metas&&window.RUMBO.hogar.metas.casa===false);
if(RU){
var M=RU.meses,UC=RU.ultimo_cerrado,PV=RU.previsto,INV=RU.inversiones,PA=RU.pais,AF=RU.afuera||{},IN=RU.indemnizacion,
    LI=RU.libertad,PS=RU.pasivos,TJ=RU.tarjetas,mUC=mesN(M[UC]),mPV=PV!=null?mesN(M[PV]):null,
    MI_IND=IN?M.indexOf(IN.mes):-1,HOY=fecha(RU.hoy),DUC=TJ.por_mes[M[UC]]||null,
    INA=MI_IND>=0,mesAnio=function(ym){return ym?mesN(ym)+(ym.slice(0,4)!==M[0].slice(0,4)?' '+t('de {0}',ym.slice(0,4)):''):''};
function rubroDe(det,nombre){return det?det.rubros.filter(function(r){return r.rubro===nombre})[0]:null}
var invRend=INV?INV.rend:null,invRes=INV?INV.resultado:null;
var ahoInd=RU.anio.ahorro_mes;
var RE_RENTA=(RU.real_estate.items.filter(function(x){return !x.es_lote})[0]||{nombre:'Real estate'}).nombre;
var vence=RU.tarjetas_a_pagar.filter(function(t){return t.vence>RU.hoy});
var infl=PA.inflacion,inflU=infl.length?infl[infl.length-1]:null;
var prevE=PV!=null?RU.ingresos[PV]:null,prevS=PV!=null?RU.egresos[PV]:null;
function tesoro(k,tt){var d=AF[k];return '<div class="blanca"><span class="et">'+tt+'</span><div class="num" style="font-size:26px">'+(d?dc(d.hoy,2)+'%':t('Sin dato'))+'</div>'+
 (d?'<span class="chip">'+t('1 de enero: {0}%',dc(d.inicio,2))+'</span>':'')+'</div>'}
function indice(k,tt){var d=AF[k];return '<div class="blanca"><span class="et">'+tt+'</span><div class="num" style="font-size:26px">'+(d?pcs(d.anio,1):t('Sin dato'))+'</div>'+
 (d?'<p class="nota" style="margin:4px 0 0">'+t('Si comprabas el 1 de enero, hoy tendrías {0}.',pcs(d.anio,1))+'</p>':'')+'</div>'}
var afLect=(function(){var T=AF.tesoro_3m,I=AF.inflacion_eeuu;if(!T||!I)return null;var d=T.hoy-I.anual*100,a=dc(Math.abs(d),1),uno=Math.abs(d).toFixed(1)==='1.0';
 return {t:T.hoy,i:I.anual,txt:Math.abs(d)<0.05?t('La tasa más segura empata con la inflación: guarda el valor y nada más.')
  :d>0?t(uno?'La tasa más segura le gana a la inflación por {0} punto.':'La tasa más segura le gana a la inflación por {0} puntos.',a)
  :t(uno?'La tasa más segura queda {0} punto abajo de la inflación: ahí un dólar pierde poder de compra.':'La tasa más segura queda {0} puntos abajo de la inflación: ahí un dólar pierde poder de compra.',a)}})();
function rango(k,tt){var d=AF[k];return d?t('{0}: mínimo {1}% y máximo {2}% en el año.',tt,dc(d.minimo,2),dc(d.maximo,2)):t('{0}: sin dato.',tt)}
var afFecha=['tesoro_3m','tesoro_10a','nasdaq','sp500'].map(function(k){return AF[k]&&AF[k].fecha}).filter(Boolean).sort().pop();
R('v-inicio',`
<header><small>${DIAS[HOY.getDay()]} ${HOY.getDate()} de ${MESES[HOY.getMonth()]} · cierre de ${mesEs(M[UC])}</small><h1>Buen día, ${NOMBRE}</h1></header>
<div class="glass" id="pn" style="cursor:pointer">
 <div class="fila"><span class="et">${t('Patrimonio neto')}</span>${invRend!=null?`<span class="${clase(invRend)}">${t('{0} {1}% lo invertido, en el año',flecha(invRend),dc(invRend*100,1))}</span>`:''}</div>
 <div class="num" data-usd="${Math.round(RU.patrimonio)}">${U(RU.patrimonio)}</div>
 <div class="tres"><span data-ir="caja">${t('Disponible ›')}<b data-usd="${Math.round(RU.disponible.total)}">${U(RU.disponible.total)}</b></span><span data-ir="inv">${t('Invertido ›')}<b data-usd="${Math.round(RU.invertido)}">${U(RU.invertido)}</b></span><span data-ir="balance">${t('Real estate ›')}<b data-usd="${Math.round(RU.real_estate.total)}">${U(RU.real_estate.total)}</b></span></div>
 <div class="acciones">
  <button data-h="anotar"><i>＋</i>${t('Cargar')}</button><button data-h="foto"><i>◎</i>${t('Tickets')}</button><button data-h="moneda"><i>⇄</i><span id="mon-t">${t('Ver en pesos')}</span></button><button data-h="coach"><i>✦</i>${t('Coach')}</button>
 </div>
</div>
<div class="tira">
 ${IN?`<div class="tj t1"><div><span class="et">${t('Indemnización')}</span><div class="num">${t('{0} queda',pc(IN.queda_pct))}</div></div>
  <div><div class="barra"><b style="width:${Math.round((1-IN.queda_pct)*100)}%"></b></div><p>${t('Desde {0} salieron <b>{1}</b>. A este ritmo alcanza unos <b>{2}</b>.',mesAnio(IN.salio_desde||RU.rojo_desde),U(IN.salio),mesesTxt(IN.meses))}</p></div></div>`:''}
 <div class="tj t4"><div><span class="et">${t('Colchón total')}</span><div class="num">${t('{0} meses',dc(RU.liquido/RU.gasto_promedio,1))}</div></div>
  <div><div class="barra"><b style="width:${Math.min(100,Math.round(RU.liquido/RU.gasto_promedio/24*100))}%"></b></div><p>${t('{0} líquidos contra {1} de gasto por mes, sin ningún ingreso.',U(RU.liquido),U(RU.gasto_promedio))}</p></div></div>
 ${PV!=null?`<div class="tj t5"><div><span class="et">${t('{0}, estimado',cap(mPV))}</span><div class="num">${prevE-prevS<0?'− ':'+ '}USD ${fm(prevE-prevS)}</div></div>
  <div><div class="duo"><span>${t('Entra')}</span><div class="barra"><b style="width:${Math.round(prevE/Math.max(prevE,prevS)*100)}%"></b></div><b>${N(prevE)}</b></div>
  <div class="duo"><span>${t('Sale')}</span><div class="barra"><b style="width:${Math.round(prevS/Math.max(prevE,prevS)*100)}%;background:#F6C445"></b></div><b>${N(prevS)}</b></div></div></div>`:''}
 <div class="tj t2"><div><span class="et">${t('Libertad · estimado')}</span><div class="num">${pc(LI.pct)}</div></div>
  <div><div class="barra"><b style="width:${Math.round(LI.pct*100)}%"></b></div><p>${t('Tus activos pagan unos {0} de los {1} que gastás por mes.',U(LI.total),N(RU.gasto_promedio))}</p></div></div>
 <div class="tj t3"><div><span class="et">${t('Ahorro del año')}</span><div class="num">${pc(RU.anio.ahorro)}</div></div>
  <div><div class="barra"><b style="width:${Math.max(0,Math.min(100,Math.round(RU.anio.ahorro/0.3*100)))}%"></b></div><p>${INA?t('Es por la liquidación de {0}. Desde {1}, cada mes da negativo.',mesN(IN.mes),mesN(RU.rojo_desde)):t('Entraron {0} y salieron {1} en el año.',U(RU.anio.entro),U(RU.anio.salio))}</p></div></div>
 <div class="tj t6 gira" id="m2"${CASA?'':' hidden style="display:none"'}>
  <div class="cara frente"><div><span class="et">${t('La casa, hoy')}</span><div class="num"><span id="m2-n">${RU.casa.m2==null?'?':dc(RU.casa.m2,1)}</span> m²</div></div>
   <div><div class="barra"><b id="m2-b" style="width:25%"></b></div><p id="m2-f">${t('Falta el valor del lote: tocá para cargarlo.')}</p></div></div>
  <div class="cara dorso"><span class="et">${t('Tus supuestos')}</span>
   <label>${t('Cuánto de tus activos usarías:')} <b id="m2-pt">${Math.round(RU.casa.pct)}%</b>
    <div class="desl"><input id="m2-p" type="range" min="0" max="100" step="1" value="${Math.round(RU.casa.pct)}" list="m2-tr"><input id="m2-pn" type="number" inputmode="numeric" min="0" max="100" value="${Math.round(RU.casa.pct)}"></div>
    <datalist id="m2-tr"><option value="0"><option value="10"><option value="20"><option value="30"><option value="40"><option value="50"><option value="60"><option value="70"><option value="80"><option value="90"><option value="100"></datalist></label>
   <div class="dos"><label>${t('Valor del m² (USD)')}<input id="m2-v" type="number" inputmode="numeric" value="${Math.round(RU.casa.m2_usd)}" step="50"></label>
   <label>${t('Valor del lote (USD)')}<input id="m2-l" type="number" inputmode="numeric" value="${Math.round(RU.casa.lote)}" step="1000"></label></div>
   <p><span id="m2-d"></span> ${t('Lo que no usás queda de colchón.')} <u id="m2-ok">${t('Listo ↻')}</u></p></div>
 </div>
</div>
<p class="nota" id="tj-n">${t('Deslizá para ver las tarjetas. Mantené apretada una para ordenarlas.')}</p>
<div class="coach">
 <span class="et" data-coach-mes="${mUC}">${t('Tu coach · {0}',mUC)}</span>
 <p>${t(RU.ingresos[UC]<RU.egresos[UC]?'{0} cerró en rojo: entraron {1} y salieron {2}.':'{0} cerró en verde: entraron {1} y salieron {2}.',cap(mUC),U(RU.ingresos[UC]),N(RU.egresos[UC]))} ${RU.rojo>0?t('Desde {0}, el ahorro pone unos {1} por mes.',mesN(RU.rojo_desde),U(RU.rojo)):t('Desde {0}, quedan unos {1} por mes.',mesN(RU.rojo_desde),U(-RU.rojo))}</p>
 <div class="pasos">
  ${INV?`<div><b>1.</b> ${t(invRend<0?'Lo invertido pierde {0}% en el año ({1}USD {2}).':'Lo invertido gana {0}% en el año ({1}USD {2}).',dc(invRend*100,1),invRes<0?'− ':'+ ',fm(invRes))} ${TXT.coachInv}</div>`:''}
  ${INV?`<div><b>2.</b> ${t('El {0} de lo invertido está en fondos de liquidez. Es tu colchón y rinde poco: {1}% en dólares.',pc(RU.fondos_valor/INV.total),dc(INV.bloques.filter(function(b){return b.k==='IOLDOLD'})[0].rend*100,1))}</div>`:''}
  ${PV!=null?`<div><b>3.</b> ${t(prevE<prevS?'{0} viene parecido: unos {1} en rojo.':'{0} viene parecido: unos {1} en verde.',cap(mPV),U(Math.abs(prevE-prevS)))} ${TXT.coachPrev}</div>`:''}
 </div>
</div>
<h2>${t('Vence pronto')}</h2>
<div class="blanca lista">
 ${vence.map(function(x){return '<div class="it"><div class="ic">💳</div><div class="tx"><b>'+x.tarjeta+'</b><span>'+diaCorto(x.vence)+' · '+t(x.usd?'pesos netos de percepciones':'sin dólares')+'</span></div><div class="mt">'+P(x.ars)+(x.usd?'<span>+ USD '+fm(x.usd)+'</span>':'')+'</div></div>'}).join('')||'<p class="nota" style="margin:0">'+t('No vence ninguna tarjeta.')+'</p>'}
</div>
<h2>${t('El país')}</h2>
<div class="pub"><div class="par">
 <div class="blanca" data-hoja="g-dolar" style="cursor:pointer"><span class="et">${t('Dólar MEP ›')}</span><div class="num" style="font-size:26px">${P(PA.mep)}</div><span class="chip al">${t('{0} {1}% en el año',flecha(PA.dolar_anio),dc(PA.dolar_anio*100,1))}</span></div>
 <div class="blanca" data-hoja="g-infl" style="cursor:pointer"><span class="et">${inflU?t('Inflación de {0} ›',mesN(inflU.mes)):t('Inflación ›')}</span><div class="num" style="font-size:26px">${inflU?dc(inflU.valor,1)+'%':t('Sin dato')}</div>${inflU?`<span class="chip al">${t('{0}% de {1} a {2}',dc(PA.inflacion_anio*100,1),mesN(infl[0].mes),mesN(inflU.mes))}</span>`:''}</div>
</div>
<div class="par" style="margin-top:12px">
 <div class="blanca" data-hoja="g-cons" style="cursor:pointer"><span class="et">${t('Construcción ›')}</span><div class="num" style="font-size:26px">${dc(PA.construccion_anio*100,1)}%</div><p class="nota" style="margin:4px 0 0">${t('De enero a {0}, según tu planilla.',mesN(PA.construccion_hasta))}</p></div>
 <div class="blanca" data-hoja="g-dolar" style="cursor:pointer"><span class="et">${t('Dólar oficial ›')}</span><div class="num" style="font-size:26px">${P(PA.oficial)}</div><p class="nota" style="margin:4px 0 0">${t('Precio de venta.')}</p></div>
</div>
${inflU?`<div class="coach">
 <span class="et">${t('Pesos contra dólares, en {0}',RU.hoy.slice(0,4))}</span>
 <p>${t('Los precios subieron {0} y el dólar {1}. Un dólar guardado compra hoy un {2} menos que en enero.',pc(PA.inflacion_anio),pc(PA.dolar_anio),pc(1-(1+PA.dolar_anio)/(1+PA.inflacion_anio)))}</p>
 <div class="pasos"><div>${t('Para no perder contra los precios, los pesos tenían que rendir más de <b>{0}</b> en {1} meses.',pc(PA.inflacion_anio),pal(infl.length))}</div></div>
</div>`:''}
<div class="blanca" style="margin-top:12px">
 <div class="fila"><b>${t('Inflación de cada mes')}</b><span style="font-size:13px;color:var(--ink3)">${t('en %')}</span></div>
 <div class="meses" id="pa-i" style="height:96px"></div>
 <div class="fila" style="margin-top:14px"><b>${t('Dólar de cada mes')}</b><span style="font-size:13px;color:var(--ink3)">${t('en pesos')}</span></div>
 <div class="meses" id="pa-d" style="height:96px"></div>
 <p class="nota">${t('Dólar de hoy: {0}.',PA.dolar_fuente==='dolarapi'?'dolarapi.com, '+ddmmm(PA.dolar_fecha)+' '+PA.dolar_fecha.slice(11,16):t('tu planilla, porque dolarapi no respondió'))} ${t('Inflación: {0}',PA.inflacion_fuente==='INDEC'?'INDEC':t('tu planilla'))}${inflU?t(', hasta {0}',mesN(inflU.mes))+(inflU.mes<M[UC]?t('; {0} todavía no salió',mesN(M[UC])):''):''}. ${t('Dólar de cada mes y construcción: tu planilla.')}</p>
</div>
<h2>${t('Contexto internacional')}</h2>
<div class="par" data-hoja="g-tesoro" style="cursor:pointer">
 ${tesoro('tesoro_3m',t('Tesoro de Estados Unidos, a 3 meses ›'))}
 ${tesoro('tesoro_10a',t('Tesoro de Estados Unidos, a 10 años ›'))}
</div>
<div class="par" style="margin-top:12px;cursor:pointer" data-hoja="g-bolsa">
 ${indice('nasdaq',t('Nasdaq en el año ›'))}
 ${indice('sp500',t('S&amp;P 500 en el año ›'))}
</div>
<div class="blanca" data-hoja="g-infl-us" style="margin-top:12px;cursor:pointer"><span class="et">${t('Inflación de Estados Unidos ›')}</span><div class="num" style="font-size:26px">${AF.inflacion_eeuu?pc(AF.inflacion_eeuu.anual,1):t('Sin dato')}</div><p class="nota" style="margin:4px 0 0">${AF.inflacion_eeuu?t('En un año, a {0}.',mesN(AF.inflacion_eeuu.mes)):t('La fuente no respondió.')}</p></div>
${afLect?`<div class="coach">
 <span class="et">${t('Dólares contra precios de Estados Unidos')}</span>
 <p>${t('El Tesoro a 3 meses paga {0}% por año y los precios allá subieron {1} en un año.',dc(afLect.t,1),pc(afLect.i,1))} ${afLect.txt}</p>
 <div class="pasos"><div>${t('Un dólar que rinde menos de <b>{0}</b> por año compra cada vez menos, aunque siga siendo un dólar.',pc(afLect.i,1))}</div>${AF.sp500?`<div>${t('La bolsa lleva {0} en lo que va del año (S&amp;P 500). Es otro plazo y otro riesgo: sube y baja.',pcs(AF.sp500.anio,1))}</div>`:''}</div>
</div>`:''}
<p class="nota">${t('Tocá una tarjeta para ver su gráfico.')} Yahoo Finance${afFecha?t(', último cierre del {0}',ddmmm(afFecha)):t(': sin dato')}.</p>
</div>
${RU.avisos.length?'<p class="nota">'+t('Datos que faltan: {0}',RU.avisos.join(' '))+'</p>':''}`);
var bl=function(k){return INV?INV.bloques.filter(function(b){return b.k===k})[0]:null};
var acc=INV?(INV.cedears.valor*INV.cedears.rend+INV.binance.valor*INV.binance.rend)/(INV.cedears.valor+INV.binance.valor):null;
var reNota=function(x){var p=(x.nota||'').split('. '),r=p.slice(1).join('. ').replace(/; /g,', ');return t('Tu estimación del {0}',ddmmm(RU.real_estate.leida))+(r?' · '+r.charAt(0).toLowerCase()+r.slice(1):'')};
var otrosIng=RU.ingresos[UC]-RU.renta[UC];
var parteRE=RU.real_estate.total/RU.activos;
var ZONAS=window.ZONAS=[{d:0,h:.25,c:'#D5452E',n:'Aprendiz'},{d:.25,h:.5,c:'#E6B93C',n:'Constructor'},
 {d:.5,h:.75,c:'#9CC56F',n:'Inversor'},{d:.75,h:1,c:'#3B7A4B',n:'Maestro'}];
var LIBRE={d:1,n:'Libre'};
var zHoy=LI.pct>=1?LIBRE:ZONAS.filter(function(z){return LI.pct<z.h})[0],
    zSig=LI.pct>=1?null:(ZONAS[ZONAS.indexOf(zHoy)+1]||LIBRE);
var ZCMP=[LI.anterior,LI.inicio&&LI.anterior&&LI.inicio.mes!==LI.anterior.mes?LI.inicio:null].filter(Boolean).map(function(a){
 var d=Math.round(LI.pct*100)-Math.round(a.pct*100);
 var f=function(br){return d===0?t('Igual que en {0}',mesN(a.mes)):(d>0?'▲ ':'▼ ')+t(Math.abs(d)===1?'{0} punto{1}desde {2}':'{0} puntos{1}desde {2}',Math.abs(d),br,mesN(a.mes))};
 return {p:Math.max(0,Math.min(1,a.pct)),d:d,t:f(' '),h:f('<br>')}});
function medidor(v){var cx=75,cy=74,r=58,p=Math.max(0,Math.min(1,v)),
  pt=function(x,rr){var t=Math.PI*(1-x);return (cx+rr*Math.cos(t)).toFixed(1)+' '+(cy-rr*Math.sin(t)).toFixed(1)};
 var arcos=ZONAS.map(function(z){return '<path d="M'+pt(z.d+.006,r)+' A'+r+' '+r+' 0 0 1 '+pt(z.h-.006,r)+'" fill="none" stroke="'+z.c+'" stroke-width="15"/>'}).join('');
 return '<svg viewBox="0 0 150 86" role="img" aria-label="'+t('Medidor: {0}% del gasto cubierto',Math.round(p*100))+'">'+
  '<mask id="med-m" maskUnits="userSpaceOnUse" x="0" y="0" width="150" height="86"><path class="rec" pathLength="100" style="--o:'+(100-p*100).toFixed(1)+'" d="M'+pt(0,r)+' A'+r+' '+r+' 0 0 1 '+pt(1,r)+'" fill="none" stroke="#fff" stroke-width="17"/></mask>'+
  '<g opacity=".26">'+arcos+'</g><g mask="url(#med-m)">'+arcos+'</g>'+
  ZCMP.map(function(c,i){return Math.abs(c.p-p)>=.005?'<g class="marca c'+i+'"><path d="M'+pt(c.p,r-10)+' L'+pt(c.p,r+10)+'" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M'+pt(c.p,r-10)+' L'+pt(c.p,r+10)+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></g>':''}).join('')+
  (zSig?'<text class="meta" x="'+pt(zSig.d,r+1).split(' ')[0]+'" y="'+pt(zSig.d,r+1).split(' ')[1]+'" text-anchor="middle" dominant-baseline="central" font-size="17">🏆</text>':'')+
  '<g class="ag" style="--a:'+(p*180).toFixed(1)+'deg"><g class="tb"><path d="M'+(cx-(r-12))+' '+cy+' L'+cx+' '+cy+'" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></g></g>'+
  '<circle cx="'+cx+'" cy="'+cy+'" r="7" fill="currentColor"/></svg>'}
R('v-activos',`
<header><small>A lo Padre Rico</small><h1>Activos y pasivos</h1></header>
<div class="glass fila">
 <div class="medidor cmp-0"${ZCMP.length>1?' id="med-cmp" role="button" aria-label="'+t('Cambiar la comparación')+'" style="cursor:pointer"':''}>${medidor(LI.pct)}<b>${pc(LI.pct)}</b><small>${t('del gasto cubierto')}</small>${ZCMP.map(function(c,i){return '<small class="cartel c'+i+' '+(c.d>0?'sube':c.d<0?'baja':'')+'" data-p="'+c.p+'">'+c.h+(ZCMP.length>1?' ⇄':'')+'</small>'}).join('')}</div>
 <div><span class="et">${t('Salida de la carrera · estimado')} <span class="info" data-hoja="a-medidor" aria-label="${t('Cómo se lee el medidor')}">i</span></span>
 <p style="margin:6px 0 0;font-size:15px">${t('Tus activos generan unos <b>{0}</b> por mes. Tu gasto promedio es <b>{1}</b>.',U(LI.total),U(RU.gasto_promedio))}</p>
 <p style="margin:6px 0 0;font-size:14px">${zSig?t('<b>Nivel {0}.</b> Con {1} más por mes pasás a {2}.',t(zHoy.n),U(Math.ceil(zSig.d*RU.gasto_promedio-LI.total)),t(zSig.n)):t('<b>{0}.</b> Tus activos cubren todo el gasto.',t(zHoy.n))}</p></div>
</div>
<h2>${t('El cuadro de Padre Rico')} <span class="info" data-abre="ayuda" aria-label="${t('Cómo se lee')}">i</span></h2>
<div class="cuadro">
 <div class="q qi"><span class="et">${t('Ingresos')}</span><b>${U(RU.ingresos[UC])}</b><small>${cap(mUC)}</small></div>
 <div class="q qg"><span class="et">${t('Gastos')}</span><b>${U(RU.egresos[UC])}</b><small>${cap(mUC)}</small></div>
 <div class="q qa"><span class="et">${t('Activos')}</span><b>${U(RU.activos)}</b><small>${t('Sin auto ni muebles')}</small></div>
 <div class="q qp"><span class="et">${t('Pasivos')}</span><b>${U(PS.total)}</b><small>${t('Tarjetas y cuotas que siguen')}</small></div>
</div>
<div class="seg" id="per" style="margin-top:22px"><button class="on" data-k="1">${t('Por mes')}</button><button data-k="12">${t('Por año')}</button></div>
<h2 style="margin-top:6px">${t('Ponen plata en tu bolsillo')} <span class="info" data-hoja="a-ponen" aria-label="${t('Cómo hacer que suba')}">i</span></h2>
<div class="blanca lista gen">
 <div class="it"><div class="ic">🏢</div><div class="tx"><b>${RE_RENTA}</b><span><i class="chip inv">${t('Activo')}</i> ${t('Renta, desde {0}',mesN(RU.renta_desde))}</span></div><div class="mt"><em data-m="${Math.round(LI.renta)}" data-s="+"></em></div></div>
 <div class="it"><div class="ic">💧</div><div class="tx"><b>${t('Fondos de liquidez')}</b><span><i class="chip inv">${t('Activo')}</i> ${t('{0} · promedio del año',U(RU.fondos_valor))}</span></div><div class="mt"><em data-m="${Math.round(LI.fondos||0)}" data-s="+"></em></div></div>
 <div class="it"><div class="ic">🏛️</div><div class="tx"><b>${t('Cupones de bonos')}</b><span><i class="chip inv">${t('Activo')}</i> ${t('Galicia · promedio desde {0}',mesN(LI.cupones_desde))}</span></div><div class="mt"><em data-m="${Math.round(LI.cupones||0)}" data-s="+"></em></div></div>
 <div class="it" data-ir="inv" style="cursor:pointer"><div class="ic">📈</div><div class="tx"><b>${t('Acciones y cripto ›')}</b><span><i class="chip inv">${t('Activo')}</i> ${t('No pagan renta: suben o bajan')}</span></div><div class="mt" style="color:var(--${acc<0?'bad':'go'})">${pc(acc,1)}<span>${t('en el año')}</span></div></div>
 <div class="it"><div class="ic">💼</div><div class="tx"><b>${t('Otros ingresos del mes')}</b><span><i class="chip al">${t('Trabajo')}</i> ${t('Según tu planilla, en pesos')}</span></div><div class="mt"><em data-m="${Math.round(otrosIng)}" data-s="+"></em></div></div>
</div>
<p class="nota">${t('Los marcados Activo son los que mueven la aguja del medidor.')}</p>
<h2>${t('Sacan plata de tu bolsillo')} <span class="info" data-hoja="a-sacan" aria-label="${t('Qué hacer con el gasto')}">i</span></h2>
<div class="blanca lista con">
 <div class="it"><div class="ic">🧾</div><div class="tx"><b>${t('Gasto del hogar')}</b><span>${t('Promedio de {0}',M[0].slice(0,4))}</span></div><div class="mt"><em data-m="${Math.round(RU.gasto_promedio)}" data-s="−"></em></div></div>
</div>
<p class="nota">${t('El detalle por rubro está en Mes, con los resúmenes de las tarjetas.')}</p>
<h2>${t('No generan todavía')}</h2>
<div class="blanca lista">
 ${RU.real_estate.items.filter(function(x){return x.es_lote}).map(function(x){return '<div class="it"><div class="ic">🌳</div><div class="tx"><b>'+x.nombre+'</b><span>'+t('Tu estimación · hoy no hay compradores')+'</span></div><div class="mt">'+U(x.usd)+'</div></div>'}).join('')}
 ${RU.opciones_planilla!=null?`<div class="it"><div class="ic">📜</div><div class="tx"><b>${t('Acciones de tu empresa')}</b><span>${t('Bloqueadas hasta {0}',INV&&INV.opciones?(INV.opciones.bloqueo_hasta.match(/\d{4}/)||[''])[0]:t('Sin dato'))}</span></div><div class="mt">${U(RU.opciones_planilla)}<span>${t('en tu planilla')}</span></div></div>`:''}
</div>
<div class="atajo" data-ver="caja"><span>${t('💵 Ver la caja, cuenta por cuenta')}</span><span>›</span></div>
<h2>${t('A lo largo de los años')}</h2>
<div class="blanca">
 <div class="seg" id="hist"><button class="on" data-s="pn">${t('Patrimonio')}</button><button data-s="ac">${t('Activos')}</button><button data-s="pa">${t('Pasivos')}</button></div>
 <div class="meses" id="hist-b" style="height:170px"></div>
 <p class="nota" id="hist-t"></p>
</div>
<h2 id="balance">${t('Tu balance')}</h2>
<div class="blanca">
 <table class="bal">
  <tr class="gr"><td>${t('Activo corriente')}</td><td></td></tr>
  <tr><td>${t('Disponible')}<small>${t('Efectivo y cuentas · planilla, {0}',mUC)}</small></td><td>${N(RU.disponible.total)}</td></tr>
  <tr><td>${t('Invertido')}<small>${t('{0} · valor de hoy',['IOL','Galicia','Binance'].concat(RU.otros_invertidos.map(function(x){return x.nombre.split(' ')[0]})).join(', '))}</small></td><td>${N(RU.invertido_balance+RU.otros_invertidos.reduce(function(s,x){return s+x.usd},0))}</td></tr>
  <tr><td>${t('Renta por cobrar')}<small>${RE_RENTA}</small></td><td>${N(RU.renta_por_cobrar)}</td></tr>
  <tr class="gr"><td>${t('Real estate y otros activos de largo plazo')}</td><td></td></tr>
  ${RU.real_estate.items.map(function(x){return '<tr><td>'+x.nombre+'<small>'+reNota(x)+'</small></td><td>'+N(x.usd)+'</td></tr>'}).join('')}
  ${RU.opciones_planilla!=null?`<tr><td>${t('Acciones de tu empresa')}<small>${t('Tu planilla')}${INV&&INV.opciones?t(' · al costo son {0}',N(INV.opciones.costo_usd)):''}</small></td><td>${N(RU.opciones_planilla)}</td></tr>`:''}
  <tr class="gr"><td>${t('Pasivo')}</td><td></td></tr>
  <tr><td>${t('Tarjetas de {0}',mesN(PS.tarjetas_resumen))}<small>${t('{0} resúmenes, al dólar de {1}',cap(pal(PS.tarjetas_n)),N(PS.tarjetas_dolar))}</small></td><td>− ${fm(PS.tarjetas)}</td></tr>
  <tr><td>${t('Cuotas ya comprometidas')}<small>${PS.cuotas_n===1?t('Una compra en cuotas que sigue de {0} en adelante',mesN(PS.cuotas_desde)):t('{0} compras en cuotas que siguen de {1} en adelante',cap(pal(PS.cuotas_n)),mesN(PS.cuotas_desde))}</small></td><td>− ${fm(PS.cuotas)}</td></tr>
  <tr class="tot"><td>${t('Patrimonio neto (USD)')}</td><td>${N(RU.patrimonio)}</td></tr>
  <tr class="gr"><td>${t('Bienes de uso, fuera de la cuenta')}</td><td></td></tr>
  ${RU.bienes_de_uso.map(function(x){return '<tr><td>'+x.nombre+'<small>'+cap((x.fuente||'').replace('balance de la planilla','tu balance'))+'</small></td><td style="font-weight:400;color:var(--ink3)">'+N(x.usd)+'</td></tr>'}).join('')}
 </table>
 <p class="nota">${t('El auto y los muebles se usan, no se venden: se muestran pero no suman al patrimonio.')} ${parteRE>0.5?t('Algo más de la mitad es real estate'):t('Un {0} es real estate',pc(parteRE))}${RU.real_estate.lote>0?t(': el departamento, que se vende rápido, y el lote, que hoy no.'):'.'}</p>
</div>
<h2>${t('Qué tan sano está')}</h2>
<div class="par">
 <div class="blanca"><span class="et">${t('Capital de trabajo')} <span class="info" data-hoja="a-capital" aria-label="${t('Qué es el capital de trabajo')}">i</span></span><div class="num">${U(RU.capital_trabajo)}</div><p class="nota" style="margin:4px 0 0">${t('Lo corriente menos tarjetas y cuotas.')}</p></div>
 <div class="blanca"><span class="et">${t('Endeudamiento')} <span class="info" data-hoja="a-endeuda" aria-label="${t('Qué es el endeudamiento')}">i</span></span><div class="num">${pc(RU.endeudamiento,1)}</div><p class="nota" style="margin:4px 0 0">${t('Pasivo sobre activos.')}${RU.endeudamiento<0.05?' '+t('Casi nada.'):''}</p></div>
</div>
<div class="blanca" style="margin-top:12px">
 <span class="et">${t('Cuánto te podés endeudar')} <span class="info" data-hoja="a-cuota" aria-label="${t('Cómo se calcula')}">i</span></span>
 <div class="num" style="font-size:30px">${TXT.endeudarTitulo||t('Hoy conviene esperar')}</div>
 <p class="nota" style="margin:4px 0 0">${TXT.endeudar}</p>
</div>`);
var ICD={'Efectivo':'💵','Billetera virtual':'📱'},IP=RU.invertido_planilla||{};
function dice(k){return IP[k]!=null?t(' · tu planilla dice {0}',N(IP[k])):''}
var difPl=(IP.iol!=null&&IP.galicia!=null&&IP.binance!=null&&INV)?IP.iol+IP.galicia+IP.binance-INV.total:null;
R('v-caja',`
<header><small>Dónde está cada peso y cada dólar</small><h1>Caja</h1></header>
<div class="par">
 <div class="glass"><span class="et">${t('Disponible ya')}</span><div class="num" style="font-size:28px">${U(RU.disponible.total)}</div><span class="chip">${t('{0} meses',dc(RU.disponible.total/RU.gasto_promedio,1))}</span></div>
 <div class="glass"><span class="et">${t('Invertido')}</span><div class="num" style="font-size:28px">${U(RU.invertido)}</div><span class="chip inv">${t('a 24 h o más')}</span></div>
</div>
<p class="nota" style="color:var(--ink2)">${t('Dólar de referencia: {0} · el de tu planilla para {1}',P(RU.tc),mesN(RU.tc_mes))}</p>
<h2>${t('Disponible')}</h2>
<div class="blanca lista">
 ${RU.disponible.items.map(function(x){return '<div class="it"><div class="ic">'+(ICD[x.nombre]||'🏦')+'</div><div class="tx"><b>'+x.nombre+'</b><span>'+x.quien+' · '+x.fuente+'</span></div><div class="mt">'+U(x.usd)+'</div></div>'}).join('')}
</div>
<h2>${t('Invertido')}</h2>
<div class="blanca lista">
 ${INV?`<div class="it" data-ir="inv" style="cursor:pointer"><div class="ic">📈</div><div class="tx"><b>IOL ›</b><span>${t('Valor de hoy')}${dice('iol')}</span></div><div class="mt">${U(INV.iol.valor)}</div></div>
 <div class="it"><div class="ic">🏛️</div><div class="tx"><b>${t('Galicia, bonos')}</b><span>${t('Valor de hoy')}${dice('galicia')}</span></div><div class="mt">${U(INV.galicia.valor)}</div></div>
 <div class="it"><div class="ic">🪙</div><div class="tx"><b>Binance</b><span>${t('Valor de hoy')}${dice('binance')}</span></div><div class="mt">${U(INV.binance.valor)}</div></div>`:'<p class="nota" style="margin:0">'+t('Falta el balance de inversiones.')+'</p>'}
 ${RU.opciones_planilla!=null?`<div class="it"><div class="ic">📜</div><div class="tx"><b>${t('Acciones de tu empresa')}</b><span>${t('Tu planilla · bloqueadas hasta {0}',INV&&INV.opciones?(INV.opciones.bloqueo_hasta.match(/\d{4}/)||[''])[0]:t('Sin dato'))}</span></div><div class="mt">${U(RU.opciones_planilla)}</div></div>`:''}
 ${RU.otros_invertidos.map(function(x){return '<div class="it"><div class="ic">🏦</div><div class="tx"><b>'+x.nombre+'</b><span>'+cap(x.fuente)+'</span></div><div class="mt">'+U(x.usd)+'</div></div>'}).join('')}
</div>
${difPl!=null?`<p class="nota">${t(difPl>0?'Lo invertido en tu planilla suma {0} más que el valor de hoy. Acá va el de hoy.':'Lo invertido en tu planilla suma {0} menos que el valor de hoy. Acá va el de hoy.',U(Math.abs(difPl)))}</p>`:''}`);
var ME=RU.ingresos,MS=RU.egresos;
var hb=TJ.habitos,CMs=TJ.consumo_meses,corte=CMs.indexOf(TJ.corte);
function antesDespues(v){if(corte<1)return null;var a=v.slice(0,corte),d=v.slice(corte),f=function(x){return x.reduce(function(s,y){return s+y},0)/x.length};return [Math.round(f(a)),Math.round(f(d))]}
function chipHab(v){var r=antesDespues(v);if(!r)return '';return '<span class="'+(r[1]<=r[0]?'sube':'baja')+'">'+(r[1]<=r[0]?'▼':'▲')+' '+t('de {0} a {1} por mes',r[0],r[1])+'</span>'}
var mCorte=mesN(TJ.corte),mAntes=corte>0?mesN(CMs[corte-1]):'';
function picoTxt(v){var mx=Math.max.apply(null,v);return v[v.length-1]===mx&&mx>0?' '+t('{0} fue el mes más alto del año, con {1}.',cap(mesN(CMs[CMs.length-1])),mx):''}
var cambio=['delivery','uber','restaurantes'].map(function(k){var r=antesDespues(hb[k]);return [k,r&&r[0]?Math.abs(r[1]-r[0])/r[0]:0]}).sort(function(a,b){return b[1]-a[1]})[0][0];
var hd=antesDespues(hb.delivery)||[0,0];
var liqM=IN?M.indexOf(IN.mes):-1;
var difSin=ME.map(function(e,i){return i===liqM?0:Math.abs(e-MS[i])});
var MONICO='<span class="mon-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8.5h15M15.5 5 19 8.5 15.5 12"/><path d="M20 15.5H5M8.5 12 5 15.5 8.5 19"/></svg></span>';
R('v-mes',`
<header><small id="mes-sub">Mes cerrado</small><h1>Tu mes</h1></header>
<div class="selm"><b id="mes-a" role="button" aria-label="${t('Mes anterior')}">‹</b><span id="mes-n">${cap(mUC)}</span><b id="mes-p" role="button" aria-label="${t('Mes siguiente')}">›</b></div>
<div class="blanca" style="margin-bottom:12px"><span class="et">${t('Lo que salió cada mes · miles de dólares')}</span><div class="meses" id="mes-ctx" style="height:104px"></div><p class="nota" id="mes-ctx-n" style="margin:8px 0 0"></p></div>
<div class="glass">
 <div class="tresm"><div><span class="et">${t('Entró')}</span><div class="num" id="mes-e">${N(ME[UC])}</div></div>
 <div><span class="et">${t('Salió')}</span><div class="num" id="mes-s">${N(MS[UC])}</div></div>
 <div><span class="et">${t('Quedó')}</span><div class="num" id="mes-q">${S(ME[UC]-MS[UC])}</div></div></div>
 <p class="nota" style="margin:8px 0 0">${t('En dólares.')}</p>
</div>
<div id="mes-sin" hidden><h2 id="mes-st">${t('Dónde se fue')}</h2><div class="blanca"><p style="margin:0;font-size:15px" id="mes-sx"></p></div></div>
<div id="mes-det">
<div class="coach" id="mes-co-b" hidden><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="et" id="mes-co-e">${t('Tu coach')}</span><button type="button" id="mes-co-t" aria-expanded="true" aria-label="${t('Plegar el análisis')}" style="background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:50%;width:34px;height:34px;padding:0;display:grid;place-items:center;cursor:pointer;flex:none"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style="transition:transform .2s"><path d="M6 15l6-6 6 6" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><p id="mes-co-pl" hidden style="margin:6px 0 0;font:400 14px/1.4 system-ui,sans-serif;color:rgba(255,255,255,.8)"></p><div id="mes-co"></div></div>
<h2 id="mes-dt">${t('Dónde se fue en {0}',mUC)}</h2>
<div class="blanca">
 <div class="seg" id="origen"><button class="on" data-o="todo"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 3.5 8.5 12 13l8.5-4.5z"/><path d="M3.5 12.5 12 17l8.5-4.5"/><path d="M3.5 16.5 12 21l8.5-4.5"/></svg>${t('Todo')}</button><button data-o="tarjeta"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/></svg>${t('Con tarjeta')}</button><button data-o="sin"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>${t('Sin tarjeta')}</button></div>
 <div class="seg" id="vista"><button class="on" data-v="mes" id="vista-m">${cap(mUC)}</button><button data-v="anio">${t('Todo el año')}</button></div>
 <div id="vista-mes">
 <div class="fila" style="align-items:flex-start"><div><span class="et" id="mon2-e"></span><div class="num" style="font-size:28px" id="mon2-t"></div><span class="chip inv" id="mon2-c"></span></div>
  <div style="display:flex;align-items:center;gap:4px;flex:0 0 auto"><button type="button" class="monb" id="mon2" aria-label="${t('Cambiar entre pesos y dólares')}">${MONICO}<span id="mon2-l">$</span></button><span class="info" data-hoja="m-efe" aria-label="${t('Cómo se arma lo que va sin tarjeta')}">i</span></div></div>
 <p class="nota" style="margin:2px 0 8px" id="mon2-n"></p>
 <div class="lista" id="mes-rub"></div>
 <p class="nota" id="mes-ast"></p>
 </div>
 <div id="vista-anio" hidden><p class="nota" id="anio-rub-n" style="margin-top:0"></p><div class="lista" id="anio-rub"></div></div>
</div>
<div id="vista-mes2">
<div id="mes-rei-b" hidden><h2>${t('Reintegros del mes')}</h2><div class="blanca"><span class="et" id="mes-rei-e"></span><div class="num" style="font-size:28px;color:#3B7A4B" id="mes-rei-t"></div><p class="nota" style="margin:2px 0 8px" id="mes-rei-n"></p><button type="button" id="mes-rei-v" aria-expanded="false" style="all:unset;display:block;cursor:pointer;font-size:14.5px;font-weight:600;color:var(--ink2);padding:4px 0"></button><div class="lista" id="mes-rei" hidden></div></div></div>
<div id="mes-nr-b"><h2>${t('No reconozco')}</h2><div class="blanca lista" id="mes-nr"></div><p class="nota" id="mes-nr-n">${t('Tocá uno para ver qué puede ser y elegir el rubro.')}</p></div>
<div id="mes-pm-b"><h2>${t('Para mirar')}</h2><div class="blanca lista" id="mes-pm"></div></div>
</div>
</div>
<div id="mes-cal-b" hidden><h2>${t('Cierres y vencimientos')}</h2><div class="blanca lista" id="mes-cal"></div><p class="nota" id="mes-cal-n"></p></div>
<div id="mes-efe-b" hidden><h2>${t('Sin tarjeta')} <span class="info" data-hoja="m-efe" aria-label="${t('Cómo se arma')}">i</span></h2>
<div class="blanca">
 <span class="et">${t('Efectivo, débito y transferencias')}</span><div class="num" style="font-size:28px" id="mes-efe-t"></div>
 <p class="nota" style="margin:2px 0 8px" id="mes-efe-n"></p>
 <div class="lista" id="mes-efe"></div>
</div></div>
<h2>${t('Hábitos')}</h2>
<div class="blanca">
 <div class="seg" id="hb-seg"><button class="on" data-h="veces">${t('Veces')}</button><button data-h="ticket">${t('Ticket promedio')}</button><button data-h="monto">${t('Monto')}</button></div>
 <div class="fila"><b>${t('Delivery')}</b>${chipHab(hb.delivery)}</div>
 <div class="meses" id="hb-d" style="height:92px"></div>
 <p class="nota" style="margin:6px 0 14px">${t(RU.demo?'Pedidos por apps de delivery.':'Pedidos por apps de delivery.')}${corte>0?' '+t('Unos {0} por mes hasta {1}; unos {2} desde {3}.',hd[0],mAntes,hd[1],mCorte):''}${cambio==='delivery'?' '+t('Es el hábito que más cambió.'):''}</p>
 <div class="fila"><b>${t('Uber y Cabify')}</b>${chipHab(hb.uber)}</div>
 <div class="meses" id="hb-u" style="height:92px"></div>
 <p class="nota" style="margin:6px 0 14px">${t('Viajes.')}${picoTxt(hb.uber)}${cambio==='uber'?' '+t('Es el hábito que más cambió.'):''}</p>
 <div class="fila"><b>${t('Restaurantes y cafés')}</b>${chipHab(hb.restaurantes)}</div>
 <div class="meses" id="hb-r" style="height:92px"></div>
 <p class="nota" style="margin:6px 0 0">${t('Cuenta los lugares que tu índice conoce y los que ubiqué por el nombre; puede faltar alguno nuevo.')}${picoTxt(hb.restaurantes)}${cambio==='restaurantes'?' '+t('Es el hábito que más cambió.'):''}</p>
 <p class="nota" id="hb-n">${t('Cada barra es un mes en que se pagó la tarjeta (las compras son casi todas del mes anterior), de{0} de {1} a {2} de {3}.',mesN(CMs[0]),CMs[0].slice(0,4),mesN(CMs[CMs.length-1]),CMs[CMs.length-1].slice(0,4))}</p>
</div>
<h2>${t('El año, mes a mes')}</h2>
<div class="blanca"><div class="dif" id="dif2" style="cursor:pointer"></div>
 <p class="nota">${t('Lo que quedó cada mes, en dólares. Tocá un mes para verlo.')}${INA?' '+t('{0} es la liquidación ({1}), cortado para que se vean los demás.',cap(mesN(IN.mes)),S(ME[liqM]-MS[liqM]).replace(/^([+−]) /,'$1 USD ')):''}${PV!=null?' '+t('{0} es lo previsto.',cap(mPV)):''}</p></div>
<div class="par" style="margin-top:12px">
 <div class="blanca"><span class="et">${t('Entró en el año')}</span><div class="num" style="font-size:24px">${U(RU.anio.entro)}</div></div>
 <div class="blanca"><span class="et">${t('Salió en el año')}</span><div class="num" style="font-size:24px">${U(RU.anio.salio)}</div></div>
</div>
<div class="atajo" data-ver="forecast"><span>${t('🔭 Ver el forecast del año')}</span><span>›</span></div>
<h2>${t('Viajes del año')}</h2>
<div class="blanca">
 <div class="fila" style="margin-bottom:4px"><span class="et">${RU.viajes.length===1?t('En {0}, uno viajes',M[0].slice(0,4)):t('En {0}, {1} viajes',M[0].slice(0,4),pal(RU.viajes.length))}</span><b class="mt">${U(RU.viajes.reduce(function(s,v){return s+v.usd},0))}</b></div>
 ${RU.viajes.map(function(v){var ic={'Praia do Forte':'🏖️','Ushuaia':'🏔️','Mendoza':'🍷'}[v.nombre]||'✈️';
  return '<details class="viaje"><summary><div class="ic">'+ic+'</div><div class="tx"><b>'+v.nombre+'</b><span>'+v.cuando+'</span></div><div class="mt">'+U(v.usd)+'</div></summary>'+
  '<table class="bal">'+v.detalle.map(function(d){return '<tr><td>'+d[0]+'</td><td>'+N(d[1])+'</td></tr>'}).join('')+'</table>'+
  (v.nota?'<p class="nota" style="margin:0 0 10px">'+v.nota+'.</p>':'')+'</details>'}).join('')}
 <p class="nota">${t('De tu pestaña de viajes. Carilo, de diciembre de 2025, está en la planilla sin montos.')}</p>
</div>`);
var NOM={SPY:'S&P 500',AAPL:'Apple',KO:'Coca-Cola'};
var TES={trading:['Trading','Apuestas de semanas en tecnología. Es lo que más se mueve.'],core:['Core','Empresas grandes para tener de 6 a 12 meses.'],defensivos:['Defensivos','Oro, cobre y servicios públicos.']};
var NOM_ES=['Litio','Oro','Servicios públicos','Mineras de cobre'];
function nom(s){var n=NOM[s]||s;return NOM_ES.indexOf(n)<0?n:t(n)}
function tesis(k){var b=bl(k);if(!b)return '';return '<div class="tesis"><div class="fila"><h4>'+t(TES[k][0])+'</h4><b class="'+clase(b.rend)+'">'+pcs(b.rend,1)+'</b></div>'+
 '<p>'+t(TES[k][1])+' <b>'+t('{0} de lo invertido',pc(b.pct))+' · '+U(b.valor)+' · '+(b.resultado<0?'− ':'+ ')+'USD '+fm(b.resultado)+'.</b></p>'+
 b.top3.map(function(x){return '<div class="ins"><b>'+x.t+'</b><span>'+nom(x.t)+'</span><span>'+U(x.valor)+'</span><b>'+pc(x.pct_bloque)+'</b></div>'}).join('')+'</div>'}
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
 <div class="fila"><span class="et">${t('Total invertido')}</span><span class="${clase(INV.rend)}">${t('{0} {1}% en el año',flecha(INV.rend),dc(INV.rend*100,1))}</span></div>
 <div class="num">${U(INV.total)}</div>
 <p style="margin:2px 0 0;font-size:14px;color:var(--ink2)">${t(INV.resultado<0?'Perdiste <b>{0}</b> en el año. IOL, Binance y Galicia.':'Ganaste <b>{0}</b> en el año. IOL, Binance y Galicia.',U(Math.abs(INV.resultado)))}</p>
 <div class="fila" style="margin-top:10px;justify-content:flex-start"><button class="refr" aria-label="${t('Actualizar precios')}">↻</button><span class="refr-t" style="font-size:13px;color:var(--ink3)">${t('Precios del {0}',precios)}</span></div>
</div>
<div class="tira">
 <div class="tj t3" style="flex-basis:46%;min-height:120px"><span class="et">IOL</span><div><div class="num" style="font-size:28px">${pcs(INV.iol.rend,1)}</div><p>${S(INV.iol.resultado).replace(/^([+−]) /,'$1 USD ')}</p></div></div>
 <div class="tj t5" style="flex-basis:46%;min-height:120px"><span class="et">Binance</span><div><div class="num" style="font-size:28px">${pcs(INV.binance.rend,1)}</div><p>${S(INV.binance.resultado).replace(/^([+−]) /,'$1 USD ')}</p></div></div>
 <div class="tj t4" style="flex-basis:46%;min-height:120px"><span class="et">Galicia</span><div><div class="num" style="font-size:28px">${pcs(INV.galicia.rend,1)}</div><p>${S(INV.galicia.resultado).replace(/^([+−]) /,'$1 USD ')}</p></div></div>
 ${rp?`<div class="tj t1" data-hoja="s-opciones" style="flex-basis:46%;min-height:120px;cursor:pointer"><span class="et">${t('Acciones de tu empresa ›')}</span><div><div class="num" style="font-size:28px">${t('Sin precio')}</div><p>${t('Al costo {0}',U(rp.costo_usd))}</p></div></div>`:''}
</div>
<div class="seg" id="modo" style="margin-top:14px"><button class="on" data-a="0">${t('Simple')}</button><button data-a="1">${t('Avanzado')}</button></div>
<div class="av">
<h2>${t('La cartera, por tesis')}</h2>
${tesis('trading')}${tesis('core')}${tesis('defensivos')}
<div class="tesis"><div class="fila"><h4>${t('Liquidez y renta fija')}</h4><b class="${clase(lqR)}">${pcs(lqR,1)}</b></div>
 <p>${t('Fondos de dinero y bonos. Es la plata del hogar: no se opera.')} <b>${t('{0} de lo invertido',pc(lqV/INV.total))} · ${U(lqV)}.</b></p>
 ${LQ.map(function(x){return '<div class="ins"><b>'+x[1]+'</b><span>'+t(x[2])+'</span><span>'+U(x[0].valor)+'</span><b class="'+clase(x[0].rend)+'">'+pcs(x[0].rend,Math.abs(x[0].rend*100)%1<0.05?0:1)+'</b></div>'}).join('')}</div>
<div class="tesis"><div class="fila"><h4>${t('Cripto')}</h4><b class="${clase(INV.binance.rend)}">${pcs(INV.binance.rend,1)}</b></div>
 <p>${t('Posición en Bitcoin.')} <b>${t('{0} de lo invertido · {1} en el año.',pc(INV.binance.valor/INV.total),S(INV.binance.resultado).replace(/^([+−]) /,'$1 USD '))}</b></p>
 <div class="ins"><b>BTC</b><span>${t('Bitcoin, en Binance')}</span><span>${U(INV.binance.valor)}</span><b class="${clase(INV.binance.rend)}">${pcs(INV.binance.rend,1)}</b></div></div>
<p class="nota">${t('En acciones, el último número es cuánto pesa cada sigla dentro de su tesis; se muestran las tres más grandes. En el resto, el resultado del año.')}</p>
</div>
<h2>${t('Inversiones, mes a mes')}</h2>
<div class="blanca"><div class="seg" id="mm"><button class="on" data-k="iol">IOL</button><button data-k="galicia">Galicia</button><button data-k="binance">Binance</button></div>
 <div class="dif" id="dif"></div>
 <p class="nota" id="mm-n"></p></div>
<h2>${t('Cómo está repartido')}</h2>
<div class="blanca">
 <div class="fila" style="align-items:flex-start">
  <div class="dona" style="background:conic-gradient(${cono})"><div>USD<br><b>${N(INV.total)}</b></div></div>
  <div class="lista" style="flex:1;font-size:14px">
   ${grp.map(function(g){return '<div class="fila ley2"><span><i style="background:'+g.c+'"></i>'+t(g.n)+'</span><b>'+pc(g.p)+'</b></div>'}).join('')}
  </div>
 </div>
</div>
<h2 class="si">${t('Por bloque')}</h2>
<div class="blanca lista si">
 ${grp.map(function(g,i){var r=(g.r<0?'− ':'+ ')+'USD '+fm(g.r);return '<div class="it"><div class="ic">'+g.ic+'</div><div class="tx"><b>'+t(g.n)+'</b><span>'+pc(g.p)+'</span></div><div class="mt">'+U(g.v)+'<span class="'+clase(g.r)+'">'+(i===0?r:pc(g.rend,1)+' · '+r)+'</span></div></div>'}).join('')}
</div>
${rp?`<h2>${t('Acciones de tu empresa')}</h2>
<div class="blanca" data-hoja="s-opciones" style="cursor:pointer">
 <div class="fila"><div><span class="et">${t('Lo que pagaste')}</span><div class="num" style="font-size:30px">${U(rp.costo_usd)}</div></div><span class="chip al">${t('Sin precio de mercado')}</span></div>
 <table class="bal" style="margin-top:6px">
  <tr><td>${t('Acciones')}${rp.por_confirmar?'<small>'+t('Por confirmar')+'</small>':''}</td><td>${N(rp.acciones)}</td></tr>
  <tr><td>${t('Precio al que las ejerciste')}${rp.por_confirmar?'<small>'+t('Por confirmar')+'</small>':''}</td><td>USD ${dc(rp.precio_ejercicio,2)}</td></tr>
  <tr><td>${t('Lo que pagaste')}<small>${t(rp.por_confirmar?'Según el comprobante de la transferencia':'Acciones por precio')}</small></td><td>${U(rp.costo_usd)}</td></tr>
  <tr><td>${t('Impuesto descontado')}<small>${t('No se calcula ninguno')}</small></td><td>USD 0</td></tr>
  <tr><td>${t('Valor en tu planilla')}<small>${t('El que suma en Activos')}</small></td><td>${U(RU.opciones_planilla)}</td></tr>
  <tr><td>${t('Se pueden vender desde')}</td><td>${(function(m){return m?tr.mes(MESES.indexOf(m[1])).slice(0,3)+'. '+m[2]:t('Sin dato')})((rp.bloqueo_hasta||'').match(/(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de (\d{4})/))}</td></tr>
 </table>
 <p class="nota">${t('No entran en el total de arriba, ni en el colchón, ni en los metros de la casa.')} ${Math.abs(RU.opciones_planilla-rp.costo_usd)<1?t('Tu planilla tiene el mismo valor que pagaste.'):t(RU.opciones_planilla>rp.costo_usd?'Tu planilla dice {0} más de lo que pagaste.':'Tu planilla dice {0} menos de lo que pagaste.',U(Math.abs(RU.opciones_planilla-rp.costo_usd)))}${rp.por_confirmar?' '+t('Las acciones por el precio dan {0}, no lo que pagaste: falta confirmar cuántas son o a qué precio.',U(rp.costo_ficha_usd)):''}</p>
 <div class="atajo" style="margin:10px 0 0"><span>${t('Probar otro precio')}</span><span>›</span></div>
</div>`:''}
<div class="par" style="margin-top:22px">
 <div class="blanca"><span class="et">${t('Lo que más suma')}</span><div class="lista" style="font-size:14px;margin-top:6px">${INV.top.map(function(t){return '<div class="fila"><span>'+t.t.split(' ')[0]+'</span><b class="sube">'+pcs(t.pct,1)+'</b></div>'}).join('')}</div></div>
 <div class="blanca"><span class="et">${t('Lo que más resta')}</span><div class="lista" style="font-size:14px;margin-top:6px">${INV.bottom.map(function(t){return '<div class="fila"><span>'+t.t.split(' ')[0]+'</span><b class="baja">'+pcs(t.pct,1)+'</b></div>'}).join('')}</div></div>
</div>`:`<header><small>Del 1 de enero a hoy · en dólares</small><h1>Inversiones</h1></header><div class="blanca"><p style="margin:0">${t('Sin dato: falta el balance de inversiones.')}</p></div><div class="seg" id="modo" hidden></div><div class="dif" id="dif" hidden></div>`);
var rRest=rubroDe(DUC,'Restaurantes y cafés'),rDel=rubroDe(DUC,'Delivery'),emerg=RU.liquido/RU.gasto_promedio;
R('v-metas',`
<header><small>Largo, mediano y corto</small><h1>Tus metas</h1></header>
<div class="glass"><span class="et">${t('Largo plazo')}</span>
 <div class="it" style="border:0;padding-bottom:4px"><div class="ic">🏔️</div><div class="tx"><b>${t('Independencia')}</b><span>${t('Que los activos sostengan a la familia')}</span><div class="barra"><b style="width:${Math.round(LI.pct*100)}%"></b></div></div><div class="mt">${pc(LI.pct)}</div></div>
 ${CASA?`<div class="it"><div class="ic">🏡</div><div class="tx"><b>${t('La casa')}</b><span>${t(RU.demo?'Con {0} de lo disponible, lo invertido y el real estate, a USD {1} el metro':'Con {0} de lo disponible, lo invertido y el departamento, a USD {1} el metro',Math.round(RU.casa.pct)===50?t('la mitad'):t('el {0}%',Math.round(RU.casa.pct)),N(RU.casa.m2_usd))}</span></div><div class="mt">${N(RU.casa.m2)} m²</div></div>`:''}
</div>
<h2>${t('Mediano')}</h2>
<div class="blanca lista">
 ${INV?`<div class="it"><div class="ic">🌱</div><div class="tx"><b>${t('Hacer crecer el capital')}</b><span>${t('Rendimiento del año')}</span></div><div class="mt ${clase(INV.rend)}">${pcs(INV.rend,1).replace(/^\+ /,'+ ')}<span>${S(INV.resultado).replace(/^([+−]) /,'$1 USD ')}</span></div></div>`:''}
 <div class="it"><div class="ic">🛟</div><div class="tx"><b>${t('Fondo de emergencia')}</b><span>${t('Meses de vida sin ingresos')}</span><div class="barra"><b style="width:${Math.min(100,Math.round(emerg/12*100))}%;background:var(--go)"></b></div></div><div class="mt">${t('{0} de 12',dc(emerg,1))}</div></div>
</div>
<h2>${t('Corto')}</h2>
<div class="blanca lista">
 <div class="it"><div class="ic">🐖</div><div class="tx"><b>${t('Ahorrar 30% o más')}</b><span>${t(IN?'{0} en el año, por la liquidación':'{0} en el año',pc(RU.anio.ahorro))}</span></div><div class="mt ${clase(ahoInd[UC])}">${pc(ahoInd[UC])}<span>${t('en {0}',mUC)}</span></div></div>
 ${IN?`<div class="it"><div class="ic">🧭</div><div class="tx"><b>${t('Cuidar la indemnización')}</b><span>${t('Queda {0} · {1}',pc(IN.queda_pct),U(IN.queda))}</span></div><div class="mt">${mesesTxt(IN.meses)}</div></div>`:''}
</div>
<h2>${t('Propuesta de este mes')}</h2>
<div class="blanca lista">
 ${DUC&&DUC.comision_con_iva?`<div class="it"><div class="ic">💸</div><div class="tx"><b>${t('Comisión de la tarjeta')}</b><span>${t('Pedir que la bonifiquen')}</span></div><div class="mt">${P(DUC.comision_con_iva)}<span class="chip al">${t('Reclamar')}</span></div></div>`:''}
 ${rRest?`<div class="it"><div class="ic">🍽️</div><div class="tx"><b>${t('Restaurantes y cafés')}</b><span>${t('{0} consumos en el mes.',rRest.consumos)} ${TXT.restaurantes}</span></div><div class="mt">${P(rRest.ars)}<span class="chip inv">${t('Reducir')}</span></div></div>`:''}
 ${rDel?`<div class="it"><div class="ic">🛵</div><div class="tx"><b>${t('Delivery')}</b><span>${t('En tu índice: reducir consumo')}</span></div><div class="mt">${P(rDel.ars)}<span class="chip inv">${t('Reducir')}</span></div></div>`:''}
 <div class="it"><div class="ic">🛒</div><div class="tx"><b>${t('Supermercado y carnicería')}</b><span>${t('Esencial')}</span></div><div class="mt"><span class="chip">${t('No se toca')}</span></div></div>
</div>
<p class="nota">${t('Sale de los resúmenes que vencen en {0} y de las prioridades que ya habías puesto en tu índice.',DUC?mesN(DUC.resumen):t('Sin dato'))}</p>
${RU.rojo>0?`<div class="coach"><span class="et">${t('Qué se desalineó')}</span>
 <p>${t('Desde {0} salen unos {1} por mes del ahorro',mesN(RU.rojo_desde),U(RU.rojo))}${INV?t(INV.rend<0?', y lo invertido bajó {0}% en el año':', y lo invertido subió {0}% en el año',dc(INV.rend*100,1)):''}. ${t('Las dos cosas alejan la independencia.')}</p></div>`
 :`<div class="coach"><span class="et">${t('Qué va bien')}</span>
 <p>${t('Desde {0} quedan unos {1} por mes',mesN(RU.rojo_desde),U(-RU.rojo))}${INV?t(INV.rend<0?', y lo invertido bajó {0}% en el año':', y lo invertido subió {0}% en el año',dc(INV.rend*100,1)):''}. ${t('Lo que se invierte de ese ahorro acerca la independencia.')}</p></div>`}`);
document.getElementById('v-coach').insertAdjacentHTML('afterbegin',EJ);
document.getElementById('v-forecast').insertAdjacentHTML('afterbegin','<div class="ej">'+t('{0} es real. {1} se arma con lo que salió este año',M[0].slice(0,4),+M[0].slice(0,4)+1)+'</div>');
(function(){var av=document.querySelector('.aviso');if(!av)return;
 if(!RU.demo){av.remove();document.body.classList.add('sin-aviso');return}
 av.textContent='';var a=document.createElement('a');a.href='../';a.target='_top';a.textContent=t('‹ Volver');
 var deReal=false;try{deReal=sessionStorage.getItem('rumbo-desde-real')==='1'}catch(_){}
 if(window.URL_REAL&&(deReal||window.Capacitor)){a.href=window.URL_REAL;a.target='_self';a.textContent=t('‹ Tus números');
  a.addEventListener('click',function(){try{sessionStorage.removeItem('rumbo-desde-real')}catch(_){}})}
 a.style.cssText='color:inherit;font-weight:700;text-decoration:none;margin-right:12px;padding:4px 0';
 av.appendChild(a);av.appendChild(document.createTextNode(t('Rumbo Coach · ejemplo con una familia inventada')))})();
document.title='Rumbo Coach';
}
