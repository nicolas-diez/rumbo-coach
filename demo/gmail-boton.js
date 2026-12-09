 
(function () {
  "use strict";
  var NATIVA = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  var EJ = !!window.DEMO;
  if (!NATIVA && !EJ) return;
  var EJ_CUENTA = "lucia@example.com";
  var EJ_GRUPOS = [
    { nombre: "Resumen de la Visa", monto: 412300, moneda: "ARS", estado: "ya", ya: "tarjetas", dias: 3, mails: [1, 2] },
    { nombre: "Factura de luz", monto: 38900, moneda: "ARS", estado: "ya", ya: "fichas", dias: 6, mails: [1] },
    { nombre: "Cuota del gimnasio", monto: 45000, moneda: "ARS", estado: "ya", ya: "tickets", dias: 11, mails: [1] },
    { nombre: "Factura de internet", monto: null, moneda: "ARS", estado: "sin-monto", dias: 15, mails: [1, 2] }
  ];
  var T = window.t || function (s) {
    for (var k = 1; k < arguments.length; k++) s = s.split("{" + (k - 1) + "}").join(arguments[k]);
    return s;
  };
  var G_LOGO = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.8-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.4 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
  var CLAVE = "rumbo-gmail-cuenta", CLAVE_RES = "rumbo-gmail-ultimo";
  var buscando = false, grupos = [];
  function leerLS(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function ponerLS(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
  function cuenta() { return leerLS(CLAVE); }
  function ultimo() { try { return JSON.parse(leerLS(CLAVE_RES) || "null"); } catch (e) { return null; } }
  function guardarCuenta(c) { ponerLS(CLAVE, c); if (!c) ponerLS(CLAVE_RES, ""); pintar(); }
  function leerCuenta(token) {
    return fetch("https://gmail.googleapis.com/gmail/v1/users/me/profile", { headers: { Authorization: "Bearer " + token } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.emailAddress) guardarCuenta(j.emailAddress); })
      .catch(function () {});
  }
  function textoGastos(n) { return n === 1 ? T("1 gasto encontrado") : T("{0} gastos encontrados", n); }
  function textoResultado(g, m) {
    if (!g) return T("No encontré mails de gastos en los últimos 30 días.");
    if (m === 1) return T("Encontré 1 gasto en 1 mail de los últimos 30 días.");
    return g === 1 ? T("Encontré 1 gasto en {0} mails de los últimos 30 días.", m)
      : T("Encontré {0} gastos en {1} mails de los últimos 30 días.", g, m);
  }
  function pintar() {
    var c = cuenta(), u = ultimo(), f = document.getElementById("gm-fila"), h = document.getElementById("gm-hoja");
    if (f) {
      f.querySelector("b").textContent = c ? "Gmail" : T("Conectar Gmail");
      f.querySelector("span").textContent = !c ? T("Tus resúmenes y facturas, sin bajarlos a mano")
        : T("Conectado con {0}", c) + (u && u.gastos ? " · " + textoGastos(u.gastos) : "");
    }
    if (!h) return;
    h.querySelector("h3 .tit").textContent = c ? "Gmail" : T("Conectar Gmail");
    h.querySelector(".cuenta").textContent = c ? T("Conectado con {0}", c) : "";
    h.querySelector(".cuenta").hidden = !c;
    h.querySelector(".exp").hidden = !!c;
    var b = h.querySelector(".acc");
    b.disabled = buscando;
    b.querySelector("span").textContent = buscando ? T("Buscando…") : c ? T("Buscar de nuevo") : T("Conectar Gmail");
    h.querySelector(".olvidar").hidden = !c || buscando || !h.querySelector(".seguro").hidden;
  }
  function armar() {
    var notif = document.querySelector('[data-p="notif"]');
    if (!notif || document.getElementById("gm-fila")) return;
    var fila = document.createElement("div");
    fila.className = "it";
    fila.id = "gm-fila";
    fila.style.cursor = "pointer";
    fila.setAttribute("role", "button");
    fila.tabIndex = 0;
    fila.innerHTML = '<div class="ic gm-ic">' + G_LOGO + '</div><div class="tx"><b></b><span></span></div><div class="mt">›</div>';
    notif.parentNode.insertBefore(fila, notif.nextSibling);
    fila.addEventListener("click", abrir);
    fila.addEventListener("keydown", function (e) { if (e.key === "Enter") abrir(); });
    var st = document.createElement("style");
    st.textContent =
      "#gm-fila .gm-ic{display:flex;align-items:center;justify-content:center}" +
      "#gm-hoja{position:fixed;inset:0;z-index:110;display:none;align-items:flex-end;justify-content:center;background:rgba(20,22,35,.5)}" +
      "#gm-hoja.on{display:flex}" +
      "#gm-hoja .caja{width:min(480px,100%);max-height:88%;overflow-y:auto;background:var(--bg,#F3EFE6);color:var(--ink,#1B1F2E);" +
      "border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom))}" +
      "#gm-hoja h3{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:19px}" +
      "#gm-hoja p{margin:0 0 12px;font-size:14.5px;line-height:1.45;color:var(--ink2,#444)}" +
      "#gm-hoja .cuenta{color:#1E7A46;font-weight:700;overflow-wrap:anywhere}" +
      "#gm-hoja .acc{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:13px;border:1px solid #dadce0;" +
      "border-radius:14px;background:#fff;color:#1f1f1f;font-size:16px;font-weight:700;cursor:pointer}" +
      "#gm-hoja .acc:disabled{opacity:.6}" +
      "#gm-hoja .cerrar{display:block;margin:10px auto 0;border:0;background:none;color:var(--ink2,#444);font-size:15px;cursor:pointer}" +
      "#gm-hoja .olvidar{display:block;margin:12px auto 0;border:0;background:none;color:#D9452B;font-size:15px;cursor:pointer}" +
      "#gm-hoja .seguro{margin-top:12px;padding:14px;border-radius:14px;background:#fff;border:1px solid var(--linea,#ddd)}" +
      "#gm-hoja .seguro b{display:block;font-size:16px;margin-bottom:6px}#gm-hoja .seguro p{margin:0 0 12px}" +
      "#gm-hoja .seguro .si{display:block;width:100%;padding:12px;border:0;border-radius:12px;background:#D9452B;color:#fff;font-size:15.5px;font-weight:700;cursor:pointer}" +
      "#gm-hoja .seguro .no{display:block;margin:8px auto 0;border:0;background:none;color:var(--ink2,#444);font-size:15px;cursor:pointer}" +
      "[data-tema='oscuro'] #gm-hoja .seguro{background:#1B1F2E}" +
      "#gm-hoja [hidden]{display:none!important}" +
      "#gm-hoja .msj{margin-top:12px;font-size:14.5px;line-height:1.45}#gm-hoja .msj small{display:block;margin-top:4px;color:var(--ink2,#666)}" +
      "#gm-hoja details{margin-top:12px}#gm-hoja summary{cursor:pointer;font-size:14.5px;color:var(--ink2,#444)}" +
      "#gm-hoja ul{list-style:none;padding:0;margin:10px 0 0}" +
      "#gm-hoja li{background:#fff;border:1px solid var(--linea,#ddd);border-radius:12px;padding:9px 11px;margin-bottom:6px;font-size:13.5px}" +
      "#gm-hoja li b{display:block;font-size:14px}#gm-hoja li small{color:#666}" +
      "[data-tema='oscuro'] #gm-hoja li{background:#1B1F2E;color:#eee}";
    document.head.appendChild(st);
    var h = document.createElement("div");
    h.id = "gm-hoja";
    h.setAttribute("role", "dialog");
    h.setAttribute("aria-label", "Gmail");
    h.innerHTML = '<div class="caja"><h3>' + G_LOGO + '<span class="tit"></span></h3>' +
      '<p class="cuenta" hidden></p><p class="exp"></p>' +
      '<button type="button" class="acc">' + G_LOGO + '<span></span></button>' +
      '<div class="msj" aria-live="polite"></div><details hidden><summary></summary><ul></ul></details>' +
      '<button type="button" class="olvidar" hidden></button>' +
      '<div class="seguro" hidden role="alertdialog"><b></b><p></p><button type="button" class="si"></button>' +
      '<button type="button" class="no"></button></div>' +
      '<button type="button" class="cerrar"></button></div>';
    h.querySelector(".exp").textContent = T("Rumbo Coach lee solo los mails de gastos de los últimos 30 días: resúmenes, tickets y facturas. Lo hace desde tu teléfono y no guarda los mails ni los manda a ningún lado. Lo conectás vos, y podés desconectarlo cuando quieras desde acá.");
    h.querySelector("summary").textContent = T("Ver los mails que encontré");
    h.querySelector(".cerrar").textContent = T("Cerrar");
    var seguro = h.querySelector(".seguro");
    h.querySelector(".olvidar").textContent = T("Desconectar");
    seguro.querySelector("b").textContent = T("¿Desconectar Gmail?");
    seguro.querySelector("p").textContent = T("Rumbo Coach deja de buscar tus gastos en este Gmail. Para volver a usarlo, lo conectás de nuevo.");
    seguro.querySelector(".si").textContent = T("Sí, desconectar");
    seguro.querySelector(".no").textContent = T("Cancelar");
    h.querySelector(".olvidar").addEventListener("click", function () { seguro.hidden = false; decir(""); pintar(); });
    seguro.querySelector(".no").addEventListener("click", function () { seguro.hidden = true; pintar(); });
    seguro.querySelector(".si").addEventListener("click", function () {
      var si = seguro.querySelector(".si");
      si.disabled = true;
      var N = EJ ? null : window.RumboNativo, corte = EJ ? Promise.resolve(true) : N && N.desconectarGmail ? N.desconectarGmail().then(function (r) { return r !== false; }) : Promise.resolve(false);
      corte.then(function (ok) { return ok; }, function () { return false; }).then(function (enGoogle) {
        guardarCuenta("");
        grupos = [];
        seguro.hidden = true;
        si.disabled = false;
        h.querySelector("details").hidden = true;
        decir(enGoogle ? T("Listo: desconectaste Gmail. Rumbo Coach ya no puede leer tus mails.")
          : T("Listo: este teléfono ya no guarda tu cuenta de Gmail. Para quitar el permiso, hacelo desde tu cuenta de Google."));
        pintar();
      });
    });
    h.querySelector(".acc").addEventListener("click", conectar);
    h.querySelector(".cerrar").addEventListener("click", function () { h.classList.remove("on"); });
    h.addEventListener("click", function (e) { if (e.target === h) h.classList.remove("on"); });
    document.body.appendChild(h);
    pintar();
  }
  function abrir() {
    var h = document.getElementById("gm-hoja"), u = ultimo();
    h.querySelector(".seguro").hidden = true;
    if (!buscando) {
      if (grupos.length) mostrarResultado();
      else decir(cuenta() && u ? textoResultado(u.gastos, u.mails) : "");
    }
    pintar();
    h.classList.add("on");
  }
  function decir(txt, chico) {
    var m = document.querySelector("#gm-hoja .msj");
    m.textContent = txt;
    if (chico) { var s = document.createElement("small"); s.textContent = chico; m.appendChild(s); }
  }
  function fechaCorta(ms) {
    if (!ms) return "";
    var loc = { es: "es-AR", en: "en-US", pt: "pt-BR" }[window.IDIOMA || "es"] || "es-AR";
    try { return new Date(ms).toLocaleDateString(loc, { day: "numeric", month: "short" }); } catch (e) { return ""; }
  }
  function plataCorta(n, mon) {
    try { return (mon === "USD" ? "USD " : "$ ") + n.toLocaleString("es-AR", { maximumFractionDigits: 0 }); } catch (e) { return String(n); }
  }
  var ESTADO = { "nuevo": "Para confirmar en Inicio", "sin-monto": "El mail no dice el monto" };
  var YA = { "tarjetas": "Ya está en tus tarjetas", "fichas": "Ya está en Inicio", "tickets": "Ya está en tus tickets" };
  function cuantos(estado) { return grupos.filter(function (g) { return g.estado === estado; }).length; }
  function textoCruce() {
    var n = cuantos("nuevo"), y = cuantos("ya"), s = cuantos("sin-monto"), o = [];
    if (n) o.push(n === 1 ? T("1 nuevo para confirmar en Inicio.") : T("{0} nuevos para confirmar en Inicio.", n));
    if (y) o.push(y === 1 ? T("1 ya lo tenías.") : T("{0} ya los tenías.", y));
    if (s) o.push(s === 1 ? T("1 no dice el monto en el mail.") : T("{0} no dicen el monto en el mail.", s));
    return o.join(" ");
  }
  function mostrarResultado() {
    var h = document.getElementById("gm-hoja"), ul = h.querySelector("ul"), n = 0;
    grupos.forEach(function (g) { n += g.mails.length; });
    decir(textoResultado(grupos.length, n), textoCruce());
    ul.innerHTML = "";
    grupos.forEach(function (g) {
      var li = document.createElement("li"), t1 = document.createElement("b"), t2 = document.createElement("small");
      t1.textContent = (EJ ? T(g.nombre) : g.nombre) +(g.monto != null ? " · " + plataCorta(g.monto, g.moneda) : "");
      var f = fechaCorta(g.hasta);
      t2.textContent = [T(g.estado === "ya" ? YA[g.ya] : ESTADO[g.estado]), f, g.mails.length > 1 ? T("{0} mails", g.mails.length) : ""]
        .filter(Boolean).join(" · ");
      li.appendChild(t1);
      li.appendChild(t2);
      ul.appendChild(li);
    });
    h.querySelector("details").hidden = !grupos.length;
  }
  function conectar() {
    var h = document.getElementById("gm-hoja");
    if (buscando) return;
    if (EJ) {
      buscando = true;
      h.querySelector("details").hidden = true;
      pintar();
      decir(T("Buscando tus mails de gastos. Podés cerrar esta ventana: la búsqueda sigue y el resultado te queda acá."));
      setTimeout(function () {
        var n = 0;
        grupos = EJ_GRUPOS.map(function (g) { n += g.mails.length; return Object.assign({}, g, { hasta: Date.now() - g.dias * 864e5 }); });
        ponerLS(CLAVE, EJ_CUENTA);
        ponerLS(CLAVE_RES, JSON.stringify({ gastos: grupos.length, mails: n, cuando: Date.now() }));
        buscando = false;
        mostrarResultado();
        pintar();
      }, 1400);
      return;
    }
    if (!(window.RumboNativo && window.RumboNativo.tokenGmail) || !window.RumboGmail || !window.RumboGmailGastos) {
      decir(T("Esta versión de la app todavía no puede conectar Gmail. Va a estar en la próxima."));
      return;
    }
    buscando = true;
    h.querySelector("details").hidden = true;
    h.querySelector("details").open = false;
    pintar();
    decir(T("Abriendo Google…"));
    window.RumboNativo.tokenGmail()
      .then(function (r) {
        var token = typeof r === "string" ? r : (r && r.token);
        if (!token) throw Object.assign(new Error("sin token"), { code: "sin-token" });
        decir(T("Buscando tus mails de gastos. Podés cerrar esta ventana: la búsqueda sigue y el resultado te queda acá."));
        leerCuenta(token);
        return window.RumboGmail.leer(token, { dias: 30 });
      })
      .then(function (mails) {
        mails = (mails || []).filter(function (m) { return m && m.veredicto !== "ruido"; });
        grupos = window.RumboGmailGastos.armar(mails, window.RUMBO || null);
        window.RumboGmailGastos.guardar(grupos);
        ponerLS(CLAVE_RES, JSON.stringify({ gastos: grupos.length, mails: mails.length, cuando: Date.now() }));
        mostrarResultado();
        if (window.rumboPintarFichas) window.rumboPintarFichas();
      })
      .catch(function (e) {
        var c = e && e.code;
        if (c === "reconectar") guardarCuenta("");
        var conocido = { "cancelado": 1, "sin-cliente": 1, "reconectar": 1, "api-apagada": 1 };
        decir(c === "cancelado" ? T("No se conectó: cerraste la pantalla de Google.")
          : c === "sin-cliente" ? T("Todavía falta un paso de configuración de Google. Ya está anotado.")
          : c === "reconectar" ? T("Google cerró la conexión. Volvé a conectar Gmail.")
          : c === "api-apagada" ? T("Falta habilitar la Gmail API en tu proyecto de Google.")
          : T("No pude conectar con Gmail. Probá de nuevo en un rato."),
          !conocido[c] && e && e.message ? (c ? c + " · " : "") + e.message : "");
      })
      .then(function () { buscando = false; pintar(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", armar);
  else armar();
})();
