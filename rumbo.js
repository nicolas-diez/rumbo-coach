/* Rumbo, landing. Sin dependencias. */
(function () {
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* A dónde llegan los pedidos de invitación y de demo. El asunto empieza siempre con «Rumbo ·»,
     para poder filtrarlos en la bandeja. Cuando sean muchos, se cambia por un formulario. */
  var DESTINO = "greti10@yahoo.com";

  /* Secciones que aparecen al bajar */
  var secciones = document.querySelectorAll(".aparece");
  if ("IntersectionObserver" in window && !quieto) {
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    secciones.forEach(function (s) { obs.observe(s); });
  } else { secciones.forEach(function (s) { s.classList.add("visible"); }); }

  /* El contenido aparece de a poco: primero el título, después la bajada y después cada tarjeta, una atrás de la otra.
     Así la pantalla no se llena de golpe y se puede ir leyendo. Cuando una pieza terminó de entrar se le sacan las
     clases, para que recupere sus propios movimientos (el giro de las fichas, el realce al pasar el mouse). */
  if ("IntersectionObserver" in window && !quieto) {
    document.documentElement.classList.add("escalona");
    var PIEZAS = [
      ".hero .wrap > div:first-child > *", ".hero .wrap > div:last-child",
      "section .wrap > .sobre", "section .wrap > h2.titulo", "section .wrap > .bajada",
      ".bloque .texto > h3", ".bloque .texto > .resumen", ".marco",
      ".item", ".cambio", ".camino", ".nivel", ".autor",
      ".lounge > .insignia", ".lounge > h2", ".lounge > .bajada", ".paso", ".lounge > .botones", ".general",
      "details", ".tarjeta", "table.comp", ".cabeza .wrap > *", ".cierre > *"
    ].join(",");
    var entra = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        var el = e.target, hermanos = Array.prototype.filter.call(el.parentNode.children, function (h) { return h.classList.contains("esc") && !h.classList.contains("ya"); });
        var turno = Math.min(Math.max(hermanos.indexOf(el), 0), 7);
        /* La portada entra más despacio que el resto: es lo primero que se lee */
        var enPortada = !!el.closest(".hero"), paso = enPortada ? 420 : 170, espera = enPortada ? 350 : 0;
        if (enPortada && el.parentNode.classList.contains("wrap")) { turno = 5; }
        entra.unobserve(el);
        setTimeout(function () {
          el.classList.add("ya");
          setTimeout(function () { el.classList.remove("esc", "ya"); }, enPortada ? 1500 : 1000);
        }, espera + turno * paso);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(PIEZAS).forEach(function (el) { el.classList.add("esc"); entra.observe(el); });
  }

  /* El menú del celular: las tres rayitas abren y cierran el panel. Se cierra también al tocar un link, con Escape
     o si la pantalla se agranda hasta el menú de escritorio */
  var barraNav = document.querySelector("nav.top"), hamb = document.querySelector(".hamb");
  if (barraNav && hamb) {
    var menuAbierto = function (si) {
      barraNav.classList.toggle("abierto", si);
      document.body.classList.toggle("menu-abierto", si);
      hamb.setAttribute("aria-expanded", si ? "true" : "false");
      hamb.setAttribute("aria-label", si ? "Cerrar el menú" : "Abrir el menú");
    };
    hamb.addEventListener("click", function () { menuAbierto(!barraNav.classList.contains("abierto")); });
    barraNav.querySelectorAll(".menu a").forEach(function (a) { a.addEventListener("click", function () { menuAbierto(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && barraNav.classList.contains("abierto")) { menuAbierto(false); hamb.focus(); } });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (m) { if (m.matches) { menuAbierto(false); } });
  }

  /* Las pantallas: se escriben una vez y se copian donde hagan falta */
  document.querySelectorAll("[data-pantalla]").forEach(function (hueco) {
    var molde = document.getElementById("p-" + hueco.getAttribute("data-pantalla"));
    if (molde) { hueco.appendChild(molde.content.cloneNode(true)); }
  });

  /* El medidor de la app: una aguja sobre cuatro tramos, con el trofeo en la próxima meta */
  var ZONAS = [{ d: 0, h: 0.25, c: "#D5452E" }, { d: 0.25, h: 0.5, c: "#E6B93C" }, { d: 0.5, h: 0.75, c: "#9CC56F" }, { d: 0.75, h: 1, c: "#3B7A4B" }];
  var cuenta = 0;
  var medidor = function (v) {
    var cx = 75, cy = 74, r = 58, p = Math.max(0, Math.min(1, v)), id = "med-" + (cuenta++);
    var pt = function (x, rr) { var t = Math.PI * (1 - x); return (cx + rr * Math.cos(t)).toFixed(1) + " " + (cy - rr * Math.sin(t)).toFixed(1); };
    var arcos = ZONAS.map(function (z) {
      return '<path d="M' + pt(z.d + 0.006, r) + " A" + r + " " + r + " 0 0 1 " + pt(z.h - 0.006, r) + '" fill="none" stroke="' + z.c + '" stroke-width="15"/>';
    }).join("");
    var sig = ZONAS.filter(function (z) { return z.d > p; })[0];
    var meta = sig ? pt(sig.d, r + 1).split(" ") : pt(1, r + 1).split(" ");
    return '<svg viewBox="0 0 150 86" role="img" aria-label="Medidor: ' + Math.round(p * 100) + '% del gasto cubierto">' +
      '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="150" height="86"><path class="rec" pathLength="100" style="--o:' + (100 - p * 100).toFixed(1) + '" d="M' + pt(0, r) + " A" + r + " " + r + " 0 0 1 " + pt(1, r) + '" fill="none" stroke="#fff" stroke-width="17"/></mask>' +
      '<g opacity=".26">' + arcos + '</g><g mask="url(#' + id + ')">' + arcos + "</g>" +
      '<text class="meta" x="' + meta[0] + '" y="' + meta[1] + '" text-anchor="middle" dominant-baseline="central" font-size="17">🏆</text>' +
      '<g class="ag" style="--a:' + (p * 180).toFixed(1) + 'deg"><g class="tb"><path d="M' + (cx - (r - 12)) + " " + cy + " L" + cx + " " + cy + '" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></g></g>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="currentColor"/></svg>' +
      "<b>" + Math.round(p * 100) + "%</b><small>del gasto cubierto</small>";
  };
  document.querySelectorAll(".medidor[data-pct]").forEach(function (m) { m.innerHTML = medidor(parseFloat(m.getAttribute("data-pct"))); });

  /* La barra de abajo de la app, en cada teléfono */
  var ICONOS = {
    inicio: ["Inicio", '<path d="M3 19l6-10 4 6 2-3 6 7z"/>'],
    activos: ["Activos", '<path d="M4 17l5-5 4 3 7-8"/><path d="M15 7h5v5"/>'],
    coach: ["Coach", '<path d="M20 4L4 11l7 2 2 7z"/>'],
    mes: ["Mes", '<rect x="6" y="4" width="12" height="16" rx="2"/><path d="M9 9h6M9 13h6"/>'],
    inv: ["Invertir", '<path d="M6 20V10M12 20V4M18 20v-7"/>']
  };
  var barra = function (activa) {
    return '<div class="tabs" aria-hidden="true">' + ["inicio", "activos", "coach", "mes", "inv"].map(function (k) {
      var clase = (k === "coach" ? "centro" : "") + (k === activa ? " on" : "");
      return '<span class="' + clase + '" data-tab="' + k + '"><svg viewBox="0 0 24 24">' + ICONOS[k][1] + "</svg>" + ICONOS[k][0] + "</span>";
    }).join("") + "</div>";
  };
  document.querySelectorAll(".tel .pant").forEach(function (pant) {
    var primera = pant.querySelector("[data-pantalla]");
    if (primera) { pant.insertAdjacentHTML("beforeend", barra(primera.getAttribute("data-pantalla"))); }
  });

  /* El teléfono de arriba pasa solo por las pantallas principales. Los puntos de abajo se tocan y el teléfono se
     desliza con el dedo o arrastrando con el mouse (04-dic: antes no respondían). Después de tocar, el paso
     automático espera un rato para no sacarte de la pantalla que elegiste. */
  var tel = document.getElementById("tel-vivo");
  if (tel) {
    var vistas = tel.querySelectorAll(".vista"), puntos = document.querySelectorAll("#puntos button"), actual = 0, reloj = null;
    var ir = function (n) {
      n = (n % vistas.length + vistas.length) % vistas.length;
      actual = n;
      vistas.forEach(function (v, i) { v.classList.toggle("on", i === n); });
      puntos.forEach(function (p, i) { p.classList.toggle("on", i === n); p.setAttribute("aria-pressed", i === n ? "true" : "false"); });
      var cual = vistas[n].getAttribute("data-pantalla");
      tel.querySelectorAll(".tabs span").forEach(function (s) { s.classList.toggle("on", s.getAttribute("data-tab") === cual); });
    };
    var andar = function (espera) {
      clearInterval(reloj); clearTimeout(reloj);
      if (quieto) { return; }
      reloj = setTimeout(function () { ir(actual + 1); reloj = setInterval(function () { ir(actual + 1); }, 3400); }, espera);
    };
    ir(0);
    andar(3400);
    puntos.forEach(function (p, i) { p.addEventListener("click", function () { ir(i); andar(9000); }); });
    var x0 = null;
    tel.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    tel.addEventListener("pointerup", function (e) {
      if (x0 === null) { return; }
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 35) { ir(actual + (dx < 0 ? 1 : -1)); andar(9000); }
    });
    tel.addEventListener("pointercancel", function () { x0 = null; });
    tel.addEventListener("dragstart", function (e) { e.preventDefault(); });
  }

  /* El coach: como en la app, a cada visitante le toca uno al azar y lo puede cambiar en «Tu equipo». Se pinta su cara
     y su nombre donde la página lo nombra (el teléfono, «Tu coach: …», «Che, …, ¿puedo…?") */
  var COACHES = [
    { k: "bill", n: "Bill", a: "El sereno", d: "Tranquilo. Primero cuida lo que tenés.", p: "Para el que cuida lo que tiene." },
    { k: "rob", n: "Rob", a: "El cercano", d: "Te explica todo simple, un paso por vez.", p: "Para el que no quiere saber de inversiones." },
    { k: "juno", n: "Juno", a: "La entrenadora", d: "Pone a prueba tus ideas con datos.", p: "Para el que tiene ideas propias." },
    { k: "zoe", n: "Zoe", a: "La optimista", d: "Te empuja hacia tus metas, siempre con freno.", p: "Para el que quiere crecer rápido." },
    { k: "sam", n: "Sam", a: "El analista", d: "Te muestra el dato que más dice y vos decidís.", p: "Para el que quiere ver los datos." }
  ];
  var CARPETA = "demo/coaches/", miCoach = null;
  try { miCoach = COACHES.filter(function (c) { return c.k === localStorage.getItem("rumbo-landing-coach"); })[0] || null; } catch (e) {}
  if (!miCoach) { miCoach = COACHES[Math.floor(Math.random() * COACHES.length)]; }
  var pintarCoach = function () {
    document.querySelectorAll("[data-coach-cara]").forEach(function (im) { im.src = CARPETA + miCoach.k + ".jpg"; im.alt = ""; });
    document.querySelectorAll("[data-coach-nombre]").forEach(function (s) { s.textContent = miCoach.n; });
  };
  pintarCoach();

  /* «Tu equipo»: los cinco de cuerpo entero, como la pantalla de elegir de la app (idea de artifacts/coach-elegir.js) */
  var esc = document.querySelector(".escenario");
  if (esc) {
    var escena = esc.querySelector(".eq-escena"), caritas = esc.querySelector(".eq-caritas"), ficha = esc.querySelector(".eq-ficha");
    var boton = esc.querySelector(".eq-elegir"), figs = [], idx = COACHES.indexOf(miCoach);
    COACHES.forEach(function (c, i) {
      var f = document.createElement("div"), im = document.createElement("img");
      f.className = "eq-fig";
      /* Si el cuerpo entero no carga, se reintenta dos veces antes de mostrar la cara: con la cara sola el personaje se
         ve cortado (04-dic, Juno en un iPhone) */
      var intentos = 0, cuerpo = CARPETA + c.k + "-cuerpo.jpg";
      im.alt = ""; im.draggable = false;
      im.onerror = function () {
        intentos++;
        if (intentos <= 2) { setTimeout(function () { im.src = cuerpo + "?r=" + Date.now(); }, 700 * intentos); return; }
        im.onerror = null; f.classList.add("solo-cara"); im.src = CARPETA + c.k + ".jpg";
      };
      im.src = cuerpo;
      f.appendChild(im); escena.appendChild(f); figs.push(f);
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", c.n + ", " + c.a.toLowerCase());
      b.innerHTML = '<img alt="" src="' + CARPETA + c.k + '.jpg">' + c.n;
      b.addEventListener("click", function () { mostrar(i, true); });
      caritas.appendChild(b);
    });
    var chispas = function (n, cerca) {
      if (quieto) { return; }
      for (var i = 0; i < n; i++) {
        var s = document.createElement("span");
        s.className = "eq-chispa";
        s.textContent = Math.random() < 0.7 ? "✦" : "✧";
        s.style.left = (cerca ? 28 + Math.random() * 44 : 6 + Math.random() * 88) + "%";
        s.style.top = (cerca ? 12 + Math.random() * 64 : 4 + Math.random() * 88) + "%";
        s.style.fontSize = (10 + Math.random() * 16) + "px";
        s.style.animationDelay = (Math.random() * 0.6) + "s";
        escena.appendChild(s);
        setTimeout(function (el) { return function () { el.remove(); }; }(s), 2100);
      }
    };
    var mostrar = function (n, tocado) {
      var t = COACHES.length;
      idx = (n % t + t) % t;
      figs.forEach(function (f, i) {
        var d = (i - idx + t) % t;
        f.className = "eq-fig " + (d === 0 ? "centro" : d === 1 ? "der" : d === t - 1 ? "izq" : "fuera");
      });
      var c = COACHES[idx];
      ficha.querySelector(".eq-nombre").textContent = c.n;
      ficha.querySelector(".eq-apodo").textContent = c.a;
      ficha.querySelector(".eq-como").textContent = c.d;
      ficha.querySelector(".eq-para").textContent = c.p;
      caritas.querySelectorAll("button").forEach(function (b, i) { b.classList.toggle("on", i === idx); b.setAttribute("aria-pressed", i === idx ? "true" : "false"); });
      var es = c === miCoach;
      boton.textContent = es ? c.n + " es tu coach" : "Elegir a " + c.n;
      boton.classList.toggle("ya", es);
      if (tocado && !quieto) {
        ficha.classList.remove("cambia"); void ficha.offsetWidth; ficha.classList.add("cambia");
        chispas(6, true);
      }
    };
    mostrar(idx, false);
    esc.querySelector(".eq-flecha.a").addEventListener("click", function () { mostrar(idx - 1, true); });
    esc.querySelector(".eq-flecha.b").addEventListener("click", function () { mostrar(idx + 1, true); });
    boton.addEventListener("click", function () {
      var c = COACHES[idx];
      if (c === miCoach) { return; }
      miCoach = c;
      try { localStorage.setItem("rumbo-landing-coach", c.k); } catch (e) {}
      pintarCoach();
      chispas(16, true);
      esc.classList.remove("salta"); void esc.offsetWidth; esc.classList.add("salta");
      setTimeout(function () { esc.classList.remove("salta"); }, 600);
      mostrar(idx, false);
    });
    var x1 = null;
    escena.addEventListener("pointerdown", function (e) { x1 = e.clientX; });
    escena.addEventListener("pointerup", function (e) {
      if (x1 === null) { return; }
      var dx = e.clientX - x1; x1 = null;
      if (Math.abs(dx) > 40) { mostrar(idx + (dx < 0 ? 1 : -1), true); }
    });
    escena.addEventListener("pointercancel", function () { x1 = null; });
    esc.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { mostrar(idx - 1, true); } else if (e.key === "ArrowRight") { mostrar(idx + 1, true); }
    });
    /* La aparición mágica, una vez, cuando la sección entra en pantalla */
    if ("IntersectionObserver" in window && !quieto) {
      var magia = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) { return; }
        magia.disconnect();
        esc.classList.add("entra");
        chispas(22, false);
        setTimeout(function () { esc.classList.remove("entra"); }, 1500);
      }, { threshold: 0.35 });
      magia.observe(esc);
    }
  }

  /* El camino: el caminante sube y cada nivel se enciende cuando llega */
  var caminante = document.querySelector(".caminante");
  if (caminante) {
    var niveles = document.querySelectorAll(".nivel"), paradas = document.querySelectorAll(".parada");
    var cortes = [0, 0.27, 0.52, 0.77, 0.97];
    var encender = function (p) {
      var n = 0;
      cortes.forEach(function (c, i) { if (p >= c - 0.01) { n = i; } });
      niveles.forEach(function (el, i) { el.classList.toggle("on", i === n); });
      paradas.forEach(function (el, i) { el.classList.toggle("on", i <= n); });
    };
    if (quieto) { caminante.style.offsetDistance = "96%"; encender(1); }
    else {
      var dura = 13000, pausa = 2600, inicio = null;
      var paso = function (t) {
        if (inicio === null) { inicio = t; }
        var x = (t - inicio) % (dura + pausa);
        var p = Math.min(1, x / dura);
        caminante.style.offsetDistance = (2 + p * 94) + "%";
        encender(p);
        requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    }
  }

  /* En «Cómo funciona», se enciende el beneficio que pasa por el centro de la pantalla */
  if ("IntersectionObserver" in window) {
    var centro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("activa", e.isIntersecting); });
    }, { rootMargin: "-48% 0px -48% 0px" });
    document.querySelectorAll(".puntas li").forEach(function (li) { centro.observe(li); });
  }

  /* En la portada, el mouse va dejando una ruta de nodos, como una vía de escalada, que se apaga sola */
  var lienzo = document.querySelector(".rutas"), portada = document.querySelector(".hero");
  if (lienzo && portada && !quieto && window.matchMedia("(hover: hover)").matches) {
    var ctx = lienzo.getContext("2d"), nodos = [], dpr = Math.min(window.devicePixelRatio || 1, 2), andando = false;
    var medir = function () {
      var r = portada.getBoundingClientRect();
      lienzo.width = r.width * dpr; lienzo.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    medir(); window.addEventListener("resize", medir);
    var VIDA = 2600, PASO = 46, MAX = 26;
    /* Te sigue un rato y te suelta: acompaña unos segundos, descansa otros tantos y recién ahí vuelve a seguirte */
    var SIGUE = 2600, SUELTA = 2800, QUIETO = 900, arranque = 0, ultimo = 0, sueltoHasta = 0;
    portada.addEventListener("mousemove", function (e) {
      var ya = performance.now();
      if (ya < sueltoHasta) { return; }
      if (!arranque || ya - ultimo > QUIETO) { arranque = ya; }
      if (ya - arranque > SIGUE) { sueltoHasta = ya + SUELTA; arranque = 0; return; }
      ultimo = ya;
      var r = portada.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      var u = nodos[nodos.length - 1];
      if (!u || Math.hypot(x - u.x, y - u.y) > PASO) {
        /* cada nodo se corre un poco del cursor, para que la ruta zigzaguee como una subida */
        nodos.push({ x: x + (Math.random() - 0.5) * 22, y: y + (Math.random() - 0.5) * 22, t: performance.now() });
        if (nodos.length > MAX) { nodos.shift(); }
        if (!andando) { andando = true; requestAnimationFrame(dibujar); }
      }
    });
    var dibujar = function (ahora) {
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      nodos = nodos.filter(function (n) { return ahora - n.t < VIDA; });
      for (var i = 0; i < nodos.length; i++) {
        var n = nodos[i], a = 1 - (ahora - n.t) / VIDA;
        if (i > 0) {
          var m = nodos[i - 1];
          ctx.beginPath(); ctx.setLineDash([2, 9]); ctx.lineCap = "round"; ctx.lineWidth = 2.4;
          ctx.strokeStyle = "rgba(246,196,69," + (a * 0.9).toFixed(2) + ")";
          ctx.moveTo(m.x, m.y); ctx.lineTo(n.x, n.y); ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(n.x, n.y, 4.5 + 2 * a, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(246,196,69," + a.toFixed(2) + ")"; ctx.fill();
        ctx.lineWidth = 1.6; ctx.strokeStyle = "rgba(255,255,255," + (a * 0.9).toFixed(2) + ")"; ctx.stroke();
        if (i === nodos.length - 1) {
          ctx.beginPath(); ctx.arc(n.x, n.y, 12 + 8 * (1 - a), 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(246,196,69," + (a * 0.5).toFixed(2) + ")"; ctx.stroke();
        }
      }
      if (nodos.length) { requestAnimationFrame(dibujar); } else { andando = false; }
    };
  }

  /* Las fichas de autores se dan vuelta al tocarlas y muestran más frases */
  document.querySelectorAll(".autor").forEach(function (ficha) {
    ficha.setAttribute("tabindex", "0");
    ficha.setAttribute("role", "button");
    ficha.setAttribute("aria-pressed", "false");
    var girar = function () {
      var cambiar = function () {
        var vuelta = ficha.classList.toggle("vuelta");
        ficha.setAttribute("aria-pressed", vuelta ? "true" : "false");
      };
      if (quieto) { cambiar(); return; }
      ficha.classList.add("girando");
      setTimeout(function () { cambiar(); ficha.classList.remove("girando"); }, 240);
    };
    /* Con más de tres frases atrás, se ven de a tres y van cambiando mientras la ficha está dada vuelta */
    var frases = ficha.querySelectorAll(".dorso p"), desde = 0;
    var pintar = function () {
      frases.forEach(function (f, i) {
        var pos = (i - desde + frases.length) % frases.length;
        f.style.display = pos < 3 ? "" : "none";
        f.style.order = pos;
      });
    };
    if (frases.length > 3) {
      pintar();
      if (!quieto) {
        setInterval(function () {
          if (ficha.classList.contains("vuelta")) { desde = (desde + 1) % frases.length; pintar(); }
        }, 3800);
      }
    }
    ficha.addEventListener("click", girar);
    ficha.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); girar(); }
    });
  });

  /* Países para el WhatsApp: código y cuántos dígitos tiene el número sin el código de país.
     Es una tabla chica a propósito (la página no tiene dependencias). Si algún día hace falta
     validar todos los países, la referencia pública es libphonenumber-js (MIT). */
  var PAISES = [
    ["AR", "🇦🇷", "Argentina", "54", [10], "11 2345 6789"],
    ["UY", "🇺🇾", "Uruguay", "598", [8], "94 123 456"],
    ["CL", "🇨🇱", "Chile", "56", [9], "9 1234 5678"],
    ["BR", "🇧🇷", "Brasil", "55", [10, 11], "11 91234 5678"],
    ["PY", "🇵🇾", "Paraguay", "595", [9], "981 123 456"],
    ["BO", "🇧🇴", "Bolivia", "591", [8], "7123 4567"],
    ["PE", "🇵🇪", "Perú", "51", [9], "912 345 678"],
    ["CO", "🇨🇴", "Colombia", "57", [10], "312 345 6789"],
    ["MX", "🇲🇽", "México", "52", [10], "55 1234 5678"],
    ["ES", "🇪🇸", "España", "34", [9], "612 34 56 78"],
    ["US", "🇺🇸", "Estados Unidos", "1", [10], "212 555 0123"],
    ["CA", "🇨🇦", "Canadá", "1", [10], "416 555 0123"],
    ["GB", "🇬🇧", "Reino Unido", "44", [10], "7400 123456"],
    ["IT", "🇮🇹", "Italia", "39", [9, 10], "312 345 6789"],
    ["DE", "🇩🇪", "Alemania", "49", [10, 11], "1512 3456789"],
    ["FR", "🇫🇷", "Francia", "33", [9], "6 12 34 56 78"],
    ["NL", "🇳🇱", "Países Bajos", "31", [9], "6 12345678"],
    ["XX", "🌐", "Otro país", "", [6, 7, 8, 9, 10, 11, 12, 13], "Con el código del país"]
  ];
  var opciones = PAISES.map(function (p, i) {
    return '<option value="' + i + '">' + p[1] + " " + (p[3] ? "+" + p[3] + " " : "") + p[2] + "</option>";
  }).join("");

  /* Ventana de invitación y de demo */
  var caja = document.createElement("dialog");
  caja.innerHTML =
    '<form class="dentro" method="dialog" novalidate>' +
    '<h3 id="d-titulo">Pedí tu invitación</h3>' +
    '<p id="d-texto">Rumbo Coach se abre de a pocas personas. Dejanos tus datos y te escribimos.</p>' +
    '<label for="d-nombre">Tu nombre</label><input id="d-nombre" name="nombre" autocomplete="name">' +
    '<p class="error" id="e-nombre"></p>' +
    '<p class="etiqueta" id="d-via-t">¿Por dónde te escribimos?</p>' +
    '<div class="elige" role="radiogroup" aria-labelledby="d-via-t">' +
    '<label><input type="radio" name="via" value="mail" checked><span>Mail</span></label>' +
    '<label><input type="radio" name="via" value="whatsapp"><span>WhatsApp</span></label></div>' +
    '<div id="d-mail"><label for="d-correo">Tu mail</label>' +
    '<input id="d-correo" name="correo" type="email" autocomplete="email" inputmode="email" placeholder="nombre@ejemplo.com"></div>' +
    '<div id="d-wa" hidden><label for="d-numero">Tu WhatsApp</label><div class="fila-tel">' +
    '<div class="pais"><span class="pais-ver" id="d-pais-ver" aria-hidden="true"></span>' +
    '<select id="d-pais" name="pais" aria-label="País">' + opciones + '</select></div>' +
    '<input id="d-numero" name="numero" type="tel" autocomplete="tel-national" inputmode="tel"></div></div>' +
    '<p class="error" id="e-contacto"></p>' +
    '<div class="acciones"><button type="button" class="btn borde" id="d-cerrar">Ahora no</button>' +
    '<button type="submit" class="btn oscuro" id="d-enviar">Enviar por mail</button></div>' +
    '<p class="aviso" id="d-aviso" role="status"></p></form>';
  document.body.appendChild(caja);
  var titulo = caja.querySelector("#d-titulo"), texto = caja.querySelector("#d-texto");
  var pedido = "invitacion", aviso = caja.querySelector("#d-aviso");
  var errNombre = caja.querySelector("#e-nombre"), errContacto = caja.querySelector("#e-contacto");
  var bloqueMail = caja.querySelector("#d-mail"), bloqueWa = caja.querySelector("#d-wa");
  var selPais = caja.querySelector("#d-pais"), numero = caja.querySelector("#d-numero");

  /* Elegir mail o WhatsApp muestra solo el campo que corresponde */
  function via() { return caja.querySelector('input[name="via"]:checked').value; }
  function mostrarVia() {
    var wa = via() === "whatsapp";
    bloqueMail.hidden = wa;
    bloqueWa.hidden = !wa;
    errContacto.textContent = "";
  }
  caja.querySelectorAll('input[name="via"]').forEach(function (r) { r.addEventListener("change", mostrarVia); });
  /* El país elegido se ve corto (bandera y código) para que no se corte; la lista abierta trae los nombres */
  var paisVer = caja.querySelector("#d-pais-ver");
  function ejemplo() {
    var p = PAISES[+selPais.value];
    numero.placeholder = p[5];
    paisVer.textContent = p[1] + " " + (p[3] ? "+" + p[3] : "Otro");
    errContacto.textContent = "";
  }
  selPais.addEventListener("change", ejemplo);
  ejemplo();

  /* Valida el mail: algo, arroba, dominio con punto */
  caja.mailValido = function (m) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.trim()); };
  /* Valida el WhatsApp y lo devuelve en formato internacional (solo dígitos), o "" si no sirve */
  caja.whatsapp = function (indice, texto) {
    var p = PAISES[indice], d = String(texto).replace(/\D/g, "");
    if (!p[3]) { return d.length >= 8 && d.length <= 15 ? d : ""; }
    /* El número sin el código de país: saca el 0 de larga distancia y, en Argentina, el 9 de celular */
    function nacional(x) {
      x = x.replace(/^0+/, "");
      if (p[0] === "AR" && x.length === 11 && x.charAt(0) === "9") { x = x.slice(1); }
      if (p[0] === "MX" && x.length === 11 && x.charAt(0) === "1") { x = x.slice(1); }
      return p[4].indexOf(x.length) !== -1 ? x : "";
    }
    var n = nacional(d);
    if (!n && d.indexOf(p[3]) === 0) { n = nacional(d.slice(p[3].length)); }
    if (!n) { return ""; }
    return p[3] + (p[0] === "AR" ? "9" : "") + n;
  };
  /* Por cada pedido: título, texto de la ventana, asunto del mail y frase del mensaje */
  var TEXTOS = {
    invitacion: ["Pedí tu invitación", "Rumbo Coach se abre de a pocas personas. Dejanos tus datos y te escribimos.", "Pedido de invitación", "Quiero una invitación para usar Rumbo."],
    demo: ["Pedí una demo", "Te la mostramos en vivo, en 15 minutos, con una familia de ejemplo.", "Pedido de demo", "Quiero ver una demo de Rumbo."],
    contacto: ["Escribinos", "Dejanos tus datos y te contestamos. En el mail que se abre podés contarnos qué necesitás.", "Contacto", "Quiero hacer una consulta sobre Rumbo."],
    aviso: ["Te avisamos cuando salga", "Dejanos tus datos y te escribimos cuando Rumbo Coach esté abierta para todos.", "Avisar cuando salga", "Quiero que me avisen cuando Rumbo Coach esté abierta para todos."]
  };
  document.querySelectorAll("[data-abre]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      pedido = b.getAttribute("data-abre");
      titulo.textContent = TEXTOS[pedido][0];
      texto.textContent = TEXTOS[pedido][1];
      aviso.textContent = "";
      errNombre.textContent = "";
      errContacto.textContent = "";
      caja.showModal();
    });
  });
  caja.querySelector("#d-cerrar").addEventListener("click", function () { caja.close(); });
  caja.addEventListener("click", function (e) { if (e.target === caja) { caja.close(); } });
  caja.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, ok = true, contacto;
    var nombre = f.nombre.value.trim();
    errNombre.textContent = "";
    errContacto.textContent = "";
    aviso.textContent = "";
    if (nombre.length < 2) { errNombre.textContent = "Escribí tu nombre."; ok = false; }
    if (via() === "mail") {
      if (!caja.mailValido(f.correo.value)) { errContacto.textContent = "Revisá el mail: tiene que ser como nombre@ejemplo.com."; ok = false; }
      else { contacto = "mail: " + f.correo.value.trim(); }
    } else {
      var n = caja.whatsapp(+selPais.value, numero.value);
      if (!n) {
        var p = PAISES[+selPais.value];
        errContacto.textContent = p[3]
          ? "Revisá el número. En " + p[2] + " es así: " + p[5] + (p[0] === "AR" ? ", sin el 0 ni el 15." : ".")
          : "Revisá el número: escribilo con el código del país, por ejemplo 598 94 123 456.";
        ok = false;
      } else { contacto = "WhatsApp: +" + n; }
    }
    if (!ok) { (errNombre.textContent ? f.nombre : (via() === "mail" ? f.correo : numero)).focus(); return; }
    window.location.href = caja.armar(nombre, contacto, pedido);
    aviso.textContent = "Se abrió tu correo con el mensaje listo. Tocá enviar y te escribimos.";
  });
  /* Arma el mail: lo usa el envío y se puede probar sin abrir el correo */
  caja.armar = function (nombre, contacto, cual) {
    var t = TEXTOS[cual] || TEXTOS.invitacion;
    var asunto = "Rumbo Coach · " + t[2] + " · " + nombre;
    var cuerpo = "Hola, soy " + nombre + ".\n" + t[3] + "\n\n" +
      "Me pueden escribir por " + contacto + "\n";
    return "mailto:" + DESTINO + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);
  };
})();
