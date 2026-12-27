/* White Bridge: a snowy 3D runner for mobinshuvro.com. Three.js, synthesized audio, no external assets. */
import * as THREE from '/vendor/three.module.min.js';

const $ = (s) => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.floor(rand(a, b + 1)), pick = (a) => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const store = { get: (k, d) => { try { const v = localStorage.getItem('wb-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem('wb-' + k, JSON.stringify(v)); } catch (e) {} } };
const TOUCH = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
if (TOUCH) document.body.classList.add('touchdev');

const SDGC = ['#E5243B', '#DDA63A', '#4C9F38', '#C5192D', '#FF3A21', '#26BDE2', '#FCC30B', '#A21942', '#FD6925', '#DD1367', '#FD9D24', '#BF8B2E', '#3F7E44', '#0A97D9', '#56C02B', '#00689D', '#19486A'];
const LANES = [-2.3, 0, 2.3];
const SEG = 36, NSEG = 9; // bridge segment length and count

/* ====================================================================== settings */
const S = Object.assign({ music: 60, sfx: 80, mute: false, shake: true, hq: !TOUCH || devicePixelRatio < 3 }, store.get('settings', {}));
const saveS = () => store.set('settings', S);

/* ====================================================================== audio */
const AU = (() => {
  let ctx, master, mus, fx, rev, started = false, nextT = 0, step = 0, intense = 0, timer, theme = null;
  const THEMES = { mosq: { bpm: 140, key: -5, lead: 'sawtooth', buzz: 1 }, polio: { bpm: 126, key: -3, lead: 'square' }, golem: { bpm: 118, key: -7, lead: 'square', tick: 1 }, wraith: { bpm: 112, key: 2, lead: 'triangle', bell: 1 }, kraken: { bpm: 130, key: -2, lead: 'sawtooth', bubble: 1 }, flood: { bpm: 136, key: -4, lead: 'square' }, apathy: { bpm: 150, key: -6, lead: 'sawtooth', buzz: 1, tick: 1 } };
  const notes = (n) => 440 * Math.pow(2, (n - 69) / 12);
  // A minor, wintry: Am - F - C - G, with boss mode in D minor riffs
  const prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  const arp = [0, 1, 2, 1, 2, 0, 2, 1];
  function init() {
    if (ctx) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); mus = ctx.createGain(); fx = ctx.createGain();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    // reverb from generated impulse
    rev = ctx.createConvolver(); const len = ctx.sampleRate * 2.4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = .32; rev.connect(rg); rg.connect(master);
    mus.connect(master); fx.connect(master); mus.connect(rev); master.connect(comp); comp.connect(ctx.destination); apply();
  }
  function apply() { if (!ctx) return; const t = ctx.currentTime; master.gain.setTargetAtTime(S.mute ? 0 : 1, t, .05); mus.gain.setTargetAtTime(Math.pow(S.music / 100, 1.6) * .55, t, .1); fx.gain.setTargetAtTime(Math.pow(S.sfx / 100, 1.4) * .8, t, .05); }
  function env(g, t, a, peak, d, sus = 0.0001) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(sus, .0001), t + a + d); }
  function osc(type, f, t, dur, vol, dest, a = .005, f2) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); env(g, t, a, vol, dur); o.connect(g); g.connect(dest); o.start(t); o.stop(t + a + dur + .05); return o; }
  let nb; const noiseBuf = () => { if (nb) return nb; nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return nb; };
  function noise(t, dur, vol, dest, fType = 'highpass', f = 6000, q = 1) { const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf(); fl.type = fType; fl.frequency.value = f; fl.Q.value = q; env(g, t, .002, vol, dur); s.connect(fl); fl.connect(g); g.connect(dest); s.start(t, Math.random() * .5); s.stop(t + dur + .05); return fl; }
  function sched() {
    const spb = 60 / (intense ? (theme ? theme.bpm : 132) : 104) / 2; // 8th notes
    while (nextT < ctx.currentTime + .25) {
      const t = nextT, bar = Math.floor(step / 8) % 4, s8 = step % 8, ch = prog[bar], bossKey = intense ? (theme ? theme.key : -5) : 0;
      if (s8 === 0) { // pad
        ch.forEach((n, i) => { [-.08, .08].forEach((dt) => { const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = notes(n + bossKey) * (1 + dt * .01); lp.type = 'lowpass'; lp.frequency.setValueAtTime(700, t); lp.frequency.linearRampToValueAtTime(1500, t + spb * 4); lp.frequency.linearRampToValueAtTime(600, t + spb * 8);
          g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.032, t + .5); g.gain.linearRampToValueAtTime(.0001, t + spb * 8 + .3); o.connect(lp); lp.connect(g); g.connect(mus); o.start(t); o.stop(t + spb * 8 + .4); }); });
        osc('sine', notes(ch[0] - 24 + bossKey), t, spb * 7, .16, mus, .02); // sub bass
      }
      // arpeggio pluck (bells)
      const n = ch[arp[s8]] + 12 + bossKey + (s8 === 6 && bar === 3 ? 2 : 0);
      osc('triangle', notes(n), t, .28, .07, mus); osc('sine', notes(n + 12), t, .18, .025, mus);
      if (intense) { if (s8 % 2 === 0) osc(theme ? theme.lead : 'square', notes(ch[0] - 12 + bossKey), t, spb * .9, .035, mus);
        if (theme && theme.tick && s8 % 2 === 1) osc('square', 2200, t, .02, .03, mus);
        if (theme && theme.bell && s8 === 0) osc('sine', notes(ch[2] + 24 + bossKey), t, 1.2, .04, mus, .01);
        if (theme && theme.bubble && s8 % 3 === 0) osc('sine', 300 + Math.random() * 500, t, .08, .04, mus, .002, 900);
        if (theme && theme.buzz && s8 === 3) osc('sawtooth', notes(ch[0] + bossKey), t, spb * 2, .02, mus, .05);
        if (s8 % 4 === 2) osc(theme ? theme.lead : 'square', notes(ch[(step >> 3) % 3] + 12 + bossKey), t, spb * 1.6, .03, mus); }
      // drums
      if (s8 === 0 || s8 === 4 || (intense && s8 === 6)) osc('sine', 120, t, .22, .5, mus, .002, 40);
      if (s8 === 4 || (intense && s8 === 2 && bar % 2)) noise(t, .12, .12, mus, 'bandpass', 1800, .8);
      noise(t, .03, s8 % 2 ? .05 : .025, mus, 'highpass', 8000);
      if (bar === 3 && s8 === 7 && !intense) osc('sine', notes(88), t, 1.2, .025, mus, .01); // sleigh shimmer
      nextT += spb; step++;
    }
  }
  return {
    init, apply,
    start() { init(); if (!ctx) return; if (ctx.state === 'suspended') ctx.resume(); if (started) return; started = true; nextT = ctx.currentTime + .1; timer = setInterval(sched, 60); },
    stopMusic() { if (timer) clearInterval(timer); started = false; },
    boss(on) { intense = on ? 1 : 0; theme = (on && THEMES[on]) || null; },
    sfx(name) {
      if (!ctx || S.mute) return; const t = ctx.currentTime;
      switch (name) {
        case 'jump': osc('square', 300, t, .14, .07, fx, .004, 620); break;
        case 'jump2': osc('square', 420, t, .16, .07, fx, .004, 900); osc('sine', 900, t + .05, .1, .05, fx); break;
        case 'slide': noise(t, .25, .12, fx, 'bandpass', 900, .7); break;
        case 'lane': noise(t, .07, .06, fx, 'highpass', 3000); break;
        case 'coin': osc('sine', 1318, t, .09, .12, fx); osc('sine', 1760, t + .06, .16, .1, fx); break;
        case 'sdg': [0, 4, 7, 12].forEach((s, i) => osc('triangle', notes(76 + s), t + i * .05, .2, .08, fx)); break;
        case 'power': [0, 5, 9, 12, 17].forEach((s, i) => osc('sine', notes(69 + s), t + i * .05, .25, .09, fx)); break;
        case 'shoot': osc('sawtooth', 1400, t, .1, .06, fx, .002, 300); noise(t, .05, .05, fx, 'highpass', 5000); break;
        case 'empty': osc('square', 160, t, .06, .04, fx); break;
        case 'crack': noise(t, .18, .22, fx, 'highpass', 2500); osc('triangle', 2400, t, .12, .05, fx, .002, 800); break;
        case 'smash': noise(t, .45, .35, fx, 'lowpass', 3000); osc('sine', 180, t, .3, .3, fx, .002, 50); [0, .05, .1].forEach((d) => osc('triangle', rand(1800, 3200), t + d, .2, .04, fx)); break;
        case 'hit': osc('sawtooth', 220, t, .35, .2, fx, .002, 60); noise(t, .3, .25, fx, 'lowpass', 1200); break;
        case 'heal': [0, 7, 12].forEach((s, i) => osc('sine', notes(72 + s), t + i * .08, .3, .08, fx)); break;
        case 'near': osc('sine', 700, t, .12, .05, fx, .002, 1400); break;
        case 'bossin': osc('sawtooth', 80, t, 1.6, .25, fx, .05, 45); noise(t, 1.4, .12, fx, 'lowpass', 400); osc('square', 110, t + .2, 1.2, .06, fx, .1, 55); break;
        case 'bosshit': osc('square', 160, t, .1, .1, fx, .002, 90); break;
        case 'bossatk': osc('sawtooth', 500, t, .3, .07, fx, .01, 150); break;
        case 'win': [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => { osc('triangle', notes(64 + s), t + i * .09, .5, .09, fx); osc('sine', notes(76 + s), t + i * .09, .4, .04, fx); }); break;
        case 'over': [12, 7, 3, 0].forEach((s, i) => osc('triangle', notes(57 + s), t + i * .16, .5, .1, fx)); break;
        case 'egg': [0, 3, 7, 10, 14, 17, 21, 24].forEach((s, i) => osc('sine', notes(72 + s), t + i * .06, .35, .07, fx)); break;
        case 'honk': osc('square', 392, t, .12, .06, fx); osc('square', 330, t + .14, .14, .06, fx); break;
        case 'badge': [0, 4, 7, 11, 12].forEach((s2, i) => osc('triangle', notes(79 + s2), t + i * .05, .3, .07, fx)); break;
        case 'buzz': { const o = osc('sawtooth', 210, t, .5, .05, fx, .05); break; }
      }
    }
  };
})();

/* ====================================================================== renderer & scene */
const stage = $('#stage');
const renderer = new THREE.WebGLRenderer({ antialias: !TOUCH && devicePixelRatio < 1.5, powerPreference: 'high-performance', stencil: false });
let prScale = 1; // dynamic resolution
const basePR = () => Math.min(devicePixelRatio, S.hq ? (TOUCH ? 1.5 : 1.35) : 1);
const setPR = () => renderer.setPixelRatio(Math.max(.6, basePR() * prScale));
setPR(); renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
stage.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const FOG = new THREE.Color('#2a3a6e');
scene.fog = new THREE.Fog(FOG, 30, 210);
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, .1, 900);
camera.position.set(0, 4, 8);
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.fov = camera.aspect < .8 ? 74 : 62; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
dispatchEvent(new Event('resize'));

// lights
const hemi = new THREE.HemisphereLight('#9fc2ff', '#1b2346', 1.15); scene.add(hemi);
const moon = new THREE.DirectionalLight('#dfe9ff', 1.6); moon.position.set(-14, 26, 10); moon.castShadow = true;
moon.shadow.mapSize.set(TOUCH ? 512 : 1024, TOUCH ? 512 : 1024); Object.assign(moon.shadow.camera, { left: -9, right: 9, top: 12, bottom: -6, near: 1, far: 70 }); moon.shadow.bias = -.0006; moon.shadow.normalBias = .02;
scene.add(moon); scene.add(moon.target);
const warm = new THREE.PointLight('#ffb347', 0, 18, 1.6); warm.position.set(0, 3, -2); scene.add(warm);

/* ---------- sky dome with aurora ---------- */
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: 0 }, boss: { value: 0 } },
  vertexShader: 'varying vec3 vp; void main(){ vp = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `varying vec3 vp; uniform float t; uniform float boss;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){ float y=vp.y; vec3 top=mix(vec3(.02,.03,.10),vec3(.10,.02,.06),boss); vec3 mid=mix(vec3(.10,.16,.38),vec3(.30,.06,.12),boss); vec3 hor=mix(vec3(.55,.42,.62),vec3(.9,.35,.25),boss);
    vec3 c = mix(hor, mid, smoothstep(-.02,.18,y)); c = mix(c, top, smoothstep(.15,.7,y));
    // moon glow
    vec3 md = normalize(vec3(-.5,.42,-1.)); float m = max(dot(vp,md),0.); c += vec3(.9,.95,1.)*pow(m,900.)*2. + vec3(.35,.45,.8)*pow(m,12.)*.35;
    // aurora curtains
    float a = 0.; vec2 q = vec2(atan(vp.x,-vp.z)*2.2, y*3.);
    for(int i=0;i<3;i++){ float fi=float(i); float w = sin(q.x*1.7+t*.15+fi*2.1+n(vec2(q.x*.8+t*.05,fi))*3.)*.18 + .42+fi*.07; float band = exp(-pow((y-w)*9.,2.)); a += band*(.55+.45*n(vec2(q.x*6.+t*.4,fi*7.)))*(1.-fi*.25); }
    a *= smoothstep(.05,.3,y)*(1.-boss*.7);
    c += a*mix(vec3(.1,.95,.65),vec3(.85,.3,.95),smoothstep(.35,.7,y))*.75;
    // stars
    vec2 sp = vec2(atan(vp.x,vp.z), asin(y))*180.; float st = step(.996,h(floor(sp))) * smoothstep(.1,.5,y) * (.6+.4*sin(t*3.+h(floor(sp))*40.));
    c += st*.9;
    gl_FragColor = vec4(c,1.); }`
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(sky);
// big moon disc sprite for presence
const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(16, 40), new THREE.MeshBasicMaterial({ color: '#f4f6ff', fog: false }));
moonDisc.position.set(-260, 230, -520); moonDisc.lookAt(0, 0, 0); scene.add(moonDisc);

/* ---------- water ---------- */
const waterMat = new THREE.ShaderMaterial({
  fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { t: { value: 0 }, off: { value: 0 }, boss: { value: 0 } }]),
  vertexShader: `uniform float t; uniform float off; varying vec3 wp; varying float wv; #include <fog_pars_vertex>
    void main(){ vec3 p=position; float z=p.y+off; float w=sin(p.x*.18+t*.9)*.35+sin(z*.22+t*1.3)*.3+sin((p.x+z)*.5+t*2.)*.08; p.z+=w; wv=w; vec4 mvPosition=modelViewMatrix*vec4(p,1.); wp=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*mvPosition; #include <fog_vertex> }`.replace(/#include <fog_pars_vertex>/, '\n#include <fog_pars_vertex>\n').replace(/#include <fog_vertex>/, '\n#include <fog_vertex>\n'),
  fragmentShader: `uniform float t; uniform float off; uniform float boss; varying vec3 wp; varying float wv;
    #include <fog_pars_fragment>
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){ vec3 deep=mix(vec3(.02,.08,.2),vec3(.15,.03,.06),boss), shal=vec3(.12,.32,.55);
      vec3 c=mix(deep,shal,clamp(wv*.8+.45,0.,1.));
      vec2 g=floor(vec2(wp.x*2.,(wp.z-off)*2.)); float sp=step(.985,h(g+floor(t*3.)))*smoothstep(.1,.6,wv+.3);
      c+=sp*vec3(.9,.95,1.); // glitter
      c+=vec3(.5,.6,.9)*pow(clamp(wv+.3,0.,1.),4.)*.25; // crest light
      float moonPath = exp(-pow((wp.x+wp.z*.5+60.)*.03,2.)) * smoothstep(-200.,-40.,wp.z);
      c+=moonPath*vec3(.5,.6,.9)*.25*(.6+.4*sin(wp.z*.8+t*4.));
      gl_FragColor=vec4(c,1.);
      #include <fog_fragment>
    }`
});
const water = new THREE.Mesh(new THREE.PlaneGeometry(700, 600, TOUCH ? 60 : 90, TOUCH ? 50 : 75), waterMat);
water.rotation.x = -Math.PI / 2; water.position.set(0, -11, -200); scene.add(water);

/* ---------- materials ---------- */
const M = {};
const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .8, metalness: 0, flatShading: true }, o));
Object.assign(M, {
  deck: mat('#3a4560', { roughness: .95 }), snow: mat('#f2f7ff', { roughness: 1 }), white: mat('#e9eef8', { roughness: .6 }), steel: mat('#cfd8e8', { roughness: .4, metalness: .3 }),
  gold: mat('#F7B733', { roughness: .3, metalness: .7, emissive: '#7a4a00', emissiveIntensity: .35 }), lamp: new THREE.MeshBasicMaterial({ color: '#ffd27a' }),
  ice: new THREE.MeshStandardMaterial({ color: '#cdeeff', roughness: .15, metalness: .1, transparent: true, opacity: .9, flatShading: true, emissive: '#3a86b8', emissiveIntensity: .35 }),
  navy: mat('#17458F'), pink: mat('#D91B5C'), red: mat('#d63a3a'), dark: mat('#151a2b'), wood: mat('#7a4b2a'), rock: mat('#5d6a86'), pine: mat('#1f4d44'),
  skin: mat('#c68863'), hair: mat('#17120e'), jeans: mat('#26344f'), shoe: mat('#f2f2f2'), coal: mat('#111'), carrot: mat('#ff8a2b'), stripe: mat('#F7B733'), glow: new THREE.MeshBasicMaterial({ color: '#7fd3ff' }), city: mat('#141c38')
});
const BOX = new THREE.BoxGeometry(1, 1, 1);
function box(w, h, d, m, x = 0, y = 0, z = 0, parent) { const b = new THREE.Mesh(BOX, m); b.scale.set(w, h, d); b.position.set(x, y, z); b.castShadow = !TOUCH; b.receiveShadow = true; if (parent) parent.add(b); return b; }
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const glowTex = canvasTex(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,220,150,.6)'); r.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
const glowSprite = (color, s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sp.scale.set(s, s, 1); return sp; };

/* ---------- static mesh merging (fewer draw calls) ---------- */
function mergeStatic(group, castShadow = false) {
  group.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(); const byMat = new Map(), drop = [];
  group.traverse((o) => { if (!o.isMesh || o.userData.keep || Array.isArray(o.material)) return; const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); const m4 = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld); g.applyMatrix4(m4);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const key = o.material.uuid; if (!byMat.has(key)) byMat.set(key, { m: o.material, gs: [] }); byMat.get(key).gs.push(g); drop.push(o); });
  drop.forEach((o) => o.parent.remove(o));
  byMat.forEach(({ m, gs }) => { let n = 0; gs.forEach((g) => (n += g.attributes.position.count)); const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2); let o = 0;
    gs.forEach((g) => { pos.set(g.attributes.position.array, o * 3); if (g.attributes.normal) nor.set(g.attributes.normal.array, o * 3); uv.set(g.attributes.uv.array, o * 2); o += g.attributes.position.count; g.dispose(); });
    const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); mg.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); mg.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); mg.computeBoundingSphere();
    const mesh = new THREE.Mesh(mg, m); mesh.castShadow = castShadow; mesh.receiveShadow = true; group.add(mesh); });
}

/* ---------- bridge segments ---------- */
const deckTex = canvasTex(256, 512, (g, w, h) => {
  g.fillStyle = '#3c4762'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${200 + Math.random() * 55},${210 + Math.random() * 45},255,${Math.random() * .06})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
  g.fillStyle = 'rgba(255,255,255,.75)'; [w * .333, w * .666].forEach((x) => { for (let y = 0; y < h; y += 64) g.fillRect(x - 3, y, 6, 36); });
  g.fillStyle = '#F7B733'; g.fillRect(10, 0, 5, h); g.fillRect(w - 15, 0, 5, h);
  const sg = g.createLinearGradient(0, 0, 40, 0); sg.addColorStop(0, 'rgba(240,246,255,.95)'); sg.addColorStop(1, 'rgba(240,246,255,0)'); g.fillStyle = sg; g.fillRect(0, 0, 40, h);
  const sg2 = g.createLinearGradient(w, 0, w - 40, 0); sg2.addColorStop(0, 'rgba(240,246,255,.95)'); sg2.addColorStop(1, 'rgba(240,246,255,0)'); g.fillStyle = sg2; g.fillRect(w - 40, 0, 40, h);
});
deckTex.wrapS = deckTex.wrapT = THREE.RepeatWrapping;
const deckMat = new THREE.MeshStandardMaterial({ map: deckTex, roughness: .9, metalness: 0 });
const bannerTex = (txt, bg = '#17458F', fg = '#fff') => canvasTex(512, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = '#F7B733'; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10); g.fillStyle = fg; g.font = '700 46px Bricolage, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); });
const segs = [];
const hangerGeo = new THREE.CylinderGeometry(.04, .04, 1, 5);
function makeSegment(i) {
  const g = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(9.2, .6, SEG), deckMat); deck.position.y = -.3; deck.receiveShadow = true; g.add(deck);
  box(9.6, .5, SEG, M.white, 0, -.85, 0, g).castShadow = false;
  // under girders
  box(.6, 1.6, SEG, M.steel, -3.6, -1.6, 0, g); box(.6, 1.6, SEG, M.steel, 3.6, -1.6, 0, g);
  // railings with snow caps
  [-4.75, 4.75].forEach((x) => { box(.18, 1.05, SEG, M.white, x, .5, 0, g); box(.34, .14, SEG, M.snow, x, 1.08, 0, g); for (let z = -SEG / 2; z < SEG / 2; z += 3) box(.14, 1, .14, M.steel, x, .5, z, g); });
  // tower (white H frame) at segment start
  const tz = -SEG / 2 + .5;
  [-5.6, 5.6].forEach((x) => { box(1.1, 22, 1.1, M.white, x, 9, tz, g); box(1.3, .4, 1.3, M.snow, x, 20.2, tz, g); box(1.5, 1, 1.5, M.gold, x, 1.2, tz, g); });
  box(12.4, 1, 1, M.white, 0, 19, tz, g); box(12.4, .7, .8, M.white, 0, 13.5, tz, g); box(12.6, .25, 1.1, M.snow, 0, 19.6, tz, g);
  // gold wheel emblem on crossbeam
  const em = new THREE.Mesh(new THREE.TorusGeometry(.9, .18, 6, 24), M.gold); em.position.set(0, 16.3, tz); g.add(em);
  for (let k = 0; k < 6; k++) { const sp = box(.12, 1.7, .12, M.gold, 0, 16.3, tz, g); sp.rotation.z = k * Math.PI / 6 * 2 / 2; }
  // main cables (catenary to next tower) + hangers
  [-5.6, 5.6].forEach((x) => {
    const pts = []; for (let k = 0; k <= 12; k++) { const f = k / 12; pts.push(new THREE.Vector3(x, 19.5 - Math.sin(f * Math.PI) * 15.5, tz + f * SEG)); }
    const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .11, 5), M.steel); g.add(cable);
    for (let k = 1; k < 12; k++) { const f = k / 12, y = 19.5 - Math.sin(f * Math.PI) * 15.5; const hng = new THREE.Mesh(hangerGeo, M.steel); hng.scale.y = y - 1; hng.position.set(x * .86, (y + 1) / 2, tz + f * SEG); g.add(hng); }
  });
  // lamps
  [-4.75, 4.75].forEach((x, s) => {
    const lz = 4; box(.16, 4.2, .16, M.dark, x, 2.6, lz, g); box(1.1, .12, .12, M.dark, x - Math.sign(x) * .5, 4.7, lz, g);
    const bulb = box(.42, .22, .42, M.lamp, x - Math.sign(x) * 1, 4.6, lz, g); bulb.castShadow = false;
    const gs = glowSprite('#ffc76a', 4.2); gs.position.set(x - Math.sign(x) * 1, 4.5, lz); g.add(gs);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(2.2, 20), new THREE.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: .12, depthWrite: false, blending: THREE.AdditiveBlending })); pool.rotation.x = -Math.PI / 2; pool.position.set(x - Math.sign(x) * 1.3, .02, lz); g.add(pool);
  });
  // snow drifts along edges
  for (let k = 0; k < 6; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(rand(.4, .8), 6, 4), M.snow); d.scale.y = .35; d.position.set(pick([-4.3, 4.3]), 0, rand(-SEG / 2, SEG / 2)); g.add(d); }
  deck.userData.keep = 1; mergeStatic(g); g.position.z = -i * SEG + SEG / 2; scene.add(g); segs.push(g);
}
for (let i = 0; i < NSEG; i++) makeSegment(i);

/* ---------- distant scenery: snowy mountains, pine islands, city lights ---------- */
const far = new THREE.Group(); scene.add(far);
const mtnMat = mat('#2b3b6b'), capMat = mat('#e8f0ff');
for (let i = 0; i < 26; i++) {
  const side = i % 2 ? 1 : -1, h = rand(40, 110), r = rand(30, 60), x = side * rand(90, 260), z = rand(-560, -120);
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), mtnMat); m.position.set(x, -11 + h / 2, z); m.rotation.y = rand(0, 3); far.add(m);
  const c = new THREE.Mesh(new THREE.ConeGeometry(r * .36, h * .36, 6), capMat); c.position.set(x, -11 + h - h * .18 + .5, z); c.rotation.y = m.rotation.y; far.add(c);
}
// city skyline lights on the far horizon (Dhaka at night)
const city = new THREE.Group(); far.add(city);
for (let i = 0; i < 60; i++) { const w = rand(4, 10), h = rand(8, 40), b = new THREE.Mesh(BOX, mat('#141c38')); b.scale.set(w, h, w); b.position.set(rand(-160, 160), -11 + h / 2, rand(-620, -580)); city.add(b);
  const l = glowSprite(pick(['#ffd27a', '#ffb347', '#9fd3ff']), rand(3, 6)); l.position.set(b.position.x + rand(-w / 2, w / 2), -11 + rand(2, h), b.position.z + w / 2 + .5); far.add(l); }
mergeStatic(city); { const ms = new THREE.Group(); far.children.filter((c) => c.isMesh).forEach((c) => ms.add(c)); far.add(ms); mergeStatic(ms); }

/* ---------- moving scenery pools: ice floes, boats, pine islands, birds ---------- */
const deco = [];
function makeFloe() { const g = new THREE.Mesh(new THREE.CylinderGeometry(rand(1.5, 4), rand(1.8, 4.5), .5, ri(5, 7)), M.snow); g.receiveShadow = true; return g; }
function makeBoat() { // Bangladeshi nouka with a lantern
  const g = new THREE.Group(); const hull = new THREE.Mesh(new THREE.CylinderGeometry(.9, .5, 6, 8, 1, false, 0, Math.PI), M.wood); hull.rotation.set(Math.PI / 2, 0, Math.PI); g.add(hull);
  const tip1 = box(.3, .9, .3, M.wood, 0, .4, 3.1, g); tip1.rotation.x = .4; const tip2 = box(.3, .9, .3, M.wood, 0, .4, -3.1, g); tip2.rotation.x = -.4;
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 2.4, 10, 1, true, 0, Math.PI), mat('#a05a2c', { side: THREE.DoubleSide })); roof.rotation.x = Math.PI / 2; roof.position.y = .2; g.add(roof);
  const lan = glowSprite('#ffb347', 3.5); lan.position.set(0, 1.4, -2); g.add(lan); box(.2, .3, .2, M.lamp, 0, 1.2, -2, g);
  return g;
}
function makeIsland() { const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.CylinderGeometry(rand(5, 9), rand(7, 11), 2, 7), M.rock); g.add(base); const cap = new THREE.Mesh(new THREE.CylinderGeometry(rand(5, 8), rand(5, 9), .5, 7), M.snow); cap.position.y = 1.1; g.add(cap);
  for (let k = 0; k < ri(3, 7); k++) { const h = rand(3, 7), t = new THREE.Group(); [1, .72, .45].forEach((s, j) => { const c = new THREE.Mesh(new THREE.ConeGeometry(1.3 * s * h / 5, h * .45, 7), M.pine); c.position.y = 1.4 + j * h * .26; t.add(c); const sn = new THREE.Mesh(new THREE.ConeGeometry(.8 * s * h / 5, h * .18, 7), M.snow); sn.position.y = 1.4 + j * h * .26 + h * .16; t.add(sn); }); t.position.set(rand(-4, 4), 0, rand(-4, 4)); g.add(t); }
  return g; }
for (let i = 0; i < 26; i++) { const f = makeFloe(); f.userData = { k: 'floe', sp: rand(.2, .6) }; deco.push(f); scene.add(f); }
for (let i = 0; i < 4; i++) { const b = makeBoat(); b.userData = { k: 'boat', sp: rand(.15, .35) }; deco.push(b); scene.add(b); }
for (let i = 0; i < 7; i++) { const s = makeIsland(); s.userData = { k: 'isle', sp: 1 }; deco.push(s); scene.add(s); }
function placeDeco(d, initial) { const side = Math.random() < .5 ? -1 : 1, k = d.userData.k; const minX = k === 'isle' ? 30 : 9, maxX = k === 'isle' ? 90 : 60;
  d.position.set(side * rand(minX, maxX), k === 'boat' ? -10.6 : k === 'isle' ? -11 : -10.9, initial ? rand(-340, 20) : rand(-360, -300)); d.rotation.y = k === 'boat' ? (Math.random() < .5 ? 0 : Math.PI) + rand(-.3, .3) : rand(0, 6); }
deco.forEach((d) => placeDeco(d, true));
// birds (gulls) flock silhouettes
const birds = new THREE.Group(); scene.add(birds); const birdGeo = new THREE.BufferGeometry(); birdGeo.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 0, -.15, .3, 1, 0, 0, 0, -.15, .3, 0, 0, -.2, 0, -.15, .3], 3));
for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(birdGeo, new THREE.MeshBasicMaterial({ color: '#0b1330', side: THREE.DoubleSide, fog: false })); b.position.set(rand(-20, 20), rand(30, 45), rand(-160, -100)); b.scale.setScalar(rand(.8, 1.4)); b.userData.ph = rand(0, 6); birds.add(b); }

/* ---------- snow particles ---------- */
const SNOWN = TOUCH ? (S.hq ? 900 : 500) : (S.hq ? 1800 : 900);
const snowGeo = new THREE.BufferGeometry(); { const p = new Float32Array(SNOWN * 3), s = new Float32Array(SNOWN); for (let i = 0; i < SNOWN; i++) { p[i * 3] = rand(-40, 40); p[i * 3 + 1] = rand(-5, 30); p[i * 3 + 2] = rand(-90, 10); s[i] = rand(.5, 1.6); } snowGeo.setAttribute('position', new THREE.BufferAttribute(p, 3)); snowGeo.setAttribute('sz', new THREE.BufferAttribute(s, 1)); }
const snowMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, sp: { value: 0 }, pr: { value: renderer.getPixelRatio() } },
  vertexShader: `attribute float sz; uniform float t; uniform float sp; uniform float pr; varying float a; void main(){ vec3 p=position; p.y=mod(p.y - t*(1.2+sz*.8), 35.)-5.; p.x+=sin(t*.7+p.z*.3+sz*9.)*1.2; p.z=mod(p.z + sp, 100.)-90.; vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=sz*pr*(110./-mv.z); a=smoothstep(-90.,-60.,p.z)*.9; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float a; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(1.,1.,1.,a*smoothstep(.5,.1,d)); }` });
const snow = new THREE.Points(snowGeo, snowMat); snow.frustumCulled = false; scene.add(snow);

/* ====================================================================== player (voxel Shuvro) */
const P = { lane: 1, x: 0, y: 0, vy: 0, jumps: 0, slide: 0, alive: true, inv: 0, hearts: 3, shield: 0, magnet: 0, x2: 0, mega: 0, gold: false, lean: 0, runT: 0, fireCD: 0 };
const hero = new THREE.Group(); scene.add(hero);
const body = new THREE.Group(); hero.add(body);
const jacketMat = mat('#17458F');
const torso = box(.95, 1.0, .55, jacketMat, 0, 1.55, 0, body);
box(.97, .18, .57, M.dark, 0, 1.08, 0, body); // belt line
box(.08, .95, .02, M.gold, 0, 1.55, .285, body); // zip
const badge = box(.18, .18, .03, M.gold, .25, 1.78, .29, body); badge.rotation.z = Math.PI / 4;
const scarf = box(1.02, .2, .62, M.pink, 0, 2.03, 0, body); const scarfTail = box(.2, .55, .08, M.pink, .28, 1.75, .3, body);
const head = new THREE.Group(); head.position.y = 2.18; body.add(head);
box(.72, .72, .66, M.skin, 0, .36, 0, head);
box(.76, .26, .7, M.hair, 0, .78, -.01, head); box(.76, .4, .14, M.hair, 0, .55, -.33, head); box(.08, .3, .5, M.hair, .38, .55, -.05, head); box(.08, .3, .5, M.hair, -.38, .55, -.05, head);
box(.74, .26, .1, M.hair, 0, .1, .31, head); box(.12, .2, .5, M.hair, .37, .16, .05, head); box(.12, .2, .5, M.hair, -.37, .16, .05, head); // beard
box(.32, .06, .04, M.hair, 0, .25, .34, head); // moustache
box(.1, .1, .04, M.coal, .16, .43, .335, head); box(.1, .1, .04, M.coal, -.16, .43, .335, head); // eyes
box(.18, .05, .04, M.hair, .16, .53, .335, head); box(.18, .05, .04, M.hair, -.16, .53, .335, head); // brows
const limb = (x, y, w, h, m, m2) => { const g = new THREE.Group(); g.position.set(x, y, 0); body.add(g); box(w, h, w, m, 0, -h / 2, 0, g); if (m2) box(w * 1.02, .22, w * 1.02, m2, 0, -h + .11, 0, g); return g; };
const armL = limb(-.6, 1.98, .3, .9, jacketMat, M.skin), armR = limb(.6, 1.98, .3, .9, jacketMat, M.skin);
const legL = limb(-.24, 1.0, .36, 1.0, M.jeans, M.shoe), legR = limb(.24, 1.0, .36, 1.0, M.jeans, M.shoe);
hero.traverse((o) => { if (o.isMesh) o.castShadow = true; });
hero.rotation.y = Math.PI; // run away from camera
const shieldBubble = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 2), new THREE.MeshBasicMaterial({ color: '#9fe3ff', transparent: true, opacity: .18, wireframe: true, depthWrite: false }));
shieldBubble.position.y = 1.4; shieldBubble.visible = false; hero.add(shieldBubble);
const heroGlow = glowSprite('#7fd3ff', 3); heroGlow.position.y = 1.4; heroGlow.visible = false; hero.add(heroGlow);
const blobShadow = new THREE.Mesh(new THREE.CircleGeometry(.7, 18), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .25, depthWrite: false })); blobShadow.rotation.x = -Math.PI / 2; blobShadow.position.y = .03; scene.add(blobShadow);

/* ====================================================================== entities */
let ents = [], bolts = [], parts = [];
const rickColors = ['#ff4d6d', '#06d6a0', '#ffd166', '#4cc9f0', '#f72585'];
const FACTORY = {
  barrier() { const g = new THREE.Group(); box(1.9, .18, .3, M.white, 0, .95, 0, g); [-.7, .7].forEach((x) => box(.14, 1, .14, M.dark, x, .5, 0, g)); for (let k = 0; k < 4; k++) box(.3, .19, .32, k % 2 ? M.navy : M.stripe, -.75 + k * .5, .95, 0, g); box(2, .14, .36, M.snow, 0, 1.11, 0, g); const l = box(.14, .14, .14, M.red, .8, 1.25, 0, g); return g; },
  snowman() { const g = new THREE.Group(); [[.6, .55], [.45, 1.35], [.33, 1.95]].forEach(([r, y]) => { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), M.snow); s.position.y = y; s.castShadow = true; g.add(s); });
    box(.08, .08, .3, M.carrot, 0, 1.95, .36, g); box(.06, .06, .05, M.coal, .12, 2.05, .3, g); box(.06, .06, .05, M.coal, -.12, 2.05, .3, g); box(.7, .12, .7, M.pink, 0, 1.65, 0, g); const hat = box(.4, .35, .4, M.dark, 0, 2.38, 0, g); box(.6, .06, .6, M.dark, 0, 2.22, 0, g); return g; },
  wall() { const g = new THREE.Group(); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const b = box(.66, .62, .6, M.ice, -.68 + c * .68 + (r % 2 ? .2 : 0) * 0, .32 + r * .64, 0, g); b.userData.brick = 1; } box(2.1, .18, .66, M.snow, 0, 2.62, 0, g); return g; },
  banner() { const g = new THREE.Group(); [-1.05, 1.05].forEach((x) => box(.12, 3.2, .12, M.dark, x, 1.6, 0, g)); const txt = pick(['SERVICE ABOVE SELF', 'DHAKA DYNAMIC', 'END POLIO NOW', 'CREATE HOPE', 'ROTARACT']); const b = new THREE.Mesh(new THREE.PlaneGeometry(2.3, .7), new THREE.MeshStandardMaterial({ map: bannerTex(txt), side: THREE.DoubleSide, roughness: .8 })); b.position.y = 2.15; g.add(b); box(2.3, .1, .14, M.snow, 0, 2.55, 0, g); return g; },
  rickshaw(golden) { const g = new THREE.Group(); const cm = golden ? M.gold : mat(pick(rickColors)); box(1.3, .7, 1.4, cm, 0, .95, -.3, g); box(1.4, .12, 1.6, M.dark, 0, .58, -.3, g);
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, 1.3, 10, 1, true, 0, Math.PI), golden ? M.gold : mat(pick(rickColors), { side: THREE.DoubleSide })); hood.rotation.z = Math.PI / 2; hood.rotation.y = Math.PI / 2; hood.position.set(0, 1.55, -.5); g.add(hood);
    const wheelG = new THREE.TorusGeometry(.42, .07, 6, 14); [[-.72, -.4], [.72, -.4], [0, 1.1]].forEach(([x, z]) => { const w = new THREE.Mesh(wheelG, M.dark); w.rotation.y = Math.PI / 2; w.position.set(x, .45, z); w.userData.keep = 1; w.userData.tag = 'rw'; g.add(w); });
    box(.12, .9, .12, M.steel, 0, .9, .9, g); box(.9, .08, .08, M.steel, 0, 1.35, .9, g); box(.5, .12, .4, M.dark, 0, 1.2, .55, g); // handlebar + seat
    // puller (little voxel person)
    box(.45, .6, .3, mat('#e8e2d0'), 0, 1.6, .55, g); box(.36, .36, .34, M.skin, 0, 2.08, .55, g); box(.4, .1, .38, mat('#f2f2f2'), 0, 2.3, .55, g);
    const lamp = glowSprite('#fff4c2', 2.2); lamp.position.set(0, 1.0, 1.3); g.add(lamp);
    const art = box(1.32, .3, .02, mat(pick(['#ffd166', '#06d6a0', '#ef476f'])), 0, 1.0, .41, g); return g; },
  wheel() { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(.36, .09, 6, 18), M.gold); g.add(r); for (let k = 0; k < 3; k++) { const s = box(.06, .7, .06, M.gold, 0, 0, 0, g); s.rotation.z = k * Math.PI / 3; } const hub = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .12, 8), M.gold); hub.rotation.x = Math.PI / 2; g.add(hub);
    for (let k = 0; k < 12; k++) { const t = box(.1, .1, .14, M.gold, Math.cos(k / 12 * Math.PI * 2) * .46, Math.sin(k / 12 * Math.PI * 2) * .46, 0, g); t.rotation.z = k / 12 * Math.PI * 2; } g.children.forEach((c) => (c.castShadow = false)); return g; },
  sdg(n) { const g = new THREE.Group(); const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = SDGC[n - 1]; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '800 70px Bricolage, system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, w / 2, h / 2 + 4); c.font = '700 16px system-ui'; c.fillText('SDG', w / 2, 22); });
    const cube = new THREE.Mesh(new THREE.BoxGeometry(.75, .75, .75), new THREE.MeshStandardMaterial({ map: t, emissive: SDGC[n - 1], emissiveIntensity: .35, emissiveMap: t, roughness: .5 })); g.add(cube); const gs = glowSprite(SDGC[n - 1], 2.4); g.add(gs); return g; },
  blanket() { const g = new THREE.Group(); const t = canvasTex(64, 64, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f2d0a4' : '#d84b6a'; c.fillRect(i * 8, 0, 8, 64); } c.fillStyle = 'rgba(23,69,143,.6)'; for (let i = 0; i < 8; i++) c.fillRect(0, i * 8, 64, 3); });
    const b = new THREE.Mesh(new THREE.BoxGeometry(.9, .35, .7), new THREE.MeshStandardMaterial({ map: t, roughness: 1 })); g.add(b); const b2 = b.clone(); b2.position.y = .3; b2.scale.set(.9, 1, .9); g.add(b2); g.add(glowSprite('#ff9fb5', 2.4)); return g; },
  ammo() { const g = new THREE.Group(); box(.8, .55, .55, mat('#3b6fd8'), 0, 0, 0, g); box(.84, .12, .59, M.gold, 0, .12, 0, g); const bolt = new THREE.Mesh(new THREE.OctahedronGeometry(.22), M.glow); bolt.position.y = .5; g.add(bolt); g.add(glowSprite('#7fd3ff', 2)); return g; },
  magnet() { const g = new THREE.Group(); const u = new THREE.Mesh(new THREE.TorusGeometry(.32, .12, 6, 12, Math.PI), M.red); u.rotation.z = Math.PI; g.add(u); box(.24, .2, .24, M.steel, -.32, .08, 0, g); box(.24, .2, .24, M.steel, .32, .08, 0, g); g.add(glowSprite('#ff6b81', 2)); return g; },
  x2() { const g = new THREE.Group(); const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#F7B733'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.fillStyle = '#141006'; c.font = '900 58px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('×2', 64, 68); });
    const d = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .12, 20), [M.gold, new THREE.MeshStandardMaterial({ map: t }), new THREE.MeshStandardMaterial({ map: t })]); d.rotation.x = Math.PI / 2; g.add(d); g.add(glowSprite('#ffd56b', 2.4)); return g; },
  mega() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(.36, .8, 10, 1, true), mat('#9b6bff', { side: THREE.DoubleSide })); c.rotation.x = -Math.PI / 2; g.add(c); box(.2, .3, .2, M.dark, 0, -.2, .35, g); g.add(glowSprite('#c9a7ff', 2.2)); return g; },
  mosq() { const g = new THREE.Group(); box(.25, .25, .7, M.dark, 0, 0, 0, g); for (let k = 0; k < 3; k++) box(.27, .06, .1, M.white, 0, .02, -.25 + k * .2, g); box(.03, .03, .4, M.dark, 0, -.05, .5, g);
    const wm = new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: .45, side: THREE.DoubleSide }); const wL = new THREE.Mesh(new THREE.PlaneGeometry(.7, .25), wm), wR = wL.clone(); wL.position.set(-.38, .12, 0); wR.position.set(.38, .12, 0); wL.userData.keep = wR.userData.keep = 1; wL.userData.tag = wR.userData.tag = 'wing'; g.add(wL, wR);
    const em = mat('#c0122b', { emissive: '#ff1a3c', emissiveIntensity: .9 }); [-1, 1].forEach((sd) => { const e = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), em); e.position.set(sd * .09, .08, .38); g.add(e); const an = box(.015, .015, .3, M.dark, sd * .06, .14, .5, g); an.rotation.x = -.6; }); return g; },
  // boss projectiles
  drop() { const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.SphereGeometry(.45, 10, 8), new THREE.MeshStandardMaterial({ color: '#3fa9ff', emissive: '#0b4a9a', roughness: .1, transparent: true, opacity: .85 })); d.scale.y = 1.25; g.add(d); g.add(glowSprite('#3fa9ff', 2)); return g; },
  spore() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.55, 0), mat('#a23bd1', { emissive: '#4a0a6a', emissiveIntensity: .6 })); g.add(c); for (let k = 0; k < 8; k++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.1, .4, 4), mat('#ff5fa2')); const v = new THREE.Vector3().randomDirection(); s.position.copy(v.multiplyScalar(.55)); s.lookAt(0, 0, 0); s.rotateX(-Math.PI / 2); g.add(s); } return g; },
  paper() { const g = new THREE.Group(); for (let k = 0; k < 5; k++) { const p = box(1.6, .22, 1.1, k % 2 ? M.white : mat('#f3e7c9'), rand(-.08, .08), .15 + k * .24, 0, g); p.rotation.y = rand(-.15, .15); } const t = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#c0392b'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '800 34px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('DEADLINE', w / 2, h / 2 + 2); });
    const st = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .35), new THREE.MeshBasicMaterial({ map: t })); st.position.set(0, .7, .56); g.add(st); return g; },
  bottle() { const g = new THREE.Group(); const bt = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, 1.1, 10), new THREE.MeshStandardMaterial({ color: pick(['#7fd3ff', '#9ef0c0', '#e8f4ff']), transparent: true, opacity: .85, roughness: .1 })); bt.position.y = .7; g.add(bt);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .25, 8), mat(pick(['#2a7fd0', '#e63946', '#2a9d8f']))); cap.position.y = 1.38; g.add(cap); const bag = new THREE.Mesh(new THREE.IcosahedronGeometry(.45, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .55 })); bag.position.set(.5, .4, 0); g.add(bag); return g; },
  wave() { const g = new THREE.Group(); const w = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 2.2, 12, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: '#3fa9ff', emissive: '#0b4a9a', emissiveIntensity: .4, transparent: true, opacity: .8, side: THREE.DoubleSide })); w.rotation.z = Math.PI / 2; w.rotation.y = Math.PI / 2; w.position.y = .2; g.add(w);
    box(2.2, .14, .3, M.snow, 0, .78, 0, g); return g; },
  log() { const g = new THREE.Group(); const l = new THREE.Mesh(new THREE.CylinderGeometry(.45, .5, 2, 9), M.wood); l.rotation.x = Math.PI / 2; l.position.y = .9; g.add(l); box(.3, .3, .3, mat('#3e2a18'), .3, 1.3, .4, g); return g; },
  void() { const g = new THREE.Group(); const v = new THREE.Mesh(new THREE.IcosahedronGeometry(.6, 1), new THREE.MeshStandardMaterial({ color: '#222230', emissive: '#55556a', emissiveIntensity: .5, flatShading: true })); v.position.y = .8; g.add(v); g.add(glowSprite('#77778a', 2.6)); return g; },
  club() { const g = new THREE.Group(); const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#D91B5C'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.font = '58px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🤝', 64, 70); });
    const d = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .14, 20), [M.pink, new THREE.MeshStandardMaterial({ map: t }), new THREE.MeshStandardMaterial({ map: t })]); d.rotation.x = Math.PI / 2; g.add(d); g.add(glowSprite('#ff6fa8', 2.6)); return g; },
  shard() { const g = new THREE.Group(); for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.4), M.ice); s.scale.set(.6, 2, .6); s.position.set(rand(-.5, .5), .9, rand(-.3, .3)); s.rotation.z = rand(-.4, .4); g.add(s); } g.add(glowSprite('#9fe3ff', 2.5)); return g; }
};
// height classes: what the player must do. y0..y1 is the hitbox height range.
const KIND = {
  barrier: { y0: 0, y1: 1.15, d: .5, solid: 1, act: 'jump' }, snowman: { y0: 0, y1: 1.5, d: 1, solid: 1, act: 'jump', hp: 1, pts: 30 },
  wall: { y0: 0, y1: 2.7, d: .7, solid: 1, act: 'shoot', hp: 3, pts: 60 }, banner: { y0: 1.4, y1: 3, d: .3, solid: 1, act: 'slide' },
  rickshaw: { y0: 0, y1: 2.4, d: 2.6, solid: 1, act: 'lane', extra: 7 }, mosq: { y0: 1.3, y1: 2.2, d: .8, solid: 1, act: 'slide', hp: 1, pts: 40 },
  drop: { y0: 0, y1: 1.2, d: 1, solid: 1, act: 'jump', hp: 1, pts: 15 }, spore: { y0: 0, y1: 1.1, d: 1, solid: 1, act: 'jump', hp: 2, pts: 20 },
  paper: { y0: 0, y1: 1.4, d: 1.2, solid: 1, act: 'jump', hp: 2, pts: 25 }, shard: { y0: 0, y1: 2.2, d: .8, solid: 1, act: 'lane', hp: 2, pts: 25 },
  bottle: { y0: 0, y1: 1.5, d: .9, solid: 1, act: 'jump', hp: 1, pts: 30 }, wave: { y0: 0, y1: 1, d: .8, solid: 1, act: 'jump' }, log: { y0: 0, y1: 1.4, d: 2, solid: 1, act: 'lane', hp: 3, pts: 25 }, void: { y0: 0, y1: 1.6, d: 1.2, solid: 1, act: 'jump', hp: 2, pts: 30 }, club: { y0: 0, y1: 3, d: 1, pick: 1 },
  wheel: { y0: 0, y1: 3, d: 1, pick: 1 }, sdg: { y0: 0, y1: 3, d: 1, pick: 1 }, blanket: { y0: 0, y1: 3, d: 1, pick: 1 }, ammo: { y0: 0, y1: 3, d: 1, pick: 1 }, magnet: { y0: 0, y1: 3, d: 1, pick: 1 }, x2: { y0: 0, y1: 3, d: 1, pick: 1 }, mega: { y0: 0, y1: 3, d: 1, pick: 1 }
};
const TPL = {};
function makeMesh(type, arg) {
  const key = type + '|' + (type === 'sdg' ? arg : type === 'rickshaw' ? (arg ? 'gold' : ri(0, 3)) : type === 'banner' ? ri(0, 4) : '');
  if (!TPL[key]) { const g = FACTORY[type](arg); mergeStatic(g, false); TPL[key] = g; }
  const m = TPL[key].clone(); m.traverse((o) => { if (o.isMesh) o.castShadow = false; }); return m;
}
function spawn(type, lane, z, opt = {}) {
  const mesh = makeMesh(type, opt.arg); const k = KIND[type];
  const e = { type, lane, x: LANES[lane], z, y: opt.y || 0, mesh, hp: opt.hp || k.hp || 0, k, alive: true, t: 0, extra: opt.extra != null ? opt.extra : (k.extra || 0), arg: opt.arg, near: false };
  e.anim = []; mesh.traverse((o) => { if (o.userData.tag) e.anim.push(o); });
  mesh.position.set(e.x, e.y, z); scene.add(mesh); ents.push(e); return e;
}
function kill(e) { e.alive = false; scene.remove(e.mesh); }

/* ---------- particles ---------- */
const partGeo = new THREE.BoxGeometry(.18, .18, .18), partMats = {};
function burst(x, y, z, color, n = 14, spd = 7, size = 1) {
  if (!partMats[color]) partMats[color] = new THREE.MeshBasicMaterial({ color });
  for (let i = 0; i < n; i++) { if (parts.length > 260) break; const m = new THREE.Mesh(partGeo, partMats[color]); m.position.set(x, y, z); m.scale.setScalar(size * rand(.5, 1.3)); scene.add(m);
    parts.push({ m, vx: rand(-1, 1) * spd, vy: rand(.2, 1.4) * spd, vz: rand(-1, 1) * spd, life: rand(.5, 1.1), rx: rand(-8, 8) }); }
}

/* ====================================================================== bosses */
const BOSSES = [
  { id: 'mosq', name: 'Giant Dengue Mosquito', tip: 'Dodge the larva drops. Shoot it!', win: 'Dengue defeated', fact: 'Empty standing water every week: it stops mosquitoes breeding. <b>Clean water saves lives.</b>' },
  { id: 'polio', name: 'Polio Virus Titan', tip: 'Jump the rolling spores. Keep shooting.', win: 'Polio is almost gone', fact: 'Rotary has helped cut wild polio cases by <b>over 99.9%</b> since 1988. End Polio Now.' },
  { id: 'golem', name: 'The Deadline Golem', tip: 'Paper stacks incoming. Watch the red lanes.', win: 'Deadline beaten', fact: 'Good tenders are won early: <b>plan, document, submit before the deadline.</b>' },
  { id: 'wraith', name: 'Winter Frost Wraith', tip: 'Ice shards! Grab blankets, shoot the wraith.', win: 'Winter is warmer now', fact: 'Every winter, blanket drives keep thousands warm in Bangladesh. <b>Service above self.</b>' },
  { id: 'kraken', name: 'The Plastic Kraken', tip: 'Shoot the plastic it throws. Keep firing at the Kraken.', win: 'The river is clean again', fact: 'Every plastic bottle you skip is one less in the river. <b>Reduce, reuse, recycle.</b>' },
  { id: 'flood', name: 'The Flood Titan', tip: 'Jump the waves, dodge the logs, shoot the Titan.', win: 'The flood is pushed back', fact: 'Rotaract clubs run <b>flood relief drives</b> across Bangladesh every monsoon.' },
  { id: 'apathy', name: 'Apathy, the Final Boss', tip: 'It copies every attack. Stay calm and keep shooting.', win: 'Service above self wins', fact: 'The biggest enemy of change is not caring. <b>Service Above Self</b> beats it every time.' }
];
const FINAL = 6;
let boss = null, bossCount = 0, nextBossAt = 1800, boss_idx = 0;
const tele = []; // lane warning stripes
const teleMat = new THREE.MeshBasicMaterial({ color: '#ff2b4a', transparent: true, opacity: .0, depthWrite: false, blending: THREE.AdditiveBlending });
for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 60), teleMat.clone()); m.rotation.x = -Math.PI / 2; m.position.set(LANES[i], .04, -30); scene.add(m); tele.push({ m, t: 0 }); }
function warn(lane, dur = .9) { tele[lane].t = dur; }
function buildBoss(id) {
  const g = new THREE.Group(); const parts_ = {};
  if (id === 'mosq') {
    // Aedes mosquito: striped black/white body, big red compound eyes, antennae, long proboscis, banded legs
    const bodyM = mat('#1a1a22', { roughness: .5 }), stripe = mat('#f2f4f8'), eyeM = new THREE.MeshStandardMaterial({ color: '#c0122b', emissive: '#ff1a3c', emissiveIntensity: .9, roughness: .25, metalness: .1, flatShading: true });
    const abd = new THREE.Mesh(new THREE.CapsuleGeometry(.95, 3.2, 4, 10), bodyM); abd.rotation.x = Math.PI / 2 - .25; abd.position.set(0, .2, -1.6); g.add(abd);
    for (let k = 0; k < 5; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.92 - k * .05, .1, 5, 16), stripe); r.position.set(0, .35 - k * .2, -.4 - k * .75); r.rotation.x = -.25; g.add(r); }
    const thorax = new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 10), bodyM); thorax.position.set(0, .6, 1); g.add(thorax);
    box(.25, .9, .1, stripe, 0, 1.4, 1.45, g); box(.12, .6, .1, stripe, -.35, 1.3, 1.5, g); box(.12, .6, .1, stripe, .35, 1.3, 1.5, g); // lyre marks on thorax
    const head = new THREE.Mesh(new THREE.SphereGeometry(.75, 12, 10), bodyM); head.position.set(0, .55, 2.35); g.add(head);
    [-1, 1].forEach((sd) => { const eye = new THREE.Mesh(new THREE.SphereGeometry(.48, 14, 12), eyeM); eye.position.set(sd * .46, .75, 2.65); g.add(eye);
      const hl = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })); hl.position.set(sd * .38, .95, 3.05); g.add(hl);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(.04, .02, 1.6, 5), bodyM); ant.position.set(sd * .35, 1.5, 2.9); ant.rotation.set(.9, 0, sd * -.35); g.add(ant);
      for (let f = 0; f < 4; f++) { const fz = new THREE.Mesh(new THREE.SphereGeometry(.07, 5, 4), stripe); fz.position.set(sd * (.42 + f * .1), 1.5 + f * .22, 2.95 + f * .14); g.add(fz); } });
    const prob = new THREE.Mesh(new THREE.CylinderGeometry(.05, .015, 2.6, 6), bodyM); prob.rotation.x = Math.PI / 2 + .5; prob.position.set(0, -.15, 3.6); g.add(prob);
    const wm = new THREE.MeshBasicMaterial({ color: '#d8ecff', transparent: true, opacity: .35, side: THREE.DoubleSide }); const wGeo = new THREE.CircleGeometry(1, 20); wGeo.scale(2.6, .8, 1);
    const wl = new THREE.Mesh(wGeo, wm), wr = new THREE.Mesh(wGeo, wm); wl.rotation.x = wr.rotation.x = -Math.PI / 2; wl.position.set(-2.5, 1.3, .4); wr.position.set(2.5, 1.3, .4); g.add(wl, wr); parts_.wings = [wl, wr];
    for (let k = 0; k < 6; k++) { const sd = k % 2 ? 1 : -1, row = Math.floor(k / 2), leg = new THREE.Group(); leg.position.set(sd * .8, .1, 1.5 - row * .55);
      for (let sgi = 0; sgi < 3; sgi++) { const seg = new THREE.Mesh(new THREE.CylinderGeometry(.06, .05, 1.1, 5), sgi === 1 ? stripe : bodyM); seg.position.set(sd * (.3 + sgi * .55), -.3 - sgi * .45, 0); seg.rotation.z = sd * (1 - sgi * .45); leg.add(seg); }
      g.add(leg); }
    g.scale.setScalar(1.05);
  } else if (id === 'polio') {
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(3, 1), mat('#7b2cbf', { emissive: '#3c096c', emissiveIntensity: .7 })); g.add(core); parts_.core = core;
    const spm = mat('#ff4d8d', { emissive: '#7a0030', emissiveIntensity: .6 }); for (let k = 0; k < 30; k++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.6, 5), spm); const v = new THREE.Vector3().randomDirection(); s.position.copy(v.clone().multiplyScalar(3.2)); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v); core.add(s); const tip = new THREE.Mesh(new THREE.SphereGeometry(.25, 6, 4), M.gold); tip.position.copy(v.clone().multiplyScalar(4)); core.add(tip); }
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.9, 12, 8), mat('#fff', { emissive: '#ff2b6a', emissiveIntensity: .8 })); eye.position.z = 2.8; g.add(eye);
  } else if (id === 'golem') {
    const paperM = [M.white, mat('#f3e7c9'), mat('#dfe6f2')], folderM = mat('#d4a017');
    for (let k = 0; k < 9; k++) { const p = box(3.4, .5, 2.4, pick(paperM), rand(-.15, .15), -2 + k * .5, 0, g); p.rotation.y = rand(-.12, .12); } // torso stack
    box(1.2, 3.2, 1.2, folderM, -2.6, -.2, 0, g); box(1.2, 3.2, 1.2, folderM, 2.6, -.2, 0, g); parts_.arms = [g.children[g.children.length - 2], g.children[g.children.length - 1]];
    const clock = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, .5, 24), M.white); clock.rotation.x = Math.PI / 2; clock.position.set(0, 3.4, 0); g.add(clock);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.5, .18, 6, 24), mat('#c0392b')); rim.position.set(0, 3.4, .1); g.add(rim);
    const hand = box(.12, 1.1, .1, M.dark, 0, 3.8, .3, g); hand.geometry = BOX; parts_.hand = hand; const hand2 = box(.14, .7, .1, M.dark, 0, 3.6, .3, g); parts_.hand2 = hand2;
    const eye = mat('#ff2b2b', { emissive: '#ff0000', emissiveIntensity: 1 }); box(.35, .2, .1, eye, .55, 3.0, .32, g); box(.35, .2, .1, eye, -.55, 3.0, .32, g);
  } else {
    const cloak = new THREE.Mesh(new THREE.ConeGeometry(2.6, 7, 10, 3, true), new THREE.MeshStandardMaterial({ color: '#cfefff', transparent: true, opacity: .72, roughness: .2, side: THREE.DoubleSide, emissive: '#3a7fb0', emissiveIntensity: .5, flatShading: true })); cloak.position.y = -1; g.add(cloak); parts_.cloak = cloak;
    const hood = new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 8, 0, Math.PI * 2, 0, Math.PI * .6), new THREE.MeshStandardMaterial({ color: '#e8f8ff', flatShading: true, emissive: '#3a7fb0', emissiveIntensity: .4 })); hood.position.y = 2.6; g.add(hood);
    box(1.6, 1.2, .2, M.dark, 0, 2.5, 1.1, g); const eye = mat('#7fe7ff', { emissive: '#00d0ff', emissiveIntensity: 2 }); box(.3, .16, .1, eye, .35, 2.6, 1.22, g); box(.3, .16, .1, eye, -.35, 2.6, 1.22, g);
    for (let k = 0; k < 8; k++) { const sh = new THREE.Mesh(new THREE.OctahedronGeometry(.5), M.ice); sh.scale.set(.5, 1.6, .5); sh.userData.a = k / 8 * Math.PI * 2; g.add(sh); (parts_.orbit = parts_.orbit || []).push(sh); }
    const gl = glowSprite('#7fe7ff', 12); gl.position.y = 1; g.add(gl);
  }
  if (id === 'kraken') {
    const skin = mat('#6b3fa0', { emissive: '#2a0a4a', emissiveIntensity: .4 }), spot = mat('#c77dff');
    const head = new THREE.Mesh(new THREE.SphereGeometry(2.6, 14, 12), skin); head.scale.set(1, 1.25, 1); g.add(head);
    for (let k = 0; k < 9; k++) { const sp_ = new THREE.Mesh(new THREE.SphereGeometry(.3, 6, 5), spot); const v = new THREE.Vector3().randomDirection(); v.z = Math.abs(v.z); sp_.position.copy(v.multiplyScalar(2.55)); sp_.position.y *= 1.25; g.add(sp_); }
    [-1, 1].forEach((sd) => { const eye = new THREE.Mesh(new THREE.SphereGeometry(.65, 12, 10), mat('#fff6c2', { emissive: '#ffd56b', emissiveIntensity: .8 })); eye.position.set(sd * 1.1, .4, 2.2); g.add(eye); box(.25, .6, .2, M.dark, sd * 1.1, .4, 2.8, g); });
    parts_.arms = [];
    for (let k = 0; k < 8; k++) { const arm = new THREE.Group(), a = k / 8 * Math.PI * 2; arm.position.set(Math.cos(a) * 1.8, -2.2, Math.sin(a) * 1.2 + .6);
      for (let sgi = 0; sgi < 6; sgi++) { const seg = new THREE.Mesh(new THREE.SphereGeometry(.42 - sgi * .05, 7, 6), sgi % 2 ? spot : skin); seg.position.set(Math.cos(a) * sgi * .55, -sgi * .45, Math.sin(a) * sgi * .4); arm.add(seg); }
      g.add(arm); parts_.arms.push(arm); }
    for (let k = 0; k < 5; k++) { const bt = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .8, 8), new THREE.MeshStandardMaterial({ color: pick(['#7fd3ff', '#9ef0c0', '#ffffff']), transparent: true, opacity: .8 })); bt.position.set(rand(-2, 2), rand(-1, 2), 2.3); bt.rotation.z = rand(0, 3); g.add(bt); }
  } else if (id === 'flood') {
    const wm = new THREE.MeshStandardMaterial({ color: '#2a7fd0', emissive: '#0b3a7a', emissiveIntensity: .5, transparent: true, opacity: .85, roughness: .1, flatShading: true });
    const body_ = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 1), wm); body_.scale.set(1.2, 1.4, 1); g.add(body_); parts_.core = body_;
    const crest = new THREE.Mesh(new THREE.TorusGeometry(2.4, .5, 6, 18, Math.PI), mat('#e8f8ff', { emissive: '#9fe3ff', emissiveIntensity: .4 })); crest.position.y = 2.6; g.add(crest);
    parts_.arms = []; [-1, 1].forEach((sd) => { const arm = new THREE.Mesh(new THREE.ConeGeometry(.9, 3.6, 7), wm); arm.position.set(sd * 3.2, -.4, 0); arm.rotation.z = sd * 2.4; g.add(arm); parts_.arms.push(arm);
      box(.6, .3, .2, mat('#fff', { emissive: '#bff0ff', emissiveIntensity: 1.5 }), sd * .9, 1.2, 2.5, g); });
    parts_.orbit = []; for (let k = 0; k < 10; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.25, 6, 5), wm); d.userData.a = k / 10 * Math.PI * 2; g.add(d); parts_.orbit.push(d); }
  } else if (id === 'apathy') {
    const void_ = new THREE.Mesh(new THREE.IcosahedronGeometry(3, 2), new THREE.MeshStandardMaterial({ color: '#15151c', roughness: .9, flatShading: true })); g.add(void_); parts_.core = void_;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.2, .12, 6, 40), mat('#8a8a99', { emissive: '#444', emissiveIntensity: .6 })); ring.rotation.x = 1.2; g.add(ring); parts_.ring = ring;
    const ring2 = ring.clone(); ring2.rotation.set(.3, 1, 0); g.add(ring2); parts_.ring2 = ring2;
    [-1, 1].forEach((sd) => box(.9, .18, .1, mat('#9a9aa8', { emissive: '#cfcfe0', emissiveIntensity: 1 }), sd * 1.1, .5, 2.9, g));
    box(1.4, .12, .1, mat('#9a9aa8', { emissive: '#cfcfe0', emissiveIntensity: .8 }), 0, -.7, 2.9, g);
    g.add(glowSprite('#6a6a80', 14));
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return { g, parts: parts_ };
}
const BOSS_LINE = ['Rotary fights dengue. Shoot the mosquito down before it spreads!', 'Rotary is closing in on polio. Finish it off!', 'Paperwork and deadlines will not stop the service.', 'Bring warmth: blankets and bolts beat the cold.', 'Plastic is choking the river. Take the Kraken down!', 'The monsoon flood is rising. Hold the bridge!', 'The final enemy is not caring at all. Show it Service Above Self!'];
const BOSS_ICON = ['🦟', '🦠', '📂', '❄️', '🐙', '🌊', '🌑'];
const BOSS_HOW = ['Shoot it 25+ times. Jump the blue larva drops, slide under the small mosquitoes.', 'Keep firing at the core. Jump the rolling spores.', 'Shoot the golem. Jump or dodge the paper stacks in the red lanes.', 'Shoot the wraith and grab blankets: each one burns it. Dodge the ice shards.', 'Shoot the bottles and bags it throws for recycle points, then keep firing at the Kraken.', 'Jump the waves, switch lanes away from floating logs, and shoot the Titan.', 'It uses every attack. Watch the red lanes, jump, slide and never stop shooting.'];
let beatenSet = new Set(), pickT = 0, pickTimer = 0;
const finalOpen = () => [0, 1, 2, 3, 4, 5].every((i) => beatenSet.has(i));
function roadmap(cur, beaten, pickable) { return '<ol class="roadmap' + (pickable ? ' pick' : '') + '">' + BOSSES.map((b, i) => { const done = beatenSet.has(i) && beaten !== 0, locked = i === FINAL && !finalOpen(); const inner = `<i>${done ? '✓' : locked ? '🔒' : BOSS_ICON[i]}</i><span><small>${i === FINAL ? 'Final boss' : 'Boss ' + (i + 1)}${pickable && i < FINAL ? ' · ' + (i + 1) : ''}</small>${locked ? 'Beat all 6 to unlock' : b.name.replace('Giant ', '').replace('The ', '').replace(', the Final Boss', '')}</span>`;
  return `<li class="${done ? 'done' : ''} ${i === cur ? 'cur' : ''} ${locked ? 'locked' : ''} ${i === FINAL ? 'final' : ''}">${pickable && !locked ? `<button type="button" data-boss="${i}">${inner}</button>` : inner}</li>`; }).join('') + '</ol>'; }
// Boss chart: the run freezes (no damage), you pick a boss or one is chosen for you after 5 seconds.
function openBossPick() {
  state = 'bosspick'; AU.sfx('bossin'); AU.boss(true);
  const el = $('#bossIntro'), left = [0, 1, 2, 3, 4, 5].filter((i) => !beatenSet.has(i)), pool = left.length ? left : [FINAL];
  let n = 5;
  el.innerHTML = `<div class="bi-card"><p class="bi-kick">Boss incoming · Round ${Math.floor(bossCount / 7) + 1}</p><h2>Choose your <span>boss</span></h2><p class="bi-line">Rotary fights real threats. Pick who you take down${TOUCH ? '' : ' (keys 1-6)'}.</p>
    ${roadmap(-1, 1, true)}<div class="bi-how" id="biHow">${TOUCH ? 'Tap a boss' : 'Click a boss'} to see how to beat it</div><div class="bi-count"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle id="biRing" cx="20" cy="20" r="17"/></svg><b id="biNum">5</b></div><p class="bi-auto">Random boss in <span id="biSec">5</span>s</p></div>`;
  el.hidden = false; el.classList.remove('out', 'in'); void el.offsetWidth; el.classList.add('in', 'picking');
  el.querySelectorAll('[data-boss]').forEach((bt) => { bt.onmouseenter = bt.onfocus = () => { const i = +bt.dataset.boss; $('#biHow').innerHTML = `<b>${BOSSES[i].name}:</b> ${BOSS_HOW[i]}`; }; bt.onclick = () => chooseBoss(+bt.dataset.boss); });
  clearInterval(pickTimer); pickT = performance.now();
  pickTimer = setInterval(() => { const left_ = 5 - (performance.now() - pickT) / 1000; const r = $('#biRing'); if (r) r.style.strokeDashoffset = (107 * (1 - Math.max(0, left_) / 5)).toFixed(1); const k = Math.ceil(left_);
    if (k !== n && k >= 0) { n = k; const num = $('#biNum'), sec = $('#biSec'); if (num) num.textContent = Math.max(0, k); if (sec) sec.textContent = Math.max(0, k); AU.sfx('near'); }
    if (left_ <= 0) chooseBoss(pick(pool)); }, 100);
}
function chooseBoss(i) {
  if (state !== 'bosspick') return; clearInterval(pickTimer);
  const el = $('#bossIntro'); el.classList.remove('picking');
  el.innerHTML = `<div class="bi-card"><p class="bi-kick">${i === FINAL ? 'Final boss' : 'Boss ' + (i + 1) + ' of 6'}</p><div class="bi-ic">${BOSS_ICON[i]}</div><h2>${BOSSES[i].name}</h2><p class="bi-line">${BOSS_LINE[i]}</p><p class="bi-how"><b>How to beat it:</b> ${BOSS_HOW[i]}</p><p class="bi-auto">${TOUCH ? 'Hold the Shoot button' : 'F or click to shoot'}</p></div>`;
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
  setTimeout(() => el.classList.add('out'), 2400); setTimeout(() => { el.hidden = true; el.classList.remove('in', 'out'); }, 2900);
  state = 'play'; last = performance.now(); P.inv = 3.5; P.hitThisBoss = 0; startBoss(i);
}
function startBoss(idx) {
  if (idx == null) idx = bossCount % BOSSES.length;
  const def = BOSSES[idx], lvl = Math.floor(bossCount / 7);
  const b = buildBoss(def.id); scene.add(b.g);
  boss = { def, g: b.g, parts: b.parts, hp: (idx === FINAL ? 70 : 26) + bossCount * 9, max: (idx === FINAL ? 70 : 26) + bossCount * 9, x: 0, tx: 0, y: ({ mosq: 6, polio: 6.2, golem: 5, wraith: 6, kraken: 3.5, flood: 5.5, apathy: 6.5 })[def.id], z: -19, enter: 1, atk: 2.2, t: 0, lvl, flash: 0, moveT: 1.5, dying: 0 };
  b.g.position.set(0, 18, -70);
  $('#bossbar').hidden = false; $('#bossName').textContent = idx === FINAL ? def.name : `Boss ${idx + 1} of 6 · ${def.name}`; $('#bossTip').textContent = BOSS_HOW[idx]; $('#bossTip').textContent = def.tip; $('#bossHp').style.width = '100%';
  boss_idx = idx; AU.boss(def.id); shake(.6); skyMat.uniforms.boss.value = 0;
}
function bossAttack() {
  const id = boss.def.id, lvl = boss.lvl, speedUp = 1 + bossCount * .12;
  const lanes = [0, 1, 2].sort(() => Math.random() - .5); const n = Math.random() < .35 + bossCount * .08 ? 2 : 1;
  AU.sfx('bossatk');
  if (id === 'mosq') { if (Math.random() < .3) { // swarm of mini mosquitoes
      lanes.slice(0, 2).forEach((l) => { warn(l); setTimeout(() => state === 'play' && boss && spawn('mosq', l, boss.z + 2, { y: 0, extra: 10 * speedUp }), 600); });
    } else lanes.slice(0, n).forEach((l) => { warn(l); setTimeout(() => state === 'play' && boss && spawn('drop', l, boss.z + 2, { extra: 12 * speedUp }), 600); }); }
  if (id === 'polio') lanes.slice(0, n).forEach((l, i) => { warn(l); setTimeout(() => state === 'play' && boss && spawn('spore', l, boss.z + 3, { extra: 10 * speedUp }), 600 + i * 150); });
  if (id === 'golem') lanes.slice(0, n + (Math.random() < .3 ? 1 : 0) > 2 ? 2 : n).forEach((l) => { warn(l, 1); setTimeout(() => state === 'play' && boss && spawn('paper', l, boss.z + 3, { extra: 9 * speedUp }), 700); });
  if (id === 'wraith') { lanes.slice(0, n).forEach((l) => { warn(l); setTimeout(() => state === 'play' && boss && spawn('shard', l, boss.z + 3, { extra: 13 * speedUp }), 600); }); if (Math.random() < .35) setTimeout(() => state === 'play' && boss && spawn('blanket', lanes[2], boss.z + 3, { y: 1, extra: 6 }), 900); }
  if (id === 'kraken') lanes.slice(0, 2).forEach((l, i) => { warn(l); setTimeout(() => state === 'play' && boss && spawn('bottle', l, boss.z + 3, { extra: 11 * speedUp }), 600 + i * 200); });
  if (id === 'flood') { if (Math.random() < .55) { const ls = lanes.slice(0, 2); ls.forEach((l) => warn(l)); setTimeout(() => state === 'play' && boss && ls.forEach((l) => spawn('wave', l, boss.z + 3, { extra: 12 * speedUp })), 650); } else lanes.slice(0, n).forEach((l) => { warn(l); setTimeout(() => state === 'play' && boss && spawn('log', l, boss.z + 3, { extra: 9 * speedUp }), 600); }); }
  if (id === 'apathy') { const kinds = ['drop', 'spore', 'paper', 'shard', 'bottle', 'wave', 'void']; lanes.slice(0, Math.random() < .5 ? 2 : 1).forEach((l, i) => { warn(l); setTimeout(() => state === 'play' && boss && spawn(pick(kinds), l, boss.z + 3, { extra: 12 * speedUp }), 600 + i * 180); }); }
  boss.atk = Math.max(.9, 2.1 - bossCount * .15 - (1 - boss.hp / boss.max) * .5);
}
function updateBoss(dt) {
  const b = boss; b.t += dt;
  if (b.dying) { b.dying -= dt; b.g.rotation.y += dt * 6; b.g.scale.multiplyScalar(1 - dt * .8); b.g.position.y -= dt * 2; if (Math.random() < .5) burst(b.g.position.x + rand(-2, 2), b.g.position.y + rand(-2, 2), b.g.position.z, pick(['#ffd56b', '#ff6b81', '#7fd3ff', '#ffffff']), 6, 10, 1.5);
    if (b.dying <= 0) { scene.remove(b.g); boss = null; } return; }
  if (b.enter > 0) { b.enter -= dt * .6; const f = 1 - Math.max(0, b.enter); b.g.position.set(lerp(0, b.x, f), lerp(18, b.y, f), lerp(-70, b.z, f)); if (b.enter <= 0) b.enter = 0; return; }
  b.moveT -= dt; if (b.moveT <= 0) { b.tx = LANES[ri(0, 2)]; b.moveT = rand(1.2, 2.6); }
  b.x = damp(b.x, b.tx, 2.2, dt);
  const bob = Math.sin(b.t * 2) * .5;
  b.g.position.set(b.x, b.y + bob, b.z); b.g.rotation.set(0, Math.sin(b.t) * .2 + (b.def.id === 'mosq' ? Math.PI : 0) * 0, Math.sin(b.t * 1.3) * .06);
  if (b.def.id === 'mosq') { b.g.rotation.x = .18; b.parts.wings.forEach((w, i) => (w.rotation.y = Math.sin(b.t * 50) * .5 * (i ? -1 : 1))); if (Math.random() < .02) AU.sfx('buzz'); }
  if (b.def.id === 'polio') b.parts.core.rotation.set(b.t * .6, b.t * .9, 0);
  if (b.def.id === 'golem') { b.parts.hand.rotation.z = -b.t * 2; b.parts.hand2.rotation.z = -b.t * .3; b.parts.arms[0].rotation.x = Math.sin(b.t * 3) * .5; b.parts.arms[1].rotation.x = -Math.sin(b.t * 3) * .5; }
  if (b.def.id === 'wraith') { b.parts.orbit.forEach((s) => { s.userData.a += dt * 1.5; s.position.set(Math.cos(s.userData.a) * 3.6, 1 + Math.sin(s.userData.a * 2) * .6, Math.sin(s.userData.a) * 3.6); s.rotation.y += dt * 3; }); b.parts.cloak.rotation.y += dt * .5; }
  if (b.def.id === 'kraken') { b.parts.arms.forEach((a, i) => { a.rotation.z = Math.sin(b.t * 2 + i) * .35; a.rotation.x = Math.cos(b.t * 1.7 + i) * .3; }); }
  if (b.def.id === 'flood') { b.parts.core.rotation.y += dt * .8; b.parts.arms.forEach((a, i) => (a.rotation.x = Math.sin(b.t * 3 + i * 2) * .6)); b.parts.orbit.forEach((d) => { d.userData.a += dt * 2; d.position.set(Math.cos(d.userData.a) * 4, Math.sin(d.userData.a * 3) * 1.5, Math.sin(d.userData.a) * 2); }); }
  if (b.def.id === 'apathy') { b.parts.core.rotation.y += dt * .3; b.parts.ring.rotation.z += dt * .6; b.parts.ring2.rotation.y += dt * .4; }
  const bs = ({ polio: 1.45, kraken: 1.25, flood: 1.4, apathy: 1.5 })[b.def.id] || 1.8; if (b.flash > 0) { b.flash -= dt; b.g.scale.setScalar(bs * (1 + b.flash * .4)); } else b.g.scale.setScalar(bs);
  b.atk -= dt; if (b.atk <= 0) bossAttack();
}
function damageBoss(n) {
  if (!boss || boss.enter > 0 || boss.dying) return; boss.hp -= n; boss.flash = .15; AU.sfx('bosshit'); addScore(5, true);
  $('#bossHp').style.width = Math.max(0, boss.hp / boss.max * 100) + '%';
  burst(boss.g.position.x + rand(-1, 1), boss.g.position.y + rand(-1, 1), boss.z + 2, '#ffd56b', 5, 6);
  if (boss.hp <= 0) {
    boss.dying = 1.6; slowmo = .25; setTimeout(() => { if (state === 'play') slowmo = 1; }, 1300); buzz([60, 40, 160]); run.impact[boss.def.id] = (run.impact[boss.def.id] || 0) + 1; if (P.hitThisBoss === 0) earn('flawless'); const bonus = 1000 * (bossCount + 1); addScore(bonus, true); pop(`+${bonus}`, 'big', innerWidth / 2, innerHeight * .4);
    banner(`${boss.def.win}<em>!</em>`, boss.def.fact.replace(/<[^>]+>/g, '')); lastFact = boss.def.fact;
    AU.sfx('win'); AU.boss(false); shake(1); bossCount++; beatenSet.add(boss_idx); if (boss_idx === FINAL) { beatenSet = new Set(); setTimeout(() => banner('You beat <em>Apathy</em>!', 'Service Above Self. All 7 threats defeated. A new round begins.'), 2800); earn('legend'); } nextBossAt = score + 2600 + bossCount * 400; run.bosses++; mission('boss');
    $('#bossbar').hidden = true; ents.forEach((e) => { if (['drop', 'spore', 'paper', 'shard', 'mosq', 'bottle', 'wave', 'log', 'void'].includes(e.type)) { burst(e.mesh.position.x, 1, e.z, '#ffffff', 6, 5); kill(e); } });
    for (let i = 0; i < 12; i++) spawn('wheel', i % 3, -40 - i * 3, { y: 1.1 });
    P.inv = 2;
  }
}

/* ====================================================================== game state */
let state = 'menu', speed = 0, dist = 0, score = 0, best = store.get('best', 0), wheels = 0, ammo = 12, chain = 0, mult = 1, combo = 0, run = {}, lastFact = '';
let spawnZ = 0, egg = { konami: 0, typed: '', district: false, goldSeen: false, sdgAll: false }, sdgGot = new Set(), shakeT = 0, slowmo = 1, overT = 0, tutorial = store.get('tut', 0);
const hudEl = { score: $('#score'), hi: $('#hi'), wheels: $('#wheels'), ammo: $('#ammo'), sdgs: $('#sdgs'), mult: $('#mult'), combo: $('#combo'), hearts: $('#hearts'), powers: $('#powers') };
const pad = (n, l = 6) => String(Math.floor(n)).padStart(l, '0');
$('#sdgStrip').innerHTML = SDGC.map((c, i) => `<i style="background:${c};color:${c}">${i + 1}</i>`).join('');
function drawHearts() { hudEl.hearts.innerHTML = [0, 1, 2, 3, 4].slice(0, Math.max(3, P.hearts)).map((i) => `<i class="${i < P.hearts ? '' : 'off'}"></i>`).join(''); }
function bump(el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
function addScore(n, raw) { score += raw ? n * (P.x2 > 0 ? 2 : 1) : n * mult * (P.x2 > 0 ? 2 : 1); }
function pop(txt, cls = '', x, y) { const p = document.createElement('div'); p.className = 'pop ' + cls; p.textContent = txt; p.style.left = (x || innerWidth / 2) + 'px'; p.style.top = (y || innerHeight * .55) + 'px'; $('#pops').appendChild(p); setTimeout(() => p.remove(), 1000); }
const toV = new THREE.Vector3(); function screenOf(x, y, z) { toV.set(x, y, z).project(camera); return [(toV.x + 1) / 2 * innerWidth, (1 - toV.y) / 2 * innerHeight]; }
let banT; function banner(html, small) { const b = $('#banner'); b.innerHTML = html + (small ? `<small>${small}</small>` : ''); b.classList.remove('show'); void b.offsetWidth; b.classList.add('show'); }
let toastT; function toast(t) { const el = $('#toast'); el.innerHTML = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2800); }
function shake(a) { if (S.shake) shakeT = Math.max(shakeT, a); }
function show(id, on = true) { $('#' + id).hidden = !on; }
function setMenuHi() { $('#menuHi').textContent = best; hudEl.hi.textContent = pad(best); }
setMenuHi();
$('#menuRoad').innerHTML = roadmap(-1, 0);

function resetRun() {
  ents.forEach(kill); ents = []; bolts.forEach((b) => scene.remove(b.m)); bolts = []; parts.forEach((p) => scene.remove(p.m)); parts = [];
  if (boss) { scene.remove(boss.g); boss = null; } $('#bossbar').hidden = true; AU.boss(false);
  Object.assign(P, { lane: 1, x: 0, y: 0, vy: 0, jumps: 0, slide: 0, alive: true, inv: 1.2, hearts: 3, shield: 0, magnet: 0, x2: 0, mega: 0, fireCD: 0 });
  speed = 15; dist = 0; score = 0; wheels = 0; ammo = 12; chain = 0; mult = 1; spawnZ = 0; hudCache = {}; bossCount = 0; beatenSet = new Set(); clearInterval(pickTimer); $('#bossIntro').hidden = true; nextBossAt = 1800; sdgGot = new Set(); egg.district = false; egg.sdgAll = false; egg.goldSeen = false;
  run = { wheels: 0, bosses: 0, start: performance.now(), smashed: 0, blankets: 0, mosq: 0, plastic: 0, walls: 0, sdgs: 0, clubs: 0, impact: {} }; P.hitThisBoss = 0; club.on = 0; club.g.visible = false; pickMissions(); lastFact = ''; skyMat.uniforms.boss.value = 0; waterMat.uniforms.boss.value = 0;
  $$('#sdgStrip i').forEach((i) => i.classList.remove('on')); { let z = -45; while (z > -150) z -= pattern(z) || 16; spawnZ = 0; } drawHearts(); updHud(true); setGold(P.gold);
}
function $$(s) { return [...document.querySelectorAll(s)]; }
function start() {
  AU.start(); resetRun(); state = 'play'; ['menu', 'over', 'paused', 'board', 'how', 'sound'].forEach((s) => show(s, false)); show('hud'); document.body.classList.add('playing');
  if (TOUCH) show('touch'); banner('Run<em>!</em>', TOUCH ? 'Swipe to move, tap to jump, Shoot button to fire' : '← → move · Space jump · ↓ slide · F shoot');
  P.tut = !store.get('tutDone', 0); P.tutI = 0; if (P.tut) { ents.forEach(kill); ents = []; setTimeout(tutStep, 1200); } else show('coach', false);
}
function impactHtml() {
  const L = [], dg = (run.impact.mosq || 0) + Math.floor(run.mosq / 3);
  if (dg) L.push(`🦟 You stopped <b>${dg}</b> dengue outbreak${dg === 1 ? '' : 's'}`);
  if (run.impact.polio) L.push(`🦠 You pushed polio back <b>${run.impact.polio}</b> time${run.impact.polio > 1 ? 's' : ''}`);
  if (run.blankets) L.push(`🧣 You delivered <b>${run.blankets}</b> blanket${run.blankets > 1 ? 's' : ''}`);
  if (run.plastic) L.push(`🐙 You cleared <b>${run.plastic}</b> pieces of river plastic`);
  if (run.impact.flood) L.push('🌊 You held back the monsoon flood');
  if (run.impact.golem) L.push('📂 You beat the deadline');
  if (run.impact.wraith) L.push('❄️ You brought warmth to winter');
  if (run.impact.apathy) L.push('🏆 You defeated Apathy itself');
  if (run.sdgs) L.push(`🌍 You backed <b>${run.sdgs}</b> of the 17 SDGs`);
  if (run.walls) L.push(`🧊 You broke <b>${run.walls}</b> ice walls`);
  if (run.clubs) L.push(`🤝 You teamed up with <b>${run.clubs}</b> club member${run.clubs > 1 ? 's' : ''}`);
  return L.length ? '<p class="imp-t">Your impact</p><ul>' + L.slice(0, 6).map((x) => `<li>${x}</li>`).join('') + '</ul>' : '';
}
function badgeHtml() { const all = MISSIONS.map((m) => [m.badge, m.ic]).concat([['Service Legend', '🏆']]); return '<p class="imp-t">Badges ' + [...badges].length + '/' + all.length + '</p><div class="badges">' + all.map(([b, ic]) => `<span class="${badges.has(b) ? 'on' : ''}" title="${b}">${ic}<small>${b}</small></span>`).join('') + '</div>'; }
function gameOver() {
  state = 'over'; P.alive = false; AU.sfx('over'); AU.boss(false); slowmo = .25; overT = 1.1;
  const nb = score > best; if (nb) { best = Math.floor(score); store.set('best', best); }
  setTimeout(() => {
    document.body.classList.remove('playing'); show('hud', false); show('touch', false); show('over'); $('#bossbar').hidden = true;
    $('#oScore').textContent = Math.floor(score); $('#oBest').textContent = best; $('#oWheels').textContent = run.wheels; $('#oBoss').textContent = run.bosses; $('#impact').innerHTML = impactHtml(); $('#badgeRow').innerHTML = badgeHtml(); $('#newBest').hidden = !nb;
    $('#fact').innerHTML = lastFact || pick(['Rotaract clubs run <b>blood drives, blanket drives and clean-ups</b> all year in Dhaka.', 'There are <b>17 SDGs</b>. Did you collect them all?', 'RI District 3281 covers <b>Dhaka and beyond</b>, with hundreds of Rotaract clubs.', 'Service above self: <b>Rotary\'s motto since 1950</b>.']);
    $('#lbName').value = store.get('name', ''); $('#lbMsg').textContent = ''; $('#lbSave').disabled = score < 1; loadBoard(); setMenuHi(); slowmo = 1;
  }, 1100);
}
function togglePause(force) {
  if (state === 'play' && force !== false) { state = 'paused'; show('paused'); } else if (state === 'paused') { state = 'play'; show('paused', false); last = performance.now(); }
}

/* ---------- powers ---------- */
function setGold(on) { jacketMat.color.set(on ? '#F7B733' : '#17458F'); jacketMat.metalness = on ? .6 : 0; jacketMat.roughness = on ? .3 : .8; }
function updPowers() {
  const L = [['shield', 'Blanket shield', P.shield, 10], ['magnet', 'Magnet', P.magnet, 9], ['x2', '×2 Score', P.x2, 10], ['mega', 'Rapid fire', P.mega, 7]].filter((p) => p[2] > 0);
  hudEl.powers.innerHTML = L.map((p) => `<div class="pill ${p[0]}" style="--p:${(p[2] / p[3]).toFixed(3)}">${p[1]}<i></i></div>`).join('');
}
let hudCache = {};
function updHud(force) {
  const set = (k, v) => { if (force || hudCache[k] !== v) { hudCache[k] = v; hudEl[k].textContent = v; return true; } };
  set('score', pad(score)); set('wheels', String(wheels)); set('ammo', '∞'); set('sdgs', sdgGot.size + '/17');
  const m = mult * (P.x2 > 0 ? 2 : 1); hudEl.mult.hidden = m <= 1; if (m > 1) set('mult', '×' + m);
  if (score > best && !hudCache.beat && best > 0) { hudCache.beat = 1; toast('New best score!'); }
}

/* ---------- club member teammate ---------- */
const club = { on: 0, lane: 0, x: 0, cd: 0, g: new THREE.Group() };
{ const cm = mat('#D91B5C'); const b2 = new THREE.Group(); club.g.add(b2);
  box(.9, .95, .5, cm, 0, 1.5, 0, b2); box(.2, .2, .03, M.gold, .22, 1.75, .26, b2); box(.66, .66, .6, M.skin, 0, 2.3, 0, b2); box(.7, .25, .64, M.hair, 0, 2.7, 0, b2);
  box(.1, .1, .04, M.coal, .15, 2.38, .31, b2); box(.1, .1, .04, M.coal, -.15, 2.38, .31, b2); box(.94, .18, .56, M.white, 0, 1.98, 0, b2);
  club.legs = [0, 1].map((k) => { const l = new THREE.Group(); l.position.set(k ? .22 : -.22, 1, 0); box(.32, 1, .32, M.jeans, 0, -.5, 0, l); b2.add(l); return l; });
  club.arms = [0, 1].map((k) => { const a = new THREE.Group(); a.position.set(k ? .58 : -.58, 1.95, 0); box(.26, .85, .26, cm, 0, -.42, 0, a); b2.add(a); return a; });
  club.g.rotation.y = Math.PI; club.g.visible = false; const cg = glowSprite('#ff6fa8', 3); cg.position.y = 1.5; club.g.add(cg); scene.add(club.g); }
function callClub() { club.on = 10; club.lane = P.lane === 1 ? pick([0, 2]) : 1; club.x = LANES[club.lane]; club.g.visible = true; club.g.position.set(club.x, 0, 4); run.clubs++; mission('clubs');
  AU.sfx('power'); banner('Club member <em>joined!</em>', 'A fellow Rotaractor runs with you and shoots for 10 seconds'); }
function updateClub(dt) {
  if (club.on <= 0) { if (club.g.visible) { club.g.position.z += dt * 12; if (club.g.position.z > 10) club.g.visible = false; } return; }
  club.on -= dt; if (P.lane === club.lane) club.lane = club.lane === 1 ? pick([0, 2]) : 1; club.x = damp(club.x, LANES[club.lane], 8, dt);
  club.g.position.set(club.x, 0, damp(club.g.position.z, .6, 3, dt)); const sw = Math.sin(P.runT); club.legs[0].rotation.x = sw * .9; club.legs[1].rotation.x = -sw * .9; club.arms[1].rotation.x = -1.5; club.arms[0].rotation.x = -sw * .8;
  club.cd -= dt; if (club.cd <= 0) { club.cd = .28; const m = new THREE.Mesh(new THREE.OctahedronGeometry(.18), M.pink); m.scale.set(1, 1, 2.6); m.add(glowSprite('#ff6fa8', 1.4)); m.position.set(club.x, 1.5, -.4); scene.add(m); bolts.push({ m, x: club.x, y: 1.5, z: -.4, life: 1.4 }); }
  if (club.on <= 0) toast('Your club member waved goodbye 👋');
}

/* ---------- missions & badges ---------- */
const MISSIONS = [
  { id: 'blankets', n: 3, t: 'Deliver 3 blankets', badge: 'Warm Hearts', ic: '🧣' }, { id: 'wheels', n: 60, t: 'Collect 60 Rotary wheels', badge: 'Wheel Keeper', ic: '⚙️' },
  { id: 'walls', n: 6, t: 'Smash 6 ice walls', badge: 'Ice Breaker', ic: '🧊' }, { id: 'sdgs', n: 8, t: 'Collect 8 different SDGs', badge: 'Global Goals', ic: '🌍' },
  { id: 'clubs', n: 1, t: 'Call a club member', badge: 'Team Player', ic: '🤝' }, { id: 'flawless', n: 1, t: 'Beat a boss without getting hit', badge: 'Flawless Service', ic: '🛡️' },
  { id: 'boss', n: 2, t: 'Beat 2 bosses in one run', badge: 'Threat Hunter', ic: '⚔️' }
];
let missions = [], badges = new Set(store.get('badges', []));
function pickMissions() { missions = MISSIONS.slice().sort(() => Math.random() - .5).slice(0, 3).map((m) => ({ ...m, c: 0, done: false })); drawMissions(); }
function drawMissions() { const el = $('#missions'); if (!el) return; el.innerHTML = missions.map((m) => `<li class="${m.done ? 'done' : ''}"><i>${m.done ? '✓' : m.ic}</i><span>${m.t}</span><b>${m.done ? '' : Math.min(m.c, m.n) + '/' + m.n}</b></li>`).join(''); }
function mission(id, add = 1) { let hit = 0; missions.forEach((m) => { if (m.id !== id || m.done) return; m.c += add; hit = 1; if (m.c >= m.n) earn(m.id); }); if (hit) drawMissions(); }
function earn(id) {
  const m = MISSIONS.find((x) => x.id === id) || (id === 'legend' ? { badge: 'Service Legend', ic: '🏆' } : null); if (!m) return;
  missions.forEach((x) => { if (x.id === id) x.done = true; }); drawMissions();
  const isNew = !badges.has(m.badge); badges.add(m.badge); store.set('badges', [...badges]); AU.sfx('badge'); buzz(40);
  toast(`${m.ic} <b>${m.badge}</b> badge ${isNew ? 'unlocked!' : 'earned again'} +150`); addScore(150, true);
}

/* ---------- tutorial (first run only) ---------- */
const TUT = [
  { t: TOUCH ? 'Swipe left or right to change lane' : 'Press ← or → to change lane', d: 'right', need: 'lane' },
  { t: TOUCH ? 'Tap to jump over the barrier' : 'Press Space to jump over the barrier', d: 'up', need: 'jump', spawn: 'barrier' },
  { t: TOUCH ? 'Swipe down to slide under the banner' : 'Press ↓ to slide under the banner', d: 'down', need: 'slide', spawn: 'banner' },
  { t: TOUCH ? 'Tap Shoot to break the ice wall' : 'Press F or click to break the ice wall', d: '', need: 'shoot', spawn: 'wall' },
  { t: 'Grab the gold Rotary wheels for points', d: '', need: 'wheel', spawn: 'wheels' }
];
function tutStep() {
  if (state !== 'play') return; const st = TUT[P.tutI]; if (!st) { P.tut = false; store.set('tutDone', 1); show('coach', false); banner('You are <em>ready!</em>', 'Beat the bosses Rotary fights. Good luck!'); spawnZ = 6; return; }
  const c = $('#coach'); c.dataset.d = st.d; c.querySelector('b').textContent = `Tutorial ${P.tutI + 1}/${TUT.length}: ${st.t}`; show('coach');
  if (st.spawn === 'wheels') coinRow(P.lane, -55, 6); else if (st.spawn) spawn(st.spawn, P.lane, -60);
}
function tutDone(what) { if (!P.tut) return; const st = TUT[P.tutI]; if (!st || st.need !== what) return; P.tutI++; AU.sfx('coin'); pop('Nice!', '', innerWidth / 2, innerHeight * .45); setTimeout(tutStep, 900); }

/* ---------- input ---------- */
function moveLane(d) { if (state !== 'play') return; const n = clamp(P.lane + d, 0, 2); if (n !== P.lane) { P.lane = n; AU.sfx('lane'); P.lean = -d; tutDone('lane'); } }
function jump() { if (state !== 'play') return; if (P.y <= .01 && P.jumps === 0) { P.vy = 13.5; P.jumps = 1; P.slide = 0; AU.sfx('jump'); burst(P.x, .2, .3, '#f2f7ff', 6, 3, .7); tutDone('jump'); } else if (P.jumps === 1) { P.vy = 12; P.jumps = 2; AU.sfx('jump2'); burst(P.x, P.y + .4, .3, '#7fd3ff', 8, 3, .6); } }
function slide() { if (state !== 'play') return; if (P.y > .3) { P.vy = -22; } P.slide = .75; AU.sfx('slide'); tutDone('slide'); }
function shoot() {
  if (state !== 'play' || P.fireCD > 0) return;
  P.fireCD = P.mega > 0 ? .09 : .16; tutDone('shoot'); // unlimited bolts
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(.2), P.gold ? M.gold : M.glow); m.scale.set(1, 1, 2.6); const gs = glowSprite(P.gold ? '#ffd56b' : '#7fd3ff', 1.6); m.add(gs);
  const y = P.slide > 0 ? .7 : P.y + 1.5; m.position.set(P.x, y, -.6); scene.add(m); bolts.push({ m, x: P.x, y, z: -.6, life: 1.4 }); AU.sfx('shoot');
  armR.rotation.x = -1.6; setTimeout(() => (armR.rotation.x = 0), 120);
}
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
addEventListener('keydown', (e) => {
  const k = e.key; if (e.target.tagName === 'INPUT') return;
  // easter eggs
  if (k === KONAMI[egg.konami] || k.toLowerCase() === KONAMI[egg.konami]) { egg.konami++; if (egg.konami === KONAMI.length) { egg.konami = 0; P.gold = !P.gold; setGold(P.gold); AU.sfx('egg'); toast(P.gold ? '✨ <b>Golden Rotaractor</b> unlocked. Gold bolts, +3281.' : 'Golden suit off'); if (P.gold && state === 'play') addScore(3281, true); } } else egg.konami = k === 'ArrowUp' ? 1 : 0;
  if (state === 'bosspick' && /^[1-7]$/.test(k)) { const bi = +k - 1; if (bi < FINAL || finalOpen()) chooseBoss(bi); return; }
  if (/^[0-9]$/.test(k)) { egg.typed = (egg.typed + k).slice(-4); if (egg.typed === '3281' && state === 'play' && !egg.district) { egg.district = true; addScore(3281, true); AU.sfx('egg'); banner('District <em>3281</em>', 'Secret found: +3281 for the home district'); } }
  if (state === 'play') {
    if (['ArrowLeft', 'a', 'A'].includes(k)) moveLane(-1); else if (['ArrowRight', 'd', 'D'].includes(k)) moveLane(1);
    else if ([' ', 'ArrowUp', 'w', 'W'].includes(k)) { e.preventDefault(); jump(); } else if (['ArrowDown', 's', 'S'].includes(k)) { e.preventDefault(); slide(); }
    else if (['f', 'F', 'j', 'J', 'x', 'X', 'Enter'].includes(k)) shoot();
    else if (['p', 'P', 'Escape'].includes(k)) togglePause();
  } else if (state === 'paused' && ['p', 'P', 'Escape'].includes(k)) togglePause();
  else if ((state === 'menu' && (k === 'Enter' || k === ' ') && $('#how').hidden && $('#board').hidden && $('#sound').hidden) || (state === 'over' && k === 'Enter' && overT <= 0 && !$('#over').hidden)) { e.preventDefault(); start(); }
  if (k === 'm' || k === 'M') { S.mute = !S.mute; saveS(); AU.apply(); $('#muteAll').checked = S.mute; toast(S.mute ? 'Sound off' : 'Sound on'); }
});
// mouse shoot on desktop
renderer.domElement.addEventListener('mousedown', (e) => { if (!TOUCH && e.button === 0) shoot(); });
// touch swipes
let tStart = null;
renderer.domElement.addEventListener('touchstart', (e) => { if (e.touches.length > 1) return; const t = e.touches[0]; tStart = { x: t.clientX, y: t.clientY, t: performance.now(), done: false }; }, { passive: true });
renderer.domElement.addEventListener('touchmove', (e) => { if (!tStart || tStart.done) return; const t = e.touches[0], dx = t.clientX - tStart.x, dy = t.clientY - tStart.y;
  if (Math.max(Math.abs(dx), Math.abs(dy)) > 28) { tStart.done = true; if (Math.abs(dx) > Math.abs(dy)) moveLane(dx > 0 ? 1 : -1); else if (dy < 0) jump(); else slide(); } }, { passive: true });
renderer.domElement.addEventListener('touchend', () => { if (tStart && !tStart.done && performance.now() - tStart.t < 300) jump(); tStart = null; }, { passive: true });
const sb = $('#shootBtn'); let shootHold = 0;
sb.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); shoot(); sb.classList.add('on'); clearInterval(shootHold); shootHold = setInterval(shoot, 110); }, { passive: false });
['touchend', 'touchcancel'].forEach((ev) => sb.addEventListener(ev, () => { sb.classList.remove('on'); clearInterval(shootHold); }));
sb.addEventListener('mousedown', (e) => { e.stopPropagation(); shoot(); });
// coach (first run on phones)
const COACH = [['left', 'Swipe left'], ['right', 'Swipe right'], ['up', 'Tap or swipe up to jump'], ['down', 'Swipe down to slide'], ['', 'Tap Shoot to break ice']];
function coach(i) { if (i >= COACH.length) { show('coach', false); return; } const c = $('#coach'); c.dataset.d = COACH[i][0]; c.querySelector('b').textContent = COACH[i][1]; show('coach'); }
function coachDone(i) { if (!TOUCH || tutorial >= COACH.length || i !== tutorial) return; tutorial++; store.set('tut', tutorial); coach(tutorial); }

/* ---------- UI buttons ---------- */
$('#startBtn').onclick = start; $('#againBtn').onclick = start;
$('#pauseBtn').onclick = () => togglePause(); $('#resumeBtn').onclick = () => togglePause();
$('#quitBtn').onclick = () => { state = 'menu'; show('paused', false); show('hud', false); show('touch', false); show('menu'); document.body.classList.remove('playing'); resetRun(); state = 'menu'; };
$('#howBtn').onclick = () => show('how'); $('#howClose').onclick = () => show('how', false);
$('#boardBtn').onclick = () => { show('board'); loadBoard(); }; $('#boardClose').onclick = () => show('board', false);
$('#soundBtn').onclick = () => { if (state === 'play') togglePause(); show('sound'); }; $('#soundClose').onclick = () => show('sound', false);
const vm = $('#volMusic'), vs = $('#volSfx');
vm.value = S.music; vs.value = S.sfx; $('#volMusicV').textContent = S.music; $('#volSfxV').textContent = S.sfx; $('#muteAll').checked = S.mute; $('#shakeOn').checked = S.shake; $('#hqOn').checked = S.hq;
vm.oninput = () => { S.music = +vm.value; $('#volMusicV').textContent = S.music; AU.init(); AU.apply(); saveS(); };
vs.oninput = () => { S.sfx = +vs.value; $('#volSfxV').textContent = S.sfx; AU.init(); AU.apply(); AU.sfx('coin'); saveS(); };
$('#muteAll').onchange = (e) => { S.mute = e.target.checked; AU.apply(); saveS(); };
$('#shakeOn').onchange = (e) => { S.shake = e.target.checked; saveS(); };
$('#hqOn').onchange = (e) => { S.hq = e.target.checked; saveS(); setPR(); renderer.setSize(innerWidth, innerHeight); moon.castShadow = S.hq; };
moon.castShadow = S.hq;
addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });


/* ---------- leaderboard ---------- */
async function loadBoard(me) {
  const lists = [$('#lbList'), $('#lbList2')];
  lists.forEach((l) => (l.innerHTML = '<li class="empty">Loading…</li>'));
  try { const r = await fetch('/api/scores', { cache: 'no-store' }); const j = await r.json(); const rows = j.top || [];
    const html = rows.length ? rows.map((x) => `<li class="${me && x.n === me ? 'me' : ''}"><span>${String(x.n).replace(/[<>&]/g, '')}</span><b>${x.s}</b></li>`).join('') : '<li class="empty">No scores yet. Be the first!</li>';
    lists.forEach((l) => (l.innerHTML = html)); }
  catch (e) { lists.forEach((l) => (l.innerHTML = '<li class="empty">Leaderboard is offline right now.</li>')); }
}
$('#lbForm').onsubmit = async (e) => {
  e.preventDefault(); const name = $('#lbName').value.trim().slice(0, 14); if (!name) return; store.set('name', name);
  const btn = $('#lbSave'); btn.disabled = true; $('#lbMsg').textContent = 'Saving…';
  try { const r = await fetch('/api/scores', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ n: name, s: Math.floor(score), t: Math.round((performance.now() - run.start) / 1000), w: run.wheels, b: run.bosses }) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Could not save');
    $('#lbMsg').textContent = j.rank ? `Saved! You're #${j.rank}.` : 'Saved!'; loadBoard(j.name || name); }
  catch (er) { $('#lbMsg').textContent = er.message; btn.disabled = false; }
};

/* ====================================================================== spawning patterns */
let sdgNext = 1;
function nextSdg() { // prefer ones not yet collected this run
  const missing = []; for (let i = 1; i <= 17; i++) if (!sdgGot.has(i)) missing.push(i); return missing.length ? pick(missing) : ri(1, 17);
}
function coinRow(lane, z, n = 6, arc) { for (let i = 0; i < n; i++) spawn('wheel', lane, z - i * 2.2, { y: arc ? 1.1 + Math.sin(i / (n - 1) * Math.PI) * 2.2 : 1.1 }); }
function pattern(z) {
  const d = Math.min(1, dist / 4000); // difficulty 0..1
  const r = Math.random(), L = ri(0, 2), others = [0, 1, 2].filter((x) => x !== L);
  if (boss) { // lighter during bosses
    if (Math.random() < .5) coinRow(ri(0, 2), z, 4); else if (Math.random() < .5) spawn(Math.random() < .3 ? 'club' : 'ammo', ri(0, 2), z, { y: 1 }); return 16; }
  if (r < .13) { spawn('barrier', L, z); coinRow(L, z + 3, 3, true); if (d > .3) spawn(pick(['barrier', 'snowman']), pick(others), z); return 18; }
  if (r < .24) { spawn('wall', L, z); if (d > .35 && Math.random() < .5) spawn('wall', others[0], z); coinRow(others[1], z, 5); return 20; }
  if (r < .34) { spawn('banner', L, z); if (d > .25) spawn('banner', others[0], z); coinRow(L, z + 2, 4); return 18; }
  if (r < .44) { const g = !egg.goldSeen && dist > 1200 && Math.random() < .08; spawn('rickshaw', L, z - 20, { arg: g, extra: 6 + d * 5 }).golden = g; if (g) egg.goldSeen = true; AU.sfx('honk'); coinRow(pick(others), z, 6); return 22; }
  if (r < .52) { spawn('snowman', L, z); spawn('snowman', others[0], z - 7); coinRow(others[1], z - 3, 4); return 20; }
  if (r < .58 && dist > 600) { spawn('mosq', L, z, { y: 0 }); spawn('mosq', others[0], z - 6, { y: 0 }); return 18; }
  if (r < .66) { // mixed corridor
    spawn('barrier', 0, z); spawn('banner', 1, z - 8); spawn('barrier', 2, z - 16); coinRow(1, z - 2, 3); return 26; }
  if (r < .74) { spawn('sdg', L, z, { y: 1.3, arg: nextSdg() }); spawn(pick(['barrier', 'wall', 'snowman']), others[0], z); return 14; }
  if (r < .82) { const p = pick(['blanket', 'ammo', 'club', 'magnet', 'x2', 'mega', 'club']); spawn(p, L, z, { y: 1.1 }); coinRow(others[0], z, 4); return 14; }
  coinRow(L, z, 8); if (Math.random() < .5) spawn('wall', others[0], z - 6); return 16;
}

/* ====================================================================== update */
const heroBox = { x0: 0, x1: 0, y0: 0, y1: 0 };
const buzz = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (er) {} };
function hurt(e) {
  if (P.tut) return;
  if (P.inv > 0) return;
  if (P.shield > 0) { P.shield = 0; P.inv = 1; AU.sfx('crack'); burst(P.x, 1.4, 0, '#9fe3ff', 20, 8); pop('Shield!', 'ice'); if (e) { burst(e.mesh.position.x, 1, e.z, '#ffffff', 12, 7); kill(e); } return; }
  P.hearts--; P.hitThisBoss = (P.hitThisBoss || 0) + 1; buzz(140); P.inv = 1.6; drawHearts(); AU.sfx('hit'); shake(.7); const hf = $('#hitFlash'); hf.classList.add('on'); setTimeout(() => hf.classList.remove('on'), 60);
  chain = 0; mult = 1; if (e && e.type !== 'rickshaw') { burst(e.mesh.position.x, 1, e.z, '#ffffff', 10, 6); kill(e); }
  if (P.hearts <= 0) gameOver();
}
function collect(e) {
  const [sx, sy] = screenOf(e.mesh.position.x, e.mesh.position.y + .5, e.z);
  switch (e.type) {
    case 'wheel': wheels++; run.wheels++; mission('wheels'); tutDone('wheel'); chain++; if (chain % 10 === 0 && mult < 5) { mult++; hudEl.combo.hidden = false; hudEl.combo.textContent = 'Service chain ×' + mult; bump(hudEl.combo); AU.sfx('power'); } addScore(10); AU.sfx('coin'); bump(hudEl.wheels.parentElement); burst(e.mesh.position.x, e.mesh.position.y, e.z, '#ffd56b', 5, 3, .6); break;
    case 'sdg': { const n = e.arg; const isNew = !sdgGot.has(n); sdgGot.add(n); run.sdgs = sdgGot.size; mission('sdgs'); addScore(50); AU.sfx('sdg'); pop(`SDG ${n}`, '', sx, sy); $$('#sdgStrip i')[n - 1].classList.add('on'); burst(e.mesh.position.x, e.mesh.position.y, e.z, SDGC[n - 1], 14, 5);
      if (sdgGot.size === 17 && !egg.sdgAll) { egg.sdgAll = true; addScore(1717, true); AU.sfx('egg'); banner('All 17 <em>Global Goals</em>', 'Secret found: +1717. The world needs every one of them.'); } break; }
    case 'blanket': run.blankets++; mission('blankets'); P.shield = 10; if (P.hearts < 5) { P.hearts++; drawHearts(); } AU.sfx('heal'); pop('Blanket: shield + heart', 'pink', sx, sy); if (boss && boss.def.id === 'wraith') { damageBoss(4); pop('Warmth hurts the Wraith!', 'ice', sx, sy - 30); } break;
    case 'ammo': P.mega = Math.max(P.mega, 4); addScore(40); AU.sfx('power'); pop('Rapid fire +40', 'ice', sx, sy); break;
    case 'magnet': P.magnet = 9; AU.sfx('power'); pop('Magnet', 'pink', sx, sy); break;
    case 'x2': P.x2 = 10; AU.sfx('power'); pop('×2 Score', '', sx, sy); break;
    case 'club': callClub(); break;
    case 'mega': P.mega = 7; AU.sfx('power'); pop('Rapid fire!', 'ice', sx, sy); break;
  }
  if (e.type !== 'wheel') burst(e.mesh.position.x, e.mesh.position.y, e.z, '#ffffff', 8, 4, .7);
  kill(e);
}
let last = performance.now(), T = 0;
function update(dt) {
  T += dt;
  const playing = state === 'play';
  // speed and distance
  if (playing) { speed = P.tut ? 13 : Math.min(36, 15 + dist * .0042 + bossCount * .8); }
  const sp = (state === 'menu' ? 9 : playing || state === 'over' ? speed : 0) * (state === 'over' ? Math.max(0, overT) : 1);
  const mv = sp * dt;
  if (playing) { dist += mv; addScore(mv * .9, true); }
  // world scroll: bridge, deco, water
  segs.forEach((g) => { g.position.z += mv; if (g.position.z > SEG * 1.5) g.position.z -= SEG * NSEG; });
  deco.forEach((d) => { d.position.z += mv * (d.userData.k === 'isle' ? .85 : 1) - (d.userData.k === 'boat' ? Math.cos(d.rotation.y) * d.userData.sp * dt * 4 : 0); if (d.userData.k !== 'isle') d.position.y = -10.9 + Math.sin(T * 1.3 + d.position.x) * .15; if (d.position.z > 30) placeDeco(d); });
  waterMat.uniforms.off.value -= mv; waterMat.uniforms.t.value = T; skyMat.uniforms.t.value = T; snowMat.uniforms.t.value = T; snowMat.uniforms.sp.value = (snowMat.uniforms.sp.value + mv) % 100;
  birds.children.forEach((b, i) => { b.position.x += Math.sin(T * .2 + i) * .02; b.scale.y = .6 + Math.abs(Math.sin(T * 4 + b.userData.ph)) * .8; });
  const bt = boss ? 1 : 0; skyMat.uniforms.boss.value = damp(skyMat.uniforms.boss.value, bt * .85, 1.5, dt); waterMat.uniforms.boss.value = skyMat.uniforms.boss.value;
  scene.fog.color.copy(FOG).lerp(new THREE.Color('#5a1a2a'), skyMat.uniforms.boss.value * .8);

  // player physics
  if (playing || state === 'over') {
    P.x = damp(P.x, LANES[P.lane], 14, dt); P.lean = damp(P.lean, 0, 6, dt);
    if (P.y > 0 || P.vy > 0) { P.vy -= 38 * dt; P.y += P.vy * dt; if (P.y <= 0) { P.y = 0; P.vy = 0; if (P.jumps) { P.jumps = 0; burst(P.x, .1, .2, '#f2f7ff', 6, 2.5, .6); } } }
    if (P.slide > 0) P.slide -= dt;
    ['inv', 'shield', 'magnet', 'x2', 'mega', 'fireCD'].forEach((k) => { if (P[k] > 0) P[k] = Math.max(0, P[k] - dt); });
  }
  // animate hero
  P.runT += dt * (sp > 0 ? 6 + sp * .28 : 2);
  const sw = Math.sin(P.runT), air = P.y > .05, sl = P.slide > 0;
  hero.position.set(P.x, P.y, 0); hero.rotation.z = P.lean * .18; body.rotation.x = sl ? -1.15 : air ? -.2 : -.12;
  body.position.y = sl ? -.55 : Math.abs(Math.sin(P.runT)) * .12; body.position.z = sl ? -.3 : 0;
  legL.rotation.x = air ? -.9 : sl ? -1.4 : sw * .95; legR.rotation.x = air ? .4 : sl ? -1.4 : -sw * .95;
  if (armR.rotation.x > -1.5) { armR.rotation.x = air ? -2.6 : sl ? 1 : sw * .9; } armL.rotation.x = air ? -2.6 : sl ? 1 : -sw * .9;
  scarfTail.rotation.x = .6 + Math.sin(T * 14) * .25; head.rotation.y = Math.sin(T * .7) * .08;
  hero.visible = !(P.inv > 0 && P.alive && Math.floor(T * 14) % 2 === 0 && state === 'play');
  shieldBubble.visible = P.shield > 0; shieldBubble.rotation.y += dt; heroGlow.visible = P.mega > 0 || P.gold;
  blobShadow.position.x = P.x; blobShadow.scale.setScalar(1 - Math.min(.6, P.y * .12)); blobShadow.material.opacity = .25 - Math.min(.18, P.y * .03);
  warm.position.set(P.x, 3, -2); warm.intensity = P.gold ? 8 : 0;
  moon.position.set(P.x - 14, 26, 10); moon.target.position.set(P.x, 0, -3);

  if (playing) {
    // spawning
    if (!P.tut) { spawnZ -= mv; while (spawnZ <= 0) spawnZ += pattern(-150) || 16; }
    if (!boss && !P.tut && score >= nextBossAt) { openBossPick(); return; }
    updateClub(dt);
    if (boss) updateBoss(dt);
    hudCache.beat = hudCache.beat && score > best ? 1 : hudCache.beat;
  } else if (boss && state !== 'paused') updateBoss(dt);

  // telegraph stripes
  tele.forEach((t) => { if (t.t > 0) t.t -= dt; t.m.material.opacity = t.t > 0 ? (.25 + Math.sin(T * 24) * .15) : damp(t.m.material.opacity, 0, 10, dt); });

  // entities
  heroBox.x0 = P.x - .42; heroBox.x1 = P.x + .42; heroBox.y0 = P.y; heroBox.y1 = P.y + (sl ? .95 : 2.3);
  for (const e of ents) {
    if (!e.alive) continue; e.t += dt;
    const step = mv + e.extra * dt * (playing ? 1 : 0); e.z += step;
    if (e.k.pick) { // spin & magnet
      e.mesh.rotation.y += dt * 3; if (e.type === 'x2') e.mesh.rotation.y += dt * 2; e.mesh.position.y = (e.y || 1) + Math.sin(T * 3 + e.z) * .15;
      if (P.magnet > 0 && e.type === 'wheel' && e.z > -30 && e.z < 2) { e.mesh.position.x = damp(e.mesh.position.x, P.x, 9, dt); e.mesh.position.y = damp(e.mesh.position.y, P.y + 1.2, 9, dt); e.z = damp(e.z, 0, 4, dt); }
      else e.mesh.position.x = damp(e.mesh.position.x, e.x, 10, dt);
    } else e.mesh.position.x = e.x;
    e.mesh.position.z = e.z;
    if (e.type === 'rickshaw') { e.mesh.rotation.y = Math.PI; e.anim.forEach((w) => (w.rotation.x += dt * 12)); e.mesh.position.y = Math.abs(Math.sin(T * 10 + e.z)) * .05; }
    if (e.type === 'mosq') { e.mesh.position.y = 1.7 + Math.sin(T * 6 + e.z) * .2; e.anim.forEach((w, i) => (w.rotation.z = Math.sin(T * 60) * .7 * (i ? -1 : 1))); }
    if (e.type === 'spore') e.mesh.rotation.x -= dt * 8; if (e.type === 'drop') e.mesh.position.y = Math.max(.45, 5 - e.t * 9);
    if (e.type === 'shard' || e.type === 'void') e.mesh.rotation.y += dt * 4; if (e.type === 'bottle' || e.type === 'log') e.mesh.rotation.x -= dt * 5;
    // collision with hero
    const kk = e.k, dz = Math.abs(e.z - 0);
    if (playing && dz < kk.d / 2 + .4) {
      const ex0 = e.mesh.position.x - .9, ex1 = e.mesh.position.x + .9;
      const ey0 = kk.y0 + (e.type === 'mosq' ? 0 : 0), ey1 = kk.y1;
      const xo = heroBox.x1 > ex0 && heroBox.x0 < ex1, yo = kk.pick ? true : (heroBox.y1 > ey0 && heroBox.y0 < ey1);
      if (xo && yo) { if (kk.pick) collect(e); else hurt(e); continue; }
      // near-miss reward when an obstacle passes in the adjacent lane
      if (!kk.pick && !e.near && e.z > -.2 && Math.abs(e.mesh.position.x - P.x) < 2.6 && Math.abs(e.mesh.position.x - P.x) > 1.4 && e.type === 'rickshaw') { e.near = true; addScore(25); AU.sfx('near'); pop('Close call +25', 'ice'); }
    }
    // clean jump / slide bonus
    if (playing && !kk.pick && !e.scored && e.z > .6 && Math.abs(e.mesh.position.x - P.x) < 1) { e.scored = true; if (kk.act === 'jump' && air) { addScore(15); pop('Jump +15', '', innerWidth / 2, innerHeight * .62); } if (kk.act === 'slide' && sl) { addScore(15); pop('Slide +15', 'ice', innerWidth / 2, innerHeight * .62); } }
    if (e.z > 14) kill(e);
  }
  ents = ents.filter((e) => e.alive);
  // bolts
  for (const b of bolts) {
    b.z -= 70 * dt; b.life -= dt; b.m.position.z = b.z; b.m.rotation.z += dt * 10;
    if (boss && !boss.enter && !boss.dying && b.z < boss.z + 2.5 && Math.abs(b.x - boss.g.position.x) < 1.7) { damageBoss(P.gold ? 2 : 1); b.life = 0; continue; }
    for (const e of ents) { if (!e.alive || e.k.pick || !e.hp) continue;
      if (Math.abs(e.z - b.z) < 1.2 && Math.abs(e.mesh.position.x - b.x) < 1.1 && b.y > e.k.y0 - .5 && b.y < e.k.y1 + .8) {
        e.hp -= P.gold ? 2 : 1; b.life = 0; const [sx, sy] = screenOf(e.mesh.position.x, 1.6, e.z);
        if (e.hp <= 0) { addScore(e.k.pts || 20); run.smashed++; if (e.type === 'mosq' || e.type === 'drop') run.mosq++; if (e.type === 'bottle') run.plastic++; if (e.type === 'wall') { run.walls++; mission('walls'); } AU.sfx('smash'); shake(.25); burst(e.mesh.position.x, 1.2, e.z, e.type === 'wall' || e.type === 'shard' ? '#bfe9ff' : e.type === 'snowman' ? '#ffffff' : e.type === 'spore' ? '#c77dff' : e.type === 'paper' ? '#f3e7c9' : '#3fa9ff', 22, 8); pop(`Smash +${e.k.pts || 20}`, 'ice', sx, sy); if (e.type === 'wall' && Math.random() < .35) spawn('wheel', e.lane, e.z - 1, { y: 1.1 }); kill(e); }
        else { AU.sfx('crack'); burst(e.mesh.position.x, 1.2, e.z, '#bfe9ff', 6, 4, .6); e.mesh.position.x += .05; if (e.type === 'wall') { e.mesh.scale.y = Math.max(.35, e.hp / 3); e.mesh.scale.x = .9 + e.hp * .03; } }
        break; } }
  }
  bolts = bolts.filter((b) => { if (b.life <= 0) { scene.remove(b.m); return false; } return true; });
  // particles
  for (const p of parts) { p.life -= dt; p.vy -= 18 * dt; p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt + mv; p.m.rotation.x += p.rx * dt; p.m.rotation.y += p.rx * dt; if (p.m.position.y < 0) { p.m.position.y = 0; p.vy *= -.3; p.vx *= .6; p.vz *= .6; } p.m.scale.multiplyScalar(1 - dt * 1.2); }
  parts = parts.filter((p) => { if (p.life <= 0) { scene.remove(p.m); return false; } return true; });

  // camera
  const camX = P.x * .55, fov = (camera.aspect < .8 ? 74 : 62) + Math.min(10, (speed - 15) * .45) + (boss ? 4 : 0);
  let cy = 4.2 + P.y * .35 + (boss ? 1.2 : 0), cz = 8.2 + (boss ? 1.5 : 0);
  if (state === 'menu') { const a = T * .12; camera.position.set(Math.sin(a) * 6.5, 3.2 + Math.sin(T * .3) * .4, Math.cos(a) * 3 + 6.5); camera.lookAt(0, 1.6, -2); }
  else { camera.position.x = damp(camera.position.x, camX, 6, dt); camera.position.y = damp(camera.position.y, cy, 5, dt); camera.position.z = damp(camera.position.z, cz, 4, dt); camera.lookAt(P.x * .35, 1.5 + P.y * .3, -8); camera.rotation.z += -P.lean * .03; }
  if (Math.abs(camera.fov - fov) > .05) { camera.fov = damp(camera.fov, fov, 3, dt); camera.updateProjectionMatrix(); }
  if (shakeT > 0) { shakeT -= dt * 1.8; const s = shakeT * shakeT * .5; camera.position.x += rand(-s, s); camera.position.y += rand(-s, s); }
  sky.position.copy(camera.position); snow.position.set(camera.position.x, 0, 0);
  if (playing) { updHud(); if (Math.floor(T * 4) !== Math.floor((T - dt) * 4)) updPowers(); if (chain > 0 && mult > 1) hudEl.combo.hidden = false; else hudEl.combo.hidden = true; }
}
let fpsAcc = 0, fpsN = 0, fpsT = 0;
function loop(now) {
  requestAnimationFrame(loop);
  let dt = Math.min(.05, (now - last) / 1000); last = now;
  // adaptive resolution: keep it smooth on slow devices
  fpsAcc += dt; fpsN++; fpsT += dt;
  if (fpsT > 1.5) { const fps = fpsN / fpsAcc; fpsAcc = fpsN = fpsT = 0;
    if (fps < 45 && prScale > .55) { prScale = Math.max(.55, prScale - .15); setPR(); renderer.setSize(innerWidth, innerHeight); if (prScale <= .7 && moon.castShadow) { moon.castShadow = false; } }
    else if (fps > 58 && prScale < 1) { prScale = Math.min(1, prScale + .1); setPR(); renderer.setSize(innerWidth, innerHeight); } }
  if (state === 'over' && overT > 0) overT -= dt;
  if (state !== 'paused') update(dt * slowmo);
  renderer.render(scene, camera);
}
// menu: hero idles in the scene
show('hud', false);
requestAnimationFrame((t) => { last = t; loop(t); setTimeout(() => $('#loader').classList.add('done'), 300); });
// first user gesture unlocks audio (menu music starts softly)
const unlock = () => { AU.start(); removeEventListener('pointerdown', unlock); removeEventListener('keydown', unlock); };
addEventListener('pointerdown', unlock); addEventListener('keydown', unlock);
window.__wb = { over: () => gameOver(), get state() { return state; }, start, P, get score() { return score; }, set score(v) { score = v; }, get ents() { return ents; }, startBoss: () => startBoss(), bossN: (n) => { if (boss) { scene.remove(boss.g); boss = null; } startBoss(n); }, pickBoss: () => openBossPick(), hurtBoss: (n) => damageBoss(n), get hearts() { return P.hearts; }, shoot, jump, slide, moveLane };
