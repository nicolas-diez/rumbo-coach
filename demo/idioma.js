 
(function(){
var TR={en:{},pt:{}};
window.trSumar=function(d){['en','pt'].forEach(function(i){var o=d&&d[i]||{};for(var k in o)if(o[k])TR[i][k]=o[k]})};
var M_ES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var M={es:M_ES,en:['January','February','March','April','May','June','July','August','September','October','November','December'],
       pt:['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro']};
var D_ES=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
var D={es:['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],
       en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
       pt:['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado']};
var SAL={'Buen día':{en:'Good morning',pt:'Bom dia'},'Buenas tardes':{en:'Good afternoon',pt:'Boa tarde'},'Buenas noches':{en:'Good evening',pt:'Boa noite'}};
var L='([A-Za-zÁÉÍÓÚáéíóúñ]+)';
function mes(x,i){var k=M_ES.indexOf(String(x).toLowerCase());return k<0?null:M[i][k]}
function dia(x,i){var k=D_ES.indexOf(String(x).toLowerCase());return k<0?null:D[i][k]}
var PATRONES=[
 [/^(Buen día|Buenas tardes|Buenas noches), (.+)$/,function(m,i){return SAL[m[1]][i]+', '+m[2]}],
 [new RegExp('^'+L+' (\\d+) de '+L+' · cierre de '+L+'$'),function(m,i){var d=dia(m[1],i),a=mes(m[3],i),b=mes(m[4],i);if(!d||!a||!b)return null;
   return i==='en'?d+', '+a+' '+m[2]+' · '+b+' close':d+', '+m[2]+' de '+a+' · fechamento de '+b}],
 [new RegExp('^Cierre de '+L+'$'),function(m,i){var a=mes(m[1],i);return a?(i==='en'?a+' close':'Fechamento de '+a):null}],
 [new RegExp('^Del 1 de enero al (\\d+) de '+L+' · en dólares$'),function(m,i){var a=mes(m[2],i);if(!a)return null;
   return i==='en'?'January 1 to '+a+' '+m[1]+' · in dollars':'De 1º de janeiro a '+m[1]+' de '+a+' · em dólares'}]
];
window.trPatron=function(re,fn){PATRONES.push([re,fn])};
function patron(es,i){for(var k=0;k<PATRONES.length;k++){var m=PATRONES[k][0].exec(es);if(m){var r=PATRONES[k][1](m,i);if(r)return r}}return null}
var FALTAN={};
function lengua(){return window.IDIOMA||'es'}
function t(es){var i=lengua(),s=es;
 if(i!=='es'&&TR[i]){s=TR[i][es]||patron(es,i);if(!s){s=es;FALTAN[es]=1}}
 for(var k=1;k<arguments.length;k++)s=s.split('{'+(k-1)+'}').join(arguments[k]);
 return s}
window.t=t;
window.tr={lengua:lengua,
 mes:function(i){return M[lengua()][i]},
 dia:function(i){return D[lengua()][i]},
 num:function(n){return String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g,lengua()==='en'?',':'.')},
 dec:function(x,d){var s=Math.abs(x).toFixed(d);return lengua()==='en'?s:s.replace('.',',')}};
window.faltan=function(){return Object.keys(FALTAN)};
window.faltan.limpiar=function(){FALTAN={}};
var LUGARES='.dock button,.vista>header h1,.vista>header small,#tema button,[data-tr]';
var ARIA=[['#yo','Tu perfil'],['#hoja .cruz','Cerrar']];
function nodo(el){  
 if(!el.children.length)return null;
 for(var n=el.lastChild;n;n=n.previousSibling)if(n.nodeType===3&&n.nodeValue.trim())return n;
 return undefined}
function traducir(){
 [].forEach.call(document.querySelectorAll(LUGARES),function(el){
  if(el.closest('#v-coach header')&&el.tagName==='H1')return;  
  var n=nodo(el);if(n===undefined)return;
  var hoy=(n?n.nodeValue:el.textContent).trim();if(!hoy)return;
  if(el._tr!==hoy)el._es=hoy;  
  var sal=t(el._es);el._tr=sal;
  if(sal!==hoy){if(n)n.nodeValue=sal;else el.textContent=sal}});
 ARIA.forEach(function(a){var e=document.querySelector(a[0]);if(e)e.setAttribute('aria-label',t(a[1]))})}
window.traducir=traducir;
})();
