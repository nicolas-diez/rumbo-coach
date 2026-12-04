 
(function () {
  "use strict";
  var PARA = {
    bill: "Para el que cuida lo que tiene.",
    rob: "Para el que no quiere saber de inversiones.",
    juno: "Para el que tiene ideas propias.",
    zoe: "Para el que quiere crecer rápido.",
    sam: "Para el que quiere ver los datos."
  };
  var css =
    "#ce{position:fixed;inset:0;z-index:120;display:none;flex-direction:column;align-items:center;color:#fff;overflow:hidden;" +
    "background:radial-gradient(ellipse 70% 45% at 50% 52%,rgba(240,138,47,.32),rgba(34,38,75,0) 70%),linear-gradient(180deg,#14162C,#22264B 55%,#0E0F1E);" +
    "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-user-select:none;user-select:none}" +
    "#ce.on{display:flex}" +
    "#ce .arriba{width:100%;max-width:520px;display:flex;align-items:center;justify-content:space-between;padding:calc(12px + env(safe-area-inset-top)) 16px 0}" +
    "#ce .arriba b{font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:.7;font-weight:700}" +
    "#ce .cerrar{border:0;background:rgba(255,255,255,.12);color:#fff;width:38px;height:38px;border-radius:50%;font-size:20px;cursor:pointer}" +
    "#ce .escena{position:relative;flex:1 1 auto;width:100%;max-width:520px;min-height:0;touch-action:pan-y}" +
    "#ce .piso{position:absolute;left:50%;bottom:6%;width:46%;height:22px;transform:translateX(-50%);border-radius:50%;" +
    "background:radial-gradient(closest-side,rgba(0,0,0,.55),rgba(0,0,0,0));animation:ce-sombra 3.2s ease-in-out infinite}" +
    "#ce .ce-anillo{position:absolute;left:50%;bottom:4%;width:62%;height:44px;transform:translateX(-50%);border-radius:50%;" +
    "border:2px solid rgba(240,138,47,.55);box-shadow:0 0 24px rgba(240,138,47,.45),inset 0 0 18px rgba(240,138,47,.3)}" +
    "#ce .fig{position:absolute;bottom:7%;height:84%;left:50%;transform:translateX(-50%);transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .45s,filter .45s}" +
    "#ce .fig img{height:100%;display:block;border-radius:22px;-webkit-mask-image:radial-gradient(ellipse 50% 52% at 50% 50%,#000 55%,transparent 100%);" +
    "mask-image:radial-gradient(ellipse 50% 52% at 50% 50%,#000 55%,transparent 100%);pointer-events:none}" +
    "#ce .ficha h2::before,#ce .ficha h2::after{content:none!important;display:none!important}" +
    "#ce .fig.ce-centro img{animation:ce-respira 3.2s ease-in-out infinite}" +
    "#ce .fig.izq{transform:translateX(-128%) scale(.62);opacity:.35;filter:blur(1px) saturate(.6)}" +
    "#ce .fig.der{transform:translateX(28%) scale(.62);opacity:.35;filter:blur(1px) saturate(.6)}" +
    "#ce .fig.fuera{opacity:0;pointer-events:none}" +
    "#ce .flecha{position:absolute;top:46%;z-index:3;border:0;width:46px;height:46px;border-radius:50%;cursor:pointer;" +
    "background:rgba(255,255,255,.14);color:#fff;font-size:26px;line-height:46px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}" +
    "#ce .flecha.a{left:10px}#ce .flecha.b{right:10px}" +
    "#ce .ficha{width:100%;max-width:520px;padding:0 22px;text-align:center}" +
    "#ce .ficha h2{margin:0;font:800 40px/1 'Avenir Next Condensed','Avenir Next','Helvetica Neue','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.5px}" +
    "#ce .ficha .apodo{margin:4px 0 6px;color:#F6C445;font-weight:700;font-size:15px}" +
    "#ce .ficha p{margin:0 auto;max-width:340px;font-size:15px;line-height:1.4;color:rgba(255,255,255,.82)}" +
    "#ce .ficha .para{margin-top:4px;font-size:13.5px;color:rgba(255,255,255,.6)}" +
    "#ce .caritas{display:flex;justify-content:center;gap:10px;margin:14px 0 12px}" +
    "#ce .caritas button{border:0;padding:0;background:none;cursor:pointer;border-radius:50%;width:44px;height:44px;opacity:.5;transition:opacity .25s,transform .25s}" +
    "#ce .caritas button img{width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;border:2px solid transparent}" +
    "#ce .caritas button.on{opacity:1;transform:scale(1.12)}#ce .caritas button.on img{border-color:#F08A2F}" +
    "#ce .elegir{width:calc(100% - 44px);max-width:476px;margin:0 22px calc(16px + env(safe-area-inset-bottom));padding:15px;border:0;border-radius:16px;" +
    "background:linear-gradient(135deg,#F08A2F,#D9452B);color:#fff;font-size:17px;font-weight:800;cursor:pointer;box-shadow:0 8px 24px rgba(217,69,43,.4)}" +
    "#ce .elegir.ya{background:rgba(255,255,255,.14);box-shadow:none}" +
    "#ce.elegido .fig.ce-centro img{animation:ce-salto .5s ease-out}" +
    "#ce.entra{animation:ce-fundido .55s ease-out both}" +
    "#ce.entra .fig.ce-centro img{animation:ce-aparece 1s cubic-bezier(.2,.8,.2,1) both,ce-respira 3.2s ease-in-out 1s infinite}" +
    "#ce.entra .fig.izq img,#ce.entra .fig.der img{animation:ce-fundido .9s .35s both}" +
    "#ce.entra .ficha,#ce.entra .caritas,#ce.entra .elegir{animation:ce-sube .7s .45s cubic-bezier(.2,.8,.2,1) both}" +
    "#ce.sale{animation:ce-sale .32s ease-in forwards}" +
    "#ce .ce-chispa{position:absolute;z-index:4;color:#F6C445;pointer-events:none;line-height:1;" +
    "text-shadow:0 0 8px #F08A2F,0 0 18px #F6C445;animation:ce-chispa 1.3s ease-out forwards}" +
    "@keyframes ce-fundido{from{opacity:0}to{opacity:1}}" +
    "@keyframes ce-aparece{0%{opacity:0;transform:scale(.35) translateY(40px);filter:blur(10px) brightness(2.4)}" +
    "55%{opacity:1;transform:scale(1.06);filter:blur(0) brightness(1.5)}100%{transform:none;filter:none}}" +
    "@keyframes ce-sube{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}" +
    "@keyframes ce-sale{to{opacity:0;transform:scale(1.04)}}" +
    "@keyframes ce-chispa{0%{opacity:0;transform:scale(.2) rotate(0)}25%{opacity:1;transform:scale(1.25) rotate(45deg)}" +
    "100%{opacity:0;transform:translateY(-46px) scale(.3) rotate(150deg)}}" +
    "@media (prefers-reduced-motion:reduce){#ce.entra,#ce.entra *,#ce.sale{animation:none!important}#ce .ce-chispa{display:none}}" +
    "@keyframes ce-respira{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-7px) scale(1.012)}}" +
    "@keyframes ce-sombra{0%,100%{opacity:.9;transform:translateX(-50%) scale(1)}50%{opacity:.6;transform:translateX(-50%) scale(.9)}}" +
    "@keyframes ce-salto{0%{transform:translateY(0)}40%{transform:translateY(-26px) scale(1.04)}100%{transform:translateY(0)}}" +
    "@media (prefers-reduced-motion:reduce){#ce .fig.ce-centro img,#ce .piso,#ce.elegido .fig.ce-centro img{animation:none}#ce .fig{transition:none}}" +
    "@media (max-height:640px){#ce .ficha h2{font-size:32px}#ce .ficha p{font-size:14px}#ce .caritas{margin:10px 0 8px}}";
  var raiz = null, figs = [], idx = 0, lista = [], actual = null, alElegir = null;
  function armar() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    raiz = document.createElement("div");
    raiz.id = "ce";
    raiz.setAttribute("role", "dialog");
    raiz.setAttribute("aria-label", "Elegí tu coach");
    raiz.innerHTML =
      '<div class="arriba"><b>Elegí tu coach</b><button type="button" class="cerrar" aria-label="Cerrar">×</button></div>' +
      '<div class="escena"><div class="ce-anillo"></div><div class="piso"></div>' +
      '<button type="button" class="flecha a" aria-label="Anterior">‹</button><button type="button" class="flecha b" aria-label="Siguiente">›</button></div>' +
      '<div class="ficha" aria-live="polite"><h2></h2><div class="apodo"></div><p class="como"></p><p class="para"></p></div>' +
      '<div class="caritas"></div><button type="button" class="elegir"></button>';
    document.body.appendChild(raiz);
    raiz.querySelector(".cerrar").addEventListener("click", cerrar);
    raiz.querySelector(".flecha.a").addEventListener("click", function () { ir(idx - 1); });
    raiz.querySelector(".flecha.b").addEventListener("click", function () { ir(idx + 1); });
    raiz.querySelector(".elegir").addEventListener("click", elegir);
    document.addEventListener("keydown", function (e) {
      if (!raiz.classList.contains("on")) return;
      if (e.key === "Escape") cerrar();
      else if (e.key === "ArrowLeft") ir(idx - 1);
      else if (e.key === "ArrowRight") ir(idx + 1);
      else if (e.key === "Enter") elegir();
    });
    var esc = raiz.querySelector(".escena"), x0 = null;
    esc.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    esc.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) ir(idx + (dx < 0 ? 1 : -1));
    });
    esc.addEventListener("pointercancel", function () { x0 = null; });
  }
  function poblar() {
    var esc = raiz.querySelector(".escena"), car = raiz.querySelector(".caritas");
    figs.forEach(function (f) { f.remove(); });
    figs = [];
    car.innerHTML = "";
    lista.forEach(function (c, i) {
      var f = document.createElement("div");
      f.className = "fig";
      var im = document.createElement("img");
      im.alt = c.n + ", " + c.a;
      im.draggable = false;
      im.onerror = function () { im.onerror = null; im.src = "coaches/" + c.k + ".jpg"; };
      im.src = "coaches/" + c.k + "-cuerpo.jpg";
      f.appendChild(im);
      esc.appendChild(f);
      figs.push(f);
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", c.n);
      b.innerHTML = '<img alt="">';
      var mini = b.querySelector("img");
      mini.onerror = function () { mini.onerror = null; mini.src = "coaches/" + c.k + ".jpg?r=" + Date.now(); };   
      mini.src = "coaches/" + c.k + ".jpg";
      b.addEventListener("click", function () { ir(i); });
      car.appendChild(b);
    });
  }
  function ir(n) {
    var t = lista.length;
    idx = (n % t + t) % t;
    figs.forEach(function (f, i) {
      var d = (i - idx + t) % t;
      f.className = "fig " + (d === 0 ? "ce-centro" : d === 1 ? "der" : d === t - 1 ? "izq" : "fuera");
    });
    var c = lista[idx];
    raiz.querySelector("h2").textContent = c.n;
    raiz.querySelector(".apodo").textContent = c.a.charAt(0).toUpperCase() + c.a.slice(1);
    raiz.querySelector(".como").textContent = c.d;
    raiz.querySelector(".para").textContent = PARA[c.k] || "";
    [].forEach.call(raiz.querySelectorAll(".caritas button"), function (b, i) { b.classList.toggle("on", i === idx); });
    var el = raiz.querySelector(".elegir");
    var es = actual && actual.k === c.k;
    el.textContent = es ? c.n + " es tu coach" : "Elegir a " + c.n;
    el.classList.toggle("ya", !!es);
  }
  function chispas(n, cerca) {
    var esc = raiz.querySelector(".escena");
    for (var i = 0; i < n; i++) {
      var s = document.createElement("span");
      s.className = "ce-chispa";
      s.textContent = Math.random() < 0.7 ? "✦" : "✧";
      var x = cerca ? 30 + Math.random() * 40 : 8 + Math.random() * 84;
      var y = cerca ? 15 + Math.random() * 60 : 5 + Math.random() * 85;
      s.style.left = x + "%";
      s.style.top = y + "%";
      s.style.fontSize = (10 + Math.random() * 16) + "px";
      s.style.animationDelay = (Math.random() * 0.6) + "s";
      esc.appendChild(s);
      setTimeout(function (el) { return function () { el.remove(); }; }(s), 2100);
    }
  }
  function elegir() {
    var c = lista[idx];
    if (actual && actual.k === c.k) { cerrar(); return; }
    actual = c;
    chispas(16, true);
    raiz.classList.add("elegido");
    ir(idx);
    setTimeout(function () {
      raiz.classList.remove("elegido");
      cerrar();
      if (alElegir) alElegir(c);
    }, 520);
  }
  function cerrar() {
    if (!raiz.classList.contains("on") || raiz.classList.contains("sale")) return;
    raiz.classList.remove("entra");
    raiz.classList.add("sale");
    setTimeout(function () {
      raiz.classList.remove("on", "sale");
      document.body.style.overflow = "";
    }, 320);
  }
  window.RumboElegirCoach = function (coaches, act, cb) {
    if (!raiz) armar();
    lista = coaches || [];
    actual = act || null;
    alElegir = cb;
    poblar();
    var i = 0;
    lista.forEach(function (c, j) { if (actual && c.k === actual.k) i = j; });
    ir(i);
    raiz.classList.remove("sale");
    raiz.classList.add("on", "entra");
    chispas(22, false);
    setTimeout(function () { raiz.classList.remove("entra"); }, 1300);
    document.body.style.overflow = "hidden";
  };
})();
