// Daylight: sun through palm fronds on a painted wall, and a lamp above it at night. WebGL1, no dependencies.
// daylight(canvas, { hour, dark, still, onlit }) -> { set(options), stop() }   onlit is called after the first picture

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 res;      // buffer size in pixels
uniform float unit;    // buffer pixels per scene unit
uniform vec2 dir;      // direction in which the light travels, y down
uniform float shear;   // how far low light drags the shadows sideways
uniform vec4 sun;      // premultiplied colour of the lit wall
uniform vec4 shade;    // premultiplied colour of the unlit wall
uniform float flut;    // phase of the leaflet flutter
uniform float lamp;    // 0 the sun, 1 the lamp above the wall
uniform sampler2D tex;
uniform vec4 place[5]; // anchor x, anchor y, cos, sin
uniform vec4 look[5];  // length, penumbra, density, mirror
uniform vec4 pick[5];  // channel weights, sway

float leaf(vec2 p, vec4 pl, vec4 lo, vec4 pk, float turn){
  vec2 d = p - pl.xy;
  vec2 q = vec2(d.x*pl.z + d.y*pl.w, d.y*pl.z - d.x*pl.w) / lo.x;
  float t = clamp(q.x, 0., 1.2);
  q.y += pk.w*t*t;
  float side = abs(q.y);
  q += vec2(.5, .8)*side*.014*sin(flut + t*7. + q.y*4. + lo.x*9.);
  vec2 uv = vec2(q.y*lo.w + .5, q.x);
  float r = lo.y/lo.x*(.65 + .8*t);          // the tip hangs further from the wall
  float bias = log2(max(r*1024.*.62/(1024./(lo.x*unit)), 1.));
  float s = 0.;
  for(int i = 0; i < 12; i++){               // the sun is a disc: even taps on a disc
    float f = float(i) + .5;
    float a = f*2.39996 + turn;
    s += dot(texture2D(tex, uv + r*sqrt(f/12.)*vec2(cos(a), sin(a)), bias).rgb, pk.rgb);
  }
  vec2 e = smoothstep(vec2(0.), vec2(.05), uv)*smoothstep(vec2(0.), vec2(.05), 1. - uv);
  return 1. - lo.z*e.x*max(e.y, step(uv.y, .5))*s/12.;
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  float n = fract(52.9829*fract(dot(gl_FragCoord.xy, vec2(.06711, .005837))));
  vec2 size = res/unit;
  vec2 p = px/unit;
  float y = p.y/size.y;

  // the opening the sun comes through: a slanted band, one edge firmer than the other
  vec2 c = p - vec2(size.x*.52, size.y*.36);
  float across = c.x*dir.y - c.y*dir.x;
  float along = dot(c, dir);
  float w = .41 + .05*along;
  float patch = smoothstep(-w - .08, -w + .08, across)*(1. - smoothstep(w - .2, w + .2, across));
  patch *= 1. - .5*smoothstep(.1, 1.05, along);
  patch *= .93 + .07*sin(across*5. + along*1.7 + 1.);
  float off = p.x/size.x - .5;
  patch = mix(patch, (1. - smoothstep(.04, 1., y))*(1. - .9*off*off), lamp);

  // fronds
  vec2 f = p;
  f.x -= shear*(p.y - .2);
  float g = 1.;
  for(int i = 0; i < 5; i++) g *= leaf(f, place[i], look[i], pick[i], n*.9);
  g = mix(g, 1., .22*smoothstep(.42, .85, y)); // quieter where the devices stand

  vec4 col = mix(shade, sun, patch*g);
  float grain = fract(sin(dot(mod(gl_FragCoord.xy, 289.), vec2(12.9898, 78.233)))*4375.85);
  gl_FragColor = max(col + (grain - .5)/230., 0.);
}`

// Light through a day on which the sun rises at 6 and sets at 18.
// hour, angle of travel in degrees, r, g, b, strength, shade, lamp, dusk
const NIGHT = [97, 255, 230, 196, 0.38, 0.2, 1, 1]
const DAY = [
  [0, ...NIGHT],
  [5.4, ...NIGHT],
  [6.2, 30, 255, 214, 178, 0.32, 0.22, 0, 0.5],
  [7.2, 34, 255, 226, 180, 0.38, 0.21, 0, 0],
  [9.2, 50, 255, 241, 208, 0.4, 0.2, 0, 0],
  [12, 80, 255, 250, 234, 0.4, 0.19, 0, 0],
  [15, 120, 255, 240, 200, 0.4, 0.2, 0, 0],
  [17, 146, 255, 218, 154, 0.38, 0.21, 0, 0],
  [17.9, 150, 255, 196, 142, 0.34, 0.23, 0, 0.5],
  [18.6, ...NIGHT],
  [24, ...NIGHT],
]

function light(hour) {
  const [up, down] = sun()
  const t = ((hour % 24) + 24) % 24
  const h = t < up ? (t / up) * 6 : t < down ? 6 + ((t - up) / (down - up)) * 12 : 18 + ((t - down) / (24 - down)) * 6
  let i = 0
  while (h > DAY[i + 1][0]) i++
  const [a, b] = [DAY[i], DAY[i + 1]]
  let k = (h - a[0]) / (b[0] - a[0])
  k = k * k * (3 - 2 * k)
  return a.map((v, n) => v + (b[n] - v) * k)
}

// Sunrise and sunset in Orlando today, in hours on the clock there
function sun() {
  const d = new Date()
  const day = (d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5
  const year = (2 * Math.PI) / 365.24
  const tilt = -0.4091 * Math.cos(year * (day + 10)), north = 0.4981
  const half = (12 / Math.PI) * Math.acos(-0.0145 / (Math.cos(north) * Math.cos(tilt)) - Math.tan(north) * Math.tan(tilt))
  const b = year * (day - 81)
  const early = (9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b)) / 60
  const zone = ((Math.floor(orlando(d)) - d.getUTCHours() + 36) % 24) - 12 // -5 in winter, -4 in summer
  const noon = 12 + 81.38 / 15 + zone - early
  return [noon - half, noon + half]
}

let clock
function orlando(d = new Date()) {
  try {
    clock = clock || new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    const p = clock.formatToParts(d)
    const get = (t) => +p.find((x) => x.type === t).value
    return (get('hour') % 24) + get('minute') / 60
  } catch {
    return d.getHours() + d.getMinutes() / 60
  }
}

// What the rest of the page needs to know of it: how far things throw their shadow sideways, from -1 (left) to 1,
// and how far the evening has come, from 0 to 1
export function sky(hour = orlando()) {
  const now = light(hour)
  return { lean: Math.cos((now[1] * Math.PI) / 180), dusk: now[8] }
}

// [side it is tied to 0..1, x, y, heading in degrees, length, penumbra, density, mirror, channel, sway, period, height it is tied to 0..1]
// lengths are in scene units: 1 = the geometric mean of the wall's width and height
const FRONDS = [
  [1, 0.1, -0.1, 145, 1.0, 0.0048, 0.98, 1, 0, 0.012, 8.7],
  [0.5, 0.06, -0.33, 109, 0.8, 0.012, 0.92, -1, 1, 0.015, 7.1],
  [1, 0.26, 0.16, 166, 0.98, 0.027, 0.5, 1, 2, 0.011, 11.3],
  [0, -0.2, 0, 14, 0.98, 0.0055, 1, -1, 1, 0.013, 9.6, 0.6],
  [0.8, 0.2, -0.3, 128, 1.35, 0.05, 0.34, -1, 0, 0.009, 13.4],
]

// Three different fronds, one in each colour channel of one texture. Painted once for all walls.
let fronds
function paintFronds() {
  if (fronds) return fronds
  const S = 1024
  const cv = document.createElement('canvas')
  cv.width = cv.height = S
  const c = cv.getContext('2d', { willReadFrequently: true })
  if (!c) return null
  c.fillStyle = '#000'
  c.fillRect(0, 0, S, S)
  c.globalCompositeOperation = 'lighter'
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const kinds = [
    { col: '#f00', bend: 0.13, n: 46, len: 0.4, wide: 0.0085, droop: 0.1 },
    { col: '#0f0', bend: 0.2, n: 38, len: 0.42, wide: 0.0095, droop: 0.16 },
    { col: '#00f', bend: 0.09, n: 42, len: 0.37, wide: 0.0105, droop: 0.06 },
  ]
  for (const k of kinds) {
    c.fillStyle = c.strokeStyle = k.col
    const at = (t) => [0.5 - k.bend * 0.45 + k.bend * t * t * 1.1, -0.02 + t * 0.9]
    for (let i = 0; i < 24; i++) {
      const [x, y] = at(i / 24)
      const [x2, y2] = at((i + 1.1) / 24)
      c.lineWidth = S * (0.0085 - 0.0068 * (i / 24))
      c.beginPath()
      c.moveTo(x * S, y * S)
      c.lineTo(x2 * S, y2 * S)
      c.stroke()
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < k.n; i++) {
        const t = 0.1 + 0.9 * ((i + 0.5 * rnd() + (side > 0 ? 0.4 : 0)) / k.n)
        if (rnd() < 0.05) continue
        const [x, y] = at(Math.min(t, 1))
        const lean = Math.atan2(k.bend * 2.2 * t, 0.9)
        const open = 1.12 - 0.86 * t * t + (rnd() - 0.5) * 0.2
        const l = k.len * (0.42 + 0.95 * Math.sin(Math.PI * Math.min(1, 0.13 + t * 0.78))) * 0.74 * (0.86 + rnd() * 0.24) * (1 - 0.35 * t * t)
        const a = lean + side * open
        const dx = Math.sin(a), dy = Math.cos(a)
        const sag = k.droop * l * (0.7 + rnd() * 0.9) // leaflets curl towards the tip of the stem
        const ex = x + dx * l, ey = y + dy * l + sag
        const w = k.wide * (0.7 + rnd() * 0.45) * (1 - 0.4 * t * t)
        const nx = -dy * w, ny = dx * w
        const mx = x + dx * l * 0.42, my = y + dy * l * 0.42 - sag * 0.12
        c.beginPath()
        c.moveTo(x * S, y * S)
        c.quadraticCurveTo((mx + nx) * S, (my + ny) * S, ex * S, ey * S)
        c.quadraticCurveTo((mx - nx) * S, (my - ny) * S, x * S, y * S)
        c.fill()
      }
    }
  }
  return (fronds = cv)
}

export function daylight(canvas, options = {}) {
  let { hour, dark = false, still = false, onlit } = options
  const quiet = { set() {}, stop() {} }
  if (!canvas || !canvas.getContext) return quiet
  let gl
  try {
    gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' })
  } catch { /* no WebGL */ }
  if (!gl) return quiet

  const calm = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false }
  const place = new Float32Array(20), look = new Float32Array(20), pick = new Float32Array(20)
  let at, ready = false, seen = true, raf = 0, last = 0, now = hour ?? orlando()
  let night = dark ? 1 : 0, time = 40, stopped = false

  // compiles in the background where the browser can, so the page never waits for it
  function build() {
    ready = false
    const prog = gl.createProgram()
    const later = gl.getExtension('KHR_parallel_shader_compile') // only works for what is linked after this line
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      gl.attachShader(prog, s)
    }
    gl.linkProgram(prog)
    const art = paintFronds()
    const check = () => {
      if (stopped || gl.isContextLost()) return
      if (later && !gl.getProgramParameter(prog, later.COMPLETION_STATUS_KHR)) return setTimeout(check, 16)
      finish(prog, art)
      draw()
      wake()
      onlit?.()
    }
    check()
  }

  function finish(prog, art) {
    if (!art || !gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    at = {}
    for (const n of ['res', 'unit', 'dir', 'shear', 'sun', 'shade', 'flut', 'lamp', 'place', 'look', 'pick']) at[n] = gl.getUniformLocation(prog, n)
    ready = true
  }

  function draw() {
    const cw = canvas.clientWidth, ch = canvas.clientHeight
    if (!ready || !cw || !ch || gl.isContextLost()) return
    // half resolution of a 2x screen, a little more on a 1x screen
    const k = Math.min(Math.max(0.6, (window.devicePixelRatio || 1) * 0.5), 1, 1400 / Math.max(cw, ch))
    const w = Math.max(1, Math.round(cw * k)), h = Math.max(1, Math.round(ch * k))
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    gl.viewport(0, 0, w, h)
    const unit = Math.sqrt(w * h), wide = w / unit, tall = h / unit
    const [, deg, r, g, b, power, dim, lamp] = light(now)
    const rad = (deg * Math.PI) / 180, low = Math.cos(rad)
    const tau = Math.PI * 2
    FRONDS.forEach((f, i) => {
      const beat = (time / f[10]) * tau
      const sway = f[9] * (Math.sin(beat + i * 1.9) + 0.45 * Math.sin(beat * 0.618 + i * 4.1) + 0.6)
      const head = ((f[3] + low * 7) * Math.PI) / 180 + sway * 0.18
      place.set([f[0] * wide + f[1], (f[11] || 0) * tall + f[2], Math.cos(head), Math.sin(head)], i * 4)
      look.set([f[4], f[5] * (1 + 0.8 * lamp), f[6] * (1 - 0.12 * lamp), f[7]], i * 4) // a lamp is near: softer shadows
      pick.set([+(f[8] === 0), +(f[8] === 1), +(f[8] === 2), sway], i * 4)
    })
    const s = power * (1 - night * 0.45), d = dim + night * 0.07
    gl.uniform2f(at.res, w, h)
    gl.uniform1f(at.unit, unit)
    gl.uniform2f(at.dir, low, Math.sin(rad))
    gl.uniform1f(at.shear, low * 0.3)
    gl.uniform4f(at.sun, (r / 255) * s, (g / 255) * s, (b / 255) * s, s)
    gl.uniform4f(at.shade, 0.13 * d, 0.16 * d, 0.27 * d, d)
    gl.uniform1f(at.flut, ((time / 6.3) * tau) % tau)
    gl.uniform1f(at.lamp, lamp)
    gl.uniform4fv(at.place, place)
    gl.uniform4fv(at.look, look)
    gl.uniform4fv(at.pick, pick)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const moving = () => ready && !stopped && !still && !calm.matches && seen && !document.hidden

  function frame(t) {
    raf = 0
    if (!moving()) return
    raf = requestAnimationFrame(frame)
    const gap = t - last
    if (gap < 31) return
    last = t
    time += Math.min(gap, 100) / 1000
    night += ((dark ? 1 : 0) - night) * 0.12
    draw()
  }
  function wake() {
    if (stopped) return
    if (moving()) { if (!raf) raf = requestAnimationFrame(frame) }
    else { cancelAnimationFrame(raf); raf = 0; if (seen && !document.hidden) { night = dark ? 1 : 0; draw() } }
  }
  const lost = (e) => { e.preventDefault(); ready = false; cancelAnimationFrame(raf); raf = 0 }
  const back = build
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', back)
  document.addEventListener('visibilitychange', wake)
  if (calm.addEventListener) calm.addEventListener('change', wake)
  const ro = window.ResizeObserver && new ResizeObserver(draw)
  if (ro) ro.observe(canvas)
  const tick = setInterval(() => { if (hour == null) { now = orlando(); if (!moving()) draw() } }, 60000)
  const io = window.IntersectionObserver && new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; wake() })
  if (io) io.observe(canvas)

  build()

  return {
    set(o = {}) {
      if ('hour' in o) { hour = o.hour; now = hour ?? orlando() }
      if ('dark' in o) dark = !!o.dark
      if ('still' in o) still = !!o.still
      if (!moving()) night = dark ? 1 : 0
      draw()
      wake()
    },
    stop() {
      stopped = true
      cancelAnimationFrame(raf)
      clearInterval(tick)
      if (ro) ro.disconnect()
      if (io) io.disconnect()
      document.removeEventListener('visibilitychange', wake)
      if (calm.removeEventListener) calm.removeEventListener('change', wake)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', back)
    },
  }
}
