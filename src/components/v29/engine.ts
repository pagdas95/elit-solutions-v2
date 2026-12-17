/**
 * Imperative motion for the homepage, ported from the approved v29 prototype:
 * loader, scroll reveals, the three-layer pin, manifesto, case-study sheets,
 * Featured work scroll tilt, tile videos and the WebGL layered E.
 *
 * Everything reads the DOM rendered by the React sections (ids and classes),
 * and returns a cleanup function. Motion respects prefers-reduced-motion and
 * the header's motion switch (html[data-motion="off"]).
 */

type Mouse = { x: number; y: number; nx: number; ny: number };

export function motionOn(): boolean {
  return document.documentElement.getAttribute("data-motion") !== "off";
}

export function startHome(root: HTMLElement, opts: { quick?: boolean; sub?: boolean } = {}): () => void {
  const cleanups: (() => void)[] = [];
  const on = <K extends keyof WindowEventMap>(t: Window, ev: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
    t.addEventListener(ev, fn as EventListener, opts);
    cleanups.push(() => t.removeEventListener(ev, fn as EventListener, opts));
  };
  const onDoc = <K extends keyof DocumentEventMap>(ev: K, fn: (e: DocumentEventMap[K]) => void, opts?: AddEventListenerOptions) => {
    document.addEventListener(ev, fn as EventListener, opts);
    cleanups.push(() => document.removeEventListener(ev, fn as EventListener, opts));
  };
  const rafs = new Set<number>();
  const raf = (fn: FrameRequestCallback) => {
    const id = requestAnimationFrame((t) => {
      rafs.delete(id);
      fn(t);
    });
    rafs.add(id);
    return id;
  };

  let reduce = false;
  try {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {}
  let fine = false;
  try {
    fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  } catch {}
  const still = () => reduce || !motionOn();

  const state = {
    introT0: 0,
    mouse: { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0 } as Mouse,
    mouseSeen: false,
    layerQ: 0,
    layerAct: 0,
    layerIn: false,
  };

  // ---------- loader + reveals ----------
  const finishLoad = () => {
    state.introT0 = performance.now();
    root.setAttribute("data-loaded", "1");
    root.querySelector("#hero")?.querySelectorAll(".rv9").forEach((el) => el.setAttribute("data-in", "1"));
  };
  let io: IntersectionObserver | null = null;
  // The loader only plays on the first visit in a session.
  let seen = false;
  try {
    seen = sessionStorage.getItem("elit-loaded") === "1";
    sessionStorage.setItem("elit-loaded", "1");
  } catch {}
  if (!reduce) {
    root.setAttribute("data-js", "1");
    const lc = root.querySelector<HTMLElement>("#lc") ?? document.getElementById("lc");
    const lb = root.querySelector<HTMLElement>("#lbar") ?? document.getElementById("lbar");
    const t0 = performance.now();
    const quick = seen || !!opts.quick;
    const dur = quick ? 1 : 900;
    if (quick) root.setAttribute("data-quick", "1");
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      if (lc) lc.textContent = String(Math.round(e * 100)).padStart(3, "0");
      if (lb) lb.style.width = e * 100 + "%";
      if (k < 1) raf(tick);
      else {
        const t = setTimeout(finishLoad, quick ? 0 : 180);
        cleanups.push(() => clearTimeout(t));
      }
    };
    raf(tick);
    io = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting && root.hasAttribute("data-loaded")) {
            en.target.setAttribute("data-in", "1");
            io?.unobserve(en.target);
          }
        }),
      { threshold: 0.18 },
    );
    root.querySelectorAll(".rv9").forEach((el) => {
      if (!el.closest("#hero")) io?.observe(el);
    });
    cleanups.push(() => io?.disconnect());
  } else {
    root.setAttribute("data-loaded", "1");
  }

  // ---------- pointer + magnetic buttons ----------
  let magEl: HTMLElement | null = null;
  onDoc(
    "mousemove",
    (e) => {
      state.mouse.x = e.clientX;
      state.mouse.y = e.clientY;
      state.mouseSeen = true;
      state.mouse.nx = (e.clientX / innerWidth) * 2 - 1;
      state.mouse.ny = (e.clientY / innerHeight) * 2 - 1;
      const t = e.target as Element | null;
      const m = (t && t.closest ? t.closest(".mag") : null) as HTMLElement | null;
      if (magEl && magEl !== m) {
        magEl.style.transform = "";
        magEl = null;
      }
      if (m && !still() && fine) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
        magEl = m;
      }
    },
    { passive: true },
  );

  // ---------- three layers pin ----------
  const layersEl = root.querySelector<HTMLElement>("#layers");
  const lbar = root.querySelector<HTMLElement>(".lbar");
  const onLayers = () => {
    if (!layersEl) return;
    const vh = innerHeight;
    const r = layersEl.getBoundingClientRect();
    const q = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));
    state.layerQ = q;
    state.layerIn = r.top < vh * 0.6 && r.bottom > vh * 0.4;
    const a = q < 0.34 ? 0 : q < 0.67 ? 1 : 2;
    if (a !== state.layerAct) {
      state.layerAct = a;
      root.setAttribute("data-layer", String(a));
    }
    if (lbar) lbar.style.width = (q * 100).toFixed(1) + "%";
  };
  on(window, "scroll", onLayers, { passive: true });
  onLayers();

  // ---------- manifesto ----------
  const mani = root.querySelector<HTMLElement>(".mani");
  const mws = Array.from(root.querySelectorAll<HTMLElement>(".mw"));
  const onMani = () => {
    if (!mani || innerWidth <= 900) return;
    const r = mani.getBoundingClientRect();
    const q = Math.max(0, Math.min(1, (-r.top + innerHeight * 0.25) / Math.max(1, r.height - innerHeight * 0.6)));
    const n = Math.round(q * mws.length);
    mws.forEach((w, i) => (i < n ? w.setAttribute("data-lit", "") : w.removeAttribute("data-lit")));
  };
  on(window, "scroll", onMani, { passive: true });
  onMani();

  // ---------- case-study sheets ----------
  let openCase: HTMLElement | null = null;
  let lastFocus: HTMLElement | null = null;
  const openC = (i: number) => {
    const o = root.querySelector<HTMLElement>(`.gcase[data-i="${i}"]`);
    if (!o) return;
    lastFocus = document.activeElement as HTMLElement | null;
    openCase = o;
    o.hidden = false;
    document.documentElement.setAttribute("data-sheet", "1");
    window.dispatchEvent(new Event("elit:lock"));
    const sh = o.querySelector<HTMLElement>(".gsheet");
    if (sh) sh.scrollTop = 0;
    raf(() =>
      raf(() => {
        o.setAttribute("data-open", "1");
        o.querySelector<HTMLButtonElement>("button[data-gclose]")?.focus({ preventScroll: true });
      }),
    );
  };
  const closeC = (nav?: boolean) => {
    const o = openCase;
    if (!o) return;
    openCase = null;
    o.removeAttribute("data-open");
    document.documentElement.removeAttribute("data-sheet");
    window.dispatchEvent(new Event("elit:unlock"));
    const t = setTimeout(() => {
      if (!o.hasAttribute("data-open")) o.hidden = true;
    }, still() ? 0 : 500);
    cleanups.push(() => clearTimeout(t));
    if (!nav && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };
  const onCaseClick = (e: MouseEvent) => {
    const t = (e.target as Element | null)?.closest?.("[data-gopen],[data-gclose],[data-gclose-nav]");
    if (!t || !root.contains(t)) return;
    if (t.hasAttribute("data-gopen")) openC(+(t.getAttribute("data-gopen") || 0));
    else if (t.hasAttribute("data-gclose")) closeC();
    else closeC(true);
  };
  root.addEventListener("click", onCaseClick);
  cleanups.push(() => root.removeEventListener("click", onCaseClick));
  onDoc("keydown", (e) => {
    if (!openCase) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeC();
      return;
    }
    if (e.key === "Tab") {
      const f = Array.from(openCase.querySelectorAll<HTMLElement>("a[href],button"));
      if (!f.length) return;
      const a = f[0];
      const z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    }
  });

  // ---------- Featured work: scroll-driven tilt (Lusion-style) ----------
  const fw = root.querySelector<HTMLElement>(".fw");
  if (fw) {
    const items = Array.from(fw.querySelectorAll<HTMLElement>(".fwi"));
    if (!reduce) fw.setAttribute("data-scrub", "");
    const fio = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting) {
            en.target.setAttribute("data-in", "1");
            fio.unobserve(en.target);
          }
        }),
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    fio.observe(fw);
    items.forEach((it) => fio.observe(it));
    cleanups.push(() => fio.disconnect());
    let lastY = scrollY;
    let skew = 0;
    let visible = false;
    let loopId = 0;
    const loop = () => {
      loopId = 0;
      if (!visible) return;
      const y = scrollY;
      const v = y - lastY;
      lastY = y;
      const target = still() ? 0 : Math.max(-9, Math.min(9, v * 0.22));
      skew += (target - skew) * 0.12;
      const vh = innerHeight;
      items.forEach((it, i) => {
        const m = it.querySelector<HTMLElement>(".fwm");
        const p = it.querySelector<HTMLElement>(".fwp");
        const r = it.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        if (still()) {
          if (m) m.style.transform = "";
          if (p) p.style.transform = "";
          return;
        }
        const q = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.62)));
        const e = 1 - Math.pow(1 - q, 3);
        const rx = (1 - e) * 20 + skew * (i % 2 ? 0.8 : 1);
        const sc = 0.88 + 0.12 * e;
        const ty = (1 - e) * 80;
        if (m) m.style.transform = `perspective(1500px) rotateX(${rx.toFixed(2)}deg) translate3d(0,${ty.toFixed(1)}px,0) scale(${sc.toFixed(4)})`;
        if (p) p.style.transform = `translate3d(0,${(((r.top + r.height / 2) / vh - 0.5) * -40).toFixed(1)}px,0)`;
      });
      loopId = raf(loop);
    };
    const vio = new IntersectionObserver(
      (es) => {
        visible = es[0].isIntersecting;
        if (visible && !loopId) loopId = raf(loop);
      },
      { threshold: 0 },
    );
    vio.observe(fw);
    cleanups.push(() => vio.disconnect());
  }

  // ---------- tile videos: play only on screen, with motion on ----------
  const vids = Array.from(root.querySelectorAll<HTMLVideoElement>("video.fwv"));
  if (vids.length) {
    const vis = new Map<Element, boolean>();
    const sync = () => {
      const ok = !still();
      vids.forEach((v) => {
        v.muted = true;
        if (ok && vis.get(v)) v.play().catch(() => {});
        else v.pause();
      });
    };
    const vio2 = new IntersectionObserver(
      (es) => {
        es.forEach((en) => vis.set(en.target, en.isIntersecting));
        sync();
      },
      { threshold: 0.25 },
    );
    vids.forEach((v) => vio2.observe(v));
    const onMotion = () => sync();
    window.addEventListener("elit:motion", onMotion);
    cleanups.push(() => {
      vio2.disconnect();
      window.removeEventListener("elit:motion", onMotion);
    });
  }

  // ---------- WebGL layered E ----------
  // Started once the browser is idle (at most ~400ms in), so the text paints and the page
  // becomes usable before the 3D work begins.
  let stopGL: (() => void) | null = null;
  let booted = false;
  const bootGL = () => {
    if (booted) return;
    booted = true;
    try {
      stopGL = startGL(root, state, { reduce, fine, still, sub: !!opts.sub });
    } catch {
      root.setAttribute("data-gl", "off");
    }
  };
  if (typeof WebGLRenderingContext !== "undefined") root.setAttribute("data-gl", "on");
  const hasIdle = "requestIdleCallback" in window;
  const bootId = hasIdle ? window.requestIdleCallback(bootGL, { timeout: 400 }) : window.setTimeout(bootGL, 120);
  cleanups.push(() => {
    booted = true;
    if (hasIdle) window.cancelIdleCallback(bootId);
    else clearTimeout(bootId);
    stopGL?.();
  });

  return () => {
    cleanups.forEach((f) => f());
    rafs.forEach((id) => cancelAnimationFrame(id));
  };
}

type GLState = {
  introT0: number;
  mouse: Mouse;
  mouseSeen: boolean;
  layerQ: number;
  layerAct: number;
  layerIn: boolean;
};

type Prog = WebGLProgram & { u: Record<string, WebGLUniformLocation | null>; a: Record<string, number> };

function startGL(root: HTMLElement, S: GLState, o: { reduce: boolean; fine: boolean; still: () => boolean; sub?: boolean }): (() => void) | null {
  const { reduce, fine } = o;
  // Next keeps visited pages in the DOM (hidden), so look only inside this page's root:
  // document.getElementById would find another page's canvas, hero or CTA.
  let cv = root.querySelector<HTMLCanvasElement>("canvas#gl");
  const ctxOpts = { antialias: true, alpha: true, premultipliedAlpha: false };
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = cv ? (cv.getContext("webgl", ctxOpts) as WebGLRenderingContext | null) : null;
    // Coming back to a page whose context we released: start on a fresh canvas.
    if (gl && cv && gl.isContextLost()) {
      const fresh = cv.cloneNode(false) as HTMLCanvasElement;
      fresh.style.display = "";
      cv.replaceWith(fresh);
      cv = fresh;
      gl = fresh.getContext("webgl", ctxOpts) as WebGLRenderingContext | null;
    }
    if (cv) cv.style.display = "";
  } catch {
    gl = null;
  }
  // No graphics chip (software rendering: hardware acceleration off, some VMs and old PCs):
  // the 3D would draw on the CPU and make the whole page sluggish, so keep the static E instead.
  if (gl) {
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      gl = null;
    }
  }
  if (!gl || !cv) {
    root.setAttribute("data-gl", "off");
    // A canvas without a live context can paint white in Chrome when shown again: hide it.
    if (cv) cv.style.display = "none";
    return null;
  }
  const g = gl;
  root.setAttribute("data-gl", "on");
  const sh = (type: number, src: string) => {
    const s = g.createShader(type)!;
    g.shaderSource(s, src);
    g.compileShader(s);
    if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error("shader: " + g.getShaderInfoLog(s));
    return s;
  };
  const prog = (vs: string, fs: string): Prog => {
    const p = g.createProgram()! as Prog;
    g.attachShader(p, sh(g.VERTEX_SHADER, vs));
    g.attachShader(p, sh(g.FRAGMENT_SHADER, fs));
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error("link: " + g.getProgramInfoLog(p));
    p.u = {};
    p.a = {};
    return p;
  };
  const U = (p: Prog, n: string) => {
    if (!(n in p.u)) p.u[n] = g.getUniformLocation(p, n);
    return p.u[n];
  };
  const A = (p: Prog, n: string) => {
    if (!(n in p.a)) p.a[n] = g.getAttribLocation(p, n);
    return p.a[n];
  };
  const PE = prog(
    "attribute vec3 p;attribute vec3 n;attribute float e;uniform mat4 uP,uV,uM;varying vec3 vN,vW;varying float vE;void main(){vec4 w=uM*vec4(p,1.);vW=w.xyz;vN=(uM*vec4(n,0.)).xyz;vE=e;gl_Position=uP*uV*w;}",
    "precision mediump float;uniform vec3 uC,uEye,uL;uniform float uGlow,uAlpha,uT,uBloom;varying vec3 vN,vW;varying float vE;" +
      "vec3 env(vec3 r){float y=r.y*.5+.5;vec3 a=mix(vec3(.015,.02,.05),vec3(.06,.32,.48),smoothstep(.42,.95,y));a+=vec3(.55,.42,1.)*smoothstep(.35,0.,abs(y-.62))*.55*smoothstep(.9,.1,abs(r.x));a+=vec3(1.)*pow(max(r.y,0.),18.)*1.1;a+=vec3(.2,.9,1.)*pow(max(-r.x,0.),10.)*.5;return a;}" +
      "void main(){vec3 N=normalize(vN);vec3 V=normalize(uEye-vW);if(dot(N,V)<0.)N=-N;vec3 R=reflect(-V,N);float fr=pow(1.-max(dot(N,V),0.),3.);vec3 L=normalize(uL-vW);float d=max(dot(N,L),0.);vec3 H=normalize(L+V);float sp=pow(max(dot(N,H),0.),110.);" +
      "vec3 ir=.5+.5*cos(6.2832*(fr*1.1+vec3(0.,.33,.67))+uT*.25);" +
      "vec3 c=uC*(.06+.5*d)*(.45+.55*uGlow)+env(R)*(.35+.9*fr)*mix(vec3(1.),uC,.4)+uC*fr*1.25*uGlow+ir*fr*.22+vec3(1.)*sp*1.1+uC*vE*.9*uGlow;" +
      "if(uBloom>.5){c=uC*(fr*1.3+.18+vE*1.4)*uGlow+vec3(1.)*sp*.7;}" +
      "gl_FragColor=vec4(c,uAlpha);}",
  );
  const PP = prog(
    "attribute vec3 p;attribute vec3 c;attribute float s;attribute vec3 tg;attribute float w;uniform mat4 uP,uV,uEM;uniform float uT,uPx,uMix,uRot,uAsp,uRep,uSz,uBr,uRR,uRK,uWave,uTw;uniform vec2 uMs;varying vec3 vC;varying float vA;" +
      "void main(){vec3 q=p;q.y+=sin(uT*.25+p.x*1.7)*uWave;q.x+=cos(uT*.2+p.z*1.3)*uWave;float cr=cos(uRot),sr=sin(uRot);q=vec3(cr*q.x+sr*q.z,q.y,-sr*q.x+cr*q.z);" +
      "float m=clamp(uMix*w,0.,1.);m=m*m*(3.-2.*m);vec3 t=(uEM*vec4(tg,1.)).xyz;q=mix(q,t,m);vec4 mv=uV*vec4(q,1.);vec4 cp=uP*mv;vec2 nd=cp.xy/cp.w;vec2 dd=(nd-uMs)*vec2(uAsp,1.);float r2=dot(dd,dd);float f=uRep*exp(-r2/uRR);nd+=dd/(sqrt(r2)+.0001)*f*uRK/vec2(uAsp,1.);cp.xy=nd*cp.w;gl_Position=cp;float tw=1.+uTw*sin(uT*3.+p.x*13.+p.z*7.);float sz=mix(s*uSz*tw,2.6,m)*(1.+f*1.1);" +
      "gl_PointSize=mv.z<-.6?sz*uPx/(-mv.z):0.;vC=mix(c,vec3(.75,.97,1.),f*.6);vA=clamp(1.4+mv.z*.07,0.,1.)*(1.+m*.8)*(1.+f*2.2)*uBr*(1.+.35*uTw*(tw-1.));}",
    "precision mediump float;varying vec3 vC;varying float vA;void main(){float a=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(vC,a*vA*.85);}",
  );
  const QVS = "attribute vec2 a;varying vec2 vU;void main(){vU=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
  const PB = prog(
    QVS,
    "precision mediump float;uniform sampler2D uTex;uniform vec2 uDir;varying vec2 vU;void main(){vec4 c=texture2D(uTex,vU)*.227027;c+=texture2D(uTex,vU+uDir*1.3846)*.316216;c+=texture2D(uTex,vU-uDir*1.3846)*.316216;c+=texture2D(uTex,vU+uDir*3.2308)*.07027;c+=texture2D(uTex,vU-uDir*3.2308)*.07027;gl_FragColor=c;}",
  );
  const PC = prog(QVS, "precision mediump float;uniform sampler2D uTex;uniform float uK;varying vec2 vU;void main(){gl_FragColor=texture2D(uTex,vU)*uK;}");
  const qb = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, qb);
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), g.STATIC_DRAW);

  // ---------- geometry: bevelled extrusion of the three logo polygons ----------
  type V2 = [number, number];
  const polys: V2[][] = [
    [[0, 38], [63.5, 0], [100, 21], [72.5, 37], [63, 31.5], [0, 68]],
    [[0.5, 83], [65, 45.5], [93.5, 61.75], [13, 109], [0.5, 101.75]],
    [[15, 110.5], [41.75, 95], [49.25, 99.5], [71.75, 86.25], [100, 103], [50.5, 131.75]],
  ];
  const SC0 = 0.02, D = 0.2, BV = 0.035;
  const pinT = (P: V2, A2: V2, B2: V2, C2: V2) => {
    const s = (a: V2, b: V2, c: V2) => (a[0] - c[0]) * (b[1] - c[1]) - (b[0] - c[0]) * (a[1] - c[1]);
    const d1 = s(P, A2, B2), d2 = s(P, B2, C2), d3 = s(P, C2, A2);
    return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
  };
  const tri = (p: V2[]) => {
    const n = p.length, V: number[] = [], out: number[] = [];
    let guard = 0;
    for (let i = 0; i < n; i++) V.push(i);
    while (V.length > 3 && guard++ < 300) {
      for (let k = 0; k < V.length; k++) {
        const i0 = V[(k + V.length - 1) % V.length], i1 = V[k], i2 = V[(k + 1) % V.length];
        const a = p[i0], b = p[i1], c = p[i2];
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) <= 0) continue;
        let ok = true;
        for (let m = 0; m < V.length; m++) {
          const vi = V[m];
          if (vi === i0 || vi === i1 || vi === i2) continue;
          if (pinT(p[vi], a, b, c)) {
            ok = false;
            break;
          }
        }
        if (!ok) continue;
        out.push(i0, i1, i2);
        V.splice(k, 1);
        break;
      }
    }
    out.push(V[0], V[1], V[2]);
    return out;
  };
  const nrm = (x: number, y: number): V2 => {
    const l = Math.hypot(x, y) || 1;
    return [x / l, y / l];
  };
  const inset = (p: V2[], b: number) => {
    const n = p.length, out: V2[] = [];
    for (let i = 0; i < n; i++) {
      const a = p[(i + n - 1) % n], c = p[i], d = p[(i + 1) % n];
      const e1 = nrm(c[0] - a[0], c[1] - a[1]), e2 = nrm(d[0] - c[0], d[1] - c[1]);
      const n1: V2 = [e1[1], -e1[0]], n2: V2 = [e2[1], -e2[0]];
      const m = nrm(n1[0] + n2[0], n1[1] + n2[1]);
      const cs = m[0] * n1[0] + m[1] * n1[1];
      const k = b / Math.max(cs, 0.35);
      out.push([c[0] - m[0] * k, c[1] - m[1] * k]);
    }
    return out;
  };
  const targets: number[] = [], tcols: number[][] = [];
  const cols = [[0.22, 0.91, 1.0], [0.23, 0.51, 0.96], [0.55, 0.36, 0.96]];
  const mkBuf = (a: number[]) => {
    const bb = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, bb);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(a), g.STATIC_DRAW);
    return bb;
  };
  const meshes = polys.map((poly, li) => {
    const P: V2[] = poly.map((v) => [(v[0] - 50) * SC0, (66 - v[1]) * SC0]);
    let ar = 0;
    for (let i = 0; i < P.length; i++) {
      const q = P[(i + 1) % P.length];
      ar += P[i][0] * q[1] - q[0] * P[i][1];
    }
    if (ar < 0) P.reverse();
    const I = inset(P, BV), ti = tri(I), pos: number[] = [], nor: number[] = [], ed: number[] = [];
    const h = D / 2, hb = D / 2 - BV;
    const v = (x: number, y: number, z: number, nx: number, ny: number, nz: number, e: number) => {
      pos.push(x, y, z);
      nor.push(nx, ny, nz);
      ed.push(e);
    };
    for (let i = 0; i < ti.length; i++) {
      const a = I[ti[i]];
      v(a[0], a[1], h, 0, 0, 1, 0);
    }
    for (let i = ti.length - 1; i >= 0; i--) {
      const b2 = I[ti[i]];
      v(b2[0], b2[1], -h, 0, 0, -1, 0);
    }
    const n = P.length;
    const quad = (q4: number[][], nx: number, ny: number, nz: number, e: number) => {
      [0, 1, 2, 0, 2, 3].forEach((k) => {
        const w = q4[k];
        v(w[0], w[1], w[2], nx, ny, nz, e);
      });
    };
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, Pi = P[i], Pj = P[j], Ii = I[i], Ij = I[j];
      const o2 = nrm(Pj[1] - Pi[1], -(Pj[0] - Pi[0])), r2 = Math.SQRT1_2;
      quad([[Pi[0], Pi[1], hb], [Pj[0], Pj[1], hb], [Pj[0], Pj[1], -hb], [Pi[0], Pi[1], -hb]], o2[0], o2[1], 0, 0.12);
      quad([[Pi[0], Pi[1], hb], [Pj[0], Pj[1], hb], [Ij[0], Ij[1], h], [Ii[0], Ii[1], h]], o2[0] * r2, o2[1] * r2, r2, 1);
      quad([[Pi[0], Pi[1], -hb], [Pj[0], Pj[1], -hb], [Ij[0], Ij[1], -h], [Ii[0], Ii[1], -h]], o2[0] * r2, o2[1] * r2, -r2, 1);
    }
    // particle targets on the front face
    const tris: [V2, V2, V2, number][] = [];
    let tot = 0;
    for (let i = 0; i < ti.length; i += 3) {
      const A3 = I[ti[i]], B3 = I[ti[i + 1]], C3 = I[ti[i + 2]];
      const aa = Math.abs((B3[0] - A3[0]) * (C3[1] - A3[1]) - (B3[1] - A3[1]) * (C3[0] - A3[0])) / 2;
      tot += aa;
      tris.push([A3, B3, C3, tot]);
    }
    const cnt = Math.round((innerWidth < 800 ? 220 : 480) * [1.07, 1.0, 0.75][li]);
    for (let t2 = 0; t2 < cnt; t2++) {
      const rr = Math.random() * tot;
      const T3 = tris.find((x) => x[3] >= rr) || tris[0];
      let u = Math.random(), w2 = Math.random();
      if (u + w2 > 1) {
        u = 1 - u;
        w2 = 1 - w2;
      }
      targets.push(T3[0][0] + u * (T3[1][0] - T3[0][0]) + w2 * (T3[2][0] - T3[0][0]), T3[0][1] + u * (T3[1][1] - T3[0][1]) + w2 * (T3[2][1] - T3[0][1]), h + 0.01);
      tcols.push(cols[li]);
    }
    return { bp: mkBuf(pos), bn: mkBuf(nor), be: mkBuf(ed), count: pos.length / 3 };
  });

  // ---------- particles (preset "Nebula + Warp swirl") ----------
  const NT = targets.length / 3, NP = innerWidth < 800 ? 2800 : 7000;
  const pp: number[] = [], pc: number[] = [], ps: number[] = [], ptg: number[] = [], pw: number[] = [];
  const pal = [[0.22, 0.91, 1.0], [0.23, 0.51, 0.96], [0.55, 0.36, 0.96], [0.8, 0.86, 0.95]];
  for (let i = 0; i < NP; i++) {
    const r = 2.2 + Math.pow(Math.random(), 0.6) * 9, th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1);
    pp.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.7, r * Math.sin(ph) * Math.sin(th) - 2);
    if (i < NT) {
      const tc = tcols[i];
      pc.push(tc[0], tc[1], tc[2]);
      ptg.push(targets[i * 3], targets[i * 3 + 1], targets[i * 3 + 2]);
      pw.push(1);
      ps.push(1.8 + Math.random() * 2.4);
    } else {
      const c = pal[(Math.random() * pal.length) | 0];
      pc.push(c[0], c[1], c[2]);
      ptg.push(0, 0, 0);
      pw.push(0);
      ps.push(Math.random() < 0.06 ? 7 + Math.random() * 6 : 1.6 + Math.random() * 3.2);
    }
  }
  const pbufs: [WebGLBuffer | null, string, number][] = [
    [mkBuf(pp), "p", 3],
    [mkBuf(pc), "c", 3],
    [mkBuf(ps), "s", 1],
    [mkBuf(ptg), "tg", 3],
    [mkBuf(pw), "w", 1],
  ];
  const PFX = { count: 5000, sz: 1.7, br: 1.25, rr: 0.065, rk: 0.22, rot: 0.1, wave: 0.26, tw: 0.5 };

  // ---------- bloom targets ----------
  type FBO = { t: WebGLTexture | null; f: WebGLFramebuffer | null; rb: WebGLRenderbuffer | null; w: number; h: number; ok: boolean };
  const fbo = (w: number, h: number, depth: boolean): FBO => {
    const t = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, t);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    const f = g.createFramebuffer();
    g.bindFramebuffer(g.FRAMEBUFFER, f);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0);
    let rb: WebGLRenderbuffer | null = null;
    if (depth) {
      rb = g.createRenderbuffer();
      g.bindRenderbuffer(g.RENDERBUFFER, rb);
      g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT16, w, h);
      g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, rb);
    }
    const ok = g.checkFramebufferStatus(g.FRAMEBUFFER) === g.FRAMEBUFFER_COMPLETE;
    g.bindFramebuffer(g.FRAMEBUFFER, null);
    return { t, f, rb, w, h, ok };
  };
  const kill = (x: FBO | null) => {
    if (!x) return;
    g.deleteTexture(x.t);
    g.deleteFramebuffer(x.f);
    if (x.rb) g.deleteRenderbuffer(x.rb);
  };
  let bA: FBO | null = null, bB: FBO | null = null, bloomOn = true;

  // ---------- math ----------
  type M4 = number[];
  const persp = (f: number, a: number, n: number, fa: number): M4 => {
    const t = 1 / Math.tan(f / 2), nf = 1 / (n - fa);
    return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) * nf, -1, 0, 0, 2 * fa * n * nf, 0];
  };
  const mul = (a: M4, b: M4): M4 => {
    const out = new Array(16);
    for (let c = 0; c < 4; c++)
      for (let r = 0; r < 4; r++) {
        let s = 0;
        for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
        out[c * 4 + r] = s;
      }
    return out;
  };
  const T = (x: number, y: number, z: number): M4 => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const RY = (a: number): M4 => {
    const c = Math.cos(a), s = Math.sin(a);
    return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  };
  const RX = (a: number): M4 => {
    const c = Math.cos(a), s = Math.sin(a);
    return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
  };
  const RZ = (a: number): M4 => {
    const c = Math.cos(a), s = Math.sin(a);
    return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  };
  const SCm = (s: number): M4 => [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1];
  const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const sm = (x: number) => {
    x = cl(x, 0, 1);
    return x * x * (3 - 2 * x);
  };
  const st = { x: 1.3, y: 0, sc: 1, sep: 0, ry: 0.6, rx: -0.3 };
  let clock = 0, last = performance.now();
  let msx = 0, msy = 0, rep = 0, pRot = 0, dim = 1;
  const ctaEl = root.querySelector<HTMLElement>("#cta"), heroEl = root.querySelector<HTMLElement>("#hero"), layersEl = root.querySelector<HTMLElement>("#layers");

  const drawE = (base: M4, M_off: (i: number) => M4, bloom: boolean, alpha: number, act: number) => {
    const lp = A(PE, "p"), ln = A(PE, "n"), le = A(PE, "e");
    meshes.forEach((m, i) => {
      const M = mul(base, M_off(i));
      const gl2 = act < 0 ? 0.8 : act === i ? 1.2 : 0.22;
      g.uniformMatrix4fv(U(PE, "uM"), false, M);
      g.uniform3fv(U(PE, "uC"), cols[i]);
      g.uniform1f(U(PE, "uGlow"), gl2);
      g.uniform1f(U(PE, "uBloom"), bloom ? 1 : 0);
      g.uniform1f(U(PE, "uAlpha"), alpha);
      g.bindBuffer(g.ARRAY_BUFFER, m.bp);
      g.enableVertexAttribArray(lp);
      g.vertexAttribPointer(lp, 3, g.FLOAT, false, 0, 0);
      g.bindBuffer(g.ARRAY_BUFFER, m.bn);
      g.enableVertexAttribArray(ln);
      g.vertexAttribPointer(ln, 3, g.FLOAT, false, 0, 0);
      g.bindBuffer(g.ARRAY_BUFFER, m.be);
      g.enableVertexAttribArray(le);
      g.vertexAttribPointer(le, 1, g.FLOAT, false, 0, 0);
      g.drawArrays(g.TRIANGLES, 0, m.count);
    });
    g.disableVertexAttribArray(lp);
    g.disableVertexAttribArray(ln);
    g.disableVertexAttribArray(le);
  };
  const quadDraw = (p: Prog) => {
    const la = A(p, "a");
    g.bindBuffer(g.ARRAY_BUFFER, qb);
    g.enableVertexAttribArray(la);
    g.vertexAttribPointer(la, 2, g.FLOAT, false, 0, 0);
    g.drawArrays(g.TRIANGLES, 0, 6);
    g.disableVertexAttribArray(la);
  };

  let rafId = 0;
  // Adaptive quality: measure real frame times; slow devices drop to a lighter E (no glow,
  // lower resolution, fewer particles), and very slow ones stop the 3D and keep the page still.
  let tier = 0, fSum = 0, fN = 0, warm = 45;
  let visible = true;
  const vis = new IntersectionObserver(
    (es) => {
      visible = es[0].isIntersecting;
      if (visible && !rafId && !document.hidden) rafId = requestAnimationFrame(loop);
    },
    { threshold: 0 },
  );
  // The canvas is fixed; stop drawing when the page is hidden or the E has no section to sit in.
  vis.observe(root);
  const onVis = () => {
    if (!document.hidden && !rafId) rafId = requestAnimationFrame(loop);
  };
  document.addEventListener("visibilitychange", onVis);

  function loop(now: number) {
    rafId = document.hidden || !visible ? 0 : requestAnimationFrame(loop);
    const raw = now - last;
    const dt = Math.min(0.05, raw / 1000);
    last = now;
    if (warm > 0) warm--;
    else if (raw < 250) {
      fSum += raw;
      fN++;
      if (fN >= 90) {
        const avg = fSum / fN;
        fSum = 0;
        fN = 0;
        // tier 1 below ~28 fps (phones in low-power mode run at 30 and stay full); tier 2 below ~22 fps
        if ((tier === 0 && avg > 36) || (tier === 1 && avg > 45)) {
          tier++;
          root.setAttribute("data-gl-tier", String(tier));
          if (tier === 2) {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = 0;
            visible = false;
            g.clearColor(0, 0, 0, 0);
            g.clear(g.COLOR_BUFFER_BIT);
            root.setAttribute("data-gl", "off");
            cv!.style.display = "none";
            vis.disconnect();
            return;
          }
          warm = 20;
        }
      }
    }
    const moving = !o.still();
    if (moving) clock += dt;
    const dpr = Math.min(window.devicePixelRatio || 1, tier ? 1 : 1.75), W = cv!.clientWidth, H = cv!.clientHeight;
    if (cv!.width !== Math.round(W * dpr) || cv!.height !== Math.round(H * dpr) || !bA) {
      cv!.width = Math.round(W * dpr);
      cv!.height = Math.round(H * dpr);
      kill(bA);
      kill(bB);
      const bw = Math.max(64, cv!.width >> 2), bh = Math.max(64, cv!.height >> 2);
      bA = fbo(bw, bh, true);
      bB = fbo(bw, bh, false);
      bloomOn = bA.ok && bB.ok;
    }
    const vh = innerHeight, aspect = W / Math.max(1, H), narrow = aspect < 0.95;
    // intro: particles form the E, then the solid E appears and particles release
    const it = S.introT0 ? (now - S.introT0) / 1000 : reduce ? 99 : -1;
    let mix = it < 0 ? 0 : it < 1.6 ? sm(it / 1.6) : 1 - sm((it - 2.0) / 1.2);
    let alphaE = it < 0 ? 0 : sm((it - 1.15) / 0.9);
    if (reduce) {
      mix = 0;
      alphaE = 1;
    }
    const mid = !narrow && aspect < 1.55;
    const t = {
      x: narrow ? 0 : mid ? 1.85 : Math.min(2.4, 1.03 * aspect),
      y: narrow ? 1.25 : 0.05,
      sc: narrow ? 0.5 : mid ? 0.78 : 0.95,
      sep: 0,
      ry: 0.55 + clock * 0.3,
      rx: -0.28,
      act: -1,
    };
    // On phones the E shares the screen with text: dim it behind the layers and the closing headline.
    let dimT = 1;
    if (it >= 0 && it < 3.2) t.ry = 0.5 + sm(it / 3.2) * 0.4;
    if (layersEl && S.layerIn) {
      const q = S.layerQ;
      t.sep = ease(cl(q * 1.6, 0, 1)) * 1.05;
      t.ry = clock * 0.18 + q * 3.6 + 0.5;
      t.rx = -0.42;
      t.x = narrow ? 0 : 1.0;
      t.y = narrow ? 1.0 : 0;
      t.sc = narrow ? 0.55 : 0.95;
      t.act = S.layerAct;
      if (narrow) dimT = 0.35;
    }
    if (ctaEl) {
      const rc = ctaEl.getBoundingClientRect(), cq = cl(1 - rc.top / vh, 0, 1);
      if (cq > 0.02) {
        t.x = 0;
        // sit behind the headline, clear of the buttons and the small print
        t.y = narrow ? 0.9 : 0.78;
        t.sc = lerp(0.6, narrow ? 0.6 : 1.0, ease(cq));
        if (narrow) dimT = 0.35;
        t.sep = 0;
        t.rx = -0.25;
        t.ry = clock * 0.3;
        t.act = -1;
      }
    }
    if (heroEl) {
      const rh = heroEl.getBoundingClientRect();
      if (rh.bottom > vh * 0.5 && rh.top > -vh * 0.5) t.sep = Math.max(t.sep, cl(-rh.top / vh, 0, 1) * 0.35);
    }
    // Inner pages: the E only appears beside the hero and behind the closing call to action.
    if (o.sub && heroEl) {
      const ctaIn = !!ctaEl && ctaEl.getBoundingClientRect().top < vh * 0.55;
      if (heroEl.getBoundingClientRect().bottom < vh * 0.4 && !ctaIn) dimT = 0;
    }
    const k = reduce ? 1 : 0.075;
    dim = lerp(dim, dimT, k);
    alphaE *= dim;
    st.x = lerp(st.x, t.x, k);
    st.y = lerp(st.y, t.y, k);
    st.sc = lerp(st.sc, t.sc, k);
    st.sep = lerp(st.sep, t.sep, k);
    st.rx = lerp(st.rx, t.rx + (reduce ? 0 : S.mouse.ny * 0.18), k);
    st.ry = lerp(st.ry, t.ry + (reduce ? 0 : S.mouse.nx * 0.35), k);
    const P = persp(0.62, aspect, 0.1, 60), eye = [S.mouse.nx * 0.25, -S.mouse.ny * 0.15, 6.2], V = T(-eye[0], -eye[1], -eye[2]);
    const base = mul(T(st.x, st.y, 0), mul(RX(st.rx), mul(RY(st.ry), mul(RZ(Math.sin(clock * 0.5) * 0.04), SCm(st.sc)))));
    const offF = (i: number) => {
      const off = [1, 0, -1][i];
      return T(0, off * st.sep * 0.55, -off * st.sep * 0.9 + Math.sin(clock * 1.2 + i) * 0.03);
    };
    const light = [S.mouse.nx * 3.2, -S.mouse.ny * 2.2 + 0.6, 3.4];
    // ---- main pass ----
    g.bindFramebuffer(g.FRAMEBUFFER, null);
    g.viewport(0, 0, cv!.width, cv!.height);
    g.clearColor(0, 0, 0, 0);
    g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.useProgram(PP);
    g.disable(g.DEPTH_TEST);
    g.enable(g.BLEND);
    g.blendFunc(g.SRC_ALPHA, g.ONE);
    g.uniformMatrix4fv(U(PP, "uP"), false, P);
    g.uniformMatrix4fv(U(PP, "uV"), false, V);
    g.uniformMatrix4fv(U(PP, "uEM"), false, base);
    const heroOn = heroEl ? heroEl.getBoundingClientRect().bottom > H * 0.35 : true;
    msx = lerp(msx, (S.mouse.x / Math.max(1, W)) * 2 - 1, 0.18);
    msy = lerp(msy, -((S.mouse.y / Math.max(1, H)) * 2 - 1), 0.18);
    rep = lerp(rep, fine && moving && S.mouseSeen ? (heroOn ? 1 : 0.45) : 0, 0.06);
    g.uniform2f(U(PP, "uMs"), msx, msy);
    g.uniform1f(U(PP, "uAsp"), aspect);
    g.uniform1f(U(PP, "uRep"), rep);
    g.uniform1f(U(PP, "uT"), clock);
    g.uniform1f(U(PP, "uPx"), dpr * (H / 900) * 1.9);
    g.uniform1f(U(PP, "uMix"), mix);
    pRot += dt * (moving ? PFX.rot : 0);
    g.uniform1f(U(PP, "uRot"), pRot);
    g.uniform1f(U(PP, "uSz"), PFX.sz);
    g.uniform1f(U(PP, "uBr"), PFX.br);
    g.uniform1f(U(PP, "uRR"), PFX.rr);
    g.uniform1f(U(PP, "uRK"), PFX.rk);
    g.uniform1f(U(PP, "uWave"), PFX.wave);
    g.uniform1f(U(PP, "uTw"), reduce ? 0 : PFX.tw);
    pbufs.forEach((b) => {
      const l = A(PP, b[1]);
      g.bindBuffer(g.ARRAY_BUFFER, b[0]);
      g.enableVertexAttribArray(l);
      g.vertexAttribPointer(l, b[2], g.FLOAT, false, 0, 0);
    });
    g.drawArrays(g.POINTS, 0, Math.max(NT, Math.min(NP, Math.round((innerWidth < 800 ? 0.4 : 1) * (tier ? 0.4 : 1) * PFX.count))));
    pbufs.forEach((b) => g.disableVertexAttribArray(A(PP, b[1])));
    if (alphaE > 0.01) {
      g.useProgram(PE);
      g.enable(g.DEPTH_TEST);
      if (alphaE < 0.99) {
        g.enable(g.BLEND);
        g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
      } else g.disable(g.BLEND);
      g.uniformMatrix4fv(U(PE, "uP"), false, P);
      g.uniformMatrix4fv(U(PE, "uV"), false, V);
      g.uniform3fv(U(PE, "uEye"), eye);
      g.uniform3fv(U(PE, "uL"), light);
      g.uniform1f(U(PE, "uT"), clock);
      drawE(base, offF, false, alphaE, t.act);
      // ---- bloom ----
      if (bloomOn && !tier && bA && bB) {
        g.bindFramebuffer(g.FRAMEBUFFER, bA.f);
        g.viewport(0, 0, bA.w, bA.h);
        g.clearColor(0, 0, 0, 0);
        g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
        g.disable(g.BLEND);
        g.enable(g.DEPTH_TEST);
        drawE(base, offF, true, alphaE, t.act);
        g.disable(g.DEPTH_TEST);
        g.useProgram(PB);
        g.activeTexture(g.TEXTURE0);
        g.uniform1i(U(PB, "uTex"), 0);
        for (let pass = 0; pass < 2; pass++) {
          g.bindFramebuffer(g.FRAMEBUFFER, bB.f);
          g.viewport(0, 0, bB.w, bB.h);
          g.bindTexture(g.TEXTURE_2D, bA.t);
          g.uniform2f(U(PB, "uDir"), (1.6 + pass) / bA.w, 0);
          quadDraw(PB);
          g.bindFramebuffer(g.FRAMEBUFFER, bA.f);
          g.viewport(0, 0, bA.w, bA.h);
          g.bindTexture(g.TEXTURE_2D, bB.t);
          g.uniform2f(U(PB, "uDir"), 0, (1.6 + pass) / bA.h);
          quadDraw(PB);
        }
        g.bindFramebuffer(g.FRAMEBUFFER, null);
        g.viewport(0, 0, cv!.width, cv!.height);
        g.useProgram(PC);
        g.enable(g.BLEND);
        g.blendFunc(g.ONE, g.ONE);
        g.bindTexture(g.TEXTURE_2D, bA.t);
        g.uniform1i(U(PC, "uTex"), 0);
        g.uniform1f(U(PC, "uK"), 1.35 * dim);
        quadDraw(PC);
      }
    }
  }
  rafId = requestAnimationFrame(loop);
  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    vis.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    kill(bA);
    kill(bB);
    // Hidden first: a canvas whose context was released paints white if it is shown again
    // (Next keeps visited pages in the DOM and reveals them on Back).
    cv!.style.display = "none";
    g.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
