 
(function(){
var G=function(i){return document.getElementById(i)};
var LANDING='../';
var TR={en:{
 'Inicio':'Home','Activos':'Assets','Coach':'Coach','Mes':'Month','Invertir':'Invest',
 'Activos y pasivos':'Assets and liabilities','A lo Padre Rico':'The Rich Dad way',
 'Caja':'Cash','Dónde está cada peso y cada dólar':'Where every peso and every dollar is',
 'Tu mes':'Your month','Mes cerrado':'Closed month','Previsto, todavía no cerró':'Projected, not closed yet','El mes de la liquidación':'The severance month',
 'Preguntá lo que quieras':'Ask anything','Sobre las finanzas del hogar':'About your household finances','Tus datos son tuyos':'Your data is yours',
 'Inversiones':'Investments','Del 1 de enero a hoy · en dólares':'January 1 to today · in dollars',
 'Tus metas':'Your goals','Largo, mediano y corto':'Long, medium and short term',
 'Forecast':'Forecast','Lo que viene':'What’s ahead',
 'Tu perfil':'Your profile','Cerrar':'Close','administra el hogar':'manages the household',
 'Cambiar la foto':'Change photo','Elegir una foto':'Choose a photo','Quitar la foto':'Remove photo','Tu nombre':'Your name',
 'Nombre del hogar (opcional)':'Household name (optional)','Ej.: Casa de los Pérez':'E.g.: The Smiths','Guardar':'Save',
 'Cambiar de perfil':'Switch profile','Tus números':'Your numbers','Tu hogar, con tus datos':'Your household, with your data',
 'Ejemplo: {0}':'Sample: {0}','Una familia inventada, para mostrar la app sin tus números':'A made-up family, to show the app without your numbers',
 'No pude abrir esa imagen. Probá con otra.':'I couldn’t open that image. Try another one.','Listo, guardado en este celular.':'Done, saved on this phone.',
 'Largo, mediano y corto · propuesta del mes':'Long, medium and short term · this month’s proposal',
 'Apariencia':'Appearance','Claro':'Light','Oscuro':'Dark','Automático':'Automatic',
 'Automático sigue el día: claro a la mañana, cálido a la tarde, oscuro a la noche.':'Automatic follows the day: light in the morning, warm in the afternoon, dark at night.',
 'Ahora: noche, oscuro. Cambia solo con la hora.':'Now: night, dark. It changes on its own with the time.',
 'Ahora: tarde, cálido. Cambia solo con la hora.':'Now: afternoon, warm. It changes on its own with the time.',
 'Ahora: día, claro. Cambia solo con la hora.':'Now: day, light. It changes on its own with the time.',
 'Idioma':'Language','Notificaciones':'Notifications','{0} de {1} activadas':'{0} of {1} on',
 'Miembros del hogar':'Household members','Lucía y Martín':'Lucía and Martín',
 'Supuestos':'Assumptions','Dólar de referencia, valor del metro, inflación':'Reference dollar, cost per square meter, inflation',
 'Ayuda':'Help','Preguntas cortas y cómo pensamos Rumbo Coach':'Short questions and how we think about Rumbo Coach',
 '‹ Mi perfil':'‹ My profile',
 'El de tu celular: {0}':'Your phone’s language: {0}',
 'La app entera cambia de idioma. Lo que sale de tus datos, como comercios, rubros y notas de tu planilla, sigue en español.':'The whole app switches language. What comes from your data, like stores, categories and notes in your spreadsheet, stays in Spanish.',
 'Tus metas todavía se leen en español.':'Your goals are still shown in Spanish.',
 'Elegí qué avisos querés recibir.':'Choose which alerts you want to get.',
 'Vencimientos de tarjeta':'Card due dates','Antes de que venza cada tarjeta':'Before each card is due',
 'Fichas para confirmar':'Items to confirm','Cuando leo algo y necesito tu sí':'When I read something and need your OK',
 'Resumen del mes':'Monthly summary','Cuando cierra el mes':'When the month closes',
 'Subas de precios':'Price increases','Cuando sube algo que pagás siempre':'When something you always pay for goes up',
 'Análisis nuevo del coach':'New coach insight','Cuando el coach encuentra algo nuevo en tus números':'When the coach finds something new in your numbers',
 'Invitá a quien comparta los gastos de la casa.':'Invite whoever shares the household expenses.',
 'Todavía no llegan a tu celular: van a llegar con la app de iPhone. Lo que elijas ya queda guardado en este celular.':'They don’t reach your phone yet: they will come with the iPhone app. Your choices are already saved on this phone.',
 'Administra el hogar':'Manages the household','Miembro':'Member',
 'Invitar con un link':'Invite with a link',
 'Todavía no manda nada: falta que cada persona pueda entrar con su usuario.':'It doesn’t send anything yet: each person still needs a way to sign in.',
 'Son los números que uso para hacer las cuentas.':'These are the numbers I use to do the math.',
 'Dólar de referencia':'Reference dollar','Con este valor paso tus pesos a dólares':'I use this rate to turn your pesos into dollars',
 'Valor del metro':'Cost per square meter','Lo que cuesta construir un metro de tu casa':'What it costs to build one square meter of your house',
 'Inflación esperada':'Expected inflation','Cuánto se espera que suban los precios':'How much prices are expected to rise',
 '{0} en el año':'{0} for the year','Sin dato':'No data','Valores de ejemplo.':'Sample values.',
 'Todavía no se cambian desde acá.':'You can’t change them from here yet.',
 'El valor del metro sí se cambia: tocá la ficha «La casa», en Inicio.':'You can change the cost per square meter: tap the “La casa” card on Home.',
 '¿Qué es un activo?':'What is an asset?',
 'Lo que te paga sin que trabajes: un alquiler, intereses, dividendos.':'Something that pays you without you working: rent, interest, dividends.',
 '¿Por qué el sueldo no es un activo?':'Why isn’t a salary an asset?',
 'Porque si dejás de trabajar, se corta. Entra como ingreso y no figura en el balance.':'Because it stops if you stop working. It counts as income and isn’t on the balance sheet.',
 '¿Qué mide «Libertad»?':'What does “Libertad” measure?',
 'Qué parte de tus gastos pagan tus activos. Al 100%, vivís sin depender del sueldo.':'The share of your expenses paid by your assets. At 100%, you live without depending on a salary.',
 '¿De dónde salen los números?':'Where do the numbers come from?',
 'Acá son de ejemplo. En tu versión salen de tus resúmenes, tus tickets y lo que cargues.':'Here they are samples. In your version they come from your statements, your receipts and what you enter.',
 'De tu planilla, los resúmenes de tus tarjetas y el balance de tus inversiones.':'From your spreadsheet, your card statements and your investment balance.',
 'Cómo pensamos Rumbo Coach':'How we think about Rumbo Coach','El método y de dónde sale, en la página de Rumbo Coach':'The method and where it comes from, on the Rumbo Coach website'
},pt:{
 'Inicio':'Início','Activos':'Ativos','Coach':'Coach','Mes':'Mês','Invertir':'Investir',
 'Activos y pasivos':'Ativos e passivos','A lo Padre Rico':'No estilo Pai Rico',
 'Caja':'Caixa','Dónde está cada peso y cada dólar':'Onde está cada peso e cada dólar',
 'Tu mes':'Seu mês','Mes cerrado':'Mês fechado','Previsto, todavía no cerró':'Previsto, ainda não fechou','El mes de la liquidación':'O mês da rescisão',
 'Preguntá lo que quieras':'Pergunte o que quiser','Sobre las finanzas del hogar':'Sobre as finanças da casa','Tus datos son tuyos':'Seus dados são seus',
 'Inversiones':'Investimentos','Del 1 de enero a hoy · en dólares':'De 1º de janeiro até hoje · em dólares',
 'Tus metas':'Suas metas','Largo, mediano y corto':'Longo, médio e curto prazo',
 'Forecast':'Previsão','Lo que viene':'O que vem pela frente',
 'Tu perfil':'Seu perfil','Cerrar':'Fechar','administra el hogar':'administra a casa',
 'Cambiar la foto':'Trocar a foto','Elegir una foto':'Escolher uma foto','Quitar la foto':'Tirar a foto','Tu nombre':'Seu nome',
 'Nombre del hogar (opcional)':'Nome da casa (opcional)','Ej.: Casa de los Pérez':'Ex.: Casa dos Silva','Guardar':'Salvar',
 'Cambiar de perfil':'Trocar de perfil','Tus números':'Seus números','Tu hogar, con tus datos':'Sua casa, com seus dados',
 'Ejemplo: {0}':'Exemplo: {0}','Una familia inventada, para mostrar la app sin tus números':'Uma família inventada, para mostrar o app sem os seus números',
 'No pude abrir esa imagen. Probá con otra.':'Não consegui abrir essa imagem. Tente outra.','Listo, guardado en este celular.':'Pronto, salvo neste celular.',
 'Largo, mediano y corto · propuesta del mes':'Longo, médio e curto prazo · proposta do mês',
 'Apariencia':'Aparência','Claro':'Claro','Oscuro':'Escuro','Automático':'Automático',
 'Automático sigue el día: claro a la mañana, cálido a la tarde, oscuro a la noche.':'Automático acompanha o dia: claro de manhã, quente à tarde, escuro à noite.',
 'Ahora: noche, oscuro. Cambia solo con la hora.':'Agora: noite, escuro. Muda sozinho com a hora.',
 'Ahora: tarde, cálido. Cambia solo con la hora.':'Agora: tarde, quente. Muda sozinho com a hora.',
 'Ahora: día, claro. Cambia solo con la hora.':'Agora: dia, claro. Muda sozinho com a hora.',
 'Idioma':'Idioma','Notificaciones':'Notificações','{0} de {1} activadas':'{0} de {1} ativadas',
 'Miembros del hogar':'Membros da casa','Lucía y Martín':'Lucía e Martín',
 'Supuestos':'Premissas','Dólar de referencia, valor del metro, inflación':'Dólar de referência, valor do metro, inflação',
 'Ayuda':'Ajuda','Preguntas cortas y cómo pensamos Rumbo Coach':'Perguntas curtas e como pensamos o Rumbo Coach',
 '‹ Mi perfil':'‹ Meu perfil',
 'El de tu celular: {0}':'O do seu celular: {0}',
 'La app entera cambia de idioma. Lo que sale de tus datos, como comercios, rubros y notas de tu planilla, sigue en español.':'O app inteiro muda de idioma. O que vem dos seus dados, como lojas, categorias e notas da sua planilha, continua em espanhol.',
 'Tus metas todavía se leen en español.':'Suas metas ainda aparecem em espanhol.',
 'Elegí qué avisos querés recibir.':'Escolha quais avisos você quer receber.',
 'Vencimientos de tarjeta':'Vencimentos do cartão','Antes de que venza cada tarjeta':'Antes de cada cartão vencer',
 'Fichas para confirmar':'Itens para confirmar','Cuando leo algo y necesito tu sí':'Quando leio algo e preciso do seu sim',
 'Resumen del mes':'Resumo do mês','Cuando cierra el mes':'Quando o mês fecha',
 'Subas de precios':'Aumentos de preço','Cuando sube algo que pagás siempre':'Quando sobe algo que você sempre paga',
 'Análisis nuevo del coach':'Nova análise do coach','Cuando el coach encuentra algo nuevo en tus números':'Quando o coach encontra algo novo nos seus números',
 'Invitá a quien comparta los gastos de la casa.':'Convide quem divide os gastos da casa.',
 'Todavía no llegan a tu celular: van a llegar con la app de iPhone. Lo que elijas ya queda guardado en este celular.':'Ainda não chegam ao seu celular: vão chegar com o app de iPhone. O que você escolher já fica salvo neste celular.',
 'Administra el hogar':'Administra a casa','Miembro':'Membro',
 'Invitar con un link':'Convidar com um link',
 'Todavía no manda nada: falta que cada persona pueda entrar con su usuario.':'Ainda não envia nada: falta cada pessoa poder entrar com seu usuário.',
 'Son los números que uso para hacer las cuentas.':'São os números que uso para fazer as contas.',
 'Dólar de referencia':'Dólar de referência','Con este valor paso tus pesos a dólares':'Com este valor converto seus pesos em dólares',
 'Valor del metro':'Valor do metro','Lo que cuesta construir un metro de tu casa':'Quanto custa construir um metro da sua casa',
 'Inflación esperada':'Inflação esperada','Cuánto se espera que suban los precios':'Quanto se espera que os preços subam',
 '{0} en el año':'{0} no ano','Sin dato':'Sem dado','Valores de ejemplo.':'Valores de exemplo.',
 'Todavía no se cambian desde acá.':'Ainda não dá para mudar por aqui.',
 'El valor del metro sí se cambia: tocá la ficha «La casa», en Inicio.':'O valor do metro dá para mudar: toque no cartão «La casa», no Início.',
 '¿Qué es un activo?':'O que é um ativo?',
 'Lo que te paga sin que trabajes: un alquiler, intereses, dividendos.':'O que paga você sem você trabalhar: um aluguel, juros, dividendos.',
 '¿Por qué el sueldo no es un activo?':'Por que o salário não é um ativo?',
 'Porque si dejás de trabajar, se corta. Entra como ingreso y no figura en el balance.':'Porque, se você para de trabalhar, ele acaba. Entra como renda e não aparece no balanço.',
 '¿Qué mide «Libertad»?':'O que «Libertad» mede?',
 'Qué parte de tus gastos pagan tus activos. Al 100%, vivís sin depender del sueldo.':'Que parte dos seus gastos seus ativos pagam. Em 100%, você vive sem depender do salário.',
 '¿De dónde salen los números?':'De onde vêm os números?',
 'Acá son de ejemplo. En tu versión salen de tus resúmenes, tus tickets y lo que cargues.':'Aqui são de exemplo. Na sua versão vêm das suas faturas, dos seus recibos e do que você lançar.',
 'De tu planilla, los resúmenes de tus tarjetas y el balance de tus inversiones.':'Da sua planilha, das faturas dos seus cartões e do balanço dos seus investimentos.',
 'Cómo pensamos Rumbo Coach':'Como pensamos o Rumbo Coach','El método y de dónde sale, en la página de Rumbo Coach':'O método e de onde ele vem, no site do Rumbo Coach'
}};
trSumar(TR);
var t=window.t,traducir=window.traducir,lengua=window.tr.lengua;
var st=document.createElement('style');
st.textContent='.hoja .atras{all:unset;display:block;cursor:pointer;font-weight:600;font-size:14.5px;color:var(--ink2);padding:6px 40px 10px 0}'+
 '.pf .it{cursor:default}.pf .it[data-idi],.pf a.it{cursor:pointer}.pf a.it{color:inherit;text-decoration:none}'+
 '.pf .tilde{color:var(--accent);font-size:19px;font-weight:800;min-width:20px}'+
 '.pf .nota{margin-top:12px}'+
 '.pf .nota.fuerte{color:var(--ink);font-weight:600}'+
 '.llave{all:unset;flex:0 0 auto;width:50px;height:30px;border-radius:99px;background:rgba(20,32,43,.2);position:relative;cursor:pointer;transition:background .15s}'+
 '.llave:after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .15s}'+
 '.llave[aria-checked="true"]{background:var(--go)}.llave[aria-checked="true"]:after{transform:translateX(20px)}'+
 '.llave:focus-visible{outline:2px solid var(--accent);outline-offset:2px}'+
 '[data-tema="oscuro"] .llave{background:rgba(255,255,255,.2)}[data-tema="oscuro"] .llave[aria-checked="true"]{background:var(--go)}'+
 '.pf details{border-top:1px solid var(--linea);padding:13px 0}.pf details:first-child{border-top:0}'+
 '.pf summary{font-weight:700;font-size:15.5px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px}'+
 '.pf summary::-webkit-details-marker{display:none}.pf summary:after{content:"+";color:var(--ink3);font-weight:500}.pf details[open] summary:after{content:"−"}'+
 '.pf details p{margin:8px 0 0}'+
 '.pf .btn.gris{background:rgba(20,32,43,.1);color:var(--ink2);margin-top:12px}[data-tema="oscuro"] .pf .btn.gris{background:rgba(255,255,255,.12)}'+
 '.pf .inicial{font:800 18px var(--titulo);color:#fff;background:linear-gradient(160deg,#F08A2F,#6E3E7A)}'+
 '.pf input[type=text]{background:#fff;color:#1B1F2E}[data-tema="oscuro"] .pf input[type=text]{background:#1B1F2E;color:var(--ink)}'+
 '.pf-metas h2{margin:18px 0 8px}.pf-metas>.glass:first-child{margin-top:8px}';
document.head.appendChild(st);
var H=G('hoja');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function cabeza(titulo,bajada){return '<button type="button" class="atras">'+esc(t('‹ Mi perfil'))+'</button><h3>'+esc(t(titulo))+'</h3>'+(bajada?'<p>'+esc(t(bajada))+'</p>':'')}
function fila(ic,b,s,der,extra){return '<div class="it"'+(extra||'')+'><div class="ic'+(ic.length===1&&/[A-Z]/.test(ic)?' inicial':'')+'">'+ic+'</div><div class="tx"><b>'+esc(b)+'</b>'+(s?'<span>'+esc(s)+'</span>':'')+'</div>'+(der||'')+'</div>'}
function lista(x){return '<div class="blanca lista" style="box-shadow:none">'+x+'</div>'}
function nro(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function pct(x,d){return x.toFixed(d).replace('.',',').replace(/,0$/,'')+'%'}
var AVISOS=[['venc','💳','Vencimientos de tarjeta','Antes de que venza cada tarjeta',1],
            ['fichas','🧾','Fichas para confirmar','Cuando leo algo y necesito tu sí',1],
            ['mes','📅','Resumen del mes','Cuando cierra el mes',1],
            ['precios','📈','Subas de precios','Cuando sube algo que pagás siempre',1],
            ['coach','💬','Análisis nuevo del coach','Cuando el coach encuentra algo nuevo en tus números',1]];
function avisos(){var g={};try{g=JSON.parse(localStorage.getItem('rumbo-avisos')||'{}')||{}}catch(e){}
 var r={};AVISOS.forEach(function(a){r[a[0]]=g[a[0]]==null?!!a[4]:!!g[a[0]]});return r}
function avisosGuardar(r){try{localStorage.setItem('rumbo-avisos',JSON.stringify(r))}catch(e){}}
function supuestos(){var RU=window.REAL&&window.RUMBO||null,v=G('m2-v'),e=RU&&RU.pais&&RU.pais.inflacion_esperada;
 return {tc:RU?RU.tc:window.TC, m2:v&&+v.value?+v.value:(RU&&RU.casa?RU.casa.m2_usd:null),
  infl:RU?(e&&typeof e.anio==='number'?e.anio*100:null):24, real:!!RU}}
var PINTAR={
 idioma:function(){var el=idiomaElegido(),ops=[['auto',t('Automático'),t('El de tu celular: {0}',IDIOMAS[idiomaDelCelular()])],['es','Español'],['en','English'],['pt','Português']];
  return cabeza('Idioma')+lista(ops.map(function(o){return '<div class="it" data-idi="'+o[0]+'" role="button" aria-pressed="'+(o[0]===el)+'"><div class="tx"><b>'+esc(o[1])+'</b>'+(o[2]?'<span>'+esc(o[2])+'</span>':'')+'</div><div class="mt tilde">'+(o[0]===el?'✓':'')+'</div></div>'}).join(''))+
   '<p class="nota">'+esc(t('La app entera cambia de idioma. Lo que sale de tus datos, como comercios, rubros y notas de tu planilla, sigue en español.'))+'</p>'},
 metas:function(){var v=G('v-metas'),c=document.createElement('div');c.innerHTML=v?v.innerHTML:'';
  var h=c.querySelector('header');if(h)h.remove();[].forEach.call(c.querySelectorAll('.ej'),function(x){x.remove()});
  return cabeza('Tus metas',lengua()==='es'?'':'Tus metas todavía se leen en español.')+'<div class="pf-metas">'+c.innerHTML+'</div>'},
 notif:function(){var r=avisos();
  return cabeza('Notificaciones','Elegí qué avisos querés recibir.')+lista(AVISOS.map(function(a){
    return fila(a[1],t(a[2]),t(a[3]),'<button type="button" class="llave" role="switch" data-av="'+a[0]+'" aria-checked="'+r[a[0]]+'" aria-label="'+esc(t(a[2]))+'"></button>')}).join(''))+
   '<p class="nota">'+esc(t('Todavía no llegan a tu celular: van a llegar con la app de iPhone. Lo que elijas ya queda guardado en este celular.'))+'</p>'},
 hogar:function(){
  if(window.PuertaRumbo&&window.PuertaRumbo.hoja)return window.PuertaRumbo.hoja(cabeza);
  var HG=window.RUMBO&&window.RUMBO.hogar,MB=HG?HG.miembros:[{nombre:'Lucía',rol:'Administra el hogar'},{nombre:'Martín',rol:'Miembro'}];
  return cabeza('Miembros del hogar','Invitá a quien comparta los gastos de la casa.')+lista(MB.map(function(m){return fila(m.nombre[0],m.nombre,t(m.rol))}).join(''))+
   '<button type="button" class="btn gris" id="pf-inv">'+esc(t('Invitar con un link'))+'</button>'+
   '<p class="nota" id="pf-inv-n">'+esc(t('Todavía no manda nada: falta que cada persona pueda entrar con su usuario.'))+'</p>'},
 supuestos:function(){var s=supuestos(),v=function(x){return '<div class="mt">'+esc(x)+'</div>'},sd=t('Sin dato');
  return cabeza('Supuestos','Son los números que uso para hacer las cuentas.')+lista(
    fila('💵',t('Dólar de referencia'),t('Con este valor paso tus pesos a dólares'),v(s.tc?'$ '+nro(s.tc):sd))+
    fila('📐',t('Valor del metro'),t('Lo que cuesta construir un metro de tu casa'),v(s.m2?'USD '+nro(s.m2):sd))+
    fila('📈',t('Inflación esperada'),t('Cuánto se espera que suban los precios'),v(s.infl==null?sd:t('{0} en el año',pct(s.infl,1)))))+
   '<p class="nota">'+esc((s.real?'':t('Valores de ejemplo.')+' ')+t('Todavía no se cambian desde acá.')+(G('m2-v')?' '+t('El valor del metro sí se cambia: tocá la ficha «La casa», en Inicio.'):''))+'</p>'},
 ayuda:function(){var real=window.REAL&&window.RUMBO,P=[
   ['¿Qué es un activo?','Lo que te paga sin que trabajes: un alquiler, intereses, dividendos.'],
   ['¿Por qué el sueldo no es un activo?','Porque si dejás de trabajar, se corta. Entra como ingreso y no figura en el balance.'],
   ['¿Qué mide «Libertad»?','Qué parte de tus gastos pagan tus activos. Al 100%, vivís sin depender del sueldo.'],
   ['¿De dónde salen los números?',real?'De tu planilla, los resúmenes de tus tarjetas y el balance de tus inversiones.':'Acá son de ejemplo. En tu versión salen de tus resúmenes, tus tickets y lo que cargues.']];
  return cabeza('Ayuda')+lista(P.map(function(p){return '<details><summary>'+esc(t(p[0]))+'</summary><p>'+esc(t(p[1]))+'</p></details>'}).join(''))+
   lista('<a class="it" href="'+LANDING+'" target="_blank" rel="noopener"><div class="ic">🧭</div><div class="tx"><b>'+esc(t('Cómo pensamos Rumbo Coach'))+'</b><span>'+esc(t('El método y de dónde sale, en la página de Rumbo Coach'))+'</span></div><div class="mt">↗</div></a>')}
};
var DEMO_AHORA=!!window.DEMO;
var EN_LA_MAC=false;
var PUEDE_REAL=!DEMO_AHORA||(!!window.URL_REAL&&(!!window.Capacitor||EN_LA_MAC||(function(){try{return sessionStorage.getItem('rumbo-desde-real')==='1'}catch(e){return false}})()));
function pref(k){try{return localStorage.getItem('rumbo-'+k)||''}catch(e){return ''}}
function prefPoner(k,v){try{if(v)localStorage.setItem('rumbo-'+k,v);else localStorage.removeItem('rumbo-'+k)}catch(e){}}
function irPerfil(demo){try{sessionStorage.setItem('rumbo-desde-real',demo?'1':'')}catch(e){}
 try{if(window.RumboNativo&&RumboNativo.anotarPerfil)RumboNativo.anotarPerfil(demo?'ejemplo':'real')}catch(e){}
 location.href=demo?location.pathname+'?demo=1':window.URL_REAL}
PINTAR.yo=function(){var f=pref('foto'),HG=window.RUMBO&&window.RUMBO.hogar,
  nom=pref('nombre')||(G('pf-nom')||{}).textContent||'',ho=pref('hogar');
 var ESTILO='width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:11px 10px;border:1px solid var(--linea);border-radius:12px;margin:6px 0 12px';
 return cabeza('Tu perfil')+
  '<div style="display:flex;align-items:center;gap:14px;margin:8px 0 14px"><div class="foto" id="yo-foto" style="'+(f?'background:center/cover url('+f+');color:transparent':'')+'">'+esc((nom||'?')[0])+'</div>'+
  '<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start"><label class="btn gris" style="margin:0;cursor:pointer;padding:9px 14px">'+esc(t(f?'Cambiar la foto':'Elegir una foto'))+
  '<input type="file" accept="image/*" id="yo-archivo" hidden></label>'+(f?'<button type="button" class="atras" id="yo-sinfoto" style="padding:0">'+esc(t('Quitar la foto'))+'</button>':'')+'</div></div>'+
  '<label style="display:block;font-size:13px;color:var(--ink2)">'+esc(t('Tu nombre'))+'<input id="yo-nombre" type="text" maxlength="30" autocomplete="given-name" value="'+esc(nom)+'" style="'+ESTILO+'"></label>'+
  '<label style="display:block;font-size:13px;color:var(--ink2)">'+esc(t('Nombre del hogar (opcional)'))+'<input id="yo-hogar" type="text" maxlength="40" placeholder="'+esc(t('Ej.: Casa de los Pérez'))+'" value="'+esc(ho)+'" style="'+ESTILO+'"></label>'+
  '<button type="button" class="btn" id="yo-guardar" style="background:var(--accent);color:#fff;width:100%">'+esc(t('Guardar'))+'</button><p class="nota" id="yo-n" aria-live="polite"></p>'+
  (!PUEDE_REAL?'':'<h3 style="margin:22px 0 6px">'+esc(t('Cambiar de perfil'))+'</h3>'+
  lista('<div class="it" data-perfil="real" role="button" style="cursor:pointer"><div class="ic">🏠</div><div class="tx"><b>'+esc(t('Tus números'))+'</b><span>'+esc(t('Tu hogar, con tus datos'))+'</span></div><div class="mt tilde">'+(DEMO_AHORA?'':'✓')+'</div></div>'+
   '<div class="it" data-perfil="demo" role="button" style="cursor:pointer"><div class="ic">🎭</div><div class="tx"><b>'+esc(t('Ejemplo: {0}',HG&&DEMO_AHORA?HG.nombre:'Lucía'))+'</b><span>'+esc(t('Una familia inventada, para mostrar la app sin tus números'))+'</span></div><div class="mt tilde">'+(DEMO_AHORA?'✓':'')+'</div></div>'))}
function aplicarYo(){var f=pref('foto'),n=pref('nombre'),h=pref('hogar');
 [G('pf-ini'),G('yo')].forEach(function(e){if(!e)return;e.style.background=f?'center/cover url('+f+')':'';e.style.color=f?'transparent':''});
 if(n){var a=G('pf-nom');if(a)a.textContent=n;var i=G('pf-ini');if(i&&i.firstChild&&i.firstChild.nodeType===3)i.firstChild.nodeValue=n[0];var y=G('yo');if(y)y.textContent=n[0];
  var s=document.querySelector('#v-inicio header h1');if(s&&/,/.test(s.textContent))s.textContent=s.textContent.replace(/,[^,]*$/,', '+n)}
 var r=document.querySelector('#pf-nom + p > span:last-child, #pf-nom ~ p span:last-child');
 if(r){if(!r.dataset.rol0)r.dataset.rol0=r.textContent;r.textContent=r.dataset.rol0+(h?' · '+h:'')}}
function leerFoto(file){return new Promise(function(ok,mal){var u=URL.createObjectURL(file),im=new Image();
 im.onload=function(){var L=240,c=document.createElement('canvas'),s=Math.min(im.width,im.height);c.width=c.height=L;
  c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,L,L);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',0.82))};
 im.onerror=function(){URL.revokeObjectURL(u);mal()};im.src=u})}
document.addEventListener('click',function(e){if(e.target.closest('#pf-ini')){abrir('yo');return}});
document.addEventListener('change',function(e){if(e.target.id!=='yo-archivo'||!e.target.files[0])return;
 leerFoto(e.target.files[0]).then(function(d){prefPoner('foto',d);aplicarYo();pintar('yo')},function(){var n=G('yo-n');if(n)n.textContent=t('No pude abrir esa imagen. Probá con otra.')})});
H.addEventListener('click',function(e){var x;
 if(e.target.closest('#yo-sinfoto')){prefPoner('foto','');aplicarYo();pintar('yo');return}
 if(e.target.closest('#yo-guardar')){prefPoner('nombre',G('yo-nombre').value.trim());prefPoner('hogar',G('yo-hogar').value.trim());aplicarYo();
  G('yo-n').textContent=t('Listo, guardado en este celular.');return}
 if((x=e.target.closest('[data-perfil]'))){var demo=x.dataset.perfil==='demo';if(demo!==DEMO_AHORA)irPerfil(demo)}});
Object.keys(PINTAR).forEach(function(k){var d=document.createElement('div');d.dataset.h='p-'+k;d.className='pf';H.appendChild(d)});
function caja(k){return H.querySelector('[data-h="p-'+k+'"]')}
function pintar(k){caja(k).innerHTML=PINTAR[k]()}
function abierta(){var d=H.querySelector('div[data-h].on');return d&&document.body.classList.contains('abierta')?d.dataset.h:null}
function menu(){var el=idiomaElegido(),r=avisos(),n=AVISOS.filter(function(a){return r[a[0]]}).length;
 var a=G('pf-s-idioma');if(a)a.textContent=(el==='auto'?t('Automático')+' · ':'')+IDIOMAS[lengua()];
 var b=G('pf-s-notif');if(b)b.textContent=t('{0} de {1} activadas',n,AVISOS.length)}
function abrir(k){pintar(k);hoja('p-'+k);H.scrollTop=0}
H.addEventListener('click',function(e){
 var x=e.target.closest('[data-p]');if(x&&PINTAR[x.dataset.p]){abrir(x.dataset.p);return}
 if(e.target.closest('.atras')){hoja('perfil');H.scrollTop=0;return}
 x=e.target.closest('[data-idi]');if(x){idioma(x.dataset.idi);return}
 x=e.target.closest('.llave');if(x){var r=avisos();r[x.dataset.av]=!r[x.dataset.av];avisosGuardar(r);x.setAttribute('aria-checked',r[x.dataset.av]);menu();return}
 if(e.target.closest('#pf-inv')){var n=G('pf-inv-n');n.classList.remove('fuerte');void n.offsetWidth;n.classList.add('fuerte')}});
var tm=G('tema');if(tm)tm.addEventListener('click',function(){setTimeout(traducir,0)});
var idioma0=window.idioma;
window.idioma=function(k){var antes=lengua();idioma0(k);window.faltan.limpiar();
 if(lengua()!==antes){try{sessionStorage.setItem('rumbo-volver-hoja','idioma')}catch(e){}location.reload();return}
 menu();traducir();var a=abierta();if(a&&a.indexOf('p-')===0&&PINTAR[a.slice(2)])pintar(a.slice(2))};
var espera=0,obs=new MutationObserver(function(){clearTimeout(espera);espera=setTimeout(traducir,40)});
[].forEach.call(document.querySelectorAll('.vista'),function(v){obs.observe(v,{childList:true,subtree:true,characterData:true})});
(function(){var HG=window.RUMBO&&window.RUMBO.hogar,s=document.querySelector('[data-p="hogar"] .tx span');
 if(HG&&s){s.removeAttribute('data-tr');s.textContent=HG.miembros.map(function(m){return m.nombre}).join(' y ')}
 if(HG){var n=G('pf-nom'),i=G('pf-ini'),m=G('pf-mail');if(n)n.textContent=HG.nombre;if(m)m.textContent=HG.nombre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')+'@ejemplo.com · ';
  if(i&&i.firstChild)i.firstChild.nodeValue=HG.nombre[0];var y=G('yo');if(y)y.textContent=HG.nombre[0]}})();
menu();traducir();aplicarYo();
try{if(sessionStorage.getItem('rumbo-volver-hoja')==='idioma')
 (function volver(){if(document.readyState!=='complete'||document.documentElement.classList.contains('cargando')){setTimeout(volver,100);return}
  setTimeout(function(){try{sessionStorage.removeItem('rumbo-volver-hoja')}catch(e){}abrir('idioma')},150)})()}catch(e){}
})();
