(() => {
  "use strict";

  function stickPhotos() {
    job("F", "stick", "#photo3", "pasting the photos");
    job("F", "stick", "#photo2");
    job("F", "stick", "#photo");
  }

  /* rolling role */
  const ROLES = ["Tech Enthusiast", "Cat Lover", "Web Developer", "UI/UX Developer"];
  const roll = document.getElementById("roll");
  let ri = 0;
  setInterval(() => {
    const cur = roll.lastElementChild;
    ri = (ri + 1) % ROLES.length;
    const n = document.createElement("span");
    n.className = "nx";
    n.textContent = ROLES[ri];
    roll.append(n);
    n.offsetWidth;
    n.classList.remove("nx");
    cur.classList.add("ol");
    setTimeout(() => cur.remove(), 600);
  }, 2400);

  /* skills wall */
  const SK = [
    ["React", "l f"],
    ["Node.js", "l"],
    ["Angular", "m"],
    ["Express", "m f"],
    ["PHP", "l"],
    ["JavaScript", "m"],
    ["Tailwind", "s"],
    ["MySQL", "m"],
    ["MongoDB", "s f"],
    ["Sequelize", "s"],
    ["HTML & CSS", "s"],
    ["UI design", "m"],
    ["AI-assisted workflow", "s"],
  ];
  document.getElementById("wall").innerHTML = SK.map(
    (s) => `<span class="${s[1]}" data-b="drop">${s[0]}</span>`,
  ).join("");

  /* nav spy */
  const navL = [...document.querySelectorAll("#nav a")],
    spyMap = { home: "home", work: "work", about: "about", xp: "about", skills: "about", contact: "contact" };
  const spy = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          const id = spyMap[e.target.id];
          navL.forEach((a) => a.classList.toggle("on", a.hash === "#" + id));
        }
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

  /* work hover preview */
  const prev = document.getElementById("prev"),
    wl = document.getElementById("wl");
  wl.addEventListener("mousemove", (e) => {
    const a = e.target.closest("a");
    if (!a) {
      prev.classList.remove("on");
      return;
    }
    prev.style.setProperty("--p", a.dataset.p);
    prev.style.left = e.clientX + 190 + "px";
    prev.style.top = e.clientY + "px";
    prev.classList.add("on");
  });
  wl.addEventListener("mouseleave", () => prev.classList.remove("on"));

  /* clock + copy */
  const clock = document.getElementById("clock");
  const tick = () => {
    clock.textContent =
      new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jakarta",
      }).format(new Date()) + " WIB, Indonesia";
  };
  tick();
  setInterval(tick, 30000);
  const cp = document.getElementById("copy");
  cp.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("irfanaryabissn@gmail.com");
      cp.textContent = "Copied";
    } catch (e) {
      cp.textContent = "Copy it above";
    }
    setTimeout(() => (cp.textContent = "Copy email"), 1800);
  });

  /* ===== AI cursor engine ===== */
  const layer = document.getElementById("layer"),
    stxt = document.getElementById("stxt"),
    sbtn = document.getElementById("sbtn");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let skip = false,
    finished = false;
  const sleep = (ms) => new Promise((r) => setTimeout(r, skip ? 0 : ms));
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
  };
  const AG = {
    D: { n: "Layout · AI", c: "var(--pink)", s: [0.7, 0.25] },
    C: { n: "Copy · AI", c: "var(--yel)", s: [0.2, 0.3] },
    F: { n: "Front-end · AI", c: "var(--ora)", s: [0.3, 0.8] },
    B: { n: "Data · AI", c: "var(--mint)", s: [0.85, 0.75] },
    U: { n: "Irfan", c: "var(--lime)", s: [0.1, 0.9] },
  };
  for (const k in AG) {
    const a = AG[k];
    a.el = document.createElement("div");
    a.el.className = "cur";
    a.el.style.cssText = `--c:${a.c}`;
    a.el.innerHTML = `<svg viewBox="0 0 18 21"><path d="M1.5 1v16.5l4.6-4.3 3.2 6.8 3-1.4-3.1-6.6 6.4-.4z" fill="${a.c}" stroke="#0b0b10" stroke-width="1.4" stroke-linejoin="round"/></svg><b>${a.n}</b><em></em>`;
    a.x = innerWidth * a.s[0];
    a.y = innerHeight * a.s[1];
    a.el.style.transform = `translate(${a.x}px,${a.y}px)`;
    if (k === "U") a.el.style.display = "none";
    layer.append(a.el);
    a.q = Promise.resolve();
  }
  function move(a, x, y, d) {
    const dist = Math.hypot(x - a.x, y - a.y);
    d = d ?? Math.max(250, Math.min(850, dist * 0.6));
    a.x = x;
    a.y = y;
    a.el.style.transitionDuration = (skip ? 0 : d) + "ms";
    a.el.style.transform = `translate(${x}px,${y}px)`;
    return sleep(d);
  }
  async function click(a) {
    a.el.classList.add("click");
    await sleep(120);
    a.el.classList.remove("click");
  }
  function say(a, t, ms = 1700) {
    a.el.querySelector("em").textContent = t;
    a.el.classList.add("talk");
    clearTimeout(a.st);
    a.st = setTimeout(() => a.el.classList.remove("talk"), ms);
  }

  const targets = [...document.querySelectorAll("[data-b]")];
  targets.forEach((el) => {
    el._p = new Promise((r) => (el._r = r));
  });
  if (!reduce) {
    const hs = targets.map((el) => (el.dataset.b === "type" ? el.offsetHeight : 0));
    targets.forEach((el, i) => {
      const b = el.dataset.b;
      el.classList.add("pending");
      if (b === "type") {
        el.dataset.t = el.textContent.trim();
        if (el.tagName !== "A") el.style.minHeight = hs[i] + "px";
        el.textContent = "";
      }
      if (b === "count") el.textContent = "0";
      if (b === "paint") el.classList.add("unpainted");
      if (b === "stick") el.classList.add("peel");
    });
  }
  const reveal = (el) => {
    el.classList.remove("pending");
    el._r();
  };
  function instant(el) {
    if (el.dataset.t !== undefined && el.textContent !== el.dataset.t) el.textContent = el.dataset.t;
    if (el.dataset.n) el.textContent = el.dataset.n;
    el.classList.remove("pending", "unpainted", "typing", "lift", "peel");
    el._r();
  }
  async function parentsReady(el) {
    let p = el.parentElement;
    while (p) {
      if (p._p) await p._p;
      p = p.parentElement;
    }
  }
  const ACT = {
    async type(a, el) {
      const r = box(el);
      await move(a, r.x, r.y + Math.min(r.h, 50) / 2);
      if (skip) return instant(el);
      const t = el.dataset.t,
        dl = Math.min(40, 1000 / t.length),
        rg = document.createRange();
      el.style.setProperty("--tc", a.c);
      el.classList.add("typing");
      reveal(el);
      for (let i = 1; i <= t.length; i++) {
        if (skip) break;
        el.textContent = t.slice(0, i);
        if (i % 3 === 0 || i === t.length) {
          rg.selectNodeContents(el);
          const rs = rg.getClientRects(),
            l = rs[rs.length - 1];
          if (l) move(a, l.right + scrollX + 4, l.top + scrollY + l.height * 0.5, 90);
        }
        await sleep(dl);
      }
      el.classList.remove("typing");
      instant(el);
    },
    async paint(a, el) {
      const r = box(el);
      await move(a, r.x + r.w * 0.6, r.y + r.h * 0.55);
      if (skip) return instant(el);
      reveal(el);
      await sleep(150);
      await click(a);
      el.classList.remove("unpainted");
      await sleep(260);
    },
    async drop(a, el) {
      const r = box(el),
        cx = r.x + Math.min(r.w, 160) / 2;
      await move(a, cx, r.y - 60);
      if (skip) return instant(el);
      el.style.transition = "none";
      el.classList.add("lift");
      reveal(el);
      el.offsetWidth;
      el.style.transition = "";
      await sleep(40);
      el.classList.remove("lift");
      await move(a, cx, r.y + r.h * 0.5, 420);
      await click(a);
    },
    async stick(a, el) {
      const r = box(el);
      await move(a, r.x + r.w * 0.5, r.y + r.h * 0.5);
      if (skip) return instant(el);
      const s = document.createElement("div");
      s.className = "sel";
      s.style.cssText = `--c:${a.c};left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`;
      s.dataset.s = "photo.jpg · placed";
      reveal(el);
      await sleep(60);
      el.classList.remove("peel");
      layer.prepend(s);
      await click(a);
      await sleep(600);
      s.remove();
    },
    async count(a, el) {
      const r = box(el);
      await move(a, r.x + r.w, r.y + r.h * 0.5);
      if (skip) return instant(el);
      reveal(el);
      const n = +el.dataset.n,
        t0 = performance.now();
      await new Promise((res) => {
        const f = (now) => {
          const p = Math.min(1, (now - t0) / 900);
          el.textContent = Math.round(n * (1 - (1 - p) ** 3));
          if (p < 1 && !skip) requestAnimationFrame(f);
          else {
            el.textContent = n;
            res();
          }
        };
        requestAnimationFrame(f);
      });
    },
    async rule(a, el) {
      const r = box(el);
      await move(a, r.x, r.y);
      if (skip) return instant(el);
      reveal(el);
      await move(a, r.x + r.w, r.y, 800);
    },
  };
  function job(k, type, sel, line) {
    const a = AG[k];
    a.q = a.q.then(async () => {
      const el = typeof sel === "string" ? document.querySelector(sel) : sel;
      if (!el) return;
      await parentsReady(el);
      if (line && !skip) say(a, line);
      await ACT[type](a, el);
    });
    return a.q;
  }
  const $$ = (s) => [...document.querySelectorAll(s)];
  const SCRIPT = {
    hero: () => {
      const L = $$(".name span"),
        who = ["D", "C", "F", "B", "D"],
        lines = ["big letters, go", "R", "F is mine", "A", "N to finish"];
      L.forEach((el, i) => job(who[i], "drop", el, [0, 2, 4].includes(i) ? lines[i] : null));
      job("C", "type", "#lead", "headline");
      job("C", "type", "#meta");
      stickPhotos();
      job("B", "paint", "#b1", "lime CTA");
      job("B", "paint", "#b2");
    },
    about: () => {
      job("C", "type", "#state", "one big statement");
      $$(".facts div").forEach((el, i) => job(["D", "B", "F", "D"][i], "drop", el, i ? null : "four facts"));
    },
    work: () => {
      job("C", "type", "#wh");
      job("D", "drop", "#feat", "featured case first");
      job("B", "count", "#fnum", "counting apps");
      $$(".fs b[data-n]").forEach((el) => job("B", "count", el));
      job("C", "type", "#fh");
      $$(".fl li").forEach((el, i) => job("F", "drop", el, i ? null : "highlights"));
      job("D", "drop", "#flines", "every batch, on record");
      job("B", "drop", "#sysmap", "wiring the system");
      $$("#wl .rule").forEach((el, i) => job(i % 2 ? "F" : "D", "rule", el, i ? null : "other projects"));
      $$("#wl h3").forEach((el) => job("C", "type", el));
    },
    xp: () => {
      $$(".tbl tr").forEach((el, i) => job(["B", "D", "F"][i % 3], "drop", el, i ? null : "pulling CV data"));
    },
    skills: () => {
      job("C", "type", "#ailine");
      $$("#wall span").forEach((el, i) => job(["D", "F", "B", "C"][i % 4], "drop", el, i ? null : "toolbox"));
    },
    contact: () => {
      const lines = { D: "layout done", C: "copy done", F: "front-end done", B: "data checked" };
      const ex = ["D", "C", "F", "B"].map((k) => {
        const a = AG[k];
        a.q = a.q.then(async () => {
          if (!skip) {
            say(a, lines[k], 1200);
            await sleep(650);
          }
          await move(a, scrollX + innerWidth + 100, a.y + (Math.random() * 120 - 60));
        });
        return a.q;
      });
      Promise.all(ex).then(async () => {
        const u = AG.U,
          r = box(document.getElementById("hi"));
        u.x = r.x + 20;
        u.y = r.y + r.h + 120;
        u.el.style.transitionDuration = "0ms";
        u.el.style.transform = `translate(${u.x}px,${u.y}px)`;
        u.el.style.display = "";
        u.el.offsetWidth;
        job("U", "type", "#hi", "my turn");
        job("U", "type", "#mail");
        job("U", "paint", "#copy", "shipped");
        await job("U", "paint", "#cvdl", "and the CV");
        done();
      });
    },
  };
  const order = ["hero", "work", "about", "xp", "skills", "contact"],
    ran = new Set();
  function run(id) {
    for (const s of order) {
      if (!ran.has(s)) {
        ran.add(s);
        SCRIPT[s]();
      }
      if (s === id) break;
    }
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) run(e.target.dataset.sec);
      }),
    { rootMargin: "0px 0px -35% 0px", threshold: 0 },
  );

  /* a note for developers who open the console */
  console.log(
    "%cIRFAN, built live",
    "font:900 22px Archivo,system-ui,sans-serif;color:#2238ff;padding:4px 0",
  );
  console.log(
    "%cHi, fellow dev. The four cursors are real.\nLeave your mouse still for a few seconds and watch what they get up to.\n\nThe whole site is one HTML file, no framework. Have a look around.\n\nMuhammad Irfan · irfanaryabissn@gmail.com",
    "font:14px/1.5 system-ui,sans-serif;color:#0b0b10",
  );

  /* CV download: a plain link on a normal host (Vercel); inside the Claude artifact viewer the link is saved through its downloads capability */
  (async () => {
    const C = window.claude;
    if (!C || typeof C.use !== "function") return;
    let dl = null;
    try {
      dl = await C.use("downloads");
    } catch (e) {
      return;
    }
    if (!dl) return;
    let blob = null;
    try {
      const r = await fetch("assets/docs/CV_Muhammad_Irfan_Arya_Syahputra.pdf");
      if (r.ok) blob = await r.blob();
    } catch (e) {}
    if (!blob) return;
    document.querySelectorAll('a[href$=".pdf"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        dl.save({ filename: "CV_Muhammad_Irfan_Arya_Syahputra.pdf", data: blob }).catch(() => {});
      }),
    );
  })();
  /* mobile menu */
  {
    const mb = document.getElementById("menu"),
      nv = document.getElementById("nav");
    mb.addEventListener("click", () => {
      const o = nv.classList.toggle("open");
      mb.setAttribute("aria-expanded", o);
      mb.textContent = o ? "Close" : "Menu";
    });
    nv.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        nv.classList.remove("open");
        mb.setAttribute("aria-expanded", "false");
        mb.textContent = "Menu";
      }
    });
  }
  /* hero photo stack: tap or click to bring the next photo to the front */
  {
    const st = document.getElementById("stack");
    let cards = [...st.querySelectorAll(".print")].reverse(),
      busy = false;
    /* back photos fan out to the sides so their silhouettes show; offsets scale with the stack width */
    const POS = [
      [0, 0, 4],
      [-0.14, -0.02, -8],
      [0.17, 0.05, 12],
    ];
    function lay() {
      const w = st.offsetWidth || 300;
      cards.forEach((c, i) => {
        const p = POS[i] || POS[2];
        c.style.setProperty("--x", Math.round(p[0] * w) + "px");
        c.style.setProperty("--y", Math.round(p[1] * w) + "px");
        c.style.setProperty("--r", p[2] + "deg");
        c.style.zIndex = 10 - i;
        c.classList.toggle("front", i === 0);
      });
    }
    lay();
    new ResizeObserver(lay).observe(st);
    function next() {
      if (busy) return;
      busy = true;
      const top = cards[0];
      top.classList.add("out");
      setTimeout(() => {
        cards.push(cards.shift());
        top.style.zIndex = 0;
        top.classList.remove("out");
        lay();
        setTimeout(() => (busy = false), 420);
      }, 320);
    }
    st.addEventListener("click", next);
    st.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        next();
      }
    });
  }
  /* system map in the featured card: SAP -> 10 production apps -> tickets, email reports, dashboards */
  {
    const sm = document.getElementById("sysmap"),
      sv = document.getElementById("smsvg"),
      NS = "http://www.w3.org/2000/svg";
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let paths = [],
      dots = [],
      tiles = [],
      live = false;
    const OUT = ["Tickets", "Email reports", "Dashboards"];
    function el(t, a) {
      const e = document.createElementNS(NS, t);
      for (const k in a) e.setAttribute(k, a[k]);
      sv.appendChild(e);
      return e;
    }
    function draw() {
      const W = sv.clientWidth,
        H = sv.clientHeight;
      if (!W) return;
      sv.innerHTML = "";
      paths = [];
      tiles = [];
      const narrow = W < 520;
      let sap,
        grp,
        outs = [],
        inP = [],
        outP = [];
      if (!narrow) {
        sap = { x: 0, y: H / 2 - 24, w: 74, h: 48 };
        grp = { x: 118, y: 26, w: Math.max(220, W - 118 - 170), h: H - 52 };
        OUT.forEach((t, i) => outs.push({ x: W - 136, y: 22 + i * ((H - 44 - 40) / 2), w: 136, h: 40, t }));
        inP.push(`M${sap.x + sap.w} ${sap.y + sap.h / 2} L${grp.x} ${grp.y + grp.h / 2}`);
        outs.forEach((o) =>
          outP.push(
            `M${grp.x + grp.w} ${grp.y + grp.h / 2} C${grp.x + grp.w + 30} ${grp.y + grp.h / 2} ${o.x - 30} ${o.y + o.h / 2} ${o.x} ${o.y + o.h / 2}`,
          ),
        );
      } else {
        sap = { x: W / 2 - 40, y: 0, w: 80, h: 44 };
        grp = { x: 0, y: 84, w: W, h: 184 };
        const ow = (W - 16) / 3;
        OUT.forEach((t, i) => outs.push({ x: i * (ow + 8), y: H - 48, w: ow, h: 48, t }));
        inP.push(`M${W / 2} ${sap.y + sap.h} L${W / 2} ${grp.y}`);
        outs.forEach((o) =>
          outP.push(
            `M${W / 2} ${grp.y + grp.h} C${W / 2} ${grp.y + grp.h + 24} ${o.x + o.w / 2} ${o.y - 24} ${o.x + o.w / 2} ${o.y}`,
          ),
        );
      }
      [...inP.map((d) => [d, 0]), ...outP.map((d) => [d, 1])].forEach(([d, o]) => {
        const p = el("path", { d, class: "sm-wire" });
        const L = p.getTotalLength();
        p.style.setProperty("--l", L);
        paths.push({ p, L, o });
      });
      el("rect", { x: sap.x, y: sap.y, width: sap.w, height: sap.h, rx: 6, class: "sm-sap" });
      const st = el("text", {
        x: sap.x + sap.w / 2,
        y: sap.y + sap.h / 2 + 5,
        "text-anchor": "middle",
        class: "sm-sapt",
      });
      st.textContent = "SAP";
      el("rect", { x: grp.x, y: grp.y, width: grp.w, height: grp.h, rx: 10, class: "sm-grp" });
      const cap = el("text", { x: grp.x + 14, y: grp.y + 22, class: "sm-cap" });
      cap.textContent = "10 production apps";
      const cols = 5,
        rows = 2,
        pad = 14,
        top = grp.y + 34,
        gw = (grp.w - pad * 2 - (cols - 1) * 10) / cols,
        gh = (grp.h - 34 - pad - (rows - 1) * 10) / rows;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = grp.x + pad + c * (gw + 10),
            y = top + r * (gh + 10);
          const t = el("rect", { x, y, width: gw, height: gh, rx: 5, class: "sm-tile" });
          tiles.push(t);
          el("rect", {
            x: x + 6,
            y: y + 6,
            width: Math.max(8, gw * 0.45),
            height: 4,
            rx: 2,
            class: "sm-top",
          });
          for (let i = 0; i < 3 && 10 + i * 8 < gh - 6; i++)
            el("rect", {
              x: x + 6,
              y: y + 14 + i * 8,
              width: (gw - 12) * (i === 2 ? 0.6 : 1),
              height: 4,
              rx: 2,
              class: "sm-bar",
            });
        }
      outs.forEach((o) => {
        el("rect", { x: o.x, y: o.y, width: o.w, height: o.h, rx: 6, class: "sm-out" });
        const t = el("text", {
          x: o.x + o.w / 2,
          y: o.y + o.h / 2 + 5,
          "text-anchor": "middle",
          class: "sm-outt",
        });
        t.textContent = o.t;
      });
      dots = [];
      paths.forEach((pp, i) => {
        const n = pp.o ? 2 : 4;
        for (let k = 0; k < n; k++) {
          const d = el("circle", { r: 3.5, class: "sm-dot" + (pp.o ? " o" : ""), cx: -20, cy: -20 });
          dots.push({ d, pp, t: k / n + Math.random() * 0.1, sp: pp.o ? 0.0045 : 0.006 });
        }
      });
      if (sm.classList.contains("on")) paths.forEach((pp) => (pp.p.style.transition = "none"));
    }
    const ro = new ResizeObserver(draw);
    ro.observe(sv);
    let last = 0,
      hotT = 0;
    function tick(ts) {
      const dt = Math.min(50, ts - last || 16);
      last = ts;
      if (live && !RM) {
        for (const o of dots) {
          o.t += (o.sp * dt) / 16;
          if (o.t > 1) o.t -= 1;
          const pt = o.pp.p.getPointAtLength(o.t * o.pp.L);
          o.d.setAttribute("cx", pt.x);
          o.d.setAttribute("cy", pt.y);
        }
        hotT += dt;
        if (hotT > 420 && tiles.length) {
          hotT = 0;
          const t = tiles[Math.floor(Math.random() * tiles.length)];
          t.classList.add("hot");
          setTimeout(() => t.classList.remove("hot"), 700);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    (sm._p || Promise.resolve()).then(() => {
      sm.classList.add("on");
      setTimeout(
        () => {
          live = true;
        },
        RM ? 0 : 900,
      );
    });
  }
  /* after the build: AI cursors follow the visitor and chat */
  const hbtn = document.getElementById("hbtn");
  let follow = false,
    hidden = false,
    px = innerWidth * 0.72,
    py = innerHeight * 0.62;
  let busy = false;
  addEventListener(
    "pointermove",
    (e) => {
      px = e.clientX;
      py = e.clientY;
      busy = !!(e.target.closest && e.target.closest("a,button,.work a,.feat,input"));
    },
    { passive: true },
  );
  addEventListener(
    "touchstart",
    (e) => {
      const t = e.touches[0];
      if (t) {
        px = t.clientX;
        py = t.clientY;
      }
    },
    { passive: true },
  );
  /* they trail behind and below the pointer, keep a personal-space radius, and back off further over links and buttons */
  const OFF = { D: [96, 78, 0.06], C: [160, 30, 0.05], F: [44, 146, 0.045], B: [164, 150, 0.035] };
  function loop(t) {
    if (!follow) return;
    for (const k in OFF) {
      const a = AG[k],
        o = OFF[k];
      if (a.ov && performance.now() - lastMove > 1200) {
        a.x += (a.ov.x - a.x) * 0.16;
        a.y += (a.ov.y - a.y) * 0.16;
        a.el.style.transform = `translate(${a.x}px,${a.y}px)`;
        a.el.classList.toggle("flip", a.x - scrollX > innerWidth - 240);
        continue;
      }
      const m = busy ? 1.45 : 1,
        cx = px + scrollX,
        cy = py + scrollY,
        sx = px > innerWidth - 280 ? -1 : 1,
        sy = py > innerHeight - 240 ? -1 : 1;
      const tx = cx + o[0] * m * sx + Math.sin(t / 900 + o[0]) * 6,
        ty = cy + o[1] * m * sy + Math.cos(t / 1100 + o[1]) * 6;
      a.x += (tx - a.x) * o[2];
      a.y += (ty - a.y) * o[2];
      let dx = a.x - cx,
        dy = a.y - cy,
        d = Math.hypot(dx, dy);
      const min = busy ? 170 : 110;
      if (d < min) {
        if (d < 1) {
          dx = o[0] * sx;
          dy = o[1] * sy;
          d = Math.hypot(dx, dy);
        }
        a.x += (dx / d) * (min - d) * 0.3;
        a.y += (dy / d) * (min - d) * 0.3;
      }
      a.el.style.transform = `translate(${a.x}px,${a.y}px)`;
      a.el.classList.toggle("flip", a.x - scrollX > innerWidth - 240);
    }
    requestAnimationFrame(loop);
  }
  const TALK = [
    [
      ["D", "they made it to the bottom"],
      ["C", "my headline did that"],
      ["F", "it was ten words"],
      ["C", "ten good words"],
    ],
    [
      ["F", "React or Angular"],
      ["B", "Irfan uses both"],
      ["D", "very diplomatic"],
    ],
    [
      ["C", "think they will email him"],
      ["F", "the button copies the address"],
      ["B", "tested it twice"],
      ["C", "copy that"],
    ],
    [
      ["D", "that blue is perfect"],
      ["C", "you say that every time"],
      ["D", "it is perfect every time"],
    ],
    [
      ["B", "15 minutes since my last SAP sync"],
      ["F", "we are not at the factory"],
      ["B", "old habits"],
    ],
    [
      ["F", "why are we following them"],
      ["D", "free tour"],
      ["C", "we call it onboarding"],
    ],
    [
      ["C", "who picked this font"],
      ["D", "Archivo, extra wide"],
      ["F", "it shouts a little"],
      ["D", "it is a poster"],
    ],
    [
      ["B", "is Irfan coming back"],
      ["C", "he is reviewing our code"],
      ["F", "every single line"],
      ["D", "as he should"],
    ],
    [
      ["D", "should we move the photo"],
      ["F", "nobody touches the photo"],
      ["B", "it is taped down anyway"],
    ],
    [
      ["B", "3,145 metres up Merbabu"],
      ["F", "I get dizzy at 10 pixels"],
      ["D", "and he still came back to code"],
    ],
    [
      ["F", "ten apps in four months"],
      ["B", "with a lot of coffee"],
      ["C", "and a little help from us"],
    ],
  ];
  let chatUntil = 0,
    tOrder = TALK.map((_, i) => i).sort(() => Math.random() - 0.5),
    ti = 0,
    chatT = [];
  function chat() {
    if (!follow || hidden) return;
    if (skitOn) {
      chatT.push(setTimeout(chat, 3000));
      return;
    }
    const conv = TALK[tOrder[ti++ % tOrder.length]];
    chatUntil = performance.now() + conv.length * 2500 + 600;
    conv.forEach(([k, txt], i) =>
      chatT.push(
        setTimeout(() => {
          if (follow && !hidden) say(AG[k], txt, 2300);
        }, i * 2500),
      ),
    );
    chatT.push(setTimeout(chat, conv.length * 2500 + 5000));
  }
  let lastHover = null,
    lastReact = 0;
  const REACT = [
    ["#cvdl", ["two pages, no fluff", "grab the CV", "recruiters love this button"]],
    ["#mail,#copy", ["go on, email him", "we would reply too"]],
    [".feat", ["ten apps, no big deal", "that one is my favourite"]],
    [".work a", ["I drew that one", "good pick"]],
    [".wall span", ["he actually uses that", "that one is real"]],
    [".stack", ["Merbabu, 3,145 mdpl. respect", "he chases sunrises", "tap it, there are more"]],
  ];
  document.addEventListener("pointerover", (e) => {
    if (!follow || hidden || !e.target.closest) return;
    for (const [sel, lines] of REACT) {
      const el = e.target.closest(sel);
      if (!el) continue;
      if (el === lastHover || Date.now() - lastReact < 7000) return;
      lastHover = el;
      lastReact = Date.now();
      const ks = Object.keys(OFF);
      say(
        AG[ks[Math.floor(Math.random() * ks.length)]],
        lines[Math.floor(Math.random() * lines.length)],
        2200,
      );
      return;
    }
  });

  /* idle skits: when the visitor stops moving for a few seconds, the AI cursors mess around with each other */
  let skitOn = false,
    lastMove = performance.now();
  addEventListener(
    "pointermove",
    () => {
      lastMove = performance.now();
    },
    { passive: true },
  );
  addEventListener(
    "scroll",
    () => {
      lastMove = performance.now();
    },
    { passive: true },
  );
  const wt = (ms) => new Promise((r) => setTimeout(r, ms));
  const inView = (el) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.bottom > 80 && r.top < innerHeight - 80 && r.right > 0 && r.left < innerWidth;
  };
  function stage() {
    const x = Math.min(Math.max(px + scrollX + 170, scrollX + 140), scrollX + innerWidth - 260),
      y = Math.min(Math.max(py + scrollY + 60, scrollY + 140), scrollY + innerHeight - 160);
    return { x, y };
  }
  const free = () => follow && !hidden && performance.now() - lastMove > 1200;
  const SKITS = {
    async tag() {
      const c = stage(),
        A = AG.D,
        B = AG.C;
      say(A, "tag, you are it", 1800);
      for (let i = 0; i < 70 && free(); i++) {
        const t = i / 9;
        B.ov = { x: c.x + Math.cos(t) * 90, y: c.y + Math.sin(t) * 55 };
        A.ov = { x: c.x + Math.cos(t - 0.9) * 90, y: c.y + Math.sin(t - 0.9) * 55 };
        await wt(50);
      }
      say(B, "not fair, you lag", 1800);
      await wt(900);
    },
    async select() {
      const c = stage(),
        A = AG.F,
        B = AG.B;
      B.ov = { x: c.x + 40, y: c.y + 20 };
      await wt(700);
      if (!free()) return;
      const bx = B.x - 14,
        by = B.y - 12;
      A.ov = { x: bx, y: by };
      await wt(600);
      const sel = document.createElement("div");
      sel.className = "sel";
      sel.style.cssText = `--c:var(--ora);left:${bx}px;top:${by}px;width:0;height:0`;
      layer.prepend(sel);
      sel.offsetWidth;
      sel.style.transition = "width .6s,height .6s";
      sel.style.width = "150px";
      sel.style.height = "64px";
      A.ov = { x: bx + 150, y: by + 64 };
      await wt(700);
      sel.dataset.s = "Data · AI";
      say(B, "I am not a layer", 1800);
      await wt(1500);
      say(A, "everything is a layer", 1800);
      await wt(1600);
      sel.remove();
    },
    async photos() {
      const st = document.getElementById("stack");
      if (!inView(st)) return SKITS.five();
      const r = st.getBoundingClientRect(),
        A = AG.D,
        B = AG.C;
      A.ov = { x: r.left + scrollX + r.width * 0.55, y: r.top + scrollY + r.height * 0.45 };
      await wt(900);
      if (!free()) return;
      A.el.classList.add("click");
      setTimeout(() => A.el.classList.remove("click"), 130);
      st.click();
      say(A, "ooh, Merbabu", 1600);
      B.ov = { x: A.ov.x + 90, y: A.ov.y + 70 };
      await wt(1500);
      say(B, "stop shuffling his photos", 1800);
      await wt(1200);
      say(A, "the page said tap them", 1800);
      await wt(1400);
    },
    async typo() {
      const tags = [...document.querySelectorAll("#wall span")].filter(inView);
      if (!tags.length) return SKITS.tag();
      const el = tags[Math.floor(Math.random() * tags.length)],
        orig = el.textContent,
        r = el.getBoundingClientRect(),
        A = AG.C,
        B = AG.F;
      A.ov = { x: r.right + scrollX - 4, y: r.top + scrollY + r.height * 0.55 };
      await wt(900);
      if (!free()) return;
      const fake = orig === "React" ? "Reakt" : orig.slice(0, -1) + "z";
      el.textContent = fake;
      say(A, "better", 1500);
      B.ov = { x: r.right + scrollX + 70, y: r.bottom + scrollY + 40 };
      await wt(1400);
      say(B, "that is a typo", 1600);
      await wt(1100);
      el.textContent = orig;
      say(A, "just testing you", 1700);
      await wt(1300);
    },
    async five() {
      const c = stage(),
        ks = Object.keys(OFF).sort(() => Math.random() - 0.5),
        A = AG[ks[0]],
        B = AG[ks[1]];
      A.ov = { x: c.x - 120, y: c.y };
      B.ov = { x: c.x + 120, y: c.y };
      await wt(600);
      A.ov = { x: c.x - 6, y: c.y };
      B.ov = { x: c.x + 6, y: c.y };
      await wt(500);
      [A, B].forEach((a) => {
        a.el.classList.add("click");
        setTimeout(() => a.el.classList.remove("click"), 140);
      });
      say(A, "high five", 1400);
      await wt(900);
      say(B, "ship it", 1500);
      await wt(1200);
    },
  };
  const SK_ORDER = ["tag", "photos", "select", "typo", "five"];
  let si = Math.floor(Math.random() * SK_ORDER.length);
  setInterval(async () => {
    if (skitOn || !free() || performance.now() - lastMove < 3500 || performance.now() < chatUntil) return;
    skitOn = true;
    try {
      await SKITS[SK_ORDER[si++ % SK_ORDER.length]]();
    } finally {
      for (const k in OFF) AG[k].ov = null;
      skitOn = false;
      lastMove = performance.now() - 2000;
      eggFound();
    }
  }, 1000);
  function startFollow() {
    if (follow || reduce) return;
    follow = true;
    layer.style.display = "";
    layer.classList.add("follow");
    layer.querySelectorAll(".sel").forEach((x) => x.remove());
    for (const k in OFF) {
      AG[k].el.style.transitionDuration = "0ms";
      AG[k].el.style.display = "";
    }
    requestAnimationFrame(loop);
    chatT.push(setTimeout(chat, 2600));
    hbtn.hidden = false;
  }
  function setHidden(h) {
    hidden = h;
    layer.style.display = h ? "none" : "";
    hbtn.textContent = h ? "Show cursors" : "Hide cursors";
    if (h) {
      chatT.forEach(clearTimeout);
      chatT = [];
    } else chatT.push(setTimeout(chat, 1500));
  }
  hbtn.addEventListener("click", () => setHidden(!hidden));
  /* status bar hint for the idle easter egg: alternates until the visitor has seen a skit */
  let found = false,
    hintT = null;
  function startHint() {
    if (reduce) return;
    let on = false;
    hintT = setInterval(() => {
      if (found || hidden) return;
      on = !on;
      stxt.textContent = on
        ? matchMedia("(max-width:600px)").matches
          ? "Psst, stay still"
          : "Psst, stop moving for a sec"
        : "Page built";
      document.querySelector(".status").classList.toggle("hint", on);
    }, 4500);
  }
  function eggFound() {
    if (found) return;
    found = true;
    clearInterval(hintT);
    const st = document.querySelector(".status");
    st.classList.add("hint");
    stxt.textContent = matchMedia("(max-width:600px)").matches
      ? "Easter egg found"
      : "You found the easter egg";
    setTimeout(() => {
      st.classList.remove("hint");
      stxt.textContent = "Page built";
    }, 5000);
  }
  function done() {
    finished = true;
    stxt.textContent = "Page built";
    sbtn.textContent = "Replay";
    startHint();
    const u = AG.U;
    if (u.el.style.display !== "none" && !skip) {
      say(u, "they are all yours", 1800);
      setTimeout(() => u.el.classList.add("bye"), 1900);
    } else u.el.style.display = "none";
    setTimeout(startFollow, skip ? 0 : 900);
  }
  function skipAll() {
    skip = true;
    targets.forEach(instant);
    done();
  }
  sbtn.addEventListener("click", () => (finished ? location.reload() : skipAll()));
  if (reduce) {
    targets.forEach((el) => el._r());
    layer.style.display = "none";
    done();
  } else $$("[data-sec]").forEach((s) => io.observe(s));
})();
