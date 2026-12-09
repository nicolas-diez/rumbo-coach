 
window.pmIdioma=function(x){var o=x&&x.idiomas&&x.idiomas[window.IDIOMA];if(!o)return x;var y={};
 for(var k in x)y[k]=x[k];for(var j in o)if(o[j])y[j]=o[j];return y};
if(RU)(function(){
var G=function(x){return document.getElementById(x)};
function lm(m){return tr.mes(+m.slice(5,7)-1).charAt(0).toUpperCase()}
try{var vv=sessionStorage.getItem('rumbo-volver');if(vv){sessionStorage.removeItem('rumbo-volver');ver(vv)}}catch(_){}
(function(){var m=document.querySelector('.medidor'),b=m&&m.querySelector('b'),v=G('v-activos');if(!b||!v)return;
 var p=Math.max(0,Math.min(1,RU.libertad.pct)),fin=Math.round(p*100),id=0,ag=m.querySelector('.ag'),rec=m.querySelector('.rec'),
     quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 function contar(desde,ms,espera){cancelAnimationFrame(id);if(quieto){b.textContent=fin+'%';return}var t0=null;
  (function paso(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0-espera)/ms);k=k<0?0:1-Math.pow(1-k,3);
   b.textContent=Math.round(desde+(fin-desde)*k)+'%';if(k<1)id=requestAnimationFrame(paso)})(performance.now())}
 var estaba=v.classList.contains('on');
 new MutationObserver(function(){var on=v.classList.contains('on');if(on&&!estaba)contar(0,1300,200);estaba=on}).observe(v,{attributes:true,attributeFilter:['class']});
 if(estaba)contar(0,1300,200);
 if(m.id==='med-cmp')m.addEventListener('click',function(){
  var uno=m.classList.contains('cmp-0');m.classList.toggle('cmp-0',!uno);m.classList.toggle('cmp-1',uno);m.classList.add('cambio');
  var c=m.querySelector('.cartel.c'+(uno?1:0)),ref=c?+c.dataset.p:NaN;if(quieto||isNaN(ref)||!ag||!ag.animate)return;
  ag.animate([{transform:'rotate('+ref*180+'deg)'},{transform:'rotate('+p*180+'deg)'}],{duration:1300,easing:'cubic-bezier(.34,1.45,.64,1)'});
  if(rec)rec.animate([{strokeDashoffset:100-ref*100},{strokeDashoffset:100-p*100}],{duration:1300,easing:'cubic-bezier(.2,.8,.2,1)'});
  contar(Math.round(ref*100),1300,0)})})();
(function(){var h=G('hoja'),rp=RU.inversiones&&RU.inversiones.opciones;if(!h||!rp)return;
 var refs=(rp.referencias||[]).filter(function(r){return r.precio}),c2=function(n){return tr.dec(n,2)};
 h.insertAdjacentHTML('beforeend','<div data-h="s-opciones"><h3>'+t('Probar un precio')+'</h3>'+
  '<p>'+t('Tenés {0}. Poné un precio por acción y mirá cuánto valdrían.','<span class="dato">'+t('{0} acciones',N(rp.acciones))+'</span>')+'</p>'+
  '<label>'+t('Precio por acción, en dólares')+'<input id="rp-p" inputmode="decimal" value="'+c2(rp.precio_ejercicio)+'"></label>'+
  (refs.length?'<div style="display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px">'+refs.map(function(r){return '<button type="button" class="chip" data-rp="'+r.precio+'" style="border:0;cursor:pointer;font:inherit;font-size:13px;padding:7px 11px">'+c2(r.precio)+'</button>'}).join('')+'</div>':'')+
  '<div class="blanca" style="box-shadow:none"><span class="et">'+t('Valdrían')+'</span><div class="num dato" id="rp-v" style="font-size:30px"></div><p class="nota dato" id="rp-d" style="margin:4px 0 0"></p></div>'+
  '<p class="nota" style="margin-top:12px">'+t('Los precios sugeridos son referencias de agosto, no ofertas: hasta que termine el bloqueo no se pueden vender. No descuenta impuestos. Es un ensayo y no cambia tus totales.')+'</p>'+
  '<button class="btn" onclick="cerrar()">'+t('Entendido')+'</button></div>');
 var inp=G('rp-p');
 function calc(){var p=parseFloat(String(inp.value).replace(',','.'));
  if(!(p>=0)){G('rp-v').textContent=t('Poné un precio');G('rp-d').textContent='';return}
  var v=p*rp.acciones,d=v-rp.costo_usd;G('rp-v').textContent=U(Math.round(v));
  G('rp-d').textContent=Math.round(d)===0?t('Lo mismo que pagaste.'):t(d>0?'{0} más que lo que pagaste ({1}).':'{0} menos que lo que pagaste ({1}).',U(Math.abs(Math.round(d))),U(rp.costo_usd))}
 inp.addEventListener('input',calc);
 h.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-rp]');if(b){inp.value=c2(+b.dataset.rp);calc()}});
 calc()})();
(function(){var h=G('hoja');if(!h||!window.ZONAS)return;
 var L=RU.libertad,g=RU.gasto_promedio,pas=RU.pasivos.total,meses=RU.capital_trabajo/g,punto=Math.round(g/100),
  REF={colchon:[3,6],deuda:[.10,.30],cuota:.30},
  ok='<button class="btn" onclick="cerrar()">'+t('Entendido')+'</button>',
  p=function(s){return '<p>'+s+'</p>'},
  zs=function(filas,aca){return '<ul class="zonas">'+filas.map(function(f,i){return '<li'+(i===aca?' class="aca"':'')+'><i style="background:'+f[0]+'"></i><span>'+f[1]+(i===aca?t(' · estás acá'):'')+'</span></li>'}).join('')+'</ul>'},
  zM=window.ZONAS.map(function(z){return [z.c,t('{0} · de {1} a {2}%',t(z.n),Math.round(z.d*100),Math.round(z.h*100))]}).concat([['#22264B',t('Libre · 100%: tus activos pagan todo el gasto')]]),
  iM=L.pct>=1?window.ZONAS.length:window.ZONAS.filter(function(z){return L.pct>=z.h}).length,
  iC=meses<REF.colchon[0]?0:meses<REF.colchon[1]?1:2,iD=RU.endeudamiento<REF.deuda[0]?0:RU.endeudamiento<REF.deuda[1]?1:2;
 h.insertAdjacentHTML('beforeend',
  '<div data-h="a-medidor"><h3>'+t('Cómo se lee el medidor')+'</h3>'+
   p(t('Mide qué parte del gasto del hogar pagan tus activos sin que trabajes: renta, intereses y cupones. El sueldo no cuenta.'))+zs(zM,iM)+
   p(t('<b>Hoy:</b> {0} de {1} por mes, un {2}.',U(L.total),U(g),pc(L.pct)))+
   p(t('<b>Cómo se mueve la aguja.</b> Sube cuando tus activos pagan más o cuando el gasto promedio baja. Cada {0} más por mes que dejen tus activos es un punto.',U(punto)))+
   p('<b>'+t('Qué es cada cosa')+'</b>')+'<ul class="zonas">'+
    '<li><span>'+t('<b>La aguja</b> es dónde estás hoy. La parte encendida del arco es lo que ya recorriste.')+'</span></li>'+
    '<li><span>'+t('<b>El trofeo 🏆</b> es tu próxima meta: el arranque del nivel que sigue.')+'</span></li>'+
    (L.anterior?'<li><span>'+t('<b>La rayita</b> es dónde estabas en {0}.',mesN(L.anterior.mes))+(G('med-cmp')&&L.inicio?t(' Tocá el medidor y pasa a compararte con {0}; tocalo de nuevo y vuelve.',mesN(L.inicio.mes)):'')+'</span></li>':'')+'</ul>'+
   (L.anterior&&L.anterior.estimado?'<p class="nota">'+t('Los meses anteriores están calculados con la renta de cada mes. Desde diciembre queda guardado el número real.')+'</p>':'')+
   '<p class="nota">'+t('Los cortes de color son una guía de Rumbo Coach, no una regla del método.')+'</p>'+ok+'</div>'+
  '<div data-h="a-ponen"><h3>'+t('Lo que pone plata')+'</h3>'+
   p(t('<b>Un activo te paga sin que trabajes.</b> Acá están los tuyos y cuánto deja cada uno.'))+
   p('<b>'+t('Cómo crece esta lista:')+'</b>')+
   p(t('1. Lo que sobra del mes compra algo que paga: un fondo, un bono, una propiedad en alquiler.'))+
   p(t('2. Lo que ya pagan los activos se vuelve a invertir.'))+
   p(t('3. Algo que hoy no genera, como un lote o plata quieta, se cambia por algo que sí.'))+
   p(t('<b>Un ejemplo:</b> 10.000 dólares al 6% por año dejan unos 50 por mes.'))+
   '<p class="nota">'+t('«Otros ingresos del mes» es trabajo: suma al mes, pero no mueve la aguja.')+'</p>'+ok+'</div>'+
  '<div data-h="a-sacan"><h3>'+t('Lo que saca plata')+'</h3>'+
   p(t('Es el gasto del hogar: lo que sale todos los meses, trabajes o no.'))+
   p(t('<b>Por qué importa.</b> Es la vara que tienen que alcanzar tus activos. Cada 100 dólares menos de gasto fijo son 100 menos que tienen que pagar.'))+
   p(t('<b>Por dónde mirar.</b> Primero lo fijo que se repite: servicios, suscripciones, cuotas. Después lo que se compra con deuda y no deja nada.'))+
   p(t('Recortar vale tanto como sumar. El detalle por rubro está en Mes.'))+ok+'</div>'+
  '<div data-h="a-capital"><h3>'+t('Capital de trabajo')+'</h3>'+
   p(t('Es lo que podés usar pronto (efectivo, cuentas e inversiones que se venden rápido) menos lo que debés a corto plazo (tarjetas y cuotas).'))+
   p(t('<b>Para qué sirve.</b> Dice cuánto aguanta el hogar sin ingresos y cuánta plata hay libre para comprar activos.'))+
   p(t('<b>Hoy:</b> {0} contra {1} de gasto por mes: {2} meses.',U(RU.capital_trabajo),U(g),dc(meses,1)))+
   zs([['#E0803A',t('Menos de {0} meses · Justo',REF.colchon[0])],['#E6B93C',t('De {0} a {1} meses · Bien',REF.colchon[0],REF.colchon[1])],['#3B7A4B',t('Más de {0} meses · Holgado',REF.colchon[1])]],iC)+
   p(t('Sin un ingreso fijo conviene un colchón más largo. Lo que pasa de ahí puede salir a comprar activos que paguen.'))+
   '<p class="nota">'+t('Los cortes son una referencia general.')+'</p>'+ok+'</div>'+
  '<div data-h="a-endeuda"><h3>'+t('Endeudamiento')+'</h3>'+
   p(t('Es cuánto debés por cada 100 que tenés: el pasivo dividido los activos.'))+
   p(t('<b>Hoy:</b> {0} de deuda contra {1} de activos: {2}.',U(pas),U(RU.activos),pc(RU.endeudamiento,1)))+
   zs([['#3B7A4B',t('Hasta {0}% · Bajo',Math.round(REF.deuda[0]*100))],['#E6B93C',t('De {0} a {1}% · Moderado',Math.round(REF.deuda[0]*100),Math.round(REF.deuda[1]*100))],['#E0803A',t('Más de {0}% · Alto',Math.round(REF.deuda[1]*100))]],iD)+
   p(t('<b>No toda deuda es igual.</b> La que compra algo que paga su propia cuota, como un departamento que se alquila, suma. La que compra algo que se usa y pierde valor, resta.'))+
   '<p class="nota">'+t('Los cortes son una referencia general.')+'</p>'+ok+'</div>'+
  '<div data-h="a-cuota"><h3>'+t('Cuánto te podés endeudar')+'</h3>'+
   p(t('Se mide por la cuota, no por el total: qué parte del ingreso fijo del mes se va en pagar deudas.'))+
   p(t('<b>La referencia:</b> hasta el {0}% del ingreso fijo.',Math.round(REF.cuota*100)))+
   p(t('<b>Por qué hoy conviene esperar.</b> Una cuota necesita un ingreso que la pague todos los meses. Cuando vuelva un sueldo, vuelve el margen.'))+ok+'</div>'+
  '<div data-h="m-efe"><h3>'+t('Lo que va sin tarjeta')+'</h3>'+
   p(t('Efectivo, débito y transferencias. Cuenta en el mes en que se gastó; la tarjeta, en el mes en que se paga.'))+
   p(t('<b>Ningún mes queda vacío.</b> Cada concepto arranca con el monto previsto en tu planilla.'))+
   p(t('<b>Los comprobantes lo afinan.</b> Un ticket, una factura o una carga a mano suman a su concepto. Si pasan lo previsto, el monto sube. Si no llegan, queda lo previsto: casi nunca se cargan todos.'))+
   '<p class="nota">'+t('La barra clara es previsto; la llena ya tiene comprobantes.')+'</p>'+ok+'</div>')})();
function inflEsp(){var E=RU.pais.inflacion_esperada,m=E&&E.meses||[];return m.filter(function(x){return x.mes.slice(0,4)===m[0].mes.slice(0,4)})}
(function(){var h=G('hoja');if(!h)return;var P_=RU.pais,inf=P_.inflacion||[],ult=inf.length?inf[inf.length-1]:null,
  sig=ult?mesN(M_sig(ult.mes)):'',fi=P_.inflacion_fuente==='INDEC'?'INDEC':t('tu planilla'),
  E=P_.inflacion_esperada,em=ult?inflEsp():[],
  esp=em.length?'<p>'+t('Se espera {0}.',em.slice(0,2).map(function(x){return t('{0}% en {1}',dc(x.valor,1),mesN(x.mes))}).join(t(' y ')))+
   (E.anio_armado!=null?t(' Con eso, {0} cerraría en {1}.',em[0].mes.slice(0,4),pc(E.anio_armado,1)):'')+'</p>':'',
  nesp=em.length?'<p class="nota">'+t('Rayado: lo que espera el mercado, según el relevamiento del Banco Central de {0}',mesN(E.relevamiento))+
   (E.publicado?t(' (publicado el {0})',ddmmm(E.publicado)):'')+t('. No es un dato.')+'</p>'
   :'<p class="nota">'+t('Todavía no tengo la inflación esperada para los meses que faltan.')+'</p>';
 function M_sig(m){var a=+m.slice(0,4),b=+m.slice(5,7);return b===12?(a+1)+'-01':a+'-'+('0'+(b+1)).slice(-2)}
 function caja(t,u,id){return '<div class="blanca" style="box-shadow:none;margin-bottom:10px"><div class="fila"><b>'+t+'</b><span style="font-size:13px;color:var(--ink3)">'+u+'</span></div><div class="meses" id="'+id+'" style="height:130px"></div></div>'}
 var cierre=afFecha?t(', último cierre del {0}',ddmmm(afFecha)):'';
 h.insertAdjacentHTML('beforeend',
  '<div data-h="g-infl" class="pub"><h3>'+t('Inflación')+'</h3><p>'+(ult?t('{0}: {1}%. De {2} a {3}: {4}.',cap(mesN(ult.mes)),dc(ult.valor,1),mesN(inf[0].mes),mesN(ult.mes),pc(P_.inflacion_anio,1)):t('Sin dato.'))+'</p>'+esp+caja(t('Cada mes'),t('en %'),'g-pa-i')+
   '<p class="nota">'+t('Fuente: {0}. Son datos reales, hasta {1}. El de {2} sale a mediados de {3}.',fi,ult?mesN(ult.mes):'',sig,ult?mesN(M_sig(M_sig(ult.mes))):'')+'</p>'+nesp+'</div>'+
  '<div data-h="g-dolar" class="pub"><h3>'+t('Dólar')+'</h3><p>'+t('MEP: {0}. Oficial, para la venta: {1}. En el año subió {2}.',P(P_.mep),P(P_.oficial),pc(P_.dolar_anio,1))+'</p>'+caja(t('Cada mes'),t('en pesos'),'g-pa-d')+
   '<p class="nota">'+t('El de hoy: {0}. El de cada mes: tu planilla.',P_.dolar_fuente==='dolarapi'?'dolarapi.com, '+ddmmm(P_.dolar_fecha)+' '+P_.dolar_fecha.slice(11,16):t('tu planilla'))+'</p></div>'+
  '<div data-h="g-cons" class="pub"><h3>'+t('Construcción')+'</h3><p>'+t('De enero a {0} subió {1}.',mesN(P_.construccion_hasta),pc(P_.construccion_anio,1))+'</p>'+caja(t('Cada mes'),t('en %'),'g-pa-c')+
   '<p class="nota">'+t('Fuente: tu planilla, hasta {0}.',mesN(P_.construccion_hasta))+'</p></div>'+
  '<div data-h="g-tesoro" class="pub"><h3>'+t('Tesoro de Estados Unidos')+'</h3><p>'+t('La tasa más segura en dólares, en % por año.')+'</p>'+caja(t('A 3 meses'),t('cada mes'),'af-c')+'<p class="nota">'+rango('tesoro_3m',t('A 3 meses'))+'</p>'+caja(t('A 10 años'),t('cada mes'),'af-l')+'<p class="nota">'+rango('tesoro_10a',t('A 10 años'))+' Yahoo Finance'+cierre+'.</p></div>'+
  '<div data-h="g-bolsa" class="pub"><h3>'+t('Bolsa de Estados Unidos')+'</h3><p>'+t('Cuánto llevan ganado desde el 1 de enero, en %.')+'</p>'+caja('Nasdaq',t('en lo que va del año'),'af-n')+caja('S&amp;P 500',t('en lo que va del año'),'af-s')+
   '<p class="nota">'+t('Es solo una referencia, no una recomendación.')+' Yahoo Finance'+cierre+'.</p></div>'+
  (function(){var I=(RU.afuera||{}).inflacion_eeuu;
   return '<div data-h="g-infl-us" class="pub"><h3>'+t('Inflación de Estados Unidos')+'</h3>'+
    (I?'<p>'+t('{0}: {1} en un año. Es lo que subieron los precios contra {2} del año pasado.',cap(mesN(I.mes)),pc(I.anual,1),mesN(I.mes))+'</p>'+
       '<p>'+t('Sirve para leer tus dólares: lo que rinda menos que esto pierde poder de compra.')+'</p>'
      :'<p>'+t('Sin dato.')+'</p>')+
    caja(t('En un año'),t('en %, mes a mes'),'af-i')+
    (I?'<p class="nota">'+t('Fuente: {0}. Dato real hasta {1}.',I.fuente,mesN(I.mes))+(I.ultimo_indice>I.mes?t(' El de {0} ya salió, pero falta el del año pasado para compararlo.',mesN(I.ultimo_indice)):'')+(I.meses.length<12||I.meses.some(function(m,i){return i&&M_sig(I.meses[i-1])!==m})?t(' Hay meses salteados: la fuente no los publicó.'):'')+'</p>':'')+'</div>'})());
 document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('[data-hoja]');if(c&&G('hoja').querySelector('[data-h="'+c.dataset.hoja+'"]'))hoja(c.dataset.hoja)})})();
var HI=RU.historia,k=function(v){return Math.round(v/1000)};
ANIOS=HI.anios.map(String).concat([t('Hoy')]);
H={pn:{v:HI.patrimonio.map(k).concat([k(RU.patrimonio)]),c:'#2D6A8E',t:t('De tu pestaña de balance, cada enero. Esos años incluyen el auto y los muebles; «Hoy» no, por eso parece bajar. El último año era una proyección.')},
   ac:{v:HI.activos.map(k).concat([k(RU.activos)]),c:'#3B7A4B',t:t('Activos de tu balance, cada enero. Los años anteriores incluyen auto y muebles; «Hoy» no.')},
   pa:{v:HI.pasivos.map(k).concat([k(RU.pasivos.total)]),c:'#6E3E7A',t:t('El pasivo casi desapareció en 2024, cuando saldaste la hipoteca. Hoy son las tarjetas del mes y las cuotas que siguen.')}};
historia('pn');
ACT=RU.casa.base;TC=RU.tc;casa();
(function(){var n=document.querySelectorAll('#v-inicio .tira .tj:not([hidden])').length,p=document.getElementById('tj-n'),
 L=['','una','dos','tres','cuatro','cinco','seis','siete','ocho'];
 if(p&&n>1)p.textContent=t('Deslizá para ver las {0} tarjetas. Mantené apretada una para ordenarlas.',L[n]?t(L[n]):n)})();
RESP={};
var IN=RU.indemnizacion,LI=RU.libertad,M=RU.meses,UC=RU.ultimo_cerrado,PV=RU.previsto,
    mi=IN&&M.indexOf(IN.mes)>=0?M.indexOf(IN.mes):UC+1,INA=IN&&M.indexOf(IN.mes)>=0,
    aho=RU.anio.ahorro_mes.slice(0,mi).filter(function(x){return x!=null}),mDesde=mesN(RU.rojo_desde),mUC=mesN(M[UC]);
var porMes=function(x){return t('{0} por mes',x)};
DORSO={};
if(IN)DORSO[t('Indemnización')]='<span class="et">'+t('De dónde sale')+'</span><div>'+L(t('Liquidación neta, {0}',mesAnio(IN.mes)),U(IN.neto))+L(t('Salió, de {0} a {1}',IN.salio_desde?mesAnio(IN.salio_desde):mDesde,mUC),U(IN.salio))+L(t('Queda'),U(IN.queda))+L(t('Ritmo'),porMes(U(RU.rojo)))+'</div><p>'+t('Del recibo de la liquidación, al dólar de {0}. Cuando vuelva un sueldo, además recuperás el ahorro de antes: unos {1} por mes.',mesN(IN.mes),U(Math.round(RU.ahorro_antes/100)*100))+'</p>';
DORSO[t('Colchón')]='<span class="et">'+t('Sobre qué lo medís')+'</span><div class="colb">'+(IN?'<b data-col="indem">'+t('La indemnización')+'</b>':'')+'<b data-col="liq">'+t('Lo líquido')+'</b><b data-col="tot">'+t('Todos los activos')+'</b></div><p>'+(IN?t('Cuánto dura al ritmo de hoy: salen {0} por mes más de lo que entra. Si además se cortaran la renta y los otros ingresos, duraría la mitad.',U(RU.rojo)):t('Cuántos meses de gasto cubre si se cortara todo ingreso: gastan {0} por mes.',U(RU.gasto_promedio)))+'</p>';
DORSO[t('Libertad')]='<span class="et">'+t('Cuánto falta')+'</span><div>'+L(t('Renta'),U(LI.renta))+L(t('Fondos de liquidez'),U(LI.fondos))+L(t('Cupones de bonos'),U(LI.cupones))+L(t('Falta cubrir'),porMes(U(LI.falta)))+'</div><p>'+t('Las acciones y la cripto no cuentan: no pagan renta.')+'</p>';
DORSO[t('Ahorro')]='<span class="et">'+t('Mes a mes')+'</span><div>'+L(t('Entró en el año'),U(RU.anio.entro))+L(t('Salió'),U(RU.anio.salio))+L(t('Quedó'),U(RU.anio.quedo))+'</div><p>'+t('De {0} a {1} ahorraste entre {2} y {3}.',mesN(M[0]),mesN(M[mi-1]),pc(Math.min.apply(null,aho)),pc(Math.max.apply(null,aho)))+(INA?t(' {0} es la liquidación. Desde {1}, cada mes da negativo.',cap(mesN(IN.mes)),mDesde):'')+'</p>';
if(PV!=null){var e=RU.ingresos[PV],s=RU.egresos[PV];
 DORSO[cap(mesN(M[PV]))]='<span class="et">'+t('Entra y sale')+'</span><div>'+L(t('Renta'),S(RU.renta[PV]))+L(t('Otros ingresos'),S(e-RU.renta[PV]))+L(t('Gasto previsto'),S(-s))+L(t('Queda'),S(e-s))+'</div><p>'+TXT.dorsoPrev+'</p>'}
var C=RU.colchon;
COL={indem:IN&&[C.indem&&C.indem.meses,t('Solo lo que queda de la indemnización: {0}.',U(C.indem&&C.indem.base))],
     liq:[C.liq&&C.liq.meses,t('Lo líquido: {0}, sin acciones ni real estate.',U(C.liq&&C.liq.base))],
     tot:[C.tot&&C.tot.meses,t('Todos tus activos: {0}, con real estate.',U(C.tot&&C.tot.base))]};
dorsos();colchon(colGuardado());
var anio=M[0].slice(0,4);
FC[anio]={t:t('{0} · lo que gastaste cada mes',anio),
 real:RU.egresos.map(function(x,i){return i<=UC?Math.round(x/10)/100:null}),
 prev:RU.egresos.map(function(x,i){return i>UC?Math.round(x/10)/100:null}),
 aho:RU.anio.ahorro_mes.map(function(x){return x==null?0:Math.round(x*100)}),
 k1:t('Gastaste hasta {0}',mUC),v1:U(RU.anio.gastado_cerrado),k2:t('Ahorro del año'),v2:pc(RU.anio.ahorro),
 n:t('De tu planilla.')+(PV!=null?t(' {0} es lo previsto.',cap(mesN(M[PV]))):'')+t(' Falta leer lo previsto de los otros meses para compararlo.'),
 an:t('Ahorro de cada mes sobre lo que entró.')+(INA?t(' {0} es la liquidación; desde {1}, sin sueldo, da negativo.',cap(mesN(IN.mes)),mDesde):'')+(PV!=null?t(' {0} es lo previsto.',cap(mesN(M[PV]))):'')};
if(FC[+anio+1])FC[+anio+1].t=t('{0} · previsto (datos de ejemplo)',+anio+1);
(function(){var PA=RU.plan_del_anio,R=PA&&PA.revision;if(!R||!FC[anio])return;var d=R.diferencia;
 FC[anio].n+=' '+(Math.abs(d)<1?t('Contra el plan del 1 de enero ({0}), vas igual.',U(R.plan))
  :t(d>0?'Contra el plan del 1 de enero ({0}), cerrarías {1}, USD {2} más.':'Contra el plan del 1 de enero ({0}), cerrarías {1}, USD {2} menos.',U(R.plan),U(R.cierre_estimado),fm(d)))})();
(function(){var F=RU.forecast,box=G('fc-esc');if(!F||!box)return;var y=F.anio,g=F.gasto,MESL=[0,1,2,3,4,5,6,7,8,9,10,11].map(tr.mes),
  tot=g.reduce(function(s,x){return s+x},0),ESC='base',
  extra=(F.no_se_repite||[]).reduce(function(s,x){return s+x.usd},0),
  EX=F.escenarios||null,EI=0,
  ORD=(function(){if(!EX)return [];var sm=function(k){return EX[k].gasto.reduce(function(s,x){return s+x},0)},
   otros=EX.map(function(e,k){return k}).filter(function(k){return EX[k].id!=='mercado'}).sort(function(a,b){return sm(a)-sm(b)}),
   me=EX.map(function(e,k){return k}).filter(function(k){return EX[k].id==='mercado'});
   return otros.slice(0,1).concat(me,otros.slice(1))})(),
  NOMBRE=function(k){return EX[k].id==='mercado'?t('Moderado'):ORD.indexOf(k)===0?t('Optimista'):t('Pesimista')},
  COA=function(){var k='';try{k=localStorage.getItem('rumbo-coach')||''}catch(e){}return /^(bill|rob|juno|zoe|sam)$/.test(k)?k:''},
  MONE='USD',INGM=null;
 if(EX)for(var k0=0;k0<EX.length;k0++)if(EX[k0].id==='mercado')EI=k0;
 function usar(k){EI=k;g=EX?EX[k].gasto:F.gasto;tot=g.reduce(function(s,x){return s+x},0)}
 function notaEsc(){var n=G('esc3-n');if(!n)return;if(!EX){n.textContent=F.sin_escenarios?t('Sin ajuste por inflación ni dólar: {0}',F.sin_escenarios):'';return}
  var e=EX[EI],p=e.pesos_en_dolares;
  n.textContent=(e.id==='mercado'?t('Lo que espera el mercado. '):t('{0}. ',e.nombre))+t('Inflación {0}: {1}. Dólar oficial en diciembre: ${2} (Banco Central, {3}). ',y,pc(e.inflacion,1),fm(e.dolar_dic_rem),mesN(e.relevamiento))+
   (Math.abs(p)<0.005?t('Lo que pagás en pesos te sale casi lo mismo en dólares que en {0}.',anio):
    t(p>0?'Lo que pagás en pesos te sale, en promedio, {0} más caro en dólares que en {1}.':'Lo que pagás en pesos te sale, en promedio, {0} más barato en dólares que en {1}.',pc(Math.abs(p),1),anio))}
 var CAMPO='display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border-radius:10px;border:1px solid var(--linea);font-size:15px;background:#fff',
  GU={};try{GU=JSON.parse(localStorage.getItem('rumbo-fc-ingresos')||'{}')||{}}catch(e){}
 if(GU.modo==='base'||GU.modo==='nuevo'||GU.modo==='mes')ESC=GU.modo;
 if(GU.mone==='ARS')MONE='ARS';
 if(Array.isArray(GU.mes)&&GU.mes.length===12)INGM=GU.mes.map(function(x){return +x||0});
 function guardarIng(){try{localStorage.setItem('rumbo-fc-ingresos',JSON.stringify({modo:ESC,mone:MONE,u:G('esc2-u').value,d:G('esc2-m').value,mes:INGM}))}catch(e){}}
 function aUSD(v,i){if(MONE==='USD')return v;var f=EX&&EX[EI].ipc_mes?+EX[EI].ipc_mes[i]||1:1;return v/(RU.tc||1)*f}
 function deUSD(v){return MONE==='USD'?Math.round(v):Math.round(v*(RU.tc||1)/1000)*1000}
 function num(s){return parseFloat(String(s).replace(/\./g,'').replace(',','.'))||0}
 function pintarMes(){if(!INGM)INGM=g.map(function(){return deUSD(F.ingreso_base)});
  G('esc2-g').innerHTML=MESL.map(function(m,i){return '<label>'+cap(m.slice(0,3))+'<input data-i="'+i+'" inputmode="numeric" value="'+fm(INGM[i])+'"></label>'}).join('')}
 box.innerHTML='<div id="fc-coach" hidden></div>'+(EX?'<span class="et">'+t('Escenario')+'</span><div class="seg" id="esc3" style="margin-bottom:4px">'+ORD.map(function(k){
   return '<button'+(k===EI?' class="on"':'')+' data-k="'+k+'">'+NOMBRE(k)+'</button>'}).join('')+'</div>':'')+
  '<p class="nota" id="esc3-n" style="margin:0 0 12px"></p>'+
  '<span class="et">'+t('Plan del año')+'</span><p class="nota" id="esc-plan" style="margin:2px 0 12px"></p>'+
  '<span class="et">'+t('Ingresos que suponés')+'</span><div class="seg" id="esc2">'+[['base',t('Como hoy')],['nuevo',t('Ingreso nuevo')],['mes',t('Mes a mes')]].map(function(b){
   return '<button data-e="'+b[0]+'"'+(b[0]===ESC?' class="on"':'')+'>'+b[1]+'</button>'}).join('')+'</div>'+
  '<p class="nota" id="esc2-n" style="margin:0 0 8px"></p>'+
  '<div id="esc2-in" style="display:none;gap:10px;margin:2px 0 10px;font-size:14px;align-items:flex-end">'+
  '<label style="flex:1.1">'+t('Desde')+'<select id="esc2-m" style="'+CAMPO+'">'+MESL.map(function(m,i){return '<option value="'+i+'"'+(i===(GU.d!=null?+GU.d:2)?' selected':'')+'>'+cap(m)+'</option>'}).join('')+'</select></label>'+
  '<label style="flex:1">'+t('Por mes')+'<input id="esc2-u" inputmode="numeric" value="'+(GU.u!=null?GU.u:fm(Math.round((F.sueldo_de_antes||0)/100)*100))+'" style="'+CAMPO+'"></label></div>'+
  '<div id="esc2-g" style="display:none"></div>'+
  '<label id="esc2-mo" style="display:none;font-size:14px;margin:0 0 12px">'+t('Moneda')+'<select id="esc2-mon" style="'+CAMPO+'"><option value="USD"'+(MONE==='USD'?' selected':'')+'>'+t('Dólares')+'</option><option value="ARS"'+(MONE==='ARS'?' selected':'')+'>'+t('Pesos')+'</option></select></label>'+
  '<span class="et">'+(IN?t('La indemnización alcanza'):t('Tus ahorros líquidos alcanzan'))+'</span><div class="num" id="esc-m"></div>'+
  '<p style="margin:4px 0 0;font-size:15px;color:var(--ink2)" id="esc-t"></p><p class="nota" id="esc-n"></p>';
 (function(){var s=document.createElement('style');s.textContent=
  '#esc2-g{grid-template-columns:repeat(3,1fr);gap:8px;margin:2px 0 10px;font-size:13px}#esc2-g input{'+CAMPO+';padding:8px}'+
  '#fc-coach{display:flex;gap:12px;align-items:flex-start;margin:0 0 14px;padding:12px;border-radius:16px;color:#fff;background:linear-gradient(160deg,#2E3160,#1D2040)}'+
  '#fc-coach[hidden]{display:none}#fc-coach img{flex:0 0 44px;width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,.8)}'+
  '#fc-coach .et{color:rgba(255,255,255,.75)}#fc-coach p{margin:2px 0 8px;font-size:14.5px;line-height:1.35}'+
  '#fc-coach button{all:unset;cursor:pointer;font-weight:600;font-size:14px;padding:7px 12px;border-radius:999px;background:#fff;color:#1D2040}'+
  '#fc-coach>div{flex:1;min-width:0}#fc-coach button.rt-sec{background:transparent;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.6)}'+
  '#fc-coach .rt-mon button{background:transparent;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.4);border-radius:10px;padding:6px 12px}'+
  '#fc-coach .rt-dot{padding:9px 3px;background:transparent;border-radius:0;touch-action:manipulation}'+
  '#fc-coach .rt-dot:before{content:"";display:block;width:8px;height:8px;border-radius:4px;background:rgba(255,255,255,.3);transition:width .2s}'+
  '#fc-coach .rt-dot.ok:before{background:rgba(255,255,255,.75)}#fc-coach .rt-dot.on:before{width:20px;background:#fff}'+
  '#fc-coach .rt-dot:focus-visible:before{outline:2px solid #fff;outline-offset:2px}#fc-coach{touch-action:pan-y}'+
  '#fc-coach .rt-mon button.on{background:#fff;color:#1D2040}#fc-coach .rt-mon{display:flex;gap:6px}#fc-coach input,#fc-coach select{color:#1D2040}'+
  '.oculto #esc2-g input{filter:blur(6px)}';document.head.appendChild(s)})();
 function pintarCoachFc(){var c=G('fc-coach'),fa=(EX?EX[EI].faltan:F.faltan)||[],co=window.coachElegido?window.coachElegido():null,k=co?co.k:COA();if(!c)return;
  if(!fa.length||!k){c.hidden=true;return}
  var nom=co?co.n:k.charAt(0).toUpperCase()+k.slice(1),
   it=fa.map(function(a){return a.texto}),pri=it[0].charAt(0).toLowerCase()+it[0].slice(1),
   lista=it.length===1?pri:it.length===2?t('{0} y {1}',pri,it[1].charAt(0).toLowerCase()+it[1].slice(1)):t('{0}, {1} y {2} más',pri,it[1].charAt(0).toLowerCase()+it[1].slice(1),it.length-2);
  c.innerHTML='<div><span class="et"></span><p></p><button type="button"></button></div>';
  var et=c.querySelector('.et');et.textContent=t('Tu coach {0} · forecast {1}',nom,y);
  if(window.coachCabeceras){et.setAttribute('data-coach-mes',t('forecast {0}',y));window.coachCabeceras()}
  c.querySelector('p').textContent=t(it.length===1?'Me falta un dato para cerrar tu forecast: {1}.':'Me faltan {0} datos para cerrar tu forecast: {1}.',it.length,lista);
  var b=c.querySelector('button');b.textContent=t('Completarlo ahora');
  b.onclick=function(){ritual(c,fa,nom)};
  c.hidden=false}
 function ritual(c,fa,nom){
  var P=[];fa.forEach(function(a){P.push({k:'monto',a:a})});P.push({k:'otro'});if(!F.plan&&EX)P.push({k:'esc'});
  var i=-1,hechos=0,cuerpo=c.querySelector('div');
  function titulo(x){return x.k==='monto'?x.a.texto:x.k==='otro'?t('Otro viaje o compra grande en {0}',y):t('Con qué escenario se guarda el plan')}
  function el(h){cuerpo.innerHTML=h;if(window.coachCabeceras)window.coachCabeceras()}
  function cab(){return '<span class="et" data-coach-mes="'+esc(t('forecast {0}',y))+'">'+esc(t('Tu coach {0} · forecast {1}',nom,y))+'</span>'}
  function esc(s){var d=document.createElement('span');d.textContent=s==null?'':String(s);return d.innerHTML}
  function mon(def){return '<div class="seg rt-mon" style="margin:8px 0 0"><button type="button" data-m="ARS"'+(def!=='USD'?' class="on"':'')+'>'+t('Pesos')+'</button><button type="button" data-m="USD"'+(def==='USD'?' class="on"':'')+'>'+t('Dólares')+'</button></div>'}
  function meses(id,sel){return '<select id="'+id+'" style="'+CAMPO+'">'+MESL.map(function(m,k){return '<option value="'+(k+1)+'"'+(k+1===sel?' selected':'')+'>'+esc(cap(m))+'</option>'}).join('')+'</select>'}
  function enlazarMon(){[].forEach.call(cuerpo.querySelectorAll('.rt-mon button'),function(x){x.onclick=function(){[].forEach.call(x.parentNode.children,function(z){z.classList.toggle('on',z===x)})}})}
  function moneda(){var on=cuerpo.querySelector('.rt-mon .on');return on?on.dataset.m:'ARS'}
  function aviso(s){var n=cuerpo.querySelector('.rt-err');if(n)n.textContent=s}
  function mandar(o,listo){aviso('');fetch('/api/rumbo/ritual',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)})
   .then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j}})})
   .then(function(r){if(!r.ok||!r.j.ok){aviso(r.j&&r.j.error?r.j.error:t('No se pudo guardar. Probá de nuevo.'));return}hechos++;listo()})
   .catch(function(){aviso(t('No hay conexión con tu Mac. Probá de nuevo en un rato.'))})}
  function sig(){LISTO[i]=1;i++;paso()}
  var LISTO={};
  function puntos(){return '<div class="rt-dots" style="display:flex;align-items:center;gap:2px;margin:4px 0 2px">'+
   '<button type="button" class="rt-dot'+(i<0?' on':' ok')+'" data-i="-1" aria-label="'+esc(t('Lo que te voy a preguntar'))+'"'+(i<0?' aria-current="step"':'')+'></button>'+
   P.map(function(x,k){
    return '<button type="button" class="rt-dot'+(k===i?' on':LISTO[k]?' ok':'')+'" data-i="'+k+'" aria-label="'+esc(t('Paso {0} de {1}: {2}',k+1,P.length,titulo(x)))+'"'+(k===i?' aria-current="step"':'')+'></button>'}).join('')+
   (i<0?'':'<small style="margin-left:6px;opacity:.75">'+esc(t('{0} de {1}',i+1,P.length))+'</small>')+'</div>'}
  function ir(k){if(k<-1||k>=P.length||k===i)return;i=k;if(i<0)anticipo();else paso()}
  cuerpo.addEventListener('click',function(e){var d=e.target.closest('.rt-dot');if(d)ir(+d.dataset.i)});
  (function(){var x0=null,y0=0;
   c.onpointerdown=function(e){if(e.target.closest('input,select,button')||!cuerpo.querySelector('.rt-dots')){x0=null;return}x0=e.clientX;y0=e.clientY};
   c.onpointerup=function(e){if(x0==null)return;var dx=e.clientX-x0,dy=e.clientY-y0;x0=null;
    if(Math.abs(dx)<50||Math.abs(dy)>Math.abs(dx))return;if(dx>0)ir(i-1);else ir(i+1)}})();
  function anticipo(){el(cab()+puntos()+'<p>'+esc(P.length===1?t('Te voy a preguntar una cosa:'):t('Te voy a preguntar {0} cosas, de a una:',P.length))+'</p>'+
    '<ol style="margin:0 0 10px 18px;padding:0;font-size:14px;line-height:1.45">'+P.map(function(x){return '<li>'+esc(titulo(x))+'</li>'}).join('')+'</ol>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="rt-ok">'+esc(t('Empezar'))+'</button><button type="button" class="rt-chat rt-sec">'+esc(t('Prefiero charlarlo con {0}',nom))+'</button></div>');
   cuerpo.querySelector('.rt-ok').onclick=function(){ir(0)};
   cuerpo.querySelector('.rt-chat').onclick=function(){if(window.preguntar)window.preguntar(t('Armemos {0}: lo que falta, los viajes y compras grandes, y con qué escenario se guarda el plan. De a una pregunta.',y))}}
  function paso(){if(i>=P.length)return fin();var x=P[i],n=puntos();
   if(x.k==='monto'){var a=x.a,total=!!a.evento;
    el(cab()+n+'<p><b>'+esc(a.texto)+'</b></p>'+(a.nota?'<p style="font-size:13px;opacity:.8">'+esc(a.nota)+'</p>':'')+
     '<label style="font-size:13px">'+esc(total?t('¿Cuánto sale en total?'):t('¿Cuánto es por mes?'))+'<input class="rt-u" inputmode="decimal" style="'+CAMPO+'"></label>'+mon(a.moneda)+
     (a.desde?'':'<label style="font-size:13px;display:block;margin-top:8px">'+esc(t('¿Desde qué mes?'))+meses('rt-d',3)+'</label>')+
     '<p class="rt-err" style="color:#FFD4CC;font-size:13px;min-height:1em;margin:6px 0"></p>'+
     '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="rt-ok">'+esc(t('Guardar'))+'</button>'+
     (total?'':'<button type="button" class="rt-cero rt-sec">'+esc(t('No cambia'))+'</button>')+'<button type="button" class="rt-skip rt-sec">'+esc(t('Después'))+'</button></div>');
    enlazarMon();
    function cuerpoMonto(m){var o={tipo:'monto',texto:a.texto,monto:m,moneda:moneda()};if(!a.desde)o.desde=+G('rt-d').value;return o}
    cuerpo.querySelector('.rt-ok').onclick=function(){var m=num(cuerpo.querySelector('.rt-u').value);if(!(m>0)){aviso(t('Escribí el monto, o tocá «Después».'));return}mandar(cuerpoMonto(m),sig)};
    var z=cuerpo.querySelector('.rt-cero');if(z)z.onclick=function(){mandar(cuerpoMonto(0),sig)};
    cuerpo.querySelector('.rt-skip').onclick=sig;return}
   if(x.k==='otro'){el(cab()+n+'<p><b>'+esc(t('¿Hay otro viaje o compra grande en {0}?',y))+'</b></p>'+
     '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="rt-si">'+esc(t('Sí, sumar uno'))+'</button><button type="button" class="rt-no rt-sec">'+esc(t('No, ninguno'))+'</button></div>');
    cuerpo.querySelector('.rt-no').onclick=sig;
    cuerpo.querySelector('.rt-si').onclick=function(){
     el(cab()+n+'<label style="font-size:13px">'+esc(t('¿Qué es?'))+'<input class="rt-q" maxlength="80" placeholder="'+esc(t('Ej.: Viaje a Bariloche'))+'" style="'+CAMPO+'"></label>'+
      '<label style="font-size:13px;display:block;margin-top:8px">'+esc(t('¿En qué mes?'))+meses('rt-m',7)+'</label>'+
      '<label style="font-size:13px;display:block;margin-top:8px">'+esc(t('¿Cuánto sale en total?'))+'<input class="rt-u" inputmode="decimal" style="'+CAMPO+'"></label>'+mon('USD')+
      '<p class="rt-err" style="color:#FFD4CC;font-size:13px;min-height:1em;margin:6px 0"></p>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="rt-ok">'+esc(t('Guardar'))+'</button><button type="button" class="rt-skip rt-sec">'+esc(t('Después'))+'</button></div>');
     enlazarMon();cuerpo.querySelector('.rt-skip').onclick=sig;
     cuerpo.querySelector('.rt-ok').onclick=function(){var q=cuerpo.querySelector('.rt-q').value.trim(),m=num(cuerpo.querySelector('.rt-u').value);
      if(q.length<3){aviso(t('Contame qué es, en pocas palabras.'));return}if(!(m>0)){aviso(t('Escribí el monto, o tocá «Después».'));return}
      mandar({tipo:'gasto_grande',texto:q,mes:+G('rt-m').value,monto:m,moneda:moneda()},paso)}};return}
   el(cab()+n+'<p><b>'+esc(t('¿Con qué escenario guardamos el plan de {0}?',y))+'</b></p><p style="font-size:13px;opacity:.8">'+esc(t('Se congela el 1 de enero y desde ahí ves cuánto te apartás.'))+'</p>'+
    '<div style="display:flex;flex-direction:column;gap:8px">'+ORD.map(function(k){var e=EX[k];return '<button type="button" class="rt-esc'+(e.id==='mercado'?'':' rt-sec')+'" data-k="'+k+'">'+esc(NOMBRE(k))+' · '+esc(U(e.total))+'</button>'}).join('')+'</div>'+
    '<p class="rt-err" style="color:#FFD4CC;font-size:13px;min-height:1em;margin:6px 0"></p>');
   [].forEach.call(cuerpo.querySelectorAll('.rt-esc'),function(x){x.onclick=function(){mandar({tipo:'escenario',escenario:EX[+x.dataset.k].id},sig)}})}
  function fin(){el(cab()+'<p>'+esc(hechos?t('Listo. En un minuto tu forecast suma lo que cargaste.'):t('Listo. Lo que quedó para después te lo vuelvo a preguntar.'))+'</p>'+
    '<button type="button" class="rt-ok">'+esc(t('Cerrar'))+'</button>');cuerpo.querySelector('.rt-ok').onclick=function(){c.hidden=true}}
  anticipo()}
 function ingresos(){var u=num(G('esc2-u').value),d=+G('esc2-m').value;
  return g.map(function(_,i){return ESC==='mes'?aUSD(INGM[i],i):F.ingreso_base+(ESC==='nuevo'&&i>=d?aUSD(u,i):0)})}
 function notaIng(){var n=G('esc2-n');if(!n)return;
  n.textContent=ESC==='base'?t('Cada mes entra lo mismo que en {0}: {1}.',mesN(M[M.length-1]),U(F.ingreso_base))
   :ESC==='nuevo'?t('Se suma a lo de hoy, {0} por mes.',U(F.ingreso_base))
   :t('Escribí lo que esperás que entre cada mes.');
  if(ESC!=='base'&&MONE==='ARS')n.textContent+=t(' Los pesos suben con la inflación y pasan al dólar de cada mes.')}
 function pintar(){var ing=ingresos(),res=ing.map(function(x,i){return x-g[i]}),sal=res.reduce(function(s,x){return s+x},0),
   caja=IN?IN.queda:(RU.liquido||0),fin=null,n=0,d=+G('esc2-m').value,usado=0;
  for(var i=UC+1;i<M.length;i++){var q=Math.max(0,RU.egresos[i]-RU.ingresos[i]);caja-=q;usado+=q;n++}
  for(var j=0;j<12&&fin===null;j++){var r=Math.min(0,res[j]);if(caja+r<0)fin=j;else{caja+=r;usado-=r;n++}}
  var cubre=ESC==='nuevo'&&res.slice(d).every(function(x){return x>=0});
  G('esc-m').textContent=fin===null?t('Todo {0}',y):t('Hasta {0}',fin?MESL[fin-1]:MESL[11]);
  G('esc-t').textContent=fin!==null?t(n===1?'Son {0} mes':'Son {0} meses',n)+(UC+1<M.length?t(' contando desde {0}',mesN(M[UC+1])):'')+t('. En {0} de {1} ya no cubre el mes.',MESL[fin],y)
   :cubre?(usado>1?t('Usás {0} hasta que empieza el ingreso. ',U(usado)):'')+t(IN?'Desde {0} entra más de lo que sale y te quedan {1} de la indemnización.':'Desde {0} entra más de lo que sale y te quedan {1} líquidos.',MESL[d],U(caja))
   :t('Llegás a diciembre de {0} con {1} sin usar.',y,U(caja));
  G('esc-n').textContent=fin!==null&&RU.liquido&&IN?t('Después quedan tus ahorros líquidos, {0}.',U(RU.liquido)):(sal<0?t('En el año salen {0} más de lo que entra.',U(-sal)):t('En el año entran {0} más de lo que sale.',U(sal)));
  FC[y]={t:t('{0} · previsto, mes a mes',y),real:g.map(function(){return null}),prev:g.map(function(x){return Math.round(x/10)/100}),
   aho:ing.map(function(x,i){return x?Math.round((x-g[i])/x*100):0}),
   k1:t('Gasto previsto de {0}',y),v1:U(tot),k2:sal>=0?t('Te quedaría en el año'):t('Te faltaría en el año'),v2:U(Math.abs(sal)),
   n:t('Cada mes parte de lo que salió ese mes de {0}, en dólares',anio)+(F.extraordinario&&F.extraordinario.total>1?t(', sin los viajes'):'')+t('. Le suma lo que cambia por inflación y dólar')+(EX?' ('+t('escenario {0}',NOMBRE(EI).toLowerCase())+')':'')+t(' y los cambios que ya se saben. La cuenta de cada mes, abajo.'),
   an:t('Lo que queda de cada mes sobre lo que entra, con la opción elegida arriba.')+(res.every(function(x){return x<0})?t(' Todos los meses dan negativo.'):'')};
  var on=document.querySelector('#fc-anio .on');if(on&&on.dataset.y===y)forecast(y)}
 function modoIng(){G('esc2-in').style.display=ESC==='nuevo'?'flex':'none';G('esc2-g').style.display=ESC==='mes'?'grid':'none';
  G('esc2-mo').style.display=ESC==='base'?'none':'block';if(ESC==='mes')pintarMes();notaIng()}
 G('esc2').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;ESC=b.dataset.e;
  [].forEach.call(G('esc2').children,function(x){x.classList.toggle('on',x===b)});modoIng();guardarIng();pintar()});
 G('esc2-m').addEventListener('change',function(){guardarIng();pintar()});G('esc2-u').addEventListener('input',function(){guardarIng();pintar()});
 G('esc2-mon').addEventListener('change',function(){MONE=this.value;INGM=null;if(ESC==='mes')pintarMes();notaIng();guardarIng();pintar()});
 G('esc2-g').addEventListener('input',function(e){var i=e.target.dataset&&e.target.dataset.i;if(i==null)return;INGM[+i]=num(e.target.value);guardarIng();pintar()});
 modoIng();
 window.abrirForecast=function(){window.ver('forecast');var b=document.querySelector('#fc-anio [data-y="'+y+'"]');if(b)b.click();window.scrollTo(0,0)};
 (function(){var a=document.querySelector('#v-mes .atajo[data-ver="forecast"]'),mh=+String(RU.hoy||'').slice(5,7);if(!a)return;
  if(mh>=11)a.firstElementChild.textContent=t('🔭 Armá tu forecast {0}',y);
  a.addEventListener('click',function(){if(mh>=11)window.abrirForecast()})})();
 G('fc-anio').addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.dataset.y===y)pintarCoachFc()});
 var ESPERA_FC=null;
 window.esperarForecast=function(){if(ESPERA_FC)return;var ini=null,n=0,
   mira=function(){return fetch(window.DATOS_JS||'demo-datos.js',{method:'HEAD',cache:'no-store'}).then(function(r){return r.headers.get('Last-Modified')||''}).catch(function(){return ''})};
  mira().then(function(v){ini=v;ESPERA_FC=setInterval(function(){if(++n>40){clearInterval(ESPERA_FC);ESPERA_FC=null;return}
   mira().then(function(v2){if(!v2||v2===ini)return;clearInterval(ESPERA_FC);ESPERA_FC=null;listoFc()})},8000)})};
 function listoFc(){var c=window.coachElegido?window.coachElegido():null,d=G('fc-listo')||document.createElement('div');d.id='fc-listo';
  d.setAttribute('role','status');
  d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));z-index:120;width:min(440px,calc(100% - 24px));'+
   'display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:16px;color:#fff;background:linear-gradient(160deg,#2E3160,#1D2040);box-shadow:0 8px 24px rgba(0,0,0,.3);font-size:14.5px';
  d.innerHTML='<span style="flex:1"></span><button type="button" style="all:unset;cursor:pointer;font-weight:600;padding:7px 12px;border-radius:999px;background:#fff;color:#1D2040"></button>';
  d.querySelector('span').textContent=c?t('Tu forecast ya suma lo que le contaste a {0}.',c.n):t('Tu forecast ya suma lo que le contaste al coach.');
  var b=d.querySelector('button');b.textContent=t('Ver el forecast');
  b.onclick=function(){try{sessionStorage.setItem('rumbo-abrir-forecast','1')}catch(e){}location.reload()};
  document.body.appendChild(d)}
 (function(){var s=null;try{s=sessionStorage.getItem('rumbo-abrir-forecast');sessionStorage.removeItem('rumbo-abrir-forecast')}catch(e){}
  if(s)setTimeout(window.abrirForecast,0)})();
 (function(){var n=G('esc-plan'),P=F.plan,R=F.revision,RI=F.ritual||{};if(!n)return;
  var en=(EX||[]).filter(function(e){return e.id===(RI.escenario_plan||'mercado')})[0];
  if(!P){n.textContent=en&&en.id!=='mercado'?t('Se guarda solo el 1 de enero con «{0}», tal como esté ese día. Desde ahí, cada mes ves cuánto se aparta.',en.nombre)
   :t('Se guarda solo el 1 de enero, tal como esté este forecast ese día. Desde ahí, cada mes ves cuánto se aparta.');return}
  var d=R?R.diferencia:0,parte=function(v,x){return Math.abs(v)<1?'':(v<0?'− ':'+ ')+'USD '+fm(v)+' '+x},
   partes=R?[parte(R.por_inflacion_y_dolar,t('por inflación y dólar')),parte(R.por_cambios,t('por cambios que se sumaron')),parte(R.por_tus_gastos,t('por lo que ya gastaste'))].filter(Boolean):[];
  n.textContent=t('Guardado el {0} de {1}: {2}. ',+P.guardado.slice(8,10),mesN(P.guardado.slice(0,7)),U(P.total))+
   (Math.abs(d)<1?t('Hoy se prevé lo mismo.'):t(d>0?'Hoy se prevé {0}, USD {1} más':'Hoy se prevé {0}, USD {1} menos',U(R.cierre_estimado),fm(d))+(partes.length?': '+partes.join(', '):'')+'.')+
   ((RI.desvios||[])[0]?' '+t('El que más se aparta es {0}, {1}.',mesN(RI.desvios[0].mes),
     {inflacion_y_dolar:t('por inflación y dólar'),cambios:t('por cambios que se sumaron'),tus_gastos:t('por lo que gastaste')}[RI.desvios[0].causa]):'')})();
 if(EX)G('esc3').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;usar(+b.dataset.k);
  [].forEach.call(G('esc3').children,function(x){x.classList.toggle('on',x===b)});notaEsc();pintarCoachFc();pintar()});
 notaEsc();
 (function(){var ref=G('fc-a')&&G('fc-a').closest('.blanca');if(!ref||!F.base)return;
  var AB=MESL.map(function(m){return cap(m.slice(0,3))}),aj=F.ajustes||[],fa=F.faltan||[],nr=F.no_se_repite||[],
   XO=F.extraordinario&&F.extraordinario.total>1?F.extraordinario:null,
   xq=XO?XO.meses.reduce(function(s,x){x.que.forEach(function(q){if(s.indexOf(q)<0)s.push(q)});return s},[]):[],
   sm=function(v){return v.reduce(function(s,x){return s+x},0)},
   sg=function(x){return Math.round(x)===0?'0':(x<0?'− ':'+ ')+fm(x)},
   rango=function(a){return cap(MESL[a.desde-1])+(a.hasta>a.desde?t(' a {0}',MESL[a.hasta-1]):'')},
   tj=sm(F.tarjeta),st=sm(F.sin_tarjeta),ta=sm(F.ajuste),pr=F.precios||F.gasto.map(function(){return 0}),tp=sm(pr),
   det=document.createElement('div');
  det.id='fc-det';det.style.display='none';
  det.innerHTML='<style>#fc-det .cu td{font-size:13.5px;padding:7px 0}#fc-det .cu td+td{text-align:right;font-variant-numeric:tabular-nums}'+
   '#fc-det .cu tr.gr td{padding-top:2px}#fc-det td:first-child{overflow-wrap:anywhere}#fc-det td:last-child{padding-left:8px}.oculto #fc-det td+td{filter:blur(9px);user-select:none}</style>'+
   '<h2>'+t('Cómo se arma cada mes')+'</h2><div class="blanca"><table class="bal cu"><tr class="gr"><td>'+t('En dólares')+'</td><td>'+t('Tarjetas')+'</td><td>'+t('Sin tarjeta')+'</td><td>'+t('Precios')+'</td><td>'+t('Cambios')+'</td><td>'+t('Total')+'</td></tr>'+
   F.gasto.map(function(x,i){return '<tr><td>'+AB[i]+'</td><td>'+fm(F.tarjeta[i])+'</td><td>'+fm(F.sin_tarjeta[i])+'</td><td>'+sg(pr[i])+'</td><td>'+sg(F.ajuste[i])+'</td><td>'+fm(x)+'</td></tr>'}).join('')+
   '<tr class="tot"><td>'+t('Año')+'</td><td>'+fm(tj)+'</td><td>'+fm(st)+'</td><td>'+sg(tp)+'</td><td>'+sg(ta)+'</td><td>'+fm(sm(F.gasto))+'</td></tr></table>'+
   '<p class="nota">'+t('Tarjetas: lo pagado ese mes de {0}, menos reintegros',anio)+(XO?t(' y viajes'):'')+t('. Sin tarjeta: alquiler, expensas, chicos y el resto. Precios: cuánto cambia en dólares lo que pagás en pesos')+(EX?t(', con lo que espera el mercado'):'')+t('. Cambios: lo que ya sabés que cambia.')+'</p></div>'+
   '<h2>'+t('Cambios de {0}',y)+'</h2><div class="blanca"><table class="bal">'+
   (aj.length?'<tr class="gr"><td>'+t('Ya sumados')+'</td><td>'+t('En el año')+'</td></tr>'+aj.map(function(a){return '<tr><td>'+a.texto+
     '<small>'+rango(a)+': '+t(EX&&a.indice!=='usd'?'unos USD {0} por mes':'USD {0} por mes',fm(a.por_mes))+(a.antes!=null?t(', antes unos USD {0}',fm(a.antes)):'')+'</small>'+(a.nota?'<small>'+a.nota+'</small>':'')+
     '<small>'+t('Fuente: {0}',a.fuente)+'</small></td><td style="white-space:nowrap;vertical-align:top">'+(a.total<0?'− ':'+ ')+'USD '+fm(a.total)+'</td></tr>'}).join(''):'')+
   (fa.length?'<tr class="gr"><td>'+t('Falta el monto')+'</td><td></td></tr>'+fa.map(function(a){return '<tr><td>'+a.texto+
     (a.nota?'<small>'+a.nota+'</small>':'')+'<small>'+t('Fuente: {0}',a.fuente)+'</small></td><td style="vertical-align:top"><span class="chip al">'+t('Sin monto')+'</span></td></tr>'}).join(''):'')+
   (nr.length||XO?'<tr class="gr"><td>'+t('Quedó afuera porque no se repite')+'</td><td></td></tr>':'')+
   (XO?'<tr><td>'+t('Viajes de {0} pagados con tarjeta',anio)+'<small>'+xq.slice(0,5).join(', ')+(xq.length>5?t(' y otros'):'')+t('. Si viajás en {0}, cargá cada viaje en el calendario de gastos grandes con su mes y su monto.',y)+'</small></td>'+
     '<td style="white-space:nowrap;vertical-align:top">USD '+fm(XO.total)+'</td></tr>':'')+
   nr.map(function(x){return '<tr><td>'+t('Pagos atrasados de {0} de {1}',mesN(x.mes),anio)+
     '<small>'+t('Lo que se pagó ese mes por encima de lo previsto')+'</small></td><td style="white-space:nowrap;vertical-align:top">USD '+fm(x.usd)+'</td></tr>'}).join('')+
   '</table><p class="nota">'+(aj.length?(EX?t('Los montos en pesos suben con la inflación desde el mes de su precio, salvo los que ya son el precio de {0}, y pasan a dólares al dólar que espera el mercado para cada mes. ',y):
     t('Los montos en pesos pasan a dólares a $ {0}, el dólar de {1}. ',fm(F.dolar_ajustes),mesN(RU.tc_mes))):'')+
   (fa.length?t('Lo que no tiene monto todavía no cambia ningún número.'):'')+'</p></div>';
  ref.parentNode.insertBefore(det,ref.nextSibling);
  G('fc-anio').addEventListener('click',function(e){var b=e.target.closest('button');if(b)det.style.display=b.dataset.y===y?'':'none'})})();
 pintar()})();
forecast(anio);
function barras(id,v,m,tope){var el=G(id);if(!el)return;el.innerHTML=v.map(function(x,i){var h=Math.min(Math.abs(x),tope)/tope*88;
 return '<div><div class="a">'+(x>0?'<i style="height:'+h+'%"></i>':'')+'</div><div class="b">'+(x<0?'<i style="height:'+h+'%"></i>':'')+'</div>'+m[i]+'</div>'}).join('')}
var INV=RU.inversiones;
if(INV)(function(){var et=INV.binance_meses.map(lm),hoyM=String(RU.hoy||'').slice(0,7);
 function suma(v){return v.reduce(function(s,x){return s+(x||0)},0)}
 function extremos(v,f){var mx=null,mn=null;v.forEach(function(x,i){if(x==null)return;if(mx==null||x>v[mx])mx=i;if(mn==null||x<v[mn])mn=i});
  return mx==null?'':t(' Mejor mes, {0} ({1}); peor, {2} ({3}).',mesN(INV.binance_meses[mx]),f(v[mx]),mesN(INV.binance_meses[mn]),f(v[mn]))}
 var SER={
  iol:function(){var p=INV.iol_mensual_pct;if(!p)return {v:[],t:t('Todavía no tengo el mes a mes de IOL.')};
   var v=p.map(function(x){return x==null?0:x*100}),ac=p.reduce(function(s,x){return x==null?s:s*(1+x)},1)-1;
   return {v:v,t:t('IOL, en porcentaje: lo que rindió la cuenta cada mes, medido en dólares y sin contar lo que pusiste o sacaste. En el año, {0}.',pcs(ac,1))+extremos(p,function(x){return pcs(x,1)})+t(' Todavía falta el monto en dólares de cada mes.')}},
  galicia:function(){var g=INV.galicia_mensual||[],v=g.map(function(x){return Math.round(x||0)});
   return {v:v,t:t('Galicia (bonos), en dólares, desde la compra en junio: lo que cambió el precio más los cupones cobrados. En total, {0}.',S(suma(v)).replace(/^([+−]) /,'$1 USD '))+extremos(g,function(x){return S(Math.round(x)).replace(/^([+−]) /,'$1 USD ')})}},
  binance:function(){var g=INV.binance_mensual,v=g.map(function(x){return Math.round(x||0)});
   return {v:v,t:t('Binance, en dólares. En el año, {0}.',S(suma(v)).replace(/^([+−]) /,'$1 USD '))+extremos(g,function(x){return S(Math.round(x)).replace(/^([+−]) /,'$1 USD ')})}}};
 function pintar(k){var s=SER[k]();barras('dif',s.v,et,Math.max.apply(null,s.v.map(Math.abs))||1);G('mm-n').textContent=s.t}
 var sg=G('mm');if(sg)sg.addEventListener('click',function(e){var b=e.target.closest('button');if(b)pintar(b.dataset.k)});
 pintar(INV.iol_mensual_pct?'iol':'binance');
 if(sg&&!INV.iol_mensual_pct)[].forEach.call(sg.children,function(b){b.classList.toggle('on',b.dataset.k==='binance')})})();
var MN=M.map(function(m){return cap(mesN(m))}),ME=RU.ingresos,MS=RU.egresos,MI=UC,
    TJ=RU.tarjetas,PM=TJ.por_mes,CMs=TJ.consumo_meses,MON='ars',ABI={},SEL={};
var dq=ME.map(function(e,i){return e-MS[i]}),tope=Math.max.apply(null,dq.map(function(x,i){return i===mi?0:Math.abs(x)}))*1.6||1;
barras('dif2',dq,M.map(lm),tope);
function detalle(){return PM[M[MI]]||null}
function monto(a,u,tc){if(MON==='usd')return tc?U(a/tc+u):t('Sin dato');
 if(u&&!a)return U(u);return P(a)+(u?' '+(u<0?'− ':'+ ')+'USD '+fm(u):'')}
function grupoTxt(g){return (g.devolucion?t('Devolución: '):'')+g.nombre+(g.n>1&&!g.devolucion?t(', {0} compras',g.n):'')+(g.cuota?t(', cuota {0}',g.cuota):'')}
function filas(r,tc){var gs=r.grupos,max=14,out=gs.slice(0,max).map(function(g){return '<tr><td>'+grupoTxt(g)+'</td><td>'+monto(g.ars,g.usd,tc)+'</td></tr>'});
 if(gs.length>max){var rest=gs.slice(max),a=0,u=0;rest.forEach(function(g){a+=g.ars;u+=g.usd});out.push('<tr><td>'+t('Otros {0}',pal(rest.length))+'</td><td>'+monto(a,u,tc)+'</td></tr>')}
 return out.join('')}
function rubroEn(cm,nombre){var d=PM[cm];return d?d.rubros.filter(function(r){return r.rubro===nombre})[0]||null:null}
function enDolares(nombre){var a=0,u=0;CMs.forEach(function(cm){var r=rubroEn(cm,nombre),tc=PM[cm]&&PM[cm].dolar;if(r&&tc){a+=r.ars;u+=r.usd*tc}});return u>a}
function evolucion(nombre){var mixto=MON!=='usd'&&enDolares(nombre),usd=MON==='usd'||mixto,cur=M[MI],sel=SEL[nombre]||cur;
 var s=CMs.map(function(cm){var r=rubroEn(cm,nombre),tc=PM[cm]&&PM[cm].dolar;if(!r)return 0;var v=r.ars+r.usd*(tc||0);return usd?(tc?Math.round(v/tc):0):Math.round(v/1000)}),
     n=CMs.map(function(cm){var r=rubroEn(cm,nombre);return r?r.consumos:0}),mx=Math.max.apply(null,s.map(Math.abs))||1,
     alto=s.indexOf(Math.max.apply(null,s));
 return '<div class="evt">'+(mixto?t('El año, en dólares: este rubro se paga casi todo en dólares'):usd?t('El año, en dólares'):t('El año, en miles de pesos'))+t(' · abajo, cuántas veces')+'</div><div class="meses">'+s.map(function(x,i){
  return '<div data-cm="'+CMs[i]+'"'+(CMs[i]===sel?' class="pico"':'')+'><b>'+(x?(x<0?'− ':'')+fm(x):'·')+'</b><i style="height:'+(x>0?Math.max(4,x/mx*70):0)+'%"></i>'+lm(CMs[i])+'<u>'+n[i]+'</u></div>'}).join('')+
  '</div><p class="nota">'+t('El mes más alto fue {0}.',mesN(CMs[alto]))+(usd?(mixto?t(' Lo poco que vino en pesos está pasado al dólar de cada mes.'):t(' Cada mes al dólar de ese mes.')):t(' En pesos de cada mes, sin ajustar por inflación; si hubo algo en dólares, está pasado a pesos.'))+t(' Tocá una barra para ver ese mes.')+'</p>'}
function desglose(nombre){var sel=SEL[nombre],cm=sel||M[MI],r=rubroEn(cm,nombre),tc=PM[cm]&&PM[cm].dolar;
 var rot=sel?'<div class="evt sel-mes">'+cap(mesN(cm))+' · <span class="mt">'+(r?monto(r.ars,r.usd,tc):(MON==='usd'?'USD 0':'$ 0'))+'</span></div>':'';
 return rot+'<table class="bal des">'+(r?filas(r,tc):'<tr><td>'+t('Sin consumos de este rubro en {0}',mesN(cm))+'</td><td></td></tr>')+'</table>'}
function cuando(){var h=String(RU.hoy||'').slice(0,7),m=M[MI];return m>h?2:m===h?1:0}
function donde(){return t(['Dónde se fue en {0}','Dónde se va en {0}','Dónde se iría en {0}'][cuando()],mesN(M[MI]))}
var ORI='todo',NT='';
function efeMes(){return (window.RUMBO_EFE||(RU.cargas||{}).efectivo||{})[M[MI]]||null}
function efePartes(c){if(!c.partes||!c.partes.length)return '';var s=0,o=c.partes.map(function(p){s+=p.ars;
  return p.nombre+' '+(p.ars<0?'− ':'')+P(Math.abs(p.ars))+(p.pagos?' ('+(p.pagos===1?t('1 pago'):t('{0} pagos',p.pagos))+')':'')});
 if(c.monto-s>1)o.push(t('resto {0}',P(c.monto-s)));
 if(c.de_otro_mes)o.push(t('incluye {0} de cuotas de meses anteriores',P(c.de_otro_mes)));
 return '<span class="det">'+o.join(' · ')+'</span>'}
function efeDet(c,soloComprobantes){if(c.de_otro_mes&&!soloComprobantes)return t('Pagado {0} · previsto {1}',P(c.comprobado),P(c.previsto));
 var n=c.comprobantes,soloPagos=!soloComprobantes&&c.partes&&c.partes.length&&n===c.partes.reduce(function(s,p){return s+p.pagos},0),
  cp=soloPagos?(n===1?t('1 pago'):t('{0} pagos',n)):(n===1?t('1 comprobante'):t('{0} comprobantes',n));
 return c.estado==='previsto'?t('Previsto'):c.estado==='parcial'?t('{0} por {1} de {2} previstos',cp,P(c.comprobado),P(c.previsto))
  :c.regla==='reemplaza'?t('Con comprobante')+(c.previsto?t(' · estaba previsto {0}',P(c.previsto)):''):t('{0} por {1}, más que lo previsto ({2})',cp,P(c.comprobado),P(c.previsto))}
var ABE={},SELE={},EFE_NS={};
function efeTodo(){return window.RUMBO_EFE||(RU.cargas||{}).efectivo||{}}
function efeEn(cm,ns){var e=efeTodo()[cm];return e?e.conceptos.filter(function(c){return ns.indexOf(c.concepto)>=0}):[]}
function tcDe(cm){var i=(RU.meses||[]).indexOf(cm);return (PM[cm]&&PM[cm].dolar)||(RU.dolar||[])[i]||0}
function evoEfe(k,ns){var usd=MON==='usd',ms=M.filter(function(m){return efeTodo()[m]}),sel=SELE[k]||M[MI];if(!ms.length)return '';
 var cs=ms.map(function(m){return efeEn(m,ns)}),
  s=cs.map(function(l,i){var v=l.reduce(function(a,c){return a+c.monto},0),tc=tcDe(ms[i]);return usd?(tc?Math.round(v/tc):0):Math.round(v/1000)}),
  n=cs.map(function(l){return l.reduce(function(a,c){return a+(c.comprobantes||0)},0)}),
  pv=cs.map(function(l){return l.length&&l.every(function(c){return c.estado==='previsto'})}),
  mx=Math.max.apply(null,s.map(Math.abs))||1,alto=s.indexOf(Math.max.apply(null,s));
 return '<div class="evt">'+(usd?t('El año, en dólares'):t('El año, en miles de pesos'))+t(' · abajo, cuántos comprobantes')+'</div><div class="meses">'+s.map(function(x,i){
  return '<div data-cm="'+ms[i]+'"'+(ms[i]===sel?' class="pico"':'')+'><b>'+(x?(x<0?'− ':'')+fm(x):'·')+'</b><i style="height:'+(x>0?Math.max(4,x/mx*70):0)+'%'+(pv[i]?';opacity:.45':'')+'"></i>'+lm(ms[i])+'<u>'+n[i]+'</u></div>'}).join('')+
  '</div><p class="nota">'+t('El mes más alto fue {0}.',mesN(ms[alto]))+t(' Más claro, lo que todavía es solo lo previsto en tu planilla.')+t(' Tocá una barra para ver ese mes.')+'</p>'}
function desEfe(k,ns){var sel=SELE[k],cm=sel||M[MI],l=efeEn(cm,ns),tc=tcDe(cm),tot=l.reduce(function(a,c){return a+c.monto},0),f=[];
 l.forEach(function(c){var pre=ns.length>1?c.concepto+': ':'',s=0;
  (c.partes||[]).forEach(function(p){s+=p.ars;f.push([pre+p.nombre+(p.pagos?' ('+(p.pagos===1?t('1 pago'):t('{0} pagos',p.pagos))+')':''),p.ars])});
  if(c.monto-s>1)f.push([pre+(s?t('Resto'):efeDet(c,true)),c.monto-s])});
 var rot=sel?'<div class="evt sel-mes">'+cap(mesN(cm))+' · <span class="mt">'+monto(tot,0,tc)+'</span></div>':'';
 return rot+'<table class="bal des">'+(f.length?f.map(function(x){return '<tr><td>'+nrEsc(x[0])+'</td><td>'+monto(x[1],0,tc)+'</td></tr>'}).join('')
  :'<tr><td>'+t('Sin pagos sin tarjeta en {0}',mesN(cm))+'</td><td></td></tr>')+'</table>'}
function efeAbre(k,ns){var ab=!!ABE[k];return '<div class="evo" data-ek="'+nrEsc(k)+'"'+(ab?'':' hidden')+'>'+evoEfe(k,ns)+'</div><div class="desg"'+(ab?'':' hidden')+'>'+desEfe(k,ns)+'</div>'}
function pintarRubros(){var d=detalle();if(!d)return;var tc=d.dolar,usd=MON==='usd',eq=function(r){return r.ars+r.usd*(tc||0)},
  E=efeMes(),conT=ORI!=='sin'||!E,conE=ORI!=='tarjeta'&&!!E,junto=conT&&conE,
  totT=d.total_ars+d.total_usd*(tc||0),totE=E?E.total:0,tot=(conT?totT:0)+(conE?totE:0)||1,fs=[],
  RE=conT&&d.reintegros&&d.reintegros.tarjeta||0;    
 var RST=junto&&RU.rubros_sin_tarjeta||{},porR={};
 if(conT)d.rubros.forEach(function(r,i){var f={v:eq(r),r:r,i:i,efe:[]};fs.push(f);porR[r.rubro]=f});
 if(conE)E.conceptos.forEach(function(c){var m=RST[c.concepto],f;
  if(m){f=porR[m.rubro];if(!f){f={v:0,rubro:m.rubro,icono:m.icono,efe:[]};porR[m.rubro]=f;fs.push(f)}f.v+=c.monto;f.efe.push(c);return}
  fs.push({v:c.monto,c:c})});
 if(junto)fs.sort(function(a,b){return b.v-a.v});
 function efeLista(l){return l.length?'<span class="det">'+l.map(function(c){return t('{0} sin tarjeta, {1}',c.concepto,P(c.monto))+' ('+efeDet(c).toLowerCase()+')'}).join(' · ')+'</span>':''}
 var mx=Math.max.apply(null,fs.map(function(f){return f.v}))||1;
 G('mes-rub').innerHTML=fs.map(function(f){var w=Math.max(0,Math.round(f.v/mx*100));
  if(f.c){var c=f.c,sc=(junto?[t('Sin tarjeta')]:[]).concat([pc(f.v/tot),efeDet(c)]),k='c:'+c.concepto;EFE_NS[k]=[c.concepto];
   return '<div class="it efe'+(ABE[k]?' ab':'')+'" data-e="'+nrEsc(k)+'" style="cursor:pointer"><div class="ic">'+c.icono+'</div><div class="tx"><div class="r1"><b>'+c.concepto+' <i class="fl">›</i></b><div class="mt">'+monto(c.monto,0,tc)+'</div></div><div class="barra"><b style="width:'+w+'%;opacity:'+(c.estado==='previsto'?.45:1)+'"></b></div><span class="det">'+sc.join(' · ')+'</span>'+efePartes(c)+'</div></div>'+efeAbre(k,[c.concepto])}
  if(!f.r){var kr='r:'+f.rubro,nr=f.efe.map(function(c){return c.concepto});EFE_NS[kr]=nr;
   return '<div class="it efe'+(ABE[kr]?' ab':'')+'" data-e="'+nrEsc(kr)+'" style="cursor:pointer"><div class="ic">'+f.icono+'</div><div class="tx"><div class="r1"><b>'+t(f.rubro)+' <i class="fl">›</i></b><div class="mt">'+monto(f.v,0,tc)+'</div></div><div class="barra"><b style="width:'+w+'%"></b></div><span class="det">'+[t('Sin tarjeta'),pc(f.v/tot)].join(' · ')+'</span>'+efeLista(f.efe)+'</div></div>'+efeAbre(kr,nr)}
  var r=f.r,i=f.i,ab=!!ABI[r.rubro],ef=f.efe.reduce(function(s,c){return s+c.monto},0),sp=(junto?[ef?t('Tarjeta y sin tarjeta'):t('Tarjeta')]:[]).concat([junto?pc(f.v/tot):pc(r.pct)]);
  if(r.consumos)sp.push(t(r.consumos===1?'{0} consumo':'{0} consumos',r.consumos));if(r.etiqueta)sp.push(r.etiqueta);
  if(r.cuotas>=2)sp.push(t('varias en cuotas'));if(r.credito)sp.push(t('ya descontada la devolución'));
  return '<div class="it'+(ab?' ab':'')+'" data-r="'+i+'" style="cursor:pointer"><div class="ic">'+r.icono+'</div><div class="tx"><div class="r1"><b>'+r.rubro.replace(/(\S+)$/,'<span style="white-space:nowrap;font:inherit;color:inherit;display:inline">$1'+(r.supuesto?' *':'')+' <i class="fl">›</i></span>')+'</b><div class="mt">'+monto(r.ars+ef,r.usd,tc)+'</div></div><div class="barra"><b style="width:'+w+'%"></b></div><span class="det">'+sp.join(' · ')+'</span>'+(ef?'<span class="det">'+t('Con tarjeta, {0}',monto(r.ars,r.usd,tc))+'</span>'+efeLista(f.efe):'')+'</div></div>'+
   '<div class="evo"'+(ab?'':' hidden')+'>'+evolucion(r.rubro)+'</div><div class="desg"'+(ab?'':' hidden')+'>'+desglose(r.rubro)+'</div>'}).join('')+
  reiRenglon(tc);
 var pesos=(conT?d.total_ars:0)+(conE?totE:0)-RE,dol=conT?d.total_usd:0;
 G('mon2-t').textContent=usd?(tc?U(pesos/tc+dol):t('Sin dato')):P(pesos);
 G('mon2-c').textContent=dol?'+ USD '+fm(dol):'';G('mon2-c').style.display=usd||!dol?'none':'';
 G('mon2-e').textContent=(junto?t(['Todo lo que salió en {0}','Todo lo que sale en {0}','Todo lo que saldría en {0}'][cuando()],mesN(M[MI])):conT?t('Tarjetas que vencen en {0}',mesN(d.resumen)):t('Efectivo, débito y transferencias'))+(usd?t(' · en dólares, a {0}',P(tc)):'');
 G('mon2-n').textContent=junto?t('Con tarjeta, {0}: los resúmenes que se pagan en {1}',P(totT),mesN(d.resumen))+(d.consumo?t(', casi todo compras de {0}',mesN(d.consumo)):'')+t('. Sin tarjeta, {0}: lo previsto en tu planilla, ajustado con tus comprobantes. Tocá un rubro para abrirlo.',P(totE))
  :conT?NT:(E.comprobado?t('Previsto {0}. Con comprobantes, {1}.',P(E.previsto),P(E.comprobado)):t('Es lo previsto en tu planilla. Todavía no hay comprobantes de {0}.',mesN(M[MI])));
 if(conT&&d&&d.percepcion_dolar_ars)G('mon2-n').textContent+=t(' No cuenta {0} de impuesto sobre compras en dólares: no se cobra si esa parte la pagás en dólares.',P(d.percepcion_dolar_ars));
 if(RE)G('mon2-n').textContent+=t(' Ya están restados {0} de reintegros.',P(RE));
 var seg=G('origen');if(seg){seg.hidden=!E;[].forEach.call(seg.children,function(b){b.classList.toggle('on',b.dataset.o===(E?ORI:'tarjeta'))})}
 var lb=G('mon2-l');if(lb)lb.textContent=usd?'USD':'$';pintarReintegros()}
function reiDe(m,ori){var d=PM[m]||{},r=d.reintegros||{tarjeta:0,cuenta:0,filas:[]},E=(window.RUMBO_EFE||(RU.cargas||{}).efectivo||{})[m],
  ct=ori!=='sin',ce=ori!=='tarjeta',fil=[],caja=0;
 (r.filas||[]).forEach(function(f){var tj=!!f.con_tarjeta;if(tj?ct:ce)fil.push({nombre:f.nombre,det:f.canal+' · '+ddmmm(f.fecha)+' · '+(tj?t('con tarjeta'):t('con dinero en cuenta')),ars:f.ars})});
 if(ct&&r.fuente==='planilla'&&r.tarjeta)fil.push({nombre:t('Promociones del banco'),det:t('con tarjeta · total de tu planilla'),ars:r.tarjeta});
 if(ce&&E&&E.conceptos)E.conceptos.forEach(function(c){(c.partes||[]).forEach(function(p){
  if(/^reintegro/i.test(p.nombre||'')&&p.ars<0){caja-=p.ars;fil.push({nombre:p.nombre,det:t(c.concepto)+' · '+t('sin tarjeta, de tu planilla'),ars:-p.ars})}})});
 var tar=ct?(r.tarjeta||0):0,cue=ce?(r.cuenta||0):0;
 return {tar:tar,cue:cue,caja:caja,tot:tar+cue+caja,fuente:r.fuente,filas:fil.sort(function(a,b){return b.ars-a.ars})}}
function reiOri(){return efeMes()?ORI:'tarjeta'}
var REI_AB=false,REI_SEL=null,REI_M=null;
function reiEvo(){var ms=Object.keys(PM).sort(),usd=MON==='usd',o=reiOri(),cur=M[MI],sel=REI_SEL||cur,
  s=ms.map(function(m){var x=reiDe(m,o).tot,tc=PM[m]&&PM[m].dolar;return usd?(tc?Math.round(x/tc):0):Math.round(x/1000)}),
  n=ms.map(function(m){return reiDe(m,o).filas.length}),mx=Math.max.apply(null,s)||1,alto=s.indexOf(Math.max.apply(null,s));
 return '<div class="evt">'+(usd?t('El año, en dólares'):t('El año, en miles de pesos'))+t(' · abajo, cuántas veces')+'</div><div class="meses">'+s.map(function(x,i){
  return '<div data-cm="'+ms[i]+'"'+(ms[i]===sel?' class="pico"':'')+'><b>'+(x?fm(x):'·')+'</b><i style="background:#3B7A4B;height:'+(x>0?Math.max(4,x/mx*70):0)+'%"></i>'+lm(ms[i])+'<u>'+n[i]+'</u></div>'}).join('')+
  '</div><p class="nota">'+t('El mes más alto fue {0}.',mesN(ms[alto]))+t(' Tocá una barra para ver ese mes.')+'</p>'}
function reiDes(){var cm=REI_SEL||M[MI],x=reiDe(cm,reiOri()),tc=PM[cm]&&PM[cm].dolar;
 var rot=REI_SEL?'<div class="evt sel-mes">'+cap(mesN(cm))+' · <span class="mt">'+monto(x.tot,0,tc)+'</span></div>':'';
 return rot+'<table class="bal des">'+(x.filas.length?x.filas.map(function(f){return '<tr><td>'+nrEsc(f.nombre)+'<br><span class="nota" style="margin:0">'+nrEsc(f.det)+'</span></td><td style="color:#3B7A4B">'+monto(f.ars,0,tc)+'</td></tr>'}).join('')
  :'<tr><td>'+t('Sin reintegros en {0}',mesN(cm))+'</td><td></td></tr>')+'</table>'}
function reiRenglon(tc){if(REI_M!==M[MI]){REI_M=M[MI];REI_SEL=null}var x=reiDe(M[MI],reiOri());if(!x.tot)return '';
 var sp=[];if(x.tar)sp.push(t('Con tarjeta, {0}',P(x.tar)));if(x.cue+x.caja)sp.push(t('Sin tarjeta, {0}',P(x.cue+x.caja)));
 sp.push(t(x.filas.length===1?'{0} reintegro':'{0} reintegros',x.filas.length));sp.push(t('ya restados del total'));
 return '<div class="it'+(REI_AB?' ab':'')+'" data-rei="1" style="cursor:pointer"><div class="ic">↩️</div><div class="tx"><div class="r1"><b>'+t('Reintegros')+' <i class="fl">›</i></b><div class="mt" style="color:#3B7A4B">− '+monto(x.tot,0,tc)+'</div></div><span class="det">'+sp.join(' · ')+'</span></div></div>'+
  '<div class="evo" id="rei-evo"'+(REI_AB?'':' hidden')+'>'+reiEvo()+'</div><div class="desg" id="rei-des"'+(REI_AB?'':' hidden')+'>'+reiDes()+'</div>'}
function pintarReintegros(){var b=G('mes-rei-b');if(!b)return;var d=detalle(),tc=d&&d.dolar,x=reiDe(M[MI],reiOri());
 if(!x.tot){b.hidden=true;return}b.hidden=false;
 G('mes-rei-e').textContent=t('Lo que recuperaste en {0}',mesN(M[MI]));G('mes-rei-t').textContent=monto(x.tot,0,tc);
 var o=[];if(x.tar)o.push(t('Por compras con tarjeta, {0}: ya restados de lo que salió.',P(x.tar)));
 if(x.cue)o.push(t('Por compras con dinero en cuenta, {0}: tu planilla ya los descuenta de lo que va sin tarjeta.',P(x.cue)));
 if(x.caja)o.push(t('De la prepaga, el jardín y otros, {0}: los cargaste en tu planilla y ya bajan lo que va sin tarjeta.',P(x.caja)));
 if(x.fuente==='planilla'&&x.tar)o.push(t('Lo del banco es el total que cargaste en tu planilla: el detalle de cada promoción empieza en julio.'));
 G('mes-rei-n').textContent=o.join(' ');
 var fil=x.filas;
 G('mes-rei').innerHTML=fil.map(function(f){var n=document.createElement('b');n.textContent=f.nombre;
  var s=document.createElement('span');s.textContent=f.det;
  return '<div class="it"><div class="ic">↩️</div><div class="tx">'+n.outerHTML+s.outerHTML+'</div><div class="mt" style="color:#3B7A4B">'+monto(f.ars,0,tc)+'</div></div>'}).join('');
 REI_N=fil.length;var bv=G('mes-rei-v');bv.hidden=!REI_N;reiPlegado(true)}
var REI_N=0;
function reiPlegado(si){var bv=G('mes-rei-v'),nf=REI_N;G('mes-rei').hidden=si;
 bv.setAttribute('aria-expanded',si?'false':'true');bv.textContent=si?(nf===1?t('Ver el reintegro ›'):t('Ver los {0} reintegros ›',nf)):t('Ocultar el detalle')}
G('mes-rei-v').addEventListener('click',function(){reiPlegado(!G('mes-rei').hidden)});
function pintarAnio(){var el=G('anio-rub');if(!el)return;var acc={},orden=[],totT=0,totE=0,nm=0,ne=0,reiA=0,
  EF=window.RUMBO_EFE||(RU.cargas||{}).efectivo||{},hayE=Object.keys(EF).length>0,
  conT=ORI!=='sin'||!hayE,conE=ORI!=='tarjeta'&&hayE,junto=conT&&conE;
 function suma(k,nombre,icono,v,n,sup,efe){if(!acc[k]){acc[k]={rubro:nombre,icono:icono,usd:0,n:0,sup:false,efe:efe};orden.push(acc[k])}
  acc[k].usd+=v;acc[k].n+=n||0;if(sup)acc[k].sup=true}
 if(conT)Object.keys(PM).sort().forEach(function(cm){var d=PM[cm];if(!d||!d.dolar||!d.rubros)return;nm++;
  var sr=d.total_ars/d.dolar+d.total_usd;
  d.rubros.forEach(function(r){var v=r.ars/d.dolar+r.usd;suma('T:'+r.rubro,r.rubro,r.icono,v,r.consumos,r.supuesto,false);totT+=v;sr-=v});
  if(sr>.5){suma('T:sin',t('Sin rubro todavía'),'❓',sr,0,false,false);totT+=sr}
  if(d.reintegros&&d.reintegros.tarjeta)reiA+=d.reintegros.tarjeta/d.dolar});
 totT-=reiA;    
 if(conE)Object.keys(EF).sort().forEach(function(m){var e=EF[m],tc=(PM[m]&&PM[m].dolar)||(RU.dolar||[])[M.indexOf(m)];if(!e||!tc)return;ne++;
  e.conceptos.forEach(function(c){var v=c.monto/tc,m=junto&&(RU.rubros_sin_tarjeta||{})[c.concepto];
   if(m)suma('T:'+m.rubro,m.rubro,m.icono,v,0,false,false);else suma('E:'+c.concepto,c.concepto,c.icono,v,0,false,true);totE+=v})});
 var tot=totT+totE;
 if(!tot){el.innerHTML='';G('anio-rub-n').textContent=t('Todavía no hay datos cargados para armar el año.');return}
 orden.sort(function(a,b){return b.usd-a.usd});var mx=orden[0].usd||1;
 var tT=t(nm===1?'Con tarjeta, {0} de {1} resumen':'Con tarjeta, {0} de {1} resúmenes',U(totT),nm),
     tE=t('Sin tarjeta, {0}: lo previsto en tu planilla, ajustado con tus comprobantes.',U(totE));
 G('anio-rub-n').textContent=(junto?t('Todo el año: {0}.',U(tot))+' '+tT+'. '+tE:conT?t(nm===1?'Las tarjetas de {0} resumen: {1} en total.':'Las tarjetas de {0} resúmenes: {1} en total.',nm,U(tot)):tE)+
  t(' Cada mes con su dólar. El porcentaje y la barra son la parte de cada renglón sobre ese total.');
 el.innerHTML=orden.map(function(r){var sp=(junto?[r.efe?t('Sin tarjeta'):t('Tarjeta')]:[]).concat([pc(r.usd/tot)]);
  if(r.n)sp.push(t(r.n===1?'{0} consumo':'{0} consumos',fm(r.n)));sp.push(t('{0} por mes',U(r.usd/((r.efe?ne:nm)||1))));
  return '<div class="it"><div class="ic">'+r.icono+'</div><div class="tx"><div class="r1"><b>'+r.rubro+(r.sup?' *':'')+'</b><div class="mt">'+U(r.usd)+'</div></div><div class="barra"><b style="width:'+Math.max(0,Math.round(r.usd/mx*100))+'%"></b></div><span class="det">'+sp.join(' · ')+'</span></div></div>'}).join('')+
  reiAnioRenglon(conT?(conE?'todo':'tarjeta'):'sin')}
var REIA_AB=false,REIA_SEL=null,REIA_ORI='todo';
function reiAnioDatos(){var tar=0,sin=0,n=0,g={},orden=[];Object.keys(PM).sort().forEach(function(m){var d=PM[m],tc=(d&&d.dolar)||(RU.dolar||[])[M.indexOf(m)];if(!tc)return;
  var x=reiDe(m,REIA_ORI);tar+=x.tar/tc;sin+=(x.cue+x.caja)/tc;n+=x.filas.length;
  x.filas.forEach(function(f){if(!g[f.nombre]){g[f.nombre]={nombre:f.nombre,usd:0,n:0};orden.push(g[f.nombre])}g[f.nombre].usd+=f.ars/tc;g[f.nombre].n++})});
 return {tar:tar,sin:sin,tot:tar+sin,n:n,grupos:orden.sort(function(a,b){return b.usd-a.usd})}}
function reiAnioDes(){if(REIA_SEL){var cm=REIA_SEL,x=reiDe(cm,REIA_ORI),tc=PM[cm]&&PM[cm].dolar;
  return '<div class="evt sel-mes">'+cap(mesN(cm))+' · <span class="mt">'+monto(x.tot,0,tc)+'</span></div><table class="bal des">'+(x.filas.length?x.filas.map(function(f){return '<tr><td>'+nrEsc(f.nombre)+'<br><span class="nota" style="margin:0">'+nrEsc(f.det)+'</span></td><td style="color:#3B7A4B">'+monto(f.ars,0,tc)+'</td></tr>'}).join('')
   :'<tr><td>'+t('Sin reintegros en {0}',mesN(cm))+'</td><td></td></tr>')+'</table>'}
 var a=reiAnioDatos(),max=14,gs=a.grupos.slice(0,max).map(function(x){return '<tr><td>'+nrEsc(x.nombre)+(x.n>1?'<br><span class="nota" style="margin:0">'+nrEsc(t('{0} veces',x.n))+'</span>':'')+'</td><td style="color:#3B7A4B">'+U(x.usd)+'</td></tr>'});
 if(a.grupos.length>max){var r=a.grupos.slice(max),s=r.reduce(function(z,x){return z+x.usd},0);gs.push('<tr><td>'+t('Otros {0}',pal(r.length))+'</td><td style="color:#3B7A4B">'+U(s)+'</td></tr>')}
 return '<table class="bal des">'+gs.join('')+'</table>'}
function reiAnioEvo(){var ori=ORI,sel=REI_SEL;ORI=REIA_ORI;REI_SEL=REIA_SEL||'-';var h=reiEvo();ORI=ori;REI_SEL=sel;return h}
function reiAnioRenglon(o){REIA_ORI=o;var a=reiAnioDatos();if(!a.tot)return '';
 var sp=[];if(a.tar)sp.push(t('Con tarjeta, {0}',U(a.tar)));if(a.sin)sp.push(t('Sin tarjeta, {0}',U(a.sin)));
 sp.push(t(a.n===1?'{0} reintegro':'{0} reintegros',a.n));sp.push(t('ya restados del total'));
 return '<div class="it'+(REIA_AB?' ab':'')+'" data-rei-a="1" style="cursor:pointer"><div class="ic">↩️</div><div class="tx"><div class="r1"><b>'+t('Reintegros')+' <i class="fl">›</i></b><div class="mt" style="color:#3B7A4B">− '+U(a.tot)+'</div></div><span class="det">'+sp.join(' · ')+'</span></div></div>'+
  '<div class="evo" id="rei-evo-a"'+(REIA_AB?'':' hidden')+'>'+reiAnioEvo()+'</div><div class="desg" id="rei-des-a"'+(REIA_AB?'':' hidden')+'>'+reiAnioDes()+'</div>'}
G('anio-rub').addEventListener('click',function(e){var rb=e.target.closest('#rei-evo-a .meses>div');
 if(rb){REIA_SEL=REIA_SEL===rb.dataset.cm?null:rb.dataset.cm;G('rei-evo-a').innerHTML=reiAnioEvo();G('rei-des-a').innerHTML=reiAnioDes();return}
 var ri=e.target.closest('#anio-rub>.it[data-rei-a]');
 if(ri){REIA_AB=!REIA_AB;ri.classList.toggle('ab',REIA_AB);G('rei-evo-a').hidden=!REIA_AB;G('rei-des-a').hidden=!REIA_AB}});
pintarAnio();
function pintarMes(){var d=detalle();if(!d)return;var tc=d.dolar;SEL={};
 G('mes-dt').textContent=donde();
 var r=tc&&MS[MI]?(d.total_ars/tc+d.total_usd)/MS[MI]:null;
 NT=t(d.tarjetas===1?'{0} movimientos de {1} tarjeta':'{0} movimientos de {1} tarjetas',d.movimientos,pal(d.tarjetas))+(r!=null?t(': más o menos {0} del gasto del mes',fraccion(r)):'')+'. '+(d.total_usd&&tc?t('Con los dólares a $ {0}, el total es $ {1}. ',fm(tc),fm(d.total_ars+d.total_usd*tc)):'')+t('El porcentaje y la barra de cada rubro son su parte de ese total. Tocá un rubro para abrirlo.');
 pintarRubros();pintarReintegros();
 var sup=d.rubros.some(function(x){return x.supuesto});
 G('mes-ast').textContent=sup?t('* Incluye comercios que tu índice todavía no tenía: los ubiqué por el nombre y falta que los confirmes. Sin eso, el {0} de la plata quedaba sin rubro.',pc(d.supuesto_pct)):'';
 G('mes-ast').hidden=!sup;
 pintarNR(d);pintarMesResto(d)}
var NR_OK={},NR_ELEGIR=false,NR_HECHO=null,NR_ERR='';
function nrEsc(x){var q=document.createElement('div');q.textContent=x==null?'':String(x);return q.innerHTML}
function nrLista(d){var cur=M[MI],vis={},out=[],add=function(g,cm){if(NR_OK[g.concepto]||vis[g.concepto])return;vis[g.concepto]=1;g._cm=cm;out.push(g)};
 d.no_reconozco.forEach(function(g){add(g,cur)});
 Object.keys(PM).sort().reverse().forEach(function(cm){var x=PM[cm];if(cm<cur&&x&&x.no_reconozco)x.no_reconozco.forEach(function(g){add(g,cm)})});
 var sl=nrSalteados();out.sort(function(a,b){return sl.indexOf(a.concepto)-sl.indexOf(b.concepto)});
 return out}
function nrSalteados(){try{return JSON.parse(sessionStorage.getItem('rumbo-nr-salteados')||'[]')}catch(e){return []}}
function nrSaltear(g){var sl=nrSalteados().filter(function(c){return c!==g.concepto});sl.push(g.concepto);
 try{sessionStorage.setItem('rumbo-nr-salteados',JSON.stringify(sl))}catch(e){}}
function pintarNR(d){var el=G('mes-nr');if(el.dataset.mes&&el.dataset.mes!==M[MI]){NR_ELEGIR=false;NR_HECHO=null;NR_ERR=''}
 var lista=nrLista(d),g=lista[0],tc=g?(PM[g._cm]||d).dolar:d.dolar,e=nrEsc,h='',cur=M[MI],
  enMes=lista.filter(function(x){return x._cm===cur}).length,extra=Math.max(0,(d.no_reconozco_n||0)-d.no_reconozco.length),resto=0;
 Object.keys(PM).forEach(function(cm){var x=PM[cm];if(cm<=cur&&x&&x.no_reconozco)resto+=Math.max(0,(x.no_reconozco_n||0)-x.no_reconozco.length)});
 G('mes-nr-b').hidden=false;el.className='';
 var en=enMes+extra,tot=lista.length+resto,ant=Math.max(0,tot-en);
 G('mes-nr-n').textContent=!tot?'':en&&ant?t('Quedan {0} comercios por confirmar: {1} de {2} y {3} de meses anteriores.',tot,en,mesN(cur),ant):
  en?t(en===1?'Queda 1 comercio por confirmar, de {1}.':'Quedan {0} comercios por confirmar, todos de {1}.',en,mesN(cur)):
  t(ant===1?'En {1} ya está todo. Queda 1 comercio por confirmar de meses anteriores.':'En {1} ya está todo. Quedan {0} comercios por confirmar de meses anteriores.',ant,mesN(cur));
 var BOT='font:inherit;font-size:15px;padding:11px 4px;border-radius:12px;border:1px solid rgba(0,0,0,.18);cursor:pointer;',
  OSC='background:var(--ink,#1a1a1a);color:#fff;font-weight:600',CLA='background:#fff;color:inherit;font-weight:400';
 if(NR_HECHO)h+='<div class="blanca" style="margin:0 0 12px;display:flex;align-items:center;gap:10px;padding-top:10px;padding-bottom:10px"><span style="flex:1;font-size:14.5px">'+
  e(t('Listo: {0} va en {1}.',NR_HECHO.nombre,t(NR_HECHO.rubro)))+'</span><button type="button" data-nr="deshacer" style="'+BOT+'padding:8px 14px;'+CLA+'">'+e(t('Deshacer'))+'</button></div>';
 if(g){var f=g.fechas.map(ddmmm),ft=f.length>2?f[0]+' a '+f[f.length-1]:f.join(' y '),s=g.sugerencia||{},atras=Math.min(2,lista.length-1),n0=d.no_reconozco.length,i;
  var RB=((RU&&RU.cargas)||{}).rubros||[],op=RB.map(function(r){return '<option value="'+e(r.rubro)+'"'+(r.rubro===s.rubro?' selected':'')+'>'+e(r.icono+' '+t(r.rubro))+'</option>'}).join('');
  h+='<div style="position:relative;margin:0 0 '+(4+7*atras)+'px">';
  for(i=atras;i>=1;i--)h+='<div class="blanca" aria-hidden="true" style="position:absolute;margin:0;left:'+(9*i)+'px;right:'+(9*i)+'px;top:'+(7*i)+'px;bottom:'+(-7*i)+'px;opacity:'+(1-0.3*i)+'"></div>';
  h+='<div class="blanca" id="nr-top" style="position:relative;margin:0;touch-action:pan-y;user-select:none;-webkit-user-select:none">'+
   '<span data-sello style="position:absolute;top:12px;opacity:0;color:#fff;font-size:13px;font-weight:700;padding:4px 10px;border-radius:99px;pointer-events:none"></span>'+
   '<span class="et">'+e(g._cm===cur?t('Para confirmar · {0} de {1}',n0-lista.length+1,n0):t('Para confirmar · meses anteriores'))+'</span>'+
   '<div class="lista"><div class="it" style="border-top:0"><div class="ic">❓</div><div class="tx"><b>'+e(g.nombre)+'</b><span>'+e(g.tarjetas.join(', ')+(ft?' · '+ft:''))+'</span></div><div class="mt">'+monto(g.ars,g.usd,tc)+'</div></div></div>'+
   (s.que_es?'<p style="margin:0 0 12px;font-size:14.5px;line-height:1.4">'+e(s.que_es)+'</p>':'')+
   (NR_ELEGIR?
    '<label for="nr-r" style="display:block;font-size:13px;color:var(--ink2);margin:0 0 6px">'+e(t('Rubro'))+'</label><select id="nr-r" style="width:100%;font:inherit;font-size:16px;padding:10px;border-radius:12px;border:1px solid rgba(0,0,0,.18);background:#fff;margin-bottom:10px">'+op+'</select>'+
    '<label for="nr-c" style="display:block;font-size:13px;color:var(--ink2);margin:0 0 6px">'+e(t('¿Te acordás qué fue? Opcional'))+'</label><input id="nr-c" maxlength="200" placeholder="'+e(t('Por ejemplo: el kiosco de la esquina'))+'" style="width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:10px;border-radius:12px;border:1px solid rgba(0,0,0,.18);margin-bottom:10px">'+
    '<button type="button" data-nr="guardar" style="width:100%;'+BOT+OSC+'">'+e(t('Guardar'))+'</button>'+
    '<button type="button" data-nr="volver" style="all:unset;display:block;width:100%;text-align:center;padding:12px 0 2px;font-size:14px;color:var(--ink2);cursor:pointer">'+e(t('Volver'))+'</button>'
   :'<div style="display:flex;gap:8px"><button type="button" data-nr="si" style="flex:1;'+BOT+OSC+'">'+e(t('Sí, va en {0}',(s.icono?s.icono+' ':'')+t(s.rubro||'Otros')))+'</button>'+
    '<button type="button" data-nr="elegir" style="flex:1;'+BOT+CLA+'">'+e(t('Elegir otro rubro'))+'</button></div>'+
    (lista.length>1?'<button type="button" data-nr="saltear" style="all:unset;display:block;width:100%;text-align:center;padding:12px 0 2px;font-size:14px;color:var(--ink2);cursor:pointer">'+e(t('No sé qué es, ver otro'))+'</button>':'')+
    (window.matchMedia&&matchMedia('(pointer:coarse)').matches?'<p class="nota" style="margin:10px 0 0;text-align:center">'+e(t('También podés deslizarla: derecha acepta, izquierda elige otro.'))+'</p>':''))+
   (NR_ERR?'<p class="nota" style="color:var(--bad);margin:10px 0 0">'+e(NR_ERR)+'</p>':'')+'</div></div>'}
 else h+='<div class="blanca" style="margin:0"><b style="display:block;font-size:15px">✓ '+e(t('No hay comercios para identificar'))+'</b>'+
  '<p class="nota" style="margin:6px 0 0">'+e(resto?t('Ya confirmaste todos los que tenía. Si quedan más, aparecen en la próxima actualización.'):t('Todo lo que pagaste con tarjeta hasta {0} ya tiene rubro.',mesN(cur)))+'</p>'+
  (NR_ERR?'<p class="nota" style="color:var(--bad);margin:10px 0 0">'+e(NR_ERR)+'</p>':'')+'</div>';
 el.innerHTML=h;el.dataset.mes=M[MI];if(g&&!NR_ELEGIR)nrDeslizable(G('nr-top'),g)}
function nrGuardar(g,rubro,nota){NR_ERR='';
 fetch('/api/rumbo/comercio',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({concepto:g.concepto,rubro:rubro,nota:nota||''})})
  .then(function(r){return r.json().catch(function(){return {}})}).then(function(j){
   if(!j||!j.ok){NR_ERR=t((j&&j.error)||'No pude guardarlo. Probá de nuevo en un rato.');pintarNR(detalle());return}
   NR_OK[g.concepto]=rubro;NR_HECHO={concepto:g.concepto,nombre:g.nombre,rubro:rubro};NR_ELEGIR=false;pintarNR(detalle())})
  .catch(function(){NR_ERR=t('No pude guardarlo: la app no está conectada. Probá de nuevo en un rato.');pintarNR(detalle())})}
function nrDeshacer(){var x=NR_HECHO;if(!x)return;NR_ERR='';
 fetch('/api/rumbo/comercio',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({concepto:x.concepto,deshacer:'si'})})
  .then(function(r){return r.json().catch(function(){return {}})}).then(function(j){
   if(!j||!j.ok){NR_ERR=t('No pude deshacerlo. Probá de nuevo en un rato.');pintarNR(detalle());return}
   delete NR_OK[x.concepto];NR_HECHO=null;pintarNR(detalle())})
  .catch(function(){NR_ERR=t('No pude deshacerlo. Probá de nuevo en un rato.');pintarNR(detalle())})}
function nrDeslizable(el,g){var x0=0,y0=0,dx=0,on=false,id=null,sello=el.querySelector('[data-sello]'),s=g.sugerencia||{};
 function tope(){return Math.max(110,el.offsetWidth*0.4)}
 function pintar(){el.style.transform=dx?'translateX('+dx+'px) rotate('+(dx/28)+'deg)':'';var p=Math.min(1,Math.abs(dx)/tope());
  sello.textContent=dx>0?t('Sí, va en {0}',t(s.rubro||'Otros')):t('Elegir otro rubro');sello.style.opacity=on?p:0;sello.style.background=dx>0?'var(--go)':'var(--ink2)';
  sello.style.left=dx>0?'14px':'auto';sello.style.right=dx>0?'auto':'14px'}
 function soltar(ok){on=false;id=null;el.style.transition='transform .2s';
  if(ok){var si=dx>0;dx=(si?1:-1)*(el.offsetWidth+80);pintar();sello.style.opacity=1;
   setTimeout(function(){if(si)nrGuardar(g,s.rubro||'Otros','');else{NR_ELEGIR=true;pintarNR(detalle())}},180)}else{dx=0;pintar()}}
 el.addEventListener('pointerdown',function(e){if(e.target.closest('button,a,select,input')||(e.pointerType==='mouse'&&e.button))return;x0=e.clientX;y0=e.clientY;dx=0;on=false;id=e.pointerId;el.style.transition=''});
 el.addEventListener('pointermove',function(e){if(e.pointerId!==id)return;var mx=e.clientX-x0,my=e.clientY-y0;
  if(!on){if(Math.abs(mx)<12||Math.abs(mx)<Math.abs(my)*1.3)return;on=true;try{el.setPointerCapture(id)}catch(_){}}
  dx=mx;pintar()});
 el.addEventListener('pointerup',function(e){if(e.pointerId!==id)return;if(on)soltar(Math.abs(dx)>=tope());else id=null});
 el.addEventListener('pointercancel',function(e){if(e.pointerId===id&&on)soltar(false);id=null})}
G('mes-nr').addEventListener('click',function(ev){var b=ev.target.closest('[data-nr]');if(!b)return;var a=b.dataset.nr,d=detalle(),g=nrLista(d)[0];
 if(a==='deshacer')return nrDeshacer();if(!g)return;
 if(a==='si'){b.disabled=true;nrGuardar(g,(g.sugerencia||{}).rubro||'Otros','')}
 else if(a==='elegir'){NR_ELEGIR=true;NR_ERR='';pintarNR(d)}
 else if(a==='saltear'){nrSaltear(g);NR_HECHO=null;NR_ERR='';pintarNR(d)}
 else if(a==='volver'){NR_ELEGIR=false;NR_ERR='';pintarNR(d)}
 else if(a==='guardar'){b.disabled=true;nrGuardar(g,G('nr-r').value,G('nr-c').value.trim())}});
function pintarMesResto(d){
 G('mes-pm-b').hidden=!d.para_mirar.length;
 G('mes-pm').innerHTML=d.para_mirar.map(function(x){x=window.pmIdioma(x);var t=document.createElement('div');t.textContent=x.detalle;var h=document.createElement('b');h.textContent=x.titulo;
  var f=document.createElement('small');f.style.cssText='display:block;font-size:12px;opacity:.6;margin-top:4px';f.textContent=x.fuente?window.t('Fuente: {0}',x.fuente):'';
  return '<div class="it"><div class="ic">'+x.icono+'</div><div class="tx">'+h.outerHTML+'<span>'+t.innerHTML+'</span>'+(x.fuente?f.outerHTML:'')+'</div></div>'}).join('');
 pintarCoachMes(d)}
function pintarCoachMes(d){var b=G('mes-co-b');if(!b)return;var c=coachDe(d);b.hidden=!(c&&c.texto);if(b.hidden)return;
 G('mes-co-e').textContent=t('Tu coach · {0}',mesN(M[MI]));G('mes-co-e').setAttribute('data-coach-mes',mesN(M[MI]));
 if(window.coachCabeceras)window.coachCabeceras();
 var el=G('mes-co'),bien=[],ojo=[],sueltas=[];el.innerHTML='';
 c.texto.split('\n').forEach(function(l){l=l.trim().replace(/^[-•]\s*/,'');if(!l)return;var m=/^\**(bien|ojo|oportunidad|oportunidade|good|opportunity)\**\s*:\s*\**/i.exec(l);
  if(m)(/^(bien|good)$/i.test(m[1])?bien:ojo).push(l.slice(m[0].length));else sueltas.push(l)});
 if(sueltas.length){var p=document.createElement('p');p.textContent=sueltas[0];el.appendChild(p)}
 var car=document.createElement('div');car.style.cssText='display:grid;grid-auto-flow:column;grid-auto-columns:calc(44% - 5px);gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;margin:6px -18px 0 0;padding-right:18px;scrollbar-width:none;-webkit-overflow-scrolling:touch';
 function tarjeta(txt,esBien){var t=document.createElement('div');t.style.cssText='scroll-snap-align:start;border-radius:16px;padding:10px 12px;font:400 14px/1.35 system-ui,sans-serif;background:'+(esBien?'rgba(110,200,140,.16)':'rgba(140,190,255,.14)')+';border:1px solid '+(esBien?'rgba(110,200,140,.45)':'rgba(140,190,255,.45)');
  var h=document.createElement('div');h.style.cssText='font:700 12px/1.3 system-ui,sans-serif;margin-bottom:6px;color:'+(esBien?'#A8EBB9':'#B9D8FF');h.textContent=esBien?window.t('🏅 Reconocimiento'):window.t('💡 Oportunidad'); 
  var x=document.createElement('div');x.textContent=txt;t.appendChild(h);t.appendChild(x);return t}
 bien.forEach(function(x){car.appendChild(tarjeta(x,true))});ojo.forEach(function(x){car.appendChild(tarjeta(x,false))});
 var n=bien.length+ojo.length;
 if(n){el.appendChild(car);if(n>2){var pt=document.createElement('div');pt.setAttribute('aria-hidden','true');pt.style.cssText='display:flex;justify-content:center;gap:6px;margin-top:8px';
  for(var i=0;i<n;i++){var o=document.createElement('i');o.style.cssText='width:6px;height:6px;border-radius:50%;background:#fff;opacity:'+(i?'.3':'1')+';transition:opacity .2s';pt.appendChild(o)}
  el.appendChild(pt);car.addEventListener('scroll',function(){var w=car.firstChild.getBoundingClientRect().width+10,k=Math.min(n-1,Math.round(car.scrollLeft/w));
   [].forEach.call(pt.children,function(o,j){o.style.opacity=j===k?'1':'.3'})},{passive:true})}}
 var pz=[];if(bien.length)pz.push(bien.length===1?t('🏅 1 reconocimiento'):t('🏅 {0} reconocimientos',bien.length));if(ojo.length)pz.push(ojo.length===1?t('💡 1 oportunidad'):t('💡 {0} oportunidades',ojo.length));
 G('mes-co-pl').textContent=pz.join(' · ');
 coachPlegado(clavePliegue(d,c)!==null&&plegadoGuardado()===clavePliegue(d,c))}
G('mes-co-pl').style.cursor='pointer';G('mes-co-pl').addEventListener('click',function(){G('mes-co-t').click()});
function coachDe(d){var c=d&&d.coach;if(!c)return c;var o=(c.idiomas||{})[window.IDIOMA];return o&&o.texto?{texto:o.texto,fuentes:o.fuentes,ts:o.ts,redactado:c.redactado}:c}
function clavePliegue(d,c){return M[MI]+'|'+(c.ts||c.redactado||'')+'|'+c.texto.length}
function plegadoGuardado(){try{return localStorage.getItem('rumbo-coach-mes-plegado:'+M[MI])}catch(e){return null}}
function coachPlegado(si){G('mes-co').hidden=si;G('mes-co-pl').hidden=!si;
 var t=G('mes-co-t');t.setAttribute('aria-label',si?window.t('Abrir el análisis'):window.t('Plegar el análisis'));t.setAttribute('aria-expanded',si?'false':'true');
 t.firstChild.style.transform=si?'rotate(180deg)':''}
G('mes-co-t').addEventListener('click',function(){var d=detalle(),c=coachDe(d);if(!c)return;var si=!G('mes-co').hidden;coachPlegado(si);
 try{if(si)localStorage.setItem('rumbo-coach-mes-plegado:'+M[MI],clavePliegue(d,c));else localStorage.removeItem('rumbo-coach-mes-plegado:'+M[MI])}catch(e){}});
function pintarCtx(){var el=G('mes-ctx');if(!el)return;var v=MS.map(function(x){return x||0}),mx=Math.max.apply(null,v)||1;
 el.innerHTML=v.map(function(x,i){return '<div data-i="'+i+'"'+(i===MI?' class="pico"':'')+' style="opacity:'+(i===MI?1:i===PV?.5:.8)+'"><b>'+(x?dc(x/1000,1):'·')+'</b><i style="height:'+(x?Math.max(5,x/mx*72):0)+'%"></i>'+lm(M[i])+'</div>'}).join('');
 var cer=v.filter(function(x,i){return i<=UC&&x}),prom=cer.length?cer.reduce(function(s,x){return s+x},0)/cer.length:0,o=[];
 if(MI===PV)o.push(t('{0} es lo previsto: {1}.',cap(mesN(M[MI])),U(v[MI])));
 else{if(MI>0&&v[MI-1]){var dv=v[MI]/v[MI-1]-1;o.push(Math.abs(dv)<.005?t('{0}: {1}, igual que {2}.',cap(mesN(M[MI])),U(v[MI]),mesN(M[MI-1])):
    t(dv<0?'{0}: {1}, {2} menos que {3}.':'{0}: {1}, {2} más que {3}.',cap(mesN(M[MI])),U(v[MI]),pc(Math.abs(dv)),mesN(M[MI-1])))}
  else o.push(cap(mesN(M[MI]))+': '+U(v[MI])+'.');
  if(prom){var dp=v[MI]/prom-1;o.push(Math.abs(dp)<.005?t('Igual al promedio del año.'):t(dp<0?'{0} por debajo del promedio del año, {1}.':'{0} por encima del promedio del año, {1}.',pc(Math.abs(dp)),U(prom)))}}
 o.push(t('Tocá un mes para verlo.'));
 G('mes-ctx-n').textContent=o.join(' ')}
function vista(v){var an=v==='anio'&&!!detalle();G('vista-mes').hidden=an;G('vista-mes2').hidden=an;G('vista-anio').hidden=!an;
 if(an)G('mes-co-b').hidden=true;else pintarCoachMes(detalle());
 [].forEach.call(G('vista').children,function(b){b.classList.toggle('on',(b.dataset.v==='anio')===an)});
 G('mes-dt').textContent=an?t('Dónde se fue en el año'):donde()
 pintarRubros();if(an){pintarAnio();origenAnio()}}
function origenAnio(){var sg=G('origen');if(!sg)return;sg.hidden=false;
 [].forEach.call(sg.children,function(b){b.classList.toggle('on',b.dataset.o===ORI)})}
function pintarEfectivo(){var caja=G('mes-efe-b');if(!caja)return;
 var E=(window.RUMBO_EFE||(RU.cargas||{}).efectivo||{})[M[MI]];if(detalle()){caja.hidden=true;pintarRubros();return}
 caja.hidden=!E;if(!E)return;
 G('mes-efe-t').textContent=P(E.total);
 G('mes-efe-n').textContent=E.comprobado?t('Previsto {0}. Con comprobantes, {1}.',P(E.previsto),P(E.comprobado)):t('Es lo previsto en tu planilla. Todavía no hay comprobantes de {0}.',mesN(M[MI]));
 var mx=Math.max.apply(null,E.conceptos.map(function(c){return c.monto}))||1;
 G('mes-efe').innerHTML=E.conceptos.map(function(c){var det=efeDet(c,true);
  return '<div class="it"><div class="ic">'+c.icono+'</div><div class="tx"><div class="r1"><b>'+c.concepto+'</b><div class="mt">'+P(c.monto)+'</div></div><div class="barra"><b style="width:'+Math.max(0,Math.round(c.monto/mx*100))+'%;opacity:'+(c.estado==='previsto'?.45:1)+'"></b></div><span class="det">'+det+'</span></div></div>'}).join('')}
window.pintarEfectivo=pintarEfectivo;
var CAL=RU.tarjetas_calendario||[];
function escCal(s){var d=document.createElement('div');d.textContent=s==null?'':String(s);return d.innerHTML}
function diaMes(iso){var d=tr.dia(fecha(iso).getDay()).slice(0,3);return (tr.lengua()==='en'?d:d.toLowerCase())+' '+ddmmm(iso)}
function aPagar(t){var x=(RU.tarjetas_a_pagar||[]).filter(function(a){return a.tarjeta===t.tarjeta&&a.vence===t.vence})[0];
 return x?{ars:x.ars,usd:x.usd}:{ars:t.ars,usd:t.usd}}
var FUENTE_CAL={anunciado:t('fecha de tu último resumen'),'mismo ciclo':t('fecha de la otra tarjeta del banco'),estimado:t('fecha estimada')};
function filaCal(t){var h=RU.hoy,pasoC=t.cierre<h,pasoV=t.vence<h,m=aPagar(t),tt=window.t,
  s=tt(pasoC?'Cerró el {0}':'Cierra el {0}',diaMes(t.cierre))+' · '+(t.vence===h?tt('vence hoy'):tt(pasoV?'venció el {0}':'vence el {0}',diaMes(t.vence)));
 if(FUENTE_CAL[t.fuente])s+=' · '+FUENTE_CAL[t.fuente];
 return '<div class="it"><div class="ic">💳</div><div class="tx"><b>'+escCal(t.tarjeta)+'</b><span>'+escCal(s)+'</span></div>'+
  (m.ars!=null?'<div class="mt">'+P(m.ars)+(m.usd?'<span>+ USD '+fm(m.usd)+'</span>':'')+'</div>':'')+'</div>'}
var VST=RU.vencimientos_sin_tarjeta||[],ABV={},SELV={};
function vstMonto(v,cm){if(v.monto!=null)return v.moneda==='USD'?{ars:0,usd:v.monto}:{ars:v.monto,usd:0};if(!v.concepto)return null;
 var c=efeEn(cm,[v.concepto])[0];if(!c)return null;
 if(v.parte){var s=(c.partes||[]).filter(function(p){return p.nombre===v.parte}).reduce(function(a,p){return a+p.ars},0);return s?{ars:s,usd:0}:null}
 return {ars:c.monto,usd:0}}
function vstDel(cm){var y=+cm.slice(0,4),mo=+cm.slice(5,7),ult=new Date(y,mo,0).getDate();
 return VST.filter(function(v){return v.meses.indexOf(mo)>=0}).map(function(v){var d=Math.min(v.dia,ult);
  if(v.habil)while(d>1&&[0,6].indexOf(new Date(y,mo-1,d).getDay())>=0)d--;
  return {v:v,vence:cm+'-'+(d<10?'0':'')+d,m:vstMonto(v,cm)}})}
function vencSerie(k){return M.map(function(cm){var a=null,s='';
  if(k.charAt(0)==='k'){var x=CAL.filter(function(c){return c.mes===cm&&'k:'+c.tarjeta===k})[0];if(x){a=aPagar(x);
    s=t(x.cierre<RU.hoy?'Cerró el {0}':'Cierra el {0}',diaMes(x.cierre))+' · '+t(x.vence<RU.hoy?'venció el {0}':'vence el {0}',diaMes(x.vence))}}
  else{var y=vstDel(cm).filter(function(z){return 'v:'+z.v.nombre===k})[0];if(y){a=y.m;s=t(y.vence<RU.hoy?'Venció el {0}':'Vence el {0}',diaMes(y.vence))}}
  return {cm:cm,a:a,s:s}})}
function evoVenc(k){var usd=MON==='usd',sr=vencSerie(k),sel=SELV[k]||M[MI],
  s=sr.map(function(x){if(!x.a||x.a.ars==null)return 0;var tc=tcDe(x.cm),v=x.a.ars+(x.a.usd||0)*(tc||0);return usd?(tc?Math.round(v/tc):0):Math.round(v/1000)}),
  mx=Math.max.apply(null,s.map(Math.abs))||1,alto=s.indexOf(Math.max.apply(null,s));
 return '<div class="evt">'+(usd?t('El año, en dólares'):t('El año, en miles de pesos'))+'</div><div class="meses">'+s.map(function(x,i){
  return '<div data-cm="'+sr[i].cm+'"'+(sr[i].cm===sel?' class="pico"':'')+'><b>'+(x?fm(x):'·')+'</b><i style="height:'+(x>0?Math.max(4,x/mx*70):0)+'%"></i>'+lm(sr[i].cm)+'<u></u></div>'}).join('')+
  '</div><p class="nota">'+t('El mes más alto fue {0}.',mesN(sr[alto].cm))+t(' Tocá una barra para ver ese mes.')+'</p>'}
function desVenc(k){var sel=SELV[k],cm=sel||M[MI],x=vencSerie(k).filter(function(z){return z.cm===cm})[0]||{},tc=tcDe(cm);
 return '<table class="bal des"><tr><td>'+(sel?cap(mesN(cm))+'<br><span class="nota" style="margin:0">':'')+(x.s?escCal(x.s):t('Sin vencimiento en {0}',mesN(cm)))+(sel?'</span>':'')+'</td><td>'+
  (x.a&&x.a.ars!=null?monto(x.a.ars,x.a.usd||0,tc):'')+'</td></tr></table>'}
function abreVenc(k){var ab=!!ABV[k];return '<div class="evo" data-vk="'+escCal(k)+'"'+(ab?'':' hidden')+'>'+evoVenc(k)+'</div><div class="desg"'+(ab?'':' hidden')+'>'+desVenc(k)+'</div>'}
function filaVst(x){var h=RU.hoy,s=(x.vence===h?t('Vence hoy'):t(x.vence<h?'Venció el {0}':'Vence el {0}',diaMes(x.vence)))+' · '+(x.v.medio?t('se paga con {0}',x.v.medio):t('sin tarjeta')),k='v:'+x.v.nombre;
 return '<div class="it'+(ABV[k]?' ab':'')+'" data-vk="'+escCal(k)+'" style="cursor:pointer"><div class="ic">'+escCal(x.v.icono)+'</div><div class="tx"><b>'+escCal(t(x.v.nombre))+' <i class="fl">›</i></b><span>'+escCal(s)+'</span></div>'+
  (x.m?'<div class="mt">'+P(x.m.ars)+(x.m.usd?'<span>+ USD '+fm(x.m.usd)+'</span>':'')+'</div>':'')+'</div>'+abreVenc(k)}
function pintarCal(){var caja=G('mes-cal-b');if(!caja)return;var m=M[MI],hoyM=String(RU.hoy||'').slice(0,7);
 var del=CAL.filter(function(t){return t.mes===m}).sort(function(a,b){return a.vence<b.vence?-1:1});
 var prox=m===hoyM?CAL.filter(function(t){return t.mes>m&&t.fuente!=='resumen'}).sort(function(a,b){return a.cierre<b.cierre?-1:a.cierre>b.cierre?1:a.vence<b.vence?-1:1}):[];
 var efe=vstDel(m).sort(function(a,b){return a.vence<b.vence?-1:1});
 caja.hidden=!del.length&&!prox.length&&!efe.length;if(caja.hidden)return;
 G('mes-cal').innerHTML=del.map(function(x){var k='k:'+x.tarjeta;
   return filaCal(x).replace('<div class="it">','<div class="it'+(ABV[k]?' ab':'')+'" data-vk="'+escCal(k)+'" style="cursor:pointer">')
    .replace('<b>'+escCal(x.tarjeta)+'</b>','<b>'+escCal(x.tarjeta)+' <i class="fl">›</i></b>')+abreVenc(k)}).join('')+(efe.length?'<span class="et" style="display:block;margin:12px 0 2px">'+t('Sin tarjeta')+'</span>'+efe.map(filaVst).join(''):'')+
  (prox.length?'<span class="et" style="display:block;margin:12px 0 2px">'+t('Lo que viene')+'</span>'+prox.map(filaCal).join(''):'');
 var est=del.concat(prox).some(function(x){return x.fuente==='estimado'});
 G('mes-cal-n').textContent=t('Lo que comprás después del cierre se paga con el resumen siguiente.')+(est?t(' Una fecha estimada sale de los meses anteriores: la confirma el resumen.'):'')}
window.pintarCal=pintarCal;
G('mes-cal').addEventListener('click',function(e){
 var b=e.target.closest('.evo[data-vk] .meses>div');
 if(b){var ev=b.closest('.evo'),k=ev.dataset.vk;if(b.dataset.cm===M[MI])delete SELV[k];else SELV[k]=b.dataset.cm;
  ev.innerHTML=evoVenc(k);ev.nextElementSibling.innerHTML=desVenc(k);return}
 if(e.target.closest('.evo,.desg'))return;
 var it=e.target.closest('#mes-cal>.it[data-vk]');if(!it)return;var kk=it.dataset.vk,ab=!ABV[kk];if(ab)ABV[kk]=1;else delete ABV[kk];
 it.classList.toggle('ab',ab);it.nextElementSibling.hidden=!ab;it.nextElementSibling.nextElementSibling.hidden=!ab});
function mes(i){MI=Math.max(0,Math.min(M.length-1,i));var q=ME[MI]-MS[MI],d=detalle();
 pintarCtx();G('vista-m').textContent=MN[MI];vista('mes');
 G('mes-n').textContent=MN[MI]; 
 (function(el,es){el._es=es;el._tr=t(es);el.textContent=el._tr})(G('mes-sub'),MI===PV?'Previsto, todavía no cerró':MI===mi?'El mes de la liquidación':'Mes cerrado');
 G('mes-e').textContent=N(ME[MI]);G('mes-s').textContent=N(MS[MI]);
 G('mes-q').textContent=S(q);G('mes-q').style.color=q<0?'var(--bad)':'var(--go)';
 G('mes-a').style.opacity=MI===0?.3:1;G('mes-p').style.opacity=MI===M.length-1?.3:1;
 G('mes-det').hidden=!d;G('mes-sin').hidden=!!d;
 G('mes-st').textContent=donde();
 G('mes-sx').textContent=MI===PV?t('{0} todavía no cerró: los resúmenes llegan en {1}.',cap(mesN(M[MI])),mesN(M[(MI+1)%12])):t('Todavía no cargué los resúmenes de {0}. Están en tu carpeta de ese mes; cuando los lea, aparece acá el detalle por rubro.',mesN(M[MI]));
 if(d)pintarMes();pintarEfectivo();pintarCal();
 [].forEach.call(G('dif2').children,function(c,k){c.style.opacity=k===MI?1:.45;c.style.fontWeight=k===MI?700:400})}
G('mes-ctx').addEventListener('click',function(e){var c=e.target.closest('#mes-ctx>div');if(c)mes(+c.dataset.i)});
G('vista').addEventListener('click',function(e){var b=e.target.closest('button');if(b)vista(b.dataset.v)});
G('mes-a').addEventListener('click',function(){mes(MI-1)});
G('mes-p').addEventListener('click',function(){mes(MI+1)});
G('dif2').addEventListener('click',function(e){var c=e.target.closest('#dif2>div');if(!c)return;
 mes([].indexOf.call(c.parentNode.children,c));window.scrollTo({top:0,behavior:'smooth'})});
G('mes-rub').addEventListener('click',function(e){var d=detalle();if(!d)return;
 var rb=e.target.closest('#rei-evo .meses>div');
 if(rb){REI_SEL=rb.dataset.cm===M[MI]?null:rb.dataset.cm;G('rei-evo').innerHTML=reiEvo();G('rei-des').innerHTML=reiDes();return}
 var ri=e.target.closest('#mes-rub>.it[data-rei]');
 if(ri){REI_AB=!REI_AB;ri.classList.toggle('ab',REI_AB);G('rei-evo').hidden=!REI_AB;G('rei-des').hidden=!REI_AB;return}
 if(e.target.closest('#rei-evo,#rei-des'))return;
 var eb=e.target.closest('.evo[data-ek] .meses>div');
 if(eb){var ev=eb.closest('.evo'),k=ev.dataset.ek,ns=EFE_NS[k]||[];if(eb.dataset.cm===M[MI])delete SELE[k];else SELE[k]=eb.dataset.cm;
  ev.innerHTML=evoEfe(k,ns);ev.nextElementSibling.innerHTML=desEfe(k,ns);return}
 if(e.target.closest('.evo[data-ek]')||e.target.closest('.evo[data-ek]+.desg'))return;
 var ie=e.target.closest('#mes-rub>.it[data-e]');
 if(ie){var ke=ie.dataset.e,ae=!ABE[ke];if(ae)ABE[ke]=1;else delete ABE[ke];
  ie.classList.toggle('ab',ae);ie.nextElementSibling.hidden=!ae;ie.nextElementSibling.nextElementSibling.hidden=!ae;return}
 var bar=e.target.closest('.evo .meses>div');
 if(bar){var it=bar.closest('.evo').previousElementSibling,r=d.rubros[+it.dataset.r],cm=bar.dataset.cm;
  if(cm===M[MI])delete SEL[r.rubro];else SEL[r.rubro]=cm;
  it.nextElementSibling.innerHTML=evolucion(r.rubro);it.nextElementSibling.nextElementSibling.innerHTML=desglose(r.rubro);return}
 var it=e.target.closest('#mes-rub>.it');if(!it||it.dataset.r==null)return;var r=d.rubros[+it.dataset.r],ab=!ABI[r.rubro];
 if(ab)ABI[r.rubro]=1;else delete ABI[r.rubro];
 it.classList.toggle('ab',ab);it.nextElementSibling.hidden=!ab;it.nextElementSibling.nextElementSibling.hidden=!ab});
function moneda(c){MON=c==='usd'?'usd':'ars';pintarRubros();
 var d=detalle(),g=d&&nrLista(d)[0],m=g&&G('nr-top')&&G('nr-top').querySelector('.mt');if(m)m.textContent=monto(g.ars,g.usd,(PM[g._cm]||d).dolar)}
G('mon2').addEventListener('click',function(){moneda(MON==='usd'?'ars':'usd')});
G('origen').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;ORI=b.dataset.o;pintarRubros();if(!G('vista-anio').hidden){pintarAnio();origenAnio()}});
mes(M.indexOf(String(RU.hoy||'').slice(0,7))>=0?M.indexOf(String(RU.hoy).slice(0,7)):UC);
(function(){var c=RU.calendario,el=G('cal-g');if(!el||!c||!c.length)return;var MES=[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return cap(tr.mes(i).slice(0,3))});
 el.innerHTML=c.map(function(x){var s=document.createElement('span');s.textContent=x.texto+(x.monto!=null?' · '+(x.moneda==='USD'?'USD '+fm(x.monto):'$'+fm(x.monto)):x.tipo==='viaje'?t(' · falta el monto'):'');return '<div class="ev"><b>'+MES[x.mes-1]+'</b>'+s.outerHTML+'</div>'}).join('')+
  '<p class="nota" style="margin:10px 0 0">'+t('Lo que tiene monto se suma ese mes al forecast. Cumpleaños y fiestas sin monto ya están en lo que gastaste ese mes este año.')+'</p>'})();
function serie(id,v,color){var mx=Math.max.apply(null,v.map(function(x){return x||0}))||1;
 G(id).innerHTML=v.map(function(x,i){return '<div><b>'+(x==null?'':x?fm(x):'·')+'</b><i style="height:'+(x?Math.max(5,x/mx*72):0)+'%;background:'+color+'"></i>'+lm(CMs[i])+'</div>'}).join('')}
var HBU=TJ.habitos_usd||{},HBN={veces:t('Cuántas veces, por mes en que se pagó la tarjeta (las compras son casi todas del mes anterior)'),ticket:t('Lo que salió cada vez, en promedio y en dólares, cada mes con su dólar'),monto:t('El total del mes en dólares, cada mes con su dólar')};
function habitos(modo){[['hb-d','delivery','#D2452B'],['hb-u','uber','#2D6A8E'],['hb-r','restaurantes','#6E3E7A']].forEach(function(h){
  var n=TJ.habitos[h[1]]||[],u=HBU[h[1]]||[];
  serie(h[0],modo==='veces'?n:n.map(function(x,i){return !x||u[i]==null?0:Math.round(modo==='ticket'?u[i]/x:u[i])}),h[2])});
 [].forEach.call(G('hb-seg').children,function(b){b.classList.toggle('on',b.dataset.h===modo)});
 G('hb-n').textContent=HBN[modo]+t(', de {0} de {1} a {2} de {3}.',mesN(CMs[0]),CMs[0].slice(0,4),mesN(CMs[CMs.length-1]),CMs[CMs.length-1].slice(0,4))}
G('hb-seg').addEventListener('click',function(e){var b=e.target.closest('button');if(b)habitos(b.dataset.h)});
habitos('veces');
function barrasN(id,v,L,color,base,dec,nEsp){var el=G(id);if(!el)return;if(!v||!v.length){el.innerHTML='<p class="nota" style="margin:auto">'+t('Sin dato')+'</p>';return}
 var mx=Math.max.apply(null,v),mn=base==null?Math.min(0,Math.min.apply(null,v)):base,rg=mx-mn||1;
 el.innerHTML=v.map(function(x,i){var e=nEsp!=null&&i>=nEsp;return '<div'+(e?' title="'+t('Esperado')+'"':'')+'><b'+(e?' style="opacity:.6"':'')+'>'+(dec==null?(tr.lengua()==='en'?String(x):String(x).replace('.',',')):(x<0?'−':'')+dc(x,dec))+'</b><i style="height:'+Math.max(5,(x-mn)/rg*70)+'%;background:'+(e?'repeating-linear-gradient(45deg,'+color+' 0 2px,transparent 2px 6px);box-shadow:inset 0 0 0 1px '+color:color)+'"></i>'+L[i]+'</div>'}).join('')}
var PA=RU.pais,dm=PA.dolar_mes.map(Math.round);
barrasN('pa-i',PA.inflacion.map(function(x){return x.valor}),PA.inflacion.map(function(x){return lm(x.mes)}),'#D2452B',0,1);
barrasN('pa-d',dm,M.map(lm),'#2D6A8E',Math.floor(Math.min.apply(null,dm)/100)*100-100);
var infT=PA.inflacion.concat(PA.inflacion.length?inflEsp():[]);
barrasN('g-pa-i',infT.map(function(x){return x.valor}),infT.map(function(x){return lm(x.mes)}),'#D2452B',0,1,PA.inflacion.length);
barrasN('g-pa-d',dm,M.map(lm),'#2D6A8E',Math.floor(Math.min.apply(null,dm)/100)*100-100);
if(PA.construccion)barrasN('g-pa-c',PA.construccion.map(function(x){return x.valor}),PA.construccion.map(function(x){return lm(x.mes)}),'#C9801A',0,1);
var AF=RU.afuera||{};
function tasa(id,k,color){var d=AF[k];barrasN(id,d&&d.serie,d&&d.meses.map(lm),color,d?Math.floor(Math.min.apply(null,d.serie))-0.5:0,1)}
tasa('af-c','tesoro_3m','#3B7A4B');tasa('af-l','tesoro_10a','#2D6A8E');
function ytd(id,k,color){var d=AF[k];barrasN(id,d&&d.serie.map(function(x){return Math.round(x*1000)/10}),d&&d.meses.map(lm),color,null,1)}
ytd('af-n','nasdaq','#6E3E7A');ytd('af-s','sp500','#C9801A');
(function(){var I=AF.inflacion_eeuu;barrasN('af-i',I&&I.serie.map(function(x){return Math.round(x*1000)/10}),I&&I.meses.map(lm),'#B23A3A',0,1)})();
})();
if(RU)(function(){
var G=function(x){return document.getElementById(x)},CG=RU.cargas||{pendientes:[],confirmadas_mes:[]},TOPE=15*1024*1024,ABIERTA=null;
function esc(s){var d=document.createElement('div');d.textContent=s==null?'':String(s);return d.innerHTML}
function plata(n,m){return n==null?t('Sin dato'):(m==='USD'?U(n):P(n))}
function hojaDe(h){return document.querySelector('.hoja>div[data-h="'+h+'"]')}
function api(ruta,o){return fetch(ruta,Object.assign({cache:'no-store'},o||{})).then(function(r){
 return r.json().catch(function(){return {}}).then(function(d){d=d||{};d._st=r.status;return d})})}
function refrescar(cb){api('/api/rumbo/cargas').then(function(d){if(d.ok){CG=d;if(d.efectivo){window.RUMBO_EFE=d.efectivo;window.pintarEfectivo&&window.pintarEfectivo()}}cb&&cb()}).catch(function(){cb&&cb()})}
var F=hojaDe('foto');
F.innerHTML='<div id="tk-det" style="display:none"></div><div id="tk-lista"><h3>'+t('Mandá un ticket')+'</h3><p>'+t('Una foto o un PDF de un ticket o una factura. Lo leo y te muestro qué entendí antes de guardar.')+'</p>'+
 '<button class="btn" id="tk-cam">'+t('Sacar foto')+'</button><button class="btn" id="tk-arc" style="background:var(--ink)">'+t('Elegir archivo')+'</button>'+
 '<button type="button" id="tk-largo" style="all:unset;display:block;width:100%;text-align:center;padding:12px 0 2px;font-size:14.5px;font-weight:600;color:var(--ink2);cursor:pointer">'+t('Ticket largo, varias fotos ›')+'</button>'+
 '<input type="file" id="tk-in1" accept="image/*" capture="environment" hidden style="display:none"><input type="file" id="tk-in2" accept="image/*,application/pdf" hidden style="display:none">'+
 '<div id="tk-est" style="margin-top:12px"></div><div id="tk-pend"></div>'+
 '<h2 style="margin-top:18px">'+t('Cargado este mes')+'</h2><div class="blanca lista" style="box-shadow:none" id="tk-mes"></div>'+
 '<p class="nota" id="tk-nota">'+t('Por ahora esto se ve acá y no cambia los totales de Mes.')+'</p><div id="tk-prec"></div></div>';
function modo(det){G('tk-lista').style.display=det?'none':'';G('tk-det').style.display=det?'':'none';if(!det){G('tk-det').innerHTML='';ABIERTA=null}G('hoja').scrollTop=0}
function enDetalle(){return F.classList.contains('on')&&G('tk-det').style.display!=='none'}
function ver(h){G('tk-det').innerHTML='<button type="button" id="tk-volver" style="font:inherit;font-size:15px;font-weight:600;background:none;border:0;padding:6px 0 12px;color:inherit;cursor:pointer">‹ '+t('Tickets')+'</button><h3 style="margin-top:0">'+t('Tu ticket')+'</h3>'+h;
 G('tk-volver').addEventListener('click',function(){modo(false);pintarListas()});modo(true)}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.cruz')&&enDetalle()){e.stopPropagation();e.preventDefault();modo(false);pintarListas()}},true);
G('tk-cam').addEventListener('click',function(){ARM=null;G('tk-in1').click()});
G('tk-arc').addEventListener('click',function(){ARM=null;G('tk-in2').click()});
['tk-in1','tk-in2'].forEach(function(i){G(i).addEventListener('change',function(e){var f=e.target.files&&e.target.files[0];e.target.value='';if(f){if(ARM)sumar(f);else subir(f)}})});
var ARM=null,MAXF=6;
G('tk-largo').addEventListener('click',function(){ARM={id:null,n:0};pintarArm()});
function pintarArm(msg){var n=ARM.n,lleno=n>=MAXF;
 estado('<div class="blanca" style="box-shadow:none"><p style="margin:0;font-size:15px"><b>'+(n?(n===1?t('1 foto lista'):t('{0} fotos listas',n)):t('Ticket largo'))+'</b></p>'+
  '<p class="nota" style="margin:4px 0 10px">'+esc(msg||(lleno?t('Llegaste a las {0} fotos. Ya lo puedo leer.',MAXF):n?t('Sacá la siguiente más abajo. Que se repita el último renglón de la anterior.'):t('Sacá la primera foto desde arriba, con el nombre del comercio.')))+'</p>'+
  (lleno?'':'<button class="btn" id="tk-mas">'+(n?t('Sumar otra foto'):t('Sacar la primera foto'))+'</button>')+
  (n?'<button class="btn" id="tk-leer" style="background:var(--ink)">'+t('Leer el ticket')+'</button>':'')+
  '<button type="button" id="tk-canc" style="all:unset;display:block;width:100%;text-align:center;padding:12px 0 2px;font-size:14px;color:var(--ink2);cursor:pointer">'+t('Cancelar')+'</button></div>');
 if(G('tk-mas'))G('tk-mas').addEventListener('click',function(){G('tk-in1').click()});
 if(G('tk-leer'))G('tk-leer').addEventListener('click',leerLargo);
 G('tk-canc').addEventListener('click',function(){ARM=null;estado('')})}
function sumar(f){if(f.size>TOPE){pintarArm(t('Esa foto es muy grande: hasta 15 MB.'));return}
 pintarArm(t('Subiendo la foto…'));
 api('/api/rumbo/ticket?'+(ARM.id?'id='+encodeURIComponent(ARM.id):'varias=1'),{method:'POST',body:f,headers:{'Content-Type':f.type||'application/octet-stream'}}).then(function(d){
  if(!ARM)return;if(d.ok&&d.id){ARM.id=d.id;ARM.n=d.fotos;pintarArm();return}
  pintarArm(d._st===403?t('Recargá la app y probá de nuevo.'):(d.error||t('No pude subir esa foto. Probá de nuevo.')))
 }).catch(function(){if(ARM)pintarArm(t('No pude subir esa foto. Probá de nuevo.'))})}
function leerLargo(){var id=ARM.id;
 api('/api/rumbo/decidir',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id,decision:'leer'})}).then(function(d){
  if(d._st!==202){pintarArm(d.error||t('No pude empezar a leerlo. Probá de nuevo.'));return}
  var n=ARM.n;ARM=null;
  estado('<div class="blanca" style="box-shadow:none"><p style="margin:0;font-size:15px"><b>'+t(n===1?'Leyendo {0} foto…':'Leyendo {0} fotos…',n)+'</b></p><p class="nota" style="margin:4px 0 0">'+t('Un ticket largo puede tardar un par de minutos.')+'</p></div>');
  esperar(id,-80)
 }).catch(function(){pintarArm(t('No pude empezar a leerlo. Probá de nuevo.'))})}
function estado(h){modo(false);G('tk-est').innerHTML=h}
function aviso(t){estado('<div class="blanca" style="box-shadow:none"><p style="margin:0;font-size:15px">'+esc(t)+'</p></div>')}
function subir(f){
 if(f.size>TOPE){aviso(t('El archivo es muy grande: hasta 15 MB.'));return}
 estado('<div class="blanca" style="box-shadow:none"><p style="margin:0;font-size:15px"><b>'+t('Leyendo…')+'</b></p><p class="nota" style="margin:4px 0 0">'+t('Puede tardar un minuto.')+'</p></div>');
 api('/api/rumbo/ticket',{method:'POST',body:f,headers:{'Content-Type':f.type||'application/octet-stream'}}).then(function(d){
  if(d._st===202&&d.id){esperar(d.id,0);return}
  aviso(d._st===403?t('Recargá la app y probá de nuevo.'):(d.error||t('No pude subirlo. Probá de nuevo en un rato.')))
 }).catch(function(){aviso(t('No pude subirlo. Probá de nuevo en un rato.'))})}
function esperar(id,n){
 if(n>80){aviso(t('Sigue leyendo. Cuando termine, aparece en la campana.'));return}
 setTimeout(function(){api('/api/rumbo/cargas?id='+encodeURIComponent(id)).then(function(d){var c=d.carga||{};
  if(c.estado==='leyendo')return esperar(id,n+1);
  if(c.estado==='para_confirmar'){refrescar(function(){mostrar(c);pintarListas()});return}
  aviso(c.mensaje||t('No pude leerlo. Probá con otra foto, con más luz.'))
 }).catch(function(){esperar(id,n+1)})},3000)}
function cant(x){return tr.lengua()==='en'?String(x):String(x).replace('.',',')}
function renglon(r,m,nota){var q=r.cantidad!=null&&r.cantidad!==1?cant(r.cantidad)+' × ':'';
 return '<div class="it"><div class="tx"><b style="font-weight:500">'+q+esc(r.descripcion||t('Sin descripción'))+'</b>'+(nota?'<span>'+nota+'</span>':'')+'</div><div class="mt">'+plata(r.importe,m)+'</div></div>'}
var CAT=RU.catalogo||{productos:[]},PRODS=CAT.productos||[];
function porUnidad(p,frase){return t(frase?'por {0}':'Por {0}',t(p.unidad))+(p.unidad_dudosa?t(', sin confirmar'):'')}
function pct(v){return (v>0?'+':'−')+cant(Math.round(Math.abs(v)*10)/10)+'%'}
function dias(n){return n===0?t('el mismo día'):n===1?t('en 1 día'):t('en {0} días',n)}
function cambio(v,d){if(v==null)return '';if(!v)return t('Igual que la vez anterior');
 return '<span style="color:var('+(v>0?'--bad':'--go')+');font-weight:600">'+pct(v)+'</span>'+(d==null?'':' '+dias(d))}
function enCatalogo(ticket,i){for(var a=0;a<PRODS.length;a++){var h=PRODS[a].historial||[];
 for(var b=0;b<h.length;b++)if(h[b].ticket===ticket&&h[b].renglon===i)return {p:PRODS[a],h:h[b]}}return null}
function notaPrecio(ticket,i){var x=enCatalogo(ticket,i);if(!x)return '';
 var c=cambio(x.h.variacion_pct,x.h.dias_desde_anterior);
 return plata(x.h.precio,x.h.moneda)+' '+porUnidad(x.p,true)+' · '+(c||t('Primera compra'))}
function volverA(txt,cb){return function(){G('tk-volver').textContent='‹ '+txt;G('tk-volver').addEventListener('click',cb)}}
function pantalla(atras,titulo,h,cb){G('tk-det').innerHTML='<button type="button" id="tk-volver" style="font:inherit;font-size:15px;font-weight:600;background:none;border:0;padding:6px 0 12px;color:inherit;cursor:pointer"></button><h3 style="margin-top:0">'+esc(titulo)+'</h3>'+h;
 volverA(atras,cb)();modo(true)}
function filaProducto(p,i){var c=cambio(p.variacion_pct,p.dias_desde_anterior);
 return '<div class="it" data-prod="'+i+'" style="cursor:pointer"><div class="tx"><b>'+esc(p.nombre)+' ›</b><span>'+esc((p.comercios||[]).join(', '))+' · '+ddmmm(p.ultima_fecha)+'</span><span class="det">'+(c||t('Primera compra'))+'</span></div><div class="mt">'+plata(p.ultimo_precio,p.moneda)+'<span>'+porUnidad(p)+'</span></div></div>'}
function precios(){var orden=PRODS.map(function(p,i){return i}).sort(function(a,b){
  return Math.abs(PRODS[b].variacion_pct||0)-Math.abs(PRODS[a].variacion_pct||0)||PRODS[a].nombre.localeCompare(PRODS[b].nombre)});
 pantalla(t('Tickets'),t('Precios'),'<p>'+t('Lo que te costó cada producto la última vez, y cuánto cambió desde la compra anterior.')+'</p>'+
  '<div class="blanca lista" style="box-shadow:none" id="tk-prods">'+orden.map(function(i){return filaProducto(PRODS[i],i)}).join('')+'</div>'+
  '<p class="nota">'+t('Es el precio que figura en el ticket, antes de descuentos.')+'</p>',function(){modo(false);pintarListas()});
 G('tk-prods').addEventListener('click',function(e){var it=e.target.closest('[data-prod]');if(it)producto(PRODS[+it.dataset.prod])})}
function producto(p){var hs=(p.historial||[]).slice().reverse();
 pantalla(t('Precios'),p.nombre,'<div class="blanca lista" style="box-shadow:none"><div class="it"><div class="tx"><b>'+t('Última compra')+'</b><span>'+ddmmm(p.ultima_fecha)+'</span></div><div class="mt">'+plata(p.ultimo_precio,p.moneda)+'<span>'+porUnidad(p)+'</span></div></div></div>'+
  (p.unidad_dudosa?'<p class="nota">'+t('No sé si este precio es por kilo o por unidad: el ticket no lo dice.')+'</p>':'')+
  '<h2 style="margin-top:18px">'+(hs.length===1?t('1 compra'):t('{0} compras',hs.length))+'</h2><div class="blanca lista" style="box-shadow:none">'+hs.map(function(h){
   var q=h.cantidad!=null?cant(h.cantidad)+(p.unidad==='unidad'?(h.cantidad===1?t(' unidad'):t(' unidades')):p.unidad==='kilo'?' kg':' l')+' · ':'';
   return '<div class="it"><div class="tx"><b style="font-weight:500">'+ddmmm(h.fecha)+' · '+esc(h.comercio)+'</b><span>'+q+plata(h.importe,h.moneda)+'</span>'+
    (h.variacion_pct!=null?'<span class="det">'+cambio(h.variacion_pct,h.dias_desde_anterior)+'</span>':'')+'</div><div class="mt">'+plata(h.precio,h.moneda)+'</div></div>'}).join('')+'</div>',precios)}
function rubroDe(c){return c.rubro||(c.lectura||{}).rubro_propuesto||null}
function selector(rp){var rs=CG.rubros||[];if(!rs.length)return '';
 var nota=!rp?t('No conozco este comercio. Elegí el rubro y la próxima vez sale solo.'):(rp.fuente==='nombre'||rp.fuente==='supuesto'?t('Lo ubiqué por el nombre. Si no es, cambialo.'):t('Si no es, cambialo.'));
 return '<div class="blanca" style="box-shadow:none;margin-top:10px"><label for="tk-rub" style="display:block;font-size:13px;color:var(--mut,#6b7280);margin-bottom:6px">'+t('Rubro')+'</label>'+
  '<select id="tk-rub" style="width:100%;font-size:16px;padding:11px 10px;border:1px solid rgba(0,0,0,.18);border-radius:12px;background:#fff;color:inherit">'+
  (rp?'':'<option value="">'+t('Elegí un rubro')+'</option>')+rs.map(function(r){return '<option value="'+esc(r.rubro)+'"'+(rp&&rp.rubro===r.rubro?' selected':'')+'>'+esc(r.icono+' '+r.rubro)+'</option>'}).join('')+
  '</select><p class="nota" style="margin:8px 0 0">'+nota+'</p></div>'}
function elegido(){var s=G('tk-rub');return s&&s.value?s.value:null}
var PAGOS=[['tarjeta','💳 '+t('Tarjeta')],['efectivo','💵 '+t('Efectivo')],['otro','📲 '+t('Otro')]],PAGO=null;
function pagador(pg){PAGO=pg?pg.medio:null;
 var nota=!pg?t('Elegí una y la próxima vez sale sola.'):pg.fuente==='ticket'?t('Lo dice el ticket. Si no es, cambialo.'):pg.fuente==='habitual'?t('Este comercio ya vino en tus tarjetas. Si no es, cambialo.'):t('Si no es, cambialo.');
 return '<div class="blanca" style="box-shadow:none;margin-top:10px"><div style="font-size:13px;color:var(--mut,#6b7280);margin-bottom:6px">'+t('¿Cómo lo pagaste?')+'</div>'+
  '<div id="tk-pago" style="display:flex;gap:8px">'+PAGOS.map(function(p){return '<button type="button" data-pago="'+p[0]+'" aria-pressed="'+(PAGO===p[0])+'" style="flex:1;font:inherit;font-size:15px;padding:11px 4px;border-radius:12px;border:1px solid rgba(0,0,0,.18);cursor:pointer;'+estiloPago(PAGO===p[0])+'">'+p[1]+'</button>'}).join('')+
  '</div><p class="nota" id="tk-pago-n" style="margin:8px 0 0">'+esc(nota)+'</p></div>'}
function estiloPago(on){return on?'background:var(--ink,#1a1a1a);color:var(--bg,#fff);font-weight:600':'background:transparent;color:var(--ink,inherit);font-weight:400'}
function enchufarPago(){var caja=G('tk-pago');if(!caja)return;caja.addEventListener('click',function(e){var b=e.target.closest('[data-pago]');if(!b)return;
 PAGO=b.dataset.pago;[].forEach.call(caja.querySelectorAll('[data-pago]'),function(x){var on=x===b;x.setAttribute('aria-pressed',on);x.style.background=on?'var(--ink,#1a1a1a)':'#fff';x.style.color=on?'#fff':'inherit';x.style.fontWeight=on?'600':'400'});
 G('tk-pago-n').textContent=PAGO==='tarjeta'?t('Cuando llegue el resumen, lo uno con ese gasto.'):PAGO==='efectivo'?t('Lo cuento aparte de las tarjetas.'):t('Transferencia, débito o QR: lo cuento aparte de las tarjetas.')})}
function mostrar(c){var L=c.lectura||{},rp=rubroDe(c),ds=L.dudas||[],rs=L.renglones||[],ya=c.estado==='confirmada';ABIERTA=c.id;
 var sub=[L.fecha?ddmmm(L.fecha):t('Sin fecha')];
 if(L.medio_de_pago)sub.push(esc(L.medio_de_pago));
 G('tk-est').innerHTML='';
 ver((ds.length&&!ya?'<div class="blanca" style="box-shadow:none;margin-bottom:10px"><span class="chip al">'+t('Para revisar')+'</span>'+ds.map(function(x){return '<p style="margin:6px 0 0;font-size:14.5px">'+esc(x)+'</p>'}).join('')+'</div>':'')+
  '<div class="blanca lista" style="box-shadow:none"><div class="it"><div class="ic">'+(rp?esc(rp.icono):'🧾')+'</div><div class="tx"><b>'+esc(L.comercio||t('Sin nombre del comercio'))+'</b><span>'+sub.join(' · ')+'</span></div><div class="mt">'+plata(L.total,L.moneda)+'</div></div></div>'+
  selector(rp)+pagador(c.pago)+(ya?notaTarjeta(c):'')+
  (rs.length?'<p class="nota">'+t('Lo que leí, renglón por renglón')+'</p><div class="blanca lista" style="box-shadow:none">'+rs.map(function(r,i){return renglon(r,L.moneda,ya?notaPrecio(c.id,i):'')}).join('')+'</div>':'')+
  (L.nota_reintegro?'<p class="nota">'+esc(L.nota_reintegro)+'</p>':'')+
  (ya?'<button class="btn" id="tk-rg">'+t('Guardar cambios')+'</button><button class="btn" id="tk-ce" style="background:var(--ink)">'+t('Volver')+'</button>'
     :'<button class="btn" id="tk-si">'+t('Sí, guardalo')+'</button><button class="btn" id="tk-no" style="background:var(--ink)">'+t('No, descartalo')+'</button>'));
 enchufarPago();
 if(G('tk-dup'))G('tk-dup').addEventListener('click',function(){pantallaPar(parDe(c.id))});
 if(ya){G('tk-rg').addEventListener('click',function(){var r=elegido();if(!r&&!PAGO){aviso2(t('Elegí un rubro de la lista.'));return}decidir(c,'rubro',r)});
  G('tk-ce').addEventListener('click',function(){modo(false);pintarListas()});return}
 G('tk-si').addEventListener('click',function(){decidir(c,'confirmar',elegido())});
 G('tk-no').addEventListener('click',function(){decidir(c,'descartar',null)})}
function aviso2(t){var s=G('tk-rub');if(s){s.style.borderColor='#c0392b';var n=s.parentNode.querySelector('.nota');if(n)n.textContent=t}}
function decidir(c,d,rubro){var L=c.lectura||{},antes=rubroDe(c),cuerpo={id:c.id,decision:d};
 if(rubro&&d!=='descartar')cuerpo.rubro=rubro;
 if(PAGO&&d!=='descartar'&&(!c.pago||c.pago.medio!==PAGO||c.pago.fuente!=='elegido'))cuerpo.pago=PAGO;
 if(d==='rubro'&&!cuerpo.rubro&&!cuerpo.pago){ABIERTA=null;aviso(t('Listo, quedó guardado.'));pintarListas();return}
 api('/api/rumbo/decidir',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cuerpo)}).then(function(r){
  if(!r.ok){aviso(r._st===409?t('Ese ticket ya estaba resuelto.'):(r._st===400&&r.error?r.error:t('No pude guardarlo. Probá de nuevo en un rato.')));return}
  var nuevo=rubro&&(!antes||antes.rubro!==rubro||antes.fuente==='nombre'||antes.fuente==='supuesto');
  ABIERTA=null;aviso(d==='descartar'?t('Listo, lo descarté.'):(nuevo&&L.comercio?t('Listo, quedó en {0}. El próximo ticket de este comercio sale con ese rubro.',rubro):t('Listo, quedó guardado.')));refrescar(pintarListas)
 }).catch(function(){aviso(t('No pude guardarlo. Probá de nuevo en un rato.'))})}
function dondeQuedo(c){var k=c.conciliacion;if(!k)return '';
 if(k.estado==='en_resumen')return t('Ya está en tu {0}',k.tarjeta);
 if(k.estado==='aparte')return k.motivo==='efectivo'?t('Pagado en efectivo'):k.motivo==='sin-tarjeta'?t('Pagado sin tarjeta'):t('No vino en la tarjeta');
 if(k.estado==='duplicado')return t('Cargado 2 veces: no suma');
 return t('Todavía no vino en la tarjeta')}
function notaTarjeta(c){var k=c.conciliacion;if(!k)return '';var o;if(k.estado==='duplicado')return notaDup(c);
 if(k.estado==='en_resumen')o=t(k.certeza==='segura'?'Es el mismo gasto que «{0}» del {1} en tu {2}. Lo cuento una sola vez.':'Parece el mismo gasto que «{0}» del {1} en tu {2}. Lo cuento una sola vez.',k.concepto,ddmmm(k.fecha),k.tarjeta);
 else if(k.estado==='aparte')o=k.motivo==='efectivo'?t('Lo pagaste en efectivo: lo cuento aparte de las tarjetas.'):k.motivo==='sin-tarjeta'?t('Lo pagaste sin tarjeta: lo cuento aparte de las tarjetas.'):t('Pasó más de un mes y no vino en ninguna tarjeta: lo cuento aparte.');
 else o=k.motivo==='varios-posibles'?t('Hay más de un gasto igual en la tarjeta. Todavía no sé cuál es este.'):t('Todavía no vino en ningún resumen. Cuando llegue, lo uno con ese gasto y lo cuento una sola vez.');
 return '<p class="nota">'+esc(o)+'</p>'}
function parDe(id){return (CG.duplicados||[]).filter(function(p){return p.a.id===id||p.b.id===id})[0]||null}
function notaDup(c){var p=parDe(c.id);if(!p)return '';var o=p.a.id===c.id?p.b:p.a;
 return '<p class="nota">'+esc(p.codigo==='pago'?t('Ese pago ya lo tenía del mail. Cuento uno solo.'):t('Es el mismo gasto que {0} del {1}. Lo cuento una sola vez.',o.comercio||t('Sin nombre del comercio'),o.fecha?ddmmm(o.fecha):t('Sin fecha')))+'</p>'+
  '<button type="button" id="tk-dup" style="all:unset;display:block;width:100%;text-align:center;padding:4px 0 10px;font-size:14.5px;font-weight:600;color:var(--ink2);cursor:pointer">'+t('Ver los dos')+' ›</button>'}
function origenDe(x){return x.origen==='mail'?t('Pago leído del mail'):x.origen==='manual'?t('Cargado a mano'):t('Ticket')}
function porQueDup(p){return p.certeza!=='segura'?t('Tienen el mismo monto y día, pero otro comercio. Por ahora cuento los dos.')+' '+t('Si es el mismo, quedate con uno y borro el otro.'):
 p.codigo==='archivo'?t('Es la misma foto subida 2 veces. Cuento uno solo.'):p.codigo==='pago'?t('Ese pago ya lo tenía del mail. Cuento uno solo.'):
 p.codigo==='confirmado'?t('Me dijiste que es el mismo gasto. Cuento uno solo.'):t('Tienen el mismo comercio, monto y día. Cuento uno solo.')}
function tituloDup(p){return p.certeza!=='segura'?t('¿Es el mismo gasto?'):p.codigo==='pago'?t('Esto parece cargado 2 veces'):t('Cargaste 2 veces el mismo gasto')}
function pantallaPar(p){if(!p)return;var seg=p.certeza==='segura';
 var it=function(x){return '<div class="it"><div class="ic">'+(x.origen==='mail'?'✉️':'🧾')+'</div><div class="tx"><b>'+esc(x.comercio||t('Sin nombre del comercio'))+'</b><span>'+(x.fecha?ddmmm(x.fecha):t('Sin fecha'))+' · '+origenDe(x)+'</span>'+(p.sale===x.id?'<span class="det">'+t('No suma')+'</span>':'')+'</div><div class="mt">'+plata(x.total,x.moneda)+'</div></div>'};
 pantalla(t('Tickets'),tituloDup(p),'<div class="blanca lista" style="box-shadow:none">'+it(p.a)+it(p.b)+'</div><p class="nota">'+esc(porQueDup(p))+'</p>'+
  (seg?'<button class="btn" id="dp-borrar" data-cual="'+esc(p.sale||p.b.id)+'">'+t('Borrar el repetido')+'</button><button class="btn" id="dp-no" style="background:var(--ink)">'+t('No es un duplicado')+'</button>'
      :'<button class="btn" data-cual="'+esc(p.b.id)+'" data-queda="'+esc(p.a.comercio||'')+'">'+esc(t('Quedarme con {0}',p.a.comercio||t('Sin nombre del comercio')))+'</button>'+
       '<button class="btn" data-cual="'+esc(p.a.id)+'" data-queda="'+esc(p.b.comercio||'')+'">'+esc(t('Quedarme con {0}',p.b.comercio||t('Sin nombre del comercio')))+'</button>'+
       '<button class="btn" id="dp-no" style="background:var(--ink)">'+t('No, son dos gastos')+'</button>'),
  function(){modo(false);pintarListas()});
 G('dp-no').addEventListener('click',function(){decidirPar(p,'distintos')});
 [].forEach.call(G('tk-det').querySelectorAll('[data-cual]'),function(b){b.addEventListener('click',function(){decidirPar(p,'borrar',b.dataset.cual,b.dataset.queda)})})}
function decidirPar(p,d,cual,queda){var cuerpo={id:p.a.id,con:p.b.id,decision:d};if(cual)cuerpo.cual=cual;
 api('/api/rumbo/decidir',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cuerpo)}).then(function(r){
  if(!r.ok){aviso(r._st===409?t('Eso ya estaba resuelto.'):t('No pude guardarlo. Probá de nuevo en un rato.'));refrescar(pintarListas);return}
  aviso(d==='borrar'?(queda?t('Listo, me quedé con {0}.',queda):t('Listo, borré el repetido.')):d==='iguales'?t('Listo, cuento uno solo.'):t('Listo, ahora cuento los dos.'));refrescar(pintarListas)
 }).catch(function(){aviso(t('No pude guardarlo. Probá de nuevo en un rato.'))})}
function fila(c,click){var L=c.lectura||{},rp=rubroDe(c),dq=dondeQuedo(c);
 return '<div class="it" data-carga="'+esc(c.id)+'" style="cursor:pointer"><div class="ic">'+(rp?esc(rp.icono):'🧾')+'</div><div class="tx"><b>'+esc(L.comercio||t('Sin nombre del comercio'))+' ›</b><span>'+(L.fecha?ddmmm(L.fecha):t('Sin fecha'))+' · '+(rp?esc(rp.rubro):t('Falta el rubro'))+(click&&c.quien?t(' · subió {0}',esc(c.quien)):'')+'</span>'+(dq?'<span class="det">'+esc(dq)+'</span>':'')+'</div><div class="mt">'+plata(L.total,L.moneda)+'</div></div>'}
function notaMes(){var k=CG.conciliacion,o=[];
 if(k&&k.en_resumen)o.push(k.en_resumen===1?t('1 ticket ya está en la tarjeta: no se suma de nuevo.'):t('{0} tickets ya están en la tarjeta: no se suman de nuevo.',k.en_resumen));
 var n=k?k.esperando+k.aparte:0,pl=[];
 if(n){if(k.fuera_ars)pl.push(P(k.fuera_ars));if(k.fuera_usd)pl.push(U(k.fuera_usd));
  o.push(t(n===1?'1 ticket por {1} no está en ningún resumen todavía.':'{0} tickets por {1} no están en ningún resumen todavía.',n,pl.join(t(' y '))))}
 var nd=(CG.duplicados||[]).filter(function(p){return p.sale}).length;
 if(nd)o.push(nd===1?t('1 gasto estaba cargado 2 veces: lo cuento una sola vez.'):t('{0} gastos estaban cargados 2 veces: los cuento una sola vez.',nd));
 o.push(t('Por ahora esto se ve acá y no cambia los totales de Mes.'));
 return o.join(' ')}
function pintarListas(){var p=(CG.pendientes||[]).filter(function(c){return c.id!==ABIERTA});
 G('tk-pend').innerHTML=p.length?'<h2 style="margin-top:18px">'+t('Para confirmar')+'</h2><div class="blanca lista" style="box-shadow:none">'+p.map(function(c){return fila(c,true)}).join('')+'</div>':'';
 G('tk-mes').innerHTML=(CG.confirmadas_mes||[]).map(function(c){return fila(c,false)}).join('')||'<p class="nota" style="margin:0">'+t('Todavía no cargaste nada este mes.')+'</p>';
 G('tk-prec').innerHTML=PRODS.length?'<h2 style="margin-top:18px">'+t('Precios')+'</h2><div class="blanca lista" style="box-shadow:none"><div class="it" id="tk-precios" style="cursor:pointer"><div class="ic">🏷️</div><div class="tx"><b>'+t('Ver precios ›')+'</b><span>'+t(PRODS.length===1?'1 producto de tus tickets':'{0} productos de tus tickets',PRODS.length)+'</span></div></div></div>':'';
 if(G('tk-precios'))G('tk-precios').addEventListener('click',precios);
 var nm=G('tk-nota');if(nm)nm.textContent=notaMes();
 pintarAvisos()}
F.addEventListener('click',function(e){var it=e.target.closest('[data-carga]');if(!it)return;
 var c=(CG.pendientes||[]).concat(CG.confirmadas_mes||[]).filter(function(x){return x.id===it.dataset.carga})[0];if(c){mostrar(c);pintarListas();G('hoja').scrollTop=0}});
var CGP='efectivo',CGM='ARS',EST='width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:11px 10px;border:1px solid rgba(0,0,0,.18);border-radius:12px;background:#fff;color:inherit',
    ETI='display:block;font-size:13px;color:var(--ink2);margin:12px 0 6px';
function botones(id,ops,sel){return '<div id="'+id+'" style="display:flex;gap:8px">'+ops.map(function(p){return '<button type="button" data-v="'+p[0]+'" style="flex:1;font:inherit;font-size:15px;padding:11px 4px;border-radius:12px;border:1px solid rgba(0,0,0,.18);cursor:pointer;'+estiloPago(sel===p[0])+'">'+p[1]+'</button>'}).join('')+'</div>'}
function elegir(id,cb){G(id).addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(!b)return;
 [].forEach.call(G(id).children,function(x){var on=x===b;x.style.background=on?'var(--ink,#1a1a1a)':'#fff';x.style.color=on?'#fff':'inherit';x.style.fontWeight=on?'600':'400'});cb(b.dataset.v)})}
function pintarManual(msg,bien){var rs=CG.rubros||[];CGP='efectivo';CGM='ARS';
 hojaDe('anotar').innerHTML='<h3>'+t('Cargá un gasto')+'</h3><p>'+t('Para lo que pagaste sin ticket. Si tenés el ticket, mandá la foto.')+'</p>'+
  (msg?'<div class="blanca" style="box-shadow:none;margin-bottom:6px"><p style="margin:0;font-size:15px'+(bien?'':';color:var(--bad)')+'">'+esc(msg)+'</p></div>':'')+
  '<label for="cg-com" style="'+ETI+'">'+t('Comercio')+'</label><input id="cg-com" type="text" maxlength="60" autocomplete="off" placeholder="'+esc(t('Por ejemplo, Coto'))+'" style="'+EST+'">'+
  '<label for="cg-tot" style="'+ETI+'">'+t('Monto')+'</label><div style="display:flex;gap:8px"><input id="cg-tot" type="text" inputmode="decimal" maxlength="14" autocomplete="off" placeholder="0" style="'+EST+';flex:2">'+
  '<div style="flex:1.2">'+botones('cg-mon',[['ARS','$'],['USD','USD']],'ARS')+'</div></div>'+
  '<label for="cg-fec" style="'+ETI+'">'+t('Fecha')+'</label><input id="cg-fec" type="date" value="'+RU.hoy.slice(0,10)+'" max="'+RU.hoy.slice(0,10)+'" style="'+EST+'">'+
  '<label for="cg-rub" style="'+ETI+'">'+t('Rubro')+'</label><select id="cg-rub" style="'+EST+'"><option value="">'+t('Que lo ponga la app si conoce el comercio')+'</option>'+rs.map(function(r){return '<option value="'+esc(r.rubro)+'">'+esc(r.icono+' '+r.rubro)+'</option>'}).join('')+'</select>'+
  '<div style="'+ETI+'">'+t('¿Cómo lo pagaste?')+'</div>'+botones('cg-pag',PAGOS,'efectivo')+
  '<button class="btn" id="cg-ok" style="margin-top:16px">'+t('Guardar el gasto')+'</button>'+
  '<button type="button" id="cg-tk" style="all:unset;display:block;width:100%;text-align:center;padding:12px 0 2px;font-size:14.5px;font-weight:600;color:var(--ink2);cursor:pointer">'+t('Tengo el ticket ›')+'</button>';
 elegir('cg-mon',function(v){CGM=v});elegir('cg-pag',function(v){CGP=v});
 G('cg-tk').addEventListener('click',function(){hoja('foto')});
 G('cg-ok').addEventListener('click',guardarManual)}
function guardarManual(){var com=G('cg-com').value.trim(),tot=G('cg-tot').value.trim(),b=G('cg-ok');
 if(com.length<2){G('cg-com').style.borderColor='#c0392b';G('cg-com').focus();return}
 if(!/\d/.test(tot)){G('cg-tot').style.borderColor='#c0392b';G('cg-tot').focus();return}
 var cuerpo={comercio:com,total:tot,fecha:G('cg-fec').value,moneda:CGM,pago:CGP};if(G('cg-rub').value)cuerpo.rubro=G('cg-rub').value;
 b.disabled=true;b.textContent=t('Guardando…');
 api('/api/rumbo/manual',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cuerpo)}).then(function(r){
  if(!r.ok){b.disabled=false;b.textContent=t('Guardar el gasto');pintarError(r._st===403?t('Recargá la app y probá de nuevo.'):(r.error||t('No pude guardarlo. Probá de nuevo en un rato.')));return}
  var c=r.carga||{},rp=c.rubro,pl=plata((c.lectura||{}).total,(c.lectura||{}).moneda);
  refrescar(function(){pintarListas();pintarManual(rp?t('Listo, guardé {0} en {1}, en {2}.',pl,com,rp.rubro):t('Listo, guardé {0} en {1}. Le falta el rubro: lo elegís desde Ticket.',pl,com),true)})
 }).catch(function(){b.disabled=false;b.textContent=t('Guardar el gasto');pintarError(t('No pude guardarlo. Probá de nuevo en un rato.'))})}
function pintarError(t){var p=G('cg-err');if(!p){p=document.createElement('p');p.id='cg-err';p.className='nota';p.style.color='var(--bad)';G('cg-ok').parentNode.insertBefore(p,G('cg-ok'))}p.textContent=t}
pintarManual();refrescar(function(){if(!G('cg-com').value&&!G('cg-tot').value)pintarManual()});
function enDias(iso){return Math.round((fecha(iso)-fecha(RU.hoy))/864e5)}
var tt=window.t;
function cuandoAv(n,iso){return n===0?tt('Hoy'):n===1?tt('Mañana'):diaCorto(iso)}
function avisos(){var out=[];
 (RU.tarjetas_a_pagar||[]).forEach(function(t){var n=enDias(t.vence);if(n<0||n>10)return;
  out.push({ic:'💳',t:tt('Vence la {0}',t.tarjeta),s:cuandoAv(n,t.vence)+' · '+P(t.ars)+(t.usd?' + USD '+fm(t.usd):''),k:'venc|'+t.tarjeta+'|'+t.vence,ir:'cal'})});
 (RU.tarjetas_calendario||[]).forEach(function(t){
  var ya=(RU.tarjetas_a_pagar||[]).some(function(a){return a.tarjeta===t.tarjeta&&a.vence===t.vence}),n=enDias(t.vence),c=enDias(t.cierre);
  if(!ya&&t.fuente!=='resumen'&&n>=0&&n<=10)out.push({ic:'💳',t:tt('Vence la {0}',t.tarjeta),
   s:cuandoAv(n,t.vence)+(t.fuente==='estimado'?tt(' · fecha estimada, todavía sin resumen'):tt(' · todavía sin resumen')),k:'venc|'+t.tarjeta+'|'+t.vence,ir:'cal'});
  if(c>=0&&c<=3){var sig=tr.mes((+t.vence.slice(5,7))%12);
   out.push({ic:'🗓️',t:tt('Cierra la {0}',t.tarjeta),s:cuandoAv(c,t.cierre)+tt(' · lo que compres después se paga en {0}',sig),k:'cierre|'+t.tarjeta+'|'+t.cierre,ir:'cal'})}});
 var pm=RU.tarjetas&&RU.tarjetas.por_mes||{},ult=Object.keys(pm).sort(function(a,b){return pm[a].resumen<pm[b].resumen?-1:1}).pop();
 (ult?pm[ult].para_mirar||[]:[]).forEach(function(x){var y=window.pmIdioma(x);out.push({ic:x.icono,t:y.titulo,s:y.detalle,k:'mirar|'+ult+'|'+x.titulo,ir:'mes'})});
 (function(){var on=true;try{on=(JSON.parse(localStorage.getItem('rumbo-avisos')||'{}')||{}).coach!==false}catch(e){}
  var c=ult&&pm[ult].coach;if(!on||!c||c.redactado!=='coach'||!c.ts)return;
  var o=(c.idiomas||{})[window.IDIOMA],tx=(o&&o.texto)||c.texto,pr=tx.split('\n').map(function(l){return l.trim()}).filter(function(l){return l&&!/^\**(bien|ojo|oportunidad|oportunidade|good|opportunity)\**\s*:/i.test(l)})[0]||'';
  var i=+ult.slice(5,7)-1,mn=window.tr&&tr.mes?tr.mes(i):MESES[i];
  out.push({ic:'🧭',t:window.t('Tu coach miró {0} y tiene algo nuevo',mn),s:pr,k:'coach|'+ult+'|'+c.ts,ir:'mes'})})();
 (CG.duplicados||[]).forEach(function(p){var seg=p.certeza==='segura',a=p.a,b=p.b;
  out.push({ic:'🧾',t:tituloDup(p),s:seg?tt('{0} · {1} · lo cuento una sola vez',a.comercio||b.comercio||'',plata(a.total,a.moneda))
   :tt('{0} y {1} · {2} · {3}',a.comercio,b.comercio,plata(a.total,a.moneda),a.fecha?ddmmm(a.fecha):''),k:'dup|'+a.id+'|'+b.id,par:p})});
 (CG.pendientes||[]).forEach(function(c){var L=c.lectura||{};
  out.push({ic:'🧾',t:tt('Ticket para confirmar'),s:(L.comercio||tt('Sin nombre del comercio'))+' · '+plata(L.total,L.moneda),id:c.id,k:'ticket|'+c.id})});
 (typeof PROP==='undefined'?[]:todasProp()).forEach(function(f){if(f.respuesta!=='si'||!f.vence)return;var n=enDias(f.vence);if(n<0||n>10)return;
  out.push({ic:f.icono||'🔔',t:tt('Vence: {0}',f.titulo),s:cuandoAv(n,f.vence)+' · '+plata(f.monto,f.moneda),k:'ficha|'+f.titulo+'|'+f.vence,ir:'inicio'})});
 var sub=PRODS.filter(function(p){var n=enDias(p.ultima_fecha);return p.variacion_pct>0&&n<=0&&n>=-30})
  .sort(function(a,b){return b.variacion_pct-a.variacion_pct}),m=sub[0];
 if(m)out.push({ic:'🏷️',prec:1,t:sub.length===1?tt('{0} subió {1}',m.nombre,pct(m.variacion_pct).slice(1)):tt('{0} productos subieron de precio',sub.length),
  s:(sub.length===1?plata(m.ultimo_precio,m.moneda)+' '+porUnidad(m,true)+' · ':tt('El que más, {0}: {1} ',m.nombre,pct(m.variacion_pct)))+dias(m.dias_desde_anterior),
  k:'prec|'+sub.map(function(p){return p.nombre+p.ultima_fecha}).join(',')});
 var FY=RU.forecast&&RU.forecast.anio,mh=+String(RU.hoy||'').slice(5,7);
 if(FY&&mh>=11)out.push({ic:'🔭',t:tt('Ya podés armar tu forecast de {0}',FY),s:tt('Cómo viene el año con tus números de {0}',+FY-1),k:'forecast|'+FY,ir:'forecast'});
 return out}
function vistos(){try{return JSON.parse(localStorage.getItem('rumbo-avisos-vistos')||'{}')||{}}catch(e){return {}}}
function vistosGuardar(v){var a=v,ks=Object.keys(v);
 if(ks.length>400){var vivos={};avisos().forEach(function(x){vivos[x.k]=1});a={};ks.forEach(function(k){if(vivos[k])a[k]=v[k]})}
 try{localStorage.setItem('rumbo-avisos-vistos',JSON.stringify(a))}catch(e){}}
function marcar(k,estado){var v=vistos();v[k]=estado;vistosGuardar(v);pintarAvisos()}
var AV_CSS=document.createElement('style');
AV_CSS.textContent='.hoja>div[data-h="avisos"]{min-height:calc(86vh - 40px)}'+
 '.av-it{cursor:pointer}.av-it.leido{opacity:.55}.av-it .tx b{display:flex;align-items:center;gap:8px}'+
 '.av-it:not(.leido) .tx b:before{content:"";flex:0 0 8px;height:8px;border-radius:50%;background:var(--accent)}'+
 '.av-x{all:unset;flex:0 0 auto;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:var(--ink3);font-size:20px;cursor:pointer}'+
 '.av-x:hover,.av-x:focus-visible{background:rgba(20,32,43,.08)}'+
 '.av-todo{all:unset;cursor:pointer;font-weight:600;font-size:14.5px;color:var(--accent);margin:2px 0 10px;display:inline-block}';
document.head.appendChild(AV_CSS);
function pintarAvisos(){var v=vistos(),a=avisos().filter(function(x){return v[x.k]!=='fuera'}),b=document.querySelector('#camp b');
 var nuevos=a.filter(function(x){return !v[x.k]}),leidos=a.filter(function(x){return v[x.k]==='leido'});
 if(b){b.textContent=nuevos.length;b.style.display=nuevos.length?'':'none'}
 var fila=function(x){return '<div class="it av-it'+(v[x.k]?' leido':'')+'" data-k="'+esc(x.k)+'" role="button"><div class="ic">'+esc(x.ic)+'</div><div class="tx"><b>'+esc(x.t)+'</b><span>'+esc(x.s)+'</span></div>'+
   '<button type="button" class="av-x" aria-label="'+esc(t('Sacar este aviso'))+'">×</button></div>'};
 var lista=function(xs){return '<div class="blanca lista" style="box-shadow:none">'+xs.map(fila).join('')+'</div>'};
 hojaDe('avisos').innerHTML='<h3>'+esc(t('Avisos'))+'</h3>'+
  (nuevos.length?'<button type="button" class="av-todo">'+esc(t('Marcar todo como leído'))+'</button>'+lista(nuevos)
   :'<p style="font-size:15px">'+esc(t('No hay avisos nuevos.'))+'</p>')+
  (leidos.length?'<span class="et" style="display:block;margin:18px 0 6px">'+esc(t('Ya vistos'))+'</span>'+lista(leidos):'')}
function irAviso(x){
 if(x.par){hoja('foto');pantallaPar(x.par);return}
 if(x.id){var c=(CG.pendientes||[]).filter(function(y){return y.id===x.id})[0];if(c){hoja('foto');mostrar(c);pintarListas()}return}
 if(x.prec){hoja('foto');precios();return}
 if(x.ir==='forecast'&&window.abrirForecast){cerrar();window.abrirForecast();return}
 cerrar();if(x.ir)window.ver(x.ir==='cal'?'mes':x.ir);  
 if(x.ir==='cal')setTimeout(function(){var c=G('mes-cal-b');if(c&&!c.hidden)c.scrollIntoView({behavior:'smooth',block:'start'})},60)}
hojaDe('avisos').addEventListener('click',function(e){
 if(e.target.closest('.av-todo')){var v=vistos();avisos().forEach(function(x){if(!v[x.k])v[x.k]='leido'});vistosGuardar(v);pintarAvisos();return}
 var it=e.target.closest('[data-k]');if(!it)return;var k=it.dataset.k;
 if(e.target.closest('.av-x')){marcar(k,'fuera');return}
 var x=avisos().filter(function(y){return y.k===k})[0];if(!x)return;
 var v=vistos();if(!v[k])marcar(k,'leido');irAviso(x)});
try{pintarAvisos()}catch(e){}
var PROP=RU.propuestas||[],FERR='',HECHA=null,HT=null,CORR=null;
function todasProp(){var L=window.RumboFichasGmail?window.RumboFichasGmail.lista():[];return PROP.concat(L)}
window.rumboPintarFichas=function(){pintarFichas();pintarAvisos()};
function aNumero(t){t=String(t||'').replace(/[^\d.,]/g,'');if(t.indexOf(',')>=0)t=t.replace(/\./g,'').replace(',','.');else if(!/^\d+\.\d{1,2}$/.test(t))t=t.replace(/\./g,'');
 var n=parseFloat(t);return n>0&&n<1e9?Math.round(n*100)/100:null}
function corregir(id){CORR=id;FERR='';pintarFichas();var c=G('ficha-monto');if(c){c.focus();c.select()}}
function guardarMonto(f){var n=aNumero(G('ficha-monto').value);if(n==null){FERR=t('Revisá el monto: tiene que ser un número mayor que cero.');pintarFichas();return}responder(f.id,'si',n)}
function traerFichas(){api('/api/rumbo/propuestas').then(function(d){if(d.ok&&d.propuestas){PROP=d.propuestas;pintarFichas();pintarAvisos()}}).catch(function(){})}
function mandar(id,v,ok,monto){
 if(/^gm-/.test(id)&&window.RumboFichasGmail){window.RumboFichasGmail.responder(id,v,monto);CORR=null;ok&&ok();pintarFichas();pintarAvisos();return}
 var cuerpo={id:id,respuesta:v};if(monto!=null)cuerpo.monto=monto;
 api('/api/rumbo/propuestas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cuerpo)}).then(function(d){
  if(d.ok&&d.propuestas){PROP=d.propuestas;CORR=null;ok&&ok();pintarFichas();pintarAvisos();return}
  if(d._st===409){CORR=null;traerFichas();return}
  FERR=d._st===403?t('Recargá la app y probá de nuevo.'):d._st===400&&d.error?d.error:t('No pude guardarlo. Probá de nuevo en un rato.');pintarFichas()
 }).catch(function(){FERR=t('No pude guardarlo. Probá de nuevo en un rato.');pintarFichas()})}
function responder(id,v,monto){FERR='';mandar(id,v,function(){HECHA={id:id,v:v};clearTimeout(HT);HT=setTimeout(function(){HECHA=null;pintarFichas()},8000)},monto)}
function deshacer(){var h=HECHA;if(!h)return;HECHA=null;clearTimeout(HT);FERR='';mandar(h.id,'nada')}
function linkMail(f){var h=f.origen&&f.origen.hilo;return h&&/^[0-9a-f]{12,20}$/.test(h)?'https://mail.google.com/mail/#all/'+h:''}
function deslizable(el,f){var x0=0,y0=0,dx=0,on=false,id=null,sello=el.querySelector('[data-sello]');
 function tope(){return Math.max(110,el.offsetWidth*0.4)}
 function pintar(){el.style.transform=dx?'translateX('+dx+'px) rotate('+(dx/28)+'deg)':'';var p=Math.min(1,Math.abs(dx)/tope());
  sello.textContent=dx>0?t('Sí, actualizalo'):t('No es así');sello.style.opacity=on?p:0;sello.style.background=dx>0?'var(--go)':'var(--bad)';
  sello.style.left=dx>0?'14px':'auto';sello.style.right=dx>0?'auto':'14px'}
 function soltar(ok){on=false;id=null;el.style.transition='transform .2s';
  if(ok){var v=dx>0?'si':'no';dx=(dx>0?1:-1)*(el.offsetWidth+80);pintar();sello.style.opacity=1;setTimeout(function(){if(v==='si')responder(f.id,v);else corregir(f.id)},180)}else{dx=0;pintar()}}
 el.addEventListener('pointerdown',function(e){if(e.target.closest('button,a')||(e.pointerType==='mouse'&&e.button))return;x0=e.clientX;y0=e.clientY;dx=0;on=false;id=e.pointerId;el.style.transition=''});
 el.addEventListener('pointermove',function(e){if(e.pointerId!==id)return;var mx=e.clientX-x0,my=e.clientY-y0;
  if(!on){if(Math.abs(mx)<12||Math.abs(mx)<Math.abs(my)*1.3)return;on=true;try{el.setPointerCapture(id)}catch(_){}}
  dx=mx;pintar()});
 el.addEventListener('pointerup',function(e){if(e.pointerId!==id)return;if(on)soltar(Math.abs(dx)>=tope());else id=null});
 el.addEventListener('pointercancel',function(e){if(e.pointerId===id&&on)soltar(false);id=null})}
function detalleFicha(f){var o=[];
 if(f.vence){var n=enDias(f.vence);o.push(n===0?t('Vence hoy'):n===1?t('Vence mañana'):t('Vence el {0}',ddmmm(f.vence)))}
 if(f.antes&&f.antes_txt){var v=(f.monto-f.antes)/f.antes*100,a=Math.round(Math.abs(v));
  o.push(a?t(o.length?(v>0?'un {0}% más que {1}':'un {0}% menos que {1}'):(v>0?'Un {0}% más que {1}':'Un {0}% menos que {1}'),a,f.antes_txt):t(o.length?'igual que {0}':'Igual que {0}',f.antes_txt))}
 return o.join(' · ')}
function pintarFichas(){var TP=todasProp(),caja=G('fichas'),q=TP.filter(function(f){return !f.respuesta}),f=q[0];
 if(!caja){if((!f&&!HECHA)||!G('pn'))return;caja=document.createElement('div');caja.id='fichas';G('pn').insertAdjacentElement('afterend',caja)}
 var BOT='font:inherit;font-size:15px;padding:11px 4px;border-radius:12px;border:1px solid rgba(0,0,0,.18);cursor:pointer;',h='';
 if(HECHA)h+='<div class="blanca" style="margin:14px 0 4px;display:flex;align-items:center;gap:10px;padding-top:10px;padding-bottom:10px"><span style="flex:1;font-size:14.5px">'+(HECHA.v==='si'?t('Listo, actualizado.'):t('Listo, descartado.'))+'</span>'+
  '<button type="button" data-ficha="deshacer" style="'+BOT+'padding:8px 14px;'+estiloPago(false)+'">'+t('Deshacer')+'</button></div>';
 if(f){var d=detalleFicha(f),hechas=TP.length-q.length,atras=Math.min(2,q.length-1),lk=linkMail(f),fu=f.fuente?esc(f.fuente+(f.fecha_fuente?', '+ddmmm(f.fecha_fuente):'')):'',i;
  h+='<div style="position:relative;margin:14px 0 '+(4+7*atras)+'px">';
  for(i=atras;i>=1;i--)h+='<div class="blanca" aria-hidden="true" style="position:absolute;margin:0;left:'+(9*i)+'px;right:'+(9*i)+'px;top:'+(7*i)+'px;bottom:'+(-7*i)+'px;opacity:'+(1-0.3*i)+'"></div>';
  h+='<div class="blanca" id="ficha-top" style="position:relative;margin:0;touch-action:pan-y;user-select:none;-webkit-user-select:none">'+
   '<span data-sello style="position:absolute;top:12px;opacity:0;color:#fff;font-size:13px;font-weight:700;padding:4px 10px;border-radius:99px;pointer-events:none"></span>'+
   '<span class="et">'+t('Para confirmar')+(TP.length>1?t(' · {0} de {1}',hechas+1,TP.length):'')+'</span>'+
   '<div class="lista"><div class="it" style="border-top:0"><div class="ic">'+esc(f.icono||'🔔')+'</div><div class="tx"><b>'+esc(f.titulo)+'</b>'+(d?'<span>'+esc(d)+'</span>':'')+'</div><div class="mt">'+plata(f.monto,f.moneda)+'</div></div></div>'+
   (fu?'<p class="nota" style="margin:0 0 10px">'+(lk?'<a href="'+lk+'" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">'+fu+' ›</a>':fu)+'</p>':'')+
   (CORR===f.id?
    '<label for="ficha-monto" style="display:block;font-size:13px;color:var(--ink2);margin:0 0 6px">'+t('¿Cuál es el monto correcto?')+'</label>'+
    '<input id="ficha-monto" type="text" inputmode="decimal" autocomplete="off" value="'+esc(cant(f.monto))+'" style="width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:11px 10px;border:1px solid rgba(0,0,0,.18);border-radius:12px;background:#fff;color:inherit;margin-bottom:10px;user-select:text;-webkit-user-select:text">'+
    '<div style="display:flex;gap:8px"><button type="button" data-ficha="guardar" style="flex:1;'+BOT+estiloPago(true)+'">'+t('Guardar el monto')+'</button>'+
    '<button type="button" data-ficha="descartar" style="flex:1;'+BOT+estiloPago(false)+'">'+t('Descartarla')+'</button></div>'+
    '<button type="button" data-ficha="volver" style="all:unset;display:block;width:100%;text-align:center;padding:12px 0 2px;font-size:14px;color:var(--ink2);cursor:pointer">'+t('Volver')+'</button>'
   :'<div style="display:flex;gap:8px"><button type="button" data-ficha="si" style="flex:1;'+BOT+estiloPago(true)+'">'+t('Sí, actualizalo')+'</button>'+
    '<button type="button" data-ficha="no" style="flex:1;'+BOT+estiloPago(false)+'">'+t('No es así')+'</button></div>'+
    (window.matchMedia&&matchMedia('(pointer:coarse)').matches?'<p class="nota" style="margin:10px 0 0;text-align:center">'+t('También podés deslizarla: derecha acepta, izquierda es «No es así».')+'</p>':''))+
   (FERR?'<p class="nota" style="color:var(--bad);margin:10px 0 0">'+esc(FERR)+'</p>':'')+'</div></div>'}
 caja.innerHTML=h;if(f&&CORR!==f.id)deslizable(G('ficha-top'),f);
 caja.onclick=function(e){var b=e.target.closest('[data-ficha]'),a=b&&b.dataset.ficha;if(!b)return;
  if(a==='deshacer')deshacer();else if(!f)return;
  else if(a==='si')responder(f.id,'si');else if(a==='no')corregir(f.id);
  else if(a==='guardar')guardarMonto(f);else if(a==='descartar')responder(f.id,'no');
  else if(a==='volver'){CORR=null;FERR='';pintarFichas()}};
 var cm=G('ficha-monto');if(cm)cm.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();guardarMonto(f)}}}
pintarFichas();traerFichas();
G('camp').addEventListener('click',function(){refrescar(pintarListas)});
document.querySelector('.acciones button[data-h="foto"]').addEventListener('click',function(){refrescar(pintarListas)});
pintarListas();refrescar(pintarListas);
})();
if(RU)(function(){
var G=function(x){return document.getElementById(x)},V=G('v-coach'),H=G('c-hist'),IN=G('c-in'),GO=G('c-go'),PR=G('c-preg');
if(!V||!H||!IN||!GO||!PR)return;
var ESPERAS=['Buscando en tus números','Leyendo tus resúmenes','Revisando los comprobantes','Haciendo las cuentas',
 'Consultando a Warren','Releyendo a Munger','Afinando la respuesta',
 'Entendiendo a Benjamin','Pensando con Napoleon Hill','Preguntando en Babilonia','Pidiendo consejo a Arkad',
 'Escuchando a Carnegie','Tomando nota de Fisher','Dando vuelta la pregunta, como Charlie'].map(function(x){return t(x)}),relojEsp=null,
 ESPERA=t('Buscando en tus números…'),VACIO=t('Tus conversaciones van a aparecer acá. Probá con una de las de arriba.'),
 NOTA=t('Contesto con los datos de tus tarjetas, tus cuentas y tu planilla. Tus conversaciones quedan guardadas acá.'),
 SIN_RED=t('No pude conectarme. Probá de nuevo.'),CAIDO=t('Ahora no puedo contestar. Probá en un rato.'),ocupado=false,
 CAMPO=window.CAMPO_COACH||t('Che, coach, ¿puedo…?'),HILOS=[],ACT=null,fino=!!(window.matchMedia&&window.matchMedia('(hover:hover)').matches);
var ej=V.querySelector('.ej');if(ej)ej.remove();
var sub=V.querySelector('header small');if(sub)sub.textContent='Sobre las finanzas del hogar';  
var fil=G('c-fil');if(fil)fil.style.display='none';
IN.placeholder=CAMPO;IN.maxLength=400;
PR.innerHTML='';
[t('¿Cuánto gasto de nafta?'),t('¿Qué tarjetas vencen?'),t('¿En qué gastamos más?')].forEach(function(q){
 var s=document.createElement('span');s.textContent=q;s.addEventListener('click',function(){window.preguntar(q)});PR.appendChild(s)});
var pas='background:rgba(255,255,255,.82);color:#3A3F4E;border-radius:12px;padding:8px 12px;margin:10px 0';
H.innerHTML='<p class="nota" id="c-nota" style="'+pas+'"></p><p class="nota" id="c-vacio" style="'+pas+'"></p>';
G('c-nota').textContent=NOTA;G('c-vacio').textContent=VACIO;
var st=document.createElement('style');st.textContent=
 '#cc{position:fixed;left:0;right:0;top:0;height:100%;z-index:90;display:none;justify-content:center;background:rgba(20,22,35,.45)}'+
 '#cc.on{display:flex}'+
 '#cc .caja{display:flex;flex-direction:column;width:min(480px,100%);height:100%;background:var(--bg,#F3EFE6)}'+
 '#cc header{display:flex;align-items:center;gap:6px;padding:calc(8px + env(safe-area-inset-top)) 10px 8px;border-bottom:1px solid var(--linea,#ddd)}'+
 '#cc header button{flex:0 0 auto;border:0;background:none;font:600 16px system-ui;color:var(--azul,#2A5C8A);padding:10px 8px;cursor:pointer}'+
 '#cc header b{flex:1;min-width:0;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink,#1B1F2E)}'+
 '#cc .msgs{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}'+
 '#cc .ccb{max-width:86%;padding:10px 13px;border-radius:18px;font-size:15px;line-height:1.4;white-space:pre-line;overflow-wrap:anywhere}'+
 '#cc .ccyo{align-self:flex-end;background:var(--azul,#2A5C8A);color:#fff;border-bottom-right-radius:6px}'+
 '#cc .ccco{align-self:flex-start;background:#fff;color:#1B1F2E;border:1px solid var(--linea,#ddd);border-bottom-left-radius:6px}'+
 '#cc .ccesp i{font-style:normal;animation:cc-punto 1.2s infinite both}#cc .ccesp i:nth-child(2){animation-delay:.2s}#cc .ccesp i:nth-child(3){animation-delay:.4s}'+
 '#cc .ccesp span{transition:opacity .25s}#cc .ccesp.cambia span{opacity:0}'+
 '@keyframes cc-punto{0%,20%{opacity:.15}50%{opacity:1}100%{opacity:.15}}'+
 '@media (prefers-reduced-motion:reduce){#cc .ccesp i{animation:none}}'+
 '#cc .ccco small{display:block;margin-top:6px;font-size:11.5px;color:var(--ink3,#777)}'+
 '#cc .pie{display:flex;gap:8px;margin:0;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--linea,#ddd)}'+
 '#cc .pie input{flex:1;min-width:0;padding:12px 14px;border-radius:22px;border:1px solid var(--linea,#ddd);font-size:16px;background:#fff;color:#1B1F2E}'+
 '#cc .pie button{flex:0 0 44px;height:44px;border-radius:50%;border:0;color:#fff;font-size:20px;cursor:pointer}'+
 '#cc .pie button:disabled{opacity:.5}'+
 '.oculto #cc .ccco{filter:blur(9px);user-select:none}'+
 '[data-tema="oscuro"] #cc .ccco,[data-tema="oscuro"] #cc .pie input{background:#1B1F2E;color:var(--ink,#eee)}';
document.head.appendChild(st);
var CC=document.createElement('div');CC.id='cc';CC.setAttribute('role','dialog');CC.setAttribute('aria-label',t('Conversación con el coach'));
CC.innerHTML='<div class="caja"><header><button type="button" id="cc-v">‹ '+t('Volver')+'</button><img id="cc-cara" alt=""><b id="cc-t"></b></header>'+
 '<div class="msgs" id="cc-m" aria-live="polite"></div>'+
 '<form class="pie" id="cc-f"><input id="cc-in" type="text" maxlength="400" autocomplete="off" enterkeyhint="send" placeholder="'+t('Escribí un mensaje…')+'">'+
 '<button id="cc-go" aria-label="'+t('Enviar')+'">↑</button></form></div>';
document.body.appendChild(CC);
var M=G('cc-m'),T=G('cc-t'),CI=G('cc-in'),CGO=G('cc-go');
CGO.style.background=getComputedStyle(GO).backgroundColor||'#D8452B';
var COACHES=[{k:'bill',n:'Bill',a:t('el sereno'),d:t('Tranquilo. Primero cuida lo que tenés.')},
 {k:'rob',n:'Rob',a:t('el cercano'),d:t('Te explica todo simple, un paso por vez.')},
 {k:'juno',n:'Juno',a:t('la entrenadora'),d:t('Pone a prueba tus ideas con datos.')},
 {k:'zoe',n:'Zoe',a:t('la optimista'),d:t('Te empuja hacia tus metas, siempre con freno.')},
 {k:'sam',n:'Sam',a:t('el analista'),d:t('Te muestra el dato que más dice y vos decidís.')}],CO=null;
function coachDe(k){for(var i=0;i<COACHES.length;i++)if(COACHES[i].k===k)return COACHES[i];return null}
try{CO=coachDe(localStorage.getItem('rumbo-coach'))}catch(e){}
if(!CO){CO=COACHES[Math.floor(Math.random()*COACHES.length)];try{localStorage.setItem('rumbo-coach',CO.k)}catch(e){}}
window.coachCabeceras=function(){[].forEach.call(document.querySelectorAll('[data-coach-mes]'),function(el){
 var mes=el.getAttribute('data-coach-mes'),img=el.querySelector('img.co-mini');
 if(!img){img=document.createElement('img');img.className='co-mini';img.alt='';img.draggable=false;
  img.style.cssText='width:26px;height:26px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:8px;border:1.5px solid rgba(255,255,255,.8);flex:none'}
 img.src='coaches/'+CO.k+'.jpg';
 var tx=document.createElement('span');tx.textContent=mes?t('Tu coach {0} · {1}',CO.n,mes):t('Tu coach {0}',CO.n);
 el.textContent='';el.style.display='inline-flex';el.style.alignItems='center';el.appendChild(img);el.appendChild(tx)})};
window.coachElegido=function(){return {k:CO.k,n:CO.n,foto:'coaches/'+CO.k+'.jpg'}};
window.coachCabeceras();
function avisarCoach(){var ya=null;try{ya=localStorage.getItem('rumbo-coach-avisado')}catch(e){}if(ya===CO.k)return;var k=CO.k;
 fetch('/api/rumbo/coach-elegido',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({coach:k})})
  .then(function(r){if(r.ok)try{localStorage.setItem('rumbo-coach-avisado',k)}catch(e){}}).catch(function(){})}
avisarCoach();
var st2=document.createElement('style');st2.textContent=
 '[hidden]{display:none!important}'+
 '#v-coach header small{display:block}#co-fila{display:flex;align-items:center;gap:10px;margin-top:4px}'+
 '#co-fila h1{margin:0;white-space:nowrap;font-size:clamp(22px,7.2vw,30px);line-height:1}'+
 '#co-cara{flex:0 0 58px;width:58px;height:58px;border-radius:50%;object-fit:cover;'+
  'border:2px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.25);cursor:pointer;-webkit-touch-callout:none;'+
  '-webkit-user-select:none;user-select:none;touch-action:manipulation}'+
 '#co-cara.pulso{animation:co-pulso .6s}@keyframes co-pulso{50%{transform:scale(1.12)}}'+
 '@media (prefers-reduced-motion:reduce){#co-cara.pulso{animation:none}}'+
 '#co-hoja{position:fixed;inset:0;z-index:95;display:none;align-items:flex-end;justify-content:center;background:rgba(20,22,35,.5)}'+
 '#co-hoja.on{display:flex}'+
 '#co-hoja.on{animation:co-velo .8s ease}#co-hoja.on .caja{animation:co-sube 1.1s cubic-bezier(.22,1,.36,1)}'+
 '@keyframes co-velo{from{background:rgba(20,22,35,0)}}@keyframes co-sube{from{transform:translateY(100%)}}'+
 '@media (prefers-reduced-motion:reduce){#co-hoja.on,#co-hoja.on .caja{animation:none}}'+
 '#co-hoja .caja{width:min(480px,100%);background:var(--bg,#F3EFE6);border-radius:22px 22px 0 0;'+
  'padding:18px 16px calc(18px + env(safe-area-inset-bottom));max-height:85%;overflow-y:auto}'+
 '#co-hoja h3{margin:0 0 4px;font-size:18px;color:var(--ink,#1B1F2E)}'+
 '#co-hoja .sub{margin:0 0 12px;font-size:13.5px;color:var(--ink3,#777)}'+
 '#co-hoja button.co{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:1px solid var(--linea,#ddd);'+
  'background:#fff;border-radius:16px;padding:10px 12px;margin:0 0 8px;cursor:pointer;font:inherit;color:#1B1F2E}'+
 '#co-hoja button.co.on{border-color:#D9452B;box-shadow:0 0 0 2px rgba(217,69,43,.25)}'+
 '#co-hoja button.co img{width:52px;height:52px;border-radius:50%;object-fit:cover;flex:0 0 52px}'+
 '#co-hoja button.co b{display:block;font-size:15.5px}#co-hoja button.co span{display:block;font-size:13.5px;color:#555}'+
 '#co-hoja button.co i{margin-left:auto;font-style:normal;color:#D9452B;font-weight:700}'+
 '[data-tema="oscuro"] #co-hoja button.co{background:#1B1F2E;color:var(--ink,#eee)}[data-tema="oscuro"] #co-hoja button.co span{color:#aaa}'+
 '#cc header img{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:0 0 30px}'+
 '#co-tip{position:relative;display:inline-flex;align-items:center;gap:8px;margin:12px 0 0 6px;padding:9px 9px 9px 13px;'+
  'background:#fff;color:#1B1F2E;border-radius:14px;font-size:13.5px;font-weight:600;text-shadow:none;'+
  'box-shadow:0 6px 18px rgba(0,0,0,.28);animation:co-tip-in .5s ease-out both,co-tip-late 2.4s ease-in-out .6s infinite}'+
 '#co-tip::before{content:"";position:absolute;top:-7px;left:22px;border:8px solid transparent;border-top:0;border-bottom-color:#fff}'+
 '#co-tip button{border:0;background:rgba(0,0,0,.08);width:24px;height:24px;border-radius:50%;cursor:pointer;font-size:15px;line-height:24px;color:#1B1F2E;padding:0}'+
 '@keyframes co-tip-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}'+
 '@keyframes co-tip-late{0%,100%{transform:none}50%{transform:translateY(-3px)}}'+
 '@media (prefers-reduced-motion:reduce){#co-tip{animation:none}}'+
 '#c-nota .co-escudo{flex:0 0 22px;width:22px;height:22px;fill:rgba(59,122,75,.12);stroke:#3B7A4B;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}'+
 '#c-nota b{color:#1B1F2E}#c-nota i{font-style:normal}'+
 '#cc .ccfila{display:flex;align-items:flex-end;gap:8px;align-self:flex-start;max-width:92%}'+
 '#cc .ccfila>img{width:34px;height:34px;flex:0 0 34px;border-radius:50%;object-fit:cover;box-shadow:0 2px 6px rgba(0,0,0,.2)}'+
 '#cc .ccfila .ccb{max-width:100%}';
document.head.appendChild(st2);
var CARA=document.createElement('img');CARA.id='co-cara';CARA.alt='';CARA.draggable=false;CARA.tabIndex=0;CARA.setAttribute('role','button');
(function(){var hd=V.querySelector('header'),h1=hd.querySelector('h1'),fila=document.createElement('div');fila.id='co-fila';
 hd.insertBefore(fila,h1);fila.appendChild(CARA);fila.appendChild(h1)})();
var HO=document.createElement('div');HO.id='co-hoja';HO.setAttribute('role','dialog');HO.setAttribute('aria-label',t('Elegí tu coach'));
HO.innerHTML='<div class="caja"><h3>'+t('Elegí tu coach')+'</h3><p class="sub">'+t('Cambia cómo te habla. Tus números son los mismos.')+'</p><div id="co-lista"></div></div>';
document.body.appendChild(HO);
function pintarCoach(){CARA.src='coaches/'+CO.k+'.jpg';
 var h1=V.querySelector('header h1');if(h1)h1.textContent='Coach '+CO.n;
 var idi=window.IDIOMA||'es';IN.placeholder=(window.SALUDO||'Che')+', '+CO.n+(idi==='en'?', can I…?':idi==='pt'?', posso…?':', ¿puedo…?');
 CARA.setAttribute('aria-label',t('Tu coach es {0}. Mantené apretada la cara para cambiarlo.',CO.n));
 var n=G('c-nota');if(n&&!n.querySelector('.co-escudo')){n.style.display='flex';n.style.gap='10px';n.style.alignItems='flex-start';
  n.innerHTML='<svg class="co-escudo" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>'+
   '<path d="M9 12l2 2 4-4"/></svg><span><b></b> <i></i></span>';
  n.querySelector('b').textContent=t('Tus datos son tuyos.');
  n.querySelector('i').textContent=t('Lo que conectás (tarjetas, cuentas, planilla) queda en tu app: Rumbo Coach no lo guarda en sus servidores ni puede verlo. Si borrás la app, se borra la copia de Rumbo Coach; tus archivos originales no se tocan. Tus conversaciones también quedan acá, en privado.')}
 var cc=G('cc-cara');if(cc)cc.src=CARA.src;
 window.coachCabeceras();avisarCoach()}
(function(){var s=document.createElement('script');s.src='coach-elegir.js?v='+Date.now();document.head.appendChild(s)})();
function abrirHoja(){cerrarTip();
 if(window.RumboElegirCoach){window.RumboElegirCoach(COACHES,CO,function(c){CO=c;try{localStorage.setItem('rumbo-coach',c.k)}catch(e){}pintarCoach();
  if(ACT)pintarChat(ACT)});return}
 var L=G('co-lista');L.innerHTML='';
 COACHES.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='co'+(c===CO?' on':'');
  b.innerHTML='<img alt=""><div><b></b><span></span></div>'+(c===CO?'<i>✓</i>':'');
  b.querySelector('img').src='coaches/'+c.k+'.jpg';b.querySelector('b').textContent=c.n+', '+c.a;b.querySelector('span').textContent=c.d;
  b.addEventListener('click',function(){CO=c;try{localStorage.setItem('rumbo-coach',c.k)}catch(e){}pintarCoach();HO.classList.remove('on')});
  L.appendChild(b)});
 HO.classList.add('on')}
HO.addEventListener('click',function(e){if(e.target===HO)HO.classList.remove('on')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')HO.classList.remove('on')});
var apr=null,largo=false;function soltar(){clearTimeout(apr);apr=null}
CARA.addEventListener('pointerdown',function(){largo=false;soltar();apr=setTimeout(function(){largo=true;abrirHoja()},450)});
['pointerup','pointerleave','pointercancel'].forEach(function(ev){CARA.addEventListener(ev,soltar)});
CARA.addEventListener('contextmenu',function(e){e.preventDefault()});
CARA.addEventListener('click',function(){if(largo)return;CARA.classList.remove('pulso');void CARA.offsetWidth;CARA.classList.add('pulso')});
CARA.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();abrirHoja()}});
pintarCoach();window.pintarCoachElegido=pintarCoach;    
var TIP='rumbo-coach-tip-visto';
function cerrarTip(){var x=G('co-tip');if(x)x.remove();try{localStorage.setItem(TIP,'1')}catch(e){}}
(function(){var visto=true;try{visto=localStorage.getItem(TIP)==='1'}catch(e){}if(visto)return;
 var tip=document.createElement('div');tip.id='co-tip';tip.setAttribute('role','note');
 tip.innerHTML='<span></span><button type="button">×</button>';
 tip.querySelector('span').textContent=t('Mantené apretada mi cara para elegir otro coach.');
 tip.querySelector('button').setAttribute('aria-label',t('Cerrar'));
 tip.querySelector('button').addEventListener('click',cerrarTip);
 G('co-fila').insertAdjacentElement('afterend',tip)})();
function bloquear(si){ocupado=si;IN.disabled=si;GO.disabled=si;CGO.disabled=si;PR.style.opacity=si?'.5':''}
function burbuja(m){var b=document.createElement('div');b.className='ccb '+(m.q==='yo'?'ccyo':'ccco');
 var donde=M;if(m.q!=='yo'){donde=document.createElement('div');donde.className='ccfila';
  var fo=document.createElement('img');fo.alt='';fo.src='coaches/'+CO.k+'.jpg';donde.appendChild(fo);M.appendChild(donde)}
 if(m.esp){b.classList.add('ccesp');b.setAttribute('aria-label',ESPERA);
  var tx=document.createElement('span');tx.textContent=ESPERAS[m.esp.n%ESPERAS.length];b.appendChild(tx);
  for(var k=0;k<3;k++){var pt=document.createElement('i');pt.textContent='.';b.appendChild(pt)}
  donde.appendChild(b);return}
 b.textContent=m.t;
 if(m.f&&m.f.length){var s=document.createElement('small');s.textContent=t('Fuente: {0}',m.f.join(' · '));b.appendChild(s)}
 donde.appendChild(b)}
function rotarEspera(m){clearInterval(relojEsp);relojEsp=setInterval(function(){
  if(!m.esp){clearInterval(relojEsp);return}
  m.esp.n++;var b=M.querySelector('.ccesp');if(!b)return;
  b.classList.add('cambia');setTimeout(function(){var tx=b.querySelector('span');
   if(tx&&m.esp)tx.textContent=ESPERAS[m.esp.n%ESPERAS.length];b.classList.remove('cambia')},250)},2400)}
function pintarChat(h){T.textContent=h.titulo;M.innerHTML='';h.msgs.forEach(burbuja);M.scrollTop=M.scrollHeight}
function pintarLista(){
 H.querySelectorAll('.cq').forEach(function(x){x.remove()});
 var v=G('c-vacio');if(HILOS.length&&v)v.remove();
 HILOS.slice().reverse().forEach(function(h){
  var d=document.createElement('div');d.className='cq';d.style.cursor='pointer';d.setAttribute('role','button');d.tabIndex=0;
  d.innerHTML='<div class="q0"><u>N</u></div><p style="white-space:pre-line"></p><small></small>';
  d.querySelector('.q0').appendChild(document.createTextNode(h.titulo));
  var t=ESPERA;for(var i=h.msgs.length-1;i>=0;i--)if(h.msgs[i].q==='co'){t=h.msgs[i].t;break}
  d.querySelector('p').textContent=t.length>160?t.slice(0,157)+'…':t;
  d.querySelector('small').textContent=window.t('Seguir la conversación ›');
  d.addEventListener('click',function(){abrir(h)});
  d.addEventListener('keydown',function(e){if(e.key==='Enter')abrir(h)});
  H.appendChild(d)})}
function ajustar(){var vv=window.visualViewport;if(!vv||!CC.classList.contains('on'))return;
 CC.style.top=vv.offsetTop+'px';CC.style.height=vv.height+'px';M.scrollTop=M.scrollHeight}
if(window.visualViewport){window.visualViewport.addEventListener('resize',ajustar);window.visualViewport.addEventListener('scroll',ajustar)}
function abrir(h){ACT=h;pintarChat(h);CC.classList.add('on');document.body.style.overflow='hidden';ajustar();if(fino)CI.focus()}
function cerrar(){CC.classList.remove('on');CC.style.top='';CC.style.height='';document.body.style.overflow='';ACT=null;pintarLista()}
function nuevoId(){var a=new Uint8Array(8);
 if(window.crypto&&window.crypto.getRandomValues)window.crypto.getRandomValues(a);else for(var i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*256);
 return Array.prototype.map.call(a,function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
function enviar(h,q){q=(q||'').trim();if(!q||ocupado)return;
 var m={q:'co',t:ESPERA,f:[],esp:{n:0}};h.msgs.push({q:'yo',t:q},m);rotarEspera(m);
 if(ACT===h)pintarChat(h);bloquear(true);
 fetch('/api/rumbo/coach',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({pregunta:q,hilo:h.id,coach:CO.k,idioma:window.IDIOMA||'es'})})
  .then(function(r){return r.json().catch(function(){return {}}).then(function(j){j=j||{};j._st=r.status;return j})})
  .then(function(j){m.t=j._st>=500?CAIDO:(j.texto||j.error||CAIDO);m.f=j.ok&&j.fuentes||[];
   if(j.forecast_cambio&&window.esperarForecast)window.esperarForecast()})
  .catch(function(){m.t=SIN_RED})
  .then(function(){m.esp=null;clearInterval(relojEsp);bloquear(false);if(ACT===h){pintarChat(h);if(fino)CI.focus()}else pintarLista()})}
G('cc-v').addEventListener('click',cerrar);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&CC.classList.contains('on'))cerrar()});
G('cc-f').addEventListener('submit',function(e){e.preventDefault();if(!ACT||ocupado)return;var q=CI.value;CI.value='';enviar(ACT,q)});
fetch('/api/rumbo/coach',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
 if(!j||!j.ok||!Array.isArray(j.conversaciones))return;
 var ya={};HILOS.forEach(function(h){ya[h.id]=1});
 var viejas=j.conversaciones.filter(function(c){return c&&c.id&&!ya[c.id]&&Array.isArray(c.msgs)}).map(function(c){
  return {id:String(c.id),titulo:String(c.titulo||''),msgs:c.msgs.map(function(m){
   return {q:m.q==='yo'?'yo':'co',t:String(m.t||''),f:Array.isArray(m.f)?m.f.map(String):[]}})}});
 HILOS=viejas.concat(HILOS);if(!ACT)pintarLista()}).catch(function(){});
window.preguntar=function(q){q=(q||'').trim();if(!q||ocupado)return;
 var h={id:nuevoId(),titulo:q,msgs:[]};HILOS.push(h);IN.value='';IN.blur();abrir(h);enviar(h,q)};
})();
(function(){var F=window.RUMBO&&RUMBO.fuentes,C=F&&F.caidas||[];if(!C.length)return;
 var M=[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return tr.mes(i).slice(0,3)});
 function cuando(iso){if(!iso)return '';var s=+iso.slice(8,10)+' '+M[+iso.slice(5,7)-1];return iso.length>10?s+', '+iso.slice(11,16):s}
 function y(xs){return xs.length<2?xs[0]||'':xs.slice(0,-1).join(', ')+t(' y ')+xs[xs.length-1]}
 function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 var st=document.createElement('style');
 st.textContent='.aviso-con{display:flex;align-items:center;gap:10px;margin:0 0 14px;padding:10px 12px;border-radius:14px;'+
  'background:color-mix(in srgb,var(--bg) 84%,#C9801A);border:1px solid #C9801A;box-shadow:0 4px 14px rgba(0,0,0,.18);color:var(--ink)}'+
  '.aviso-con p{margin:0;font-size:14px;line-height:1.35;flex:1}.aviso-con .refr{flex:none}.aviso-con .refr-t{display:block;font-size:12px;color:var(--ink3)}';
 document.head.appendChild(st);
 var porP={};C.forEach(function(c){(c.pantallas||[]).forEach(function(p){(porP[p]=porP[p]||[]).push(c)})});
 Object.keys(porP).forEach(function(id){var v=document.getElementById(id);if(!v)return;
  var cs=porP[id],fr=[];
  var ctas=cs.filter(function(c){return c.cuenta});
  if(ctas.length){var d=ctas.map(function(c){return c.desde||''}).sort()[0];
   fr.push(t('No pudimos conectar con {0}.',y(ctas.map(function(c){return c.nombre})))+(d?t(' Lo que ves es del {0}.',cuando(d)):''))}
  cs.filter(function(c){return !c.cuenta}).forEach(function(c){
   fr.push(t('No pudimos {0}. ',t(c.nombre))+(c.plan?t(c.plan):(c.desde?t('Lo que ves es del {0}.',cuando(c.desde)):'')))});
  var a=document.createElement('div');a.className='aviso-con';a.setAttribute('role','status');
  a.innerHTML='<div style="flex:1"><p>'+fr.map(esc).join(' ')+'</p><span class="refr-t"></span></div>'+
   '<button class="refr" aria-label="'+t('Probar de nuevo')+'">↻</button>';
  var h=v.querySelector('header');if(h)h.insertAdjacentElement('afterend',a);else v.insertBefore(a,v.firstChild)})})();
