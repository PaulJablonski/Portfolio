/* ══════════════════════════════════════════════
   BACKGROUND: a silk ribbon of light
   One full-screen shader draws a ribbon made of many hair-thin lines. The
   ribbon slowly drifts, folds over itself and twists, a bit like the
   PlayStation menu waves. The cursor gently pulls the nearby part of the
   ribbon toward it. Everything is computed per pixel on the GPU.
   ══════════════════════════════════════════════ */
(function () {
  const container = document.getElementById('animation-background');
  if (!container || typeof THREE === 'undefined') return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'low-power' });
  } catch (e) {
    return; // no WebGL: the plain background colour is fine
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x111111, 1);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    uTime:   { value: 0 },
    uRes:    { value: new THREE.Vector2(1, 1) },
    uMouse:  { value: new THREE.Vector2(-10, -10) },  // in the shader's x/y space
    uPull:   { value: 0 },
    uReveal: { value: 0 },                              // 0 → 1: the ribbon draws itself in
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: /* glsl */`
      void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      uniform float uTime, uPull, uReveal;
      uniform vec2 uRes, uMouse;

      const int LINES = 28;

      // Centre line, width and twist of a ribbon at horizontal position x
      float centre(float x, float t, float seed) {
        return 0.50
          + 0.13 * sin(x * 1.10 + t * 0.110 + seed)
          + 0.05 * sin(x * 2.30 - t * 0.075 + seed * 2.0)
          + 0.02 * sin(x * 4.10 + t * 0.050);
      }
      float spread(float x, float t, float seed) {
        // crosses zero now and then, which is where the ribbon twists
        return 0.16 * sin(x * 0.85 - t * 0.090 + seed * 1.7) + 0.03 * sin(x * 2.6 + t * 0.06);
      }

      float ribbon(vec2 p, float t, float seed, float pxw) {
        float c = centre(p.x, t, seed);
        float s = spread(p.x, t, seed);

        // the cursor bends the part of the ribbon near it, softly
        float near = exp(-pow((p.x - uMouse.x) * 2.2, 2.0)) * uPull;
        c += (uMouse.y - c) * near * 0.22;

        float lines = 0.0;
        for (int k = 0; k < LINES; k++) {
          float f = float(k) / float(LINES - 1) - 0.5;          // -0.5 .. 0.5 across the ribbon
          float y = c + f * s + 0.012 * sin(p.x * 3.0 + f * 6.0 + t * 0.2);
          float d = abs(p.y - y) / pxw;                         // distance in pixels
          float edge = 1.0 - abs(f) * 1.4;                      // middle lines a bit brighter
          lines += exp(-d * d * 0.9) * (0.35 + 0.65 * edge);
        }
        // a wide, soft halo around the ribbon
        float halo = exp(-pow((p.y - c) / (abs(s) * 0.6 + 0.06), 2.0));
        return lines * 0.13 + halo * 0.05;
      }

      void main() {
        vec2 p = gl_FragCoord.xy / uRes.y;        // y: 0..1, x: 0..aspect
        float aspect = uRes.x / uRes.y;
        float pxw = 1.0 / uRes.y;
        float t = uTime;

        // two ribbons: a main one and a fainter one drifting the other way
        float a = ribbon(p, t, 0.0, pxw);
        float b = ribbon(vec2(p.x, p.y + 0.08), t * 0.8 + 40.0, 3.1, pxw) * 0.45;

        // draw in from the left when the page opens; fade at the screen edges
        float reveal = smoothstep(uReveal * (aspect + 0.6) - 0.6, uReveal * (aspect + 0.6) - 0.1, p.x);
        float fadeX = smoothstep(0.0, 0.25, p.x) * smoothstep(aspect, aspect - 0.25, p.x);
        float light = (a + b) * (1.0 - reveal) * fadeX;

        vec3 base = vec3(0.067);                                     // #111
        vec3 tint = mix(vec3(0.62, 0.72, 1.0), vec3(0.85, 0.80, 1.0), p.x / aspect);
        vec3 col = base + tint * light;

        // the faintest vignette so the centre feels lit
        float v = length((gl_FragCoord.xy / uRes) - 0.5);
        col *= 1.0 - v * 0.25;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

  // ── Pointer ────────────────────────────────────────────────────────────
  let pointerInside = false;
  const mouseTarget = new THREE.Vector2(-10, -10);
  document.addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const h = window.innerHeight;
    mouseTarget.set(e.clientX / h, 1 - e.clientY / h);
    pointerInside = true;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { pointerInside = false; });
  window.addEventListener('blur', () => { pointerInside = false; });

  // ── Layout ─────────────────────────────────────────────────────────────
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    const size = new THREE.Vector2();
    renderer.getDrawingBufferSize(size);
    uniforms.uRes.value.copy(size);
  }
  window.addEventListener('resize', resize);
  resize();

  // ── Dim as you scroll; quieter on pages other than Home ───────────────
  const home = document.getElementById('home');
  const base = home ? 1 : 0.65;
  function dimOnScroll() {
    const end = home ? home.offsetTop + home.offsetHeight - window.innerHeight * 0.5 : window.innerHeight * 2;
    const t = Math.min(1, Math.max(0, window.scrollY / Math.max(1, end)));
    container.style.opacity = String(base * (1 - 0.45 * t * t));
  }
  window.addEventListener('scroll', dimOnScroll, { passive: true });
  dimOnScroll();

  // ── Loop ───────────────────────────────────────────────────────────────
  let reveal = 0, revealing = false;
  if (root.classList.contains('intro')) {
    document.addEventListener('intro:done', () => { revealing = true; }, { once: true });
  } else {
    revealing = true;
  }

  const clock = new THREE.Clock();
  let time = 8;  // start mid-motion so the first frame already has shape

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    if (revealing && reveal < 1) reveal = Math.min(1, reveal + dt / 2.4);

    const m = uniforms.uMouse.value;
    if (m.x < -5 && pointerInside) m.copy(mouseTarget);
    m.x += (mouseTarget.x - m.x) * 0.05;
    m.y += (mouseTarget.y - m.y) * 0.05;
    uniforms.uPull.value += ((pointerInside ? 1 : 0) - uniforms.uPull.value) * 0.03;

    uniforms.uTime.value = time;
    uniforms.uReveal.value = 1 - Math.pow(1 - reveal, 3);
    renderer.render(scene, camera);
  }

  if (reduceMotion) {
    const still = () => {
      uniforms.uTime.value = 20;
      uniforms.uReveal.value = 1;
      renderer.render(scene, camera);
    };
    window.addEventListener('resize', still);
    still();
  } else {
    renderer.setAnimationLoop(frame);
  }
})();
