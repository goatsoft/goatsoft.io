(function(){var e=(e,[t,n,r])=>[e[0][0]*t+e[0][1]*n+e[0][2]*r,e[1][0]*t+e[1][1]*n+e[1][2]*r,e[2][0]*t+e[2][1]*n+e[2][2]*r];function t([[e,t,n],[r,i,a],[o,s,c]]){let l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=e*l+t*u+n*d;return[[l/f,(n*s-t*c)/f,(t*a-n*i)/f],[u/f,(e*c-n*o)/f,(n*r-e*a)/f],[d/f,(t*o-e*s)/f,(e*i-t*r)/f]]}var n=[[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]],r=[[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.7827717662,-.808675766]],i=[[1.2249401762805598,-.22494017628055996,0],[-.04205695470968816,1.042056954709688,0],[-.019637554590334432,-.07863604555063188,1.0982736001409663]],a=t(n),o=t(r),s=t(i),c={OKLAB_TO_LMS:o,LMS_TO_LINEAR_SRGB:a,LINEAR_SRGB_TO_LINEAR_P3:s};function l(e){let t=Math.abs(e);return t<=.04045?e/12.92:Math.sign(e)*((t+.055)/1.055)**2.4}function u(e){let t=Math.abs(e);return t<=.0031308?e*12.92:Math.sign(e)*(1.055*t**(1/2.4)-.055)}function d({r:t,g:a,b:o,alpha:s},c=`srgb`){let u=[l(t),l(a),l(o)];c===`display-p3`&&(u=e(i,u));let[d,f,p]=e(r,e(n,u).map(Math.cbrt));return{l:d,a:f,b:p,alpha:s}}function f({l:t,a:n,b:r,alpha:i},c=`srgb`){let l=e(a,e(o,[t,n,r]).map(e=>e**3));return c===`display-p3`&&(l=e(s,l)),{r:u(l[0]),g:u(l[1]),b:u(l[2]),alpha:i}}var p=1e-7;function m({l:e,a:t,b:n,alpha:r}){let i=Math.hypot(t,n);return{l:e,c:i,h:i<p?0:(Math.atan2(n,t)*180/Math.PI+360)%360,alpha:r}}function h({l:e,c:t,h:n,alpha:r}){let i=n*Math.PI/180;return{l:e,a:t*Math.cos(i),b:t*Math.sin(i),alpha:r}}function g(e,t){return Math.hypot(e.l-t.l,e.a-t.a,e.b-t.b)}function _(e,t=`srgb`){let{r:n,g:r,b:i}=f(e,t);return[n,r,i].every(e=>e>=-1e-5&&e<=1.00001)}var v=e=>Math.min(1,Math.max(0,e));function y(e,t){let{r:n,g:r,b:i,alpha:a}=f(e,t);return{r:v(n),g:v(r),b:v(i),alpha:a}}var b=.02,x=1e-4;function S(e,t=`srgb`){let n=m(e);if(n.l>=1)return{r:1,g:1,b:1,alpha:e.alpha};if(n.l<=0)return{r:0,g:0,b:0,alpha:e.alpha};if(_(e,t))return y(e,t);let r=y(e,t);if(g(d(r,t),e)<b)return r;let i=0,a=n.c,o=!0;for(;a-i>x;){let e=(i+a)/2,s=h({...n,c:e});if(o&&_(s,t)){i=e;continue}r=y(s,t);let c=g(d(r,t),s);if(c<b){if(b-c<x)return r;o=!1,i=e}else a=e}return r}var C=`oklch(L C H), oklab(L a b), color(srgb|display-p3 r g b) or #hex`,ee=/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i,te=/^([a-z-]+)\((.*)\)$/i,ne=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%|deg)?$/i,w=e=>({ok:!1,message:e});function T(e){let t=e.trim();if(t.startsWith(`#`))return O(t);let n=te.exec(t);if(!n)return w(`"${e}" is not a colour. Use ${C}.`);let r=n[1].toLowerCase(),i=n[2].trim().split(/\s+/),a,o=`${r}()`;if(r===`color`){let e=i.shift().toLowerCase();if(e!==`srgb`&&e!==`display-p3`)return w(`color() supports srgb and display-p3, not "${e}".`);a=e,o=`color(${e})`}else if(r!==`oklch`&&r!==`oklab`)return w(`${r}() is not supported. Use ${C}.`);let s=i.indexOf(`/`),c=s===-1?i:i.slice(0,s),l=s===-1?[]:i.slice(s+1);if(c.length!==3||s!==-1&&l.length!==1)return w(`${o} expects 3 space-separated values and an optional "/ alpha", got "${n[2].trim()}".`);let u=re[r],f=[];for(let[e,t]of c.entries()){let n=D(t,u[e]);if(n===void 0)return w(`${o}: "${t}" is not a valid value.`);f.push(n)}let p=1;if(l.length){let e=D(l[0],`alpha`);if(e===void 0)return w(`${o}: alpha "${l[0]}" is not a valid value.`);p=Math.min(1,Math.max(0,e))}let[m,g,_]=f;if(a)return{ok:!0,color:d({r:m,g,b:_,alpha:p},a)};let v=Math.min(1,Math.max(0,m));return r===`oklab`?{ok:!0,color:{l:v,a:g,b:_,alpha:p}}:{ok:!0,color:h({l:v,c:Math.max(0,g),h:_,alpha:p})}}var re={oklch:[`l`,`c`,`h`],oklab:[`l`,`ab`,`ab`],color:[`rgb`,`rgb`,`rgb`]},E={l:1,c:.4,ab:.4,rgb:1,alpha:1};function D(e,t){let n=ne.exec(e);if(!n)return;let r=Number(n[1]),i=n[2]?.toLowerCase();return i===`deg`?t===`h`?r:void 0:i===`%`?t===`h`?void 0:r/100*E[t]:r}function O(e){if(!ee.test(e))return w(`"${e}" is not a valid hex colour. Use #rgb, #rgba, #rrggbb or #rrggbbaa.`);let t=e.slice(1);t.length<=4&&(t=t.replace(/./g,`$&$&`));let n=e=>parseInt(t.slice(e*2,e*2+2),16)/255;return{ok:!0,color:d({r:n(0),g:n(1),b:n(2),alpha:t.length===8?n(3):1})}}var k=e=>{let t=String(e);return/[.e]/.test(t)?t:`${t}.0`},A=e=>`mat3x3f(${[0,1,2].map(t=>e.map(e=>k(e[t])).join(`, `)).join(`,  `)})`,j=`
const COLOR_OKLAB_TO_LMS = ${A(c.OKLAB_TO_LMS)};
const COLOR_LMS_TO_LINEAR_SRGB = ${A(c.LMS_TO_LINEAR_SRGB)};
const COLOR_LINEAR_SRGB_TO_LINEAR_P3 = ${A(c.LINEAR_SRGB_TO_LINEAR_P3)};

fn color_srgb_encode(c: vec3f) -> vec3f {
  let x = clamp(c, vec3f(0.0), vec3f(1.0));
  return select(1.055 * pow(x, vec3f(1.0 / 2.4)) - 0.055, x * 12.92, x <= vec3f(0.0031308));
}

fn color_srgb_decode(c: vec3f) -> vec3f {
  return select(pow((c + 0.055) / 1.055, vec3f(2.4)), c / 12.92, c <= vec3f(0.04045));
}

fn color_oklab_to_linear_srgb(lab: vec3f) -> vec3f {
  let lms = COLOR_OKLAB_TO_LMS * lab;
  return COLOR_LMS_TO_LINEAR_SRGB * (lms * lms * lms);
}

fn color_linear_srgb_to_linear_p3(c: vec3f) -> vec3f {
  return COLOR_LINEAR_SRGB_TO_LINEAR_P3 * c;
}

fn color_oklab_to_linear_p3(lab: vec3f) -> vec3f {
  return color_linear_srgb_to_linear_p3(color_oklab_to_linear_srgb(lab));
}
`;let M={hash:{requires:[],wgsl:`
fn noise_pcg2(v0: vec2u) -> vec2u {
  var v = v0 * 1664525u + 1013904223u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> vec2u(16u);
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  return v ^ (v >> vec2u(16u));
}
fn noise_hash22(p: vec2f) -> vec2f { return vec2f(noise_pcg2(bitcast<vec2u>(vec2i(floor(p)))) >> vec2u(8u)) * (1.0 / 16777216.0); }
fn noise_hash21(p: vec2f) -> f32 { return noise_hash22(p).x; }
`},value:{requires:[`hash`],wgsl:`
fn noise_value(p: vec2f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(noise_hash21(i), noise_hash21(i + vec2f(1.0, 0.0)), u.x),
             mix(noise_hash21(i + vec2f(0.0, 1.0)), noise_hash21(i + vec2f(1.0, 1.0)), u.x), u.y);
}
`},perlin:{requires:[`hash`],wgsl:`
fn noise_grad(i: vec2f, f: vec2f) -> f32 {
  let a = noise_hash21(i) * 6.2831853;
  return dot(vec2f(cos(a), sin(a)), f);
}
fn noise_perlin(p: vec2f) -> f32 {
  let i = floor(p); let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return 1.4142 * mix(mix(noise_grad(i, f), noise_grad(i + vec2f(1.0, 0.0), f - vec2f(1.0, 0.0)), u.x),
                      mix(noise_grad(i + vec2f(0.0, 1.0), f - vec2f(0.0, 1.0)), noise_grad(i + vec2f(1.0, 1.0), f - vec2f(1.0, 1.0)), u.x), u.y);
}
`},simplex:{requires:[`hash`],wgsl:`
fn noise_simplex(v: vec2f) -> f32 {
let C = vec4f(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
let i = floor(v + dot(v, C.yy));
let x0 = v - i + dot(i, C.xx);
let o = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);
let x1 = x0 + C.xx - o;
let x2 = x0 + C.zz;
let g0 = noise_hash21(i) * 6.2831853;
let g1 = noise_hash21(i + o) * 6.2831853;
let g2 = noise_hash21(i + 1.0) * 6.2831853;
var m = max(vec3f(0.5) - vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2)), vec3f(0.0));
m *= m; m *= m;
let g = vec3f(dot(vec2f(cos(g0), sin(g0)), x0), dot(vec2f(cos(g1), sin(g1)), x1), dot(vec2f(cos(g2), sin(g2)), x2));
return 99.0 * dot(m, g);
}
`},worley:{requires:[`hash`],wgsl:`
fn noise_worley(p: vec2f) -> vec2f {
  let i = floor(p); let f = fract(p);
  var d = vec2f(8.0);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let o = vec2f(f32(x), f32(y));
      let r = length(o + noise_hash22(i + o) - f);
      if (r < d.x) { d = vec2f(r, d.x); } else if (r < d.y) { d.y = r; }
    }
  }
  return d;
}
`},fbm:{requires:[`simplex`],wgsl:`
const NOISE_ROTATE = mat2x2f(0.8, 0.6, -0.6, 0.8);
fn noise_fbm(p0: vec2f, octaves: i32) -> f32 {
  var p = p0; var v = 0.0; var a = 0.5; var n = 0.0;
  for (var k = 0; k < octaves; k++) { v += a * noise_simplex(p); n += a; p = NOISE_ROTATE * p * 2.02; a *= 0.5; }
  return v / n;
}
fn noise_ridged(p0: vec2f, octaves: i32) -> f32 {
  var p = p0; var v = 0.0; var a = 0.5; var n = 0.0; var prev = 1.0;
  for (var k = 0; k < octaves; k++) {
    let r = 1.0 - abs(noise_simplex(p));
    let s = r * r * prev;
    v += a * s; n += a; prev = s; p = NOISE_ROTATE * p * 2.02; a *= 0.5;
  }
  return v / n;
}
fn noise_turbulence(p0: vec2f, octaves: i32) -> f32 {
  var p = p0; var v = 0.0; var a = 0.5; var n = 0.0;
  for (var k = 0; k < octaves; k++) { v += a * abs(noise_simplex(p)); n += a; p = NOISE_ROTATE * p * 2.02; a *= 0.5; }
  return v / n;
}
`},curl:{requires:[`fbm`],wgsl:`
fn noise_curl(p: vec2f) -> vec2f {
  let e = 0.01;
  let dx = noise_fbm(p + vec2f(e, 0.0), 3) - noise_fbm(p - vec2f(e, 0.0), 3);
  let dy = noise_fbm(p + vec2f(0.0, e), 3) - noise_fbm(p - vec2f(0.0, e), 3);
  return vec2f(dy, -dx) / (2.0 * e);
}
`}};function ie(e){let t=/* @__PURE__ */ new Set,n=[],r=e=>{if(!t.has(e)){t.add(e);for(let t of M[e].requires)r(t);n.push(M[e].wgsl)}};for(let t of e)r(t);return n.join(``)}function ae(e,t,n){let r=n===void 0?`_aurora_scene_sample`:`_aurora_dof_render`;return`
fn _aurora_scene_sample(uv: vec2f) -> vec4f {
let p = clamp(${t===void 0?`uv`:`mix(uv, (floor(uv * U.v[0].xy / U.v[${t}].x) + 0.5) * U.v[${t}].x / U.v[0].xy, select(1.0, 0.0, U.v[${t}].x == 1.0))`}, vec2f(0.0), vec2f(1.0));
var ctx = Ctx(p, U.v[0].xy${t===void 0?``:` / U.v[${t}].x`}, U.v[0].z, U.v[0].w);
return _aurora_scene(ctx, (p - U.v[1].xy) / U.v[1].zw, (ctx.res.x * U.v[1].z) / (ctx.res.y * U.v[1].w));
}
${n===void 0?``:`fn _aurora_dof_render(uv: vec2f) -> vec4f {
let d = U.v[${n}];
let r = d.x * smoothstep(0.0, max(0.02, 1.0 - d.z * 0.85), abs(uv.y - d.y)) * 0.036;
var c = _aurora_scene_sample(uv);
if (r * min(U.v[0].x, U.v[0].y) < 0.5) { return c; }
let s = vec2f(min(U.v[0].x, U.v[0].y)) / U.v[0].xy * r;
var w = 1.0;
for (var i = 1; i <= 10; i++) {
let f = f32(i);
let p = _aurora_scene_sample(uv + vec2f(cos(f * 2.4), sin(f * 2.4)) * sqrt(f * 0.1) * s);
let k = 1.0 + dot(p.rgb, p.rgb) * 1.8;
c += p * k;
w += k;
}
return c / w;
}`}
${e===void 0?``:`fn _aurora_signal_render(uv: vec2f) -> vec4f {
let a = U.v[${e}];
let b = U.v[${e+1}];
if (a.x == 0.0) { return ${r}(uv); }
let clock = U.v[0].z * b.y;
let cycle = floor(clock);
let phase = fract(clock);
let ev = noise_hash22(vec2f(cycle, b.z + 37.0));
let st = 0.08 + ev.x * 0.12;
let burst = smoothstep(st, st + 0.035, phase) * (1.0 - smoothstep(st + 0.16, st + 0.28, phase));
let jit = noise_hash22(vec2f(floor(clock * 48.0), b.z + 83.0)) - 0.5;
let h = max(a.z * (0.65 + ev.y * 0.7), 4.0 / U.v[0].y);
let loc = fract(uv.y / h);
let cov = smoothstep(0.0, 1.0 / U.v[0].y, min(loc, 1.0 - loc) * h);
let band = noise_hash22(vec2f(floor(uv.y / h) + b.z, cycle));
let p = vec2f((uv.x - 0.5) * (1.0 + a.x * burst * (band.y - 0.5) * 0.65) + 0.5 + a.x * ((band.x - 0.5) * (0.035 + burst * 0.3) * cov + jit.x * a.y * burst * 0.08), uv.y + jit.y * b.x * a.x * burst * 0.12);
let c0 = ${r}(p);
let sp = a.w * a.x * burst * 0.017 * cov;
if (sp * U.v[0].x < 0.5) { return c0; }
let l = ${r}(p - vec2f(sp, 0.0));
let r = ${r}(p + vec2f(sp, 0.0));
return vec4f(l.r, c0.g, r.b, max(l.a, max(c0.a, r.a)));
}`}
`}let oe=[`x`,`y`,`z`,`w`],N=e=>`U.v[${Math.floor(e/4)}].${oe[e%4]}`;function P(e,t){let n=[...e.wgsl.matchAll(/\b(?:fn|const)\s+(\w+)/g)].map(e=>e[1]),r=RegExp(`\\b(${[...n,`Params`].join(`|`)})\\b`,`g`);return e.wgsl.replace(r,`${t}$1`)}function F(e,t){return`struct ${t}Params { ${Object.keys(e.params).map(e=>`${e}: f32`).join(`, `)} };`}function I(e,t,n){return e.mix===`oklab`?t===`srgb`?`color_srgb_encode(color_oklab_to_linear_srgb(${n}))`:`color_srgb_encode(color_oklab_to_linear_p3(${n}))`:t===`srgb`?n:`color_srgb_encode(color_linear_srgb_to_linear_p3(color_srgb_decode(${n})))`}function L(e,t){let n=`U.v[${t}]`;return e.mask.type===`linear`?`(1.0 - smoothstep(${n}.z, ${n}.w, dot(suv - 0.5, ${n}.xy) / (abs(${n}.x) + abs(${n}.y)) + 0.5))`:`(1.0 - smoothstep(${n}.z, ${n}.w, length((suv - ${n}.xy) * vec2f(aspect, 1.0)) / (0.5 * length(vec2f(aspect, 1.0)))))`}let R={none:void 0,y:`smoothstep(0.0, 0.22, suv.y) * (1.0 - smoothstep(0.78, 1.0, suv.y))`,x:`smoothstep(0.0, 0.22, suv.x) * (1.0 - smoothstep(0.78, 1.0, suv.x))`};function z(e,t){let n=e.layers.map(e=>[e.type,e.blend,e.mix,e.mask?.type??`-`].join(`:`));return[t,e.canvas.fade,...n,...[`signal`,`pixelate`,`vignette`,`dof`].filter(t=>!!e.modifiers?.[t]),...e.interactions?.length?[`input`]:[]].join(`|`)}let B=/* @__PURE__ */ new Map;function V(e,t,n){let r=z(e,t),i=B.get(r);if(i)return i;let a=/* @__PURE__ */ new Map,o=/* @__PURE__ */ new Set,s=[],c=[],l=2,u=!!e.interactions?.length;e.layers.forEach(e=>{let r=n(e.type);if(!r)throw Error(`Unknown generator "${e.type}". Validate documents with validateDocument() first.`);let i=`${r.id.replace(/-/g,`_`)}_`;a.has(r.id)||a.set(r.id,`${F(r,i)}\n${P(r,i)}`);for(let e of r.requires??[])o.add(e);let d=Object.keys(r.params),f=l;l+=Math.ceil((d.length+1)/4);let p=e.mask?l++:void 0,m=u?l++:void 0,h=l;l+=r.colors,s.push({generator:r,params:f,colors:h,...p===void 0?{}:{mask:p},...m===void 0?{}:{transform:m}});let g=f*4,_=d.map((e,t)=>N(g+1+t)).join(`, `),v=Array.from({length:r.colors},(e,t)=>`U.v[${h+t}].xyz`).join(`, `),y=[`s.a * ${N(g)}`,...p===void 0?[]:[L(e,p).replace(/\bsuv\b/g,m===void 0?`suv`:`(suv - U.v[${m}].xy / U.v[1].zw)`)]].join(` * `);c.push(`{
${m===void 0?``:`var input_ctx = ctx;\ninput_ctx.uv -= U.v[${m}].xy;\ninput_ctx.time = mix(ctx.time, U.v[${m}].z, U.v[${m}].w);\n`}let s = ${i}render(${m===void 0?`ctx`:`input_ctx`}, ${i}Params(${_}), array<vec3f, ${r.colors}>(${v}));
let a = ${y};
acc = blend_${e.blend}(vec4f(${I(e,t,`s.rgb`)} * a, a), acc);
}`)});let d=e.modifiers?.signal?l:void 0;d!==void 0&&(l+=2,o.add(`hash`));let f=e.modifiers?.pixelate?l++:void 0,p=e.modifiers?.vignette?l++:void 0,m=e.modifiers?.dof?l++:void 0,h=d!==void 0||f!==void 0||p!==void 0||m!==void 0,g=h?`
fn _aurora_scene(ctx: Ctx, suv: vec2f, aspect: f32) -> vec4f {
  var acc = vec4f(0.0);
${c.join(`
`)}
  return acc;
}
${ae(d,f,m)}`:``,_=R[e.canvas.fade],v={key:r,code:`
struct Ctx { uv: vec2f, res: vec2f, time: f32, scroll: f32 };
struct VOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VOut {
var p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
return VOut(vec4f(p[i], 0.0, 1.0), p[i] * 0.5 + 0.5);
}
fn blend_normal(s: vec4f, d: vec4f) -> vec4f { return s + d * (1.0 - s.a); }
fn blend_screen(s: vec4f, d: vec4f) -> vec4f { return s + d - s * d; }
fn blend_add(s: vec4f, d: vec4f) -> vec4f {
let a = s.a + d.a - s.a * d.a;
return vec4f(min(s.rgb + d.rgb, vec3f(a)), a);
}
fn blend_multiply(s: vec4f, d: vec4f) -> vec4f {
return vec4f(s.rgb * d.rgb + s.rgb * (1.0 - d.a) + d.rgb * (1.0 - s.a), s.a + d.a - s.a * d.a);
}
fn blend_overlay(s: vec4f, d: vec4f) -> vec4f {
let m = select(s.a * d.a - 2.0 * (d.a - d.rgb) * (s.a - s.rgb), 2.0 * s.rgb * d.rgb, 2.0 * d.rgb <= vec3f(d.a));
return vec4f(m + s.rgb * (1.0 - d.a) + d.rgb * (1.0 - s.a), s.a + d.a - s.a * d.a);
}
${j}
struct Uniforms { v: array<vec4f, ${l}> };
@group(0) @binding(0) var<uniform> U: Uniforms;
${ie(o)}${[...a.values()].join(`
`)}${g}
@fragment fn fs(in: VOut) -> @location(0) vec4f {
let suv = vec2f(in.uv.x, 1.0 - in.uv.y);
let aspect = (U.v[0].x * U.v[1].z) / (U.v[0].y * U.v[1].w);
var ctx = Ctx(U.v[1].xy + suv * U.v[1].zw, U.v[0].xy, U.v[0].z, U.v[0].w);
${h?`var acc = ${d===void 0?m===void 0?`_aurora_scene_sample`:`_aurora_dof_render`:`_aurora_signal_render`}(ctx.uv);`:`var acc = vec4f(0.0);\n${c.join(`
`)}`}
${p===void 0?``:`let v = U.v[${p}];
let sh = 1.0 - v.x * smoothstep(v.y, v.y + v.z, length((ctx.uv - 0.5) * ctx.res / min(ctx.res.x, ctx.res.y)));
if (v.x > 0.0 && acc.a > 0.0) { acc = vec4f(color_srgb_encode(color_srgb_decode(acc.rgb / acc.a) * sh) * acc.a, acc.a); }
`}${_?`acc *= ${_};\n`:``}return acc;
}`,slots:l,layers:s,output:t,...d===void 0?{}:{signal:d},...f===void 0?{}:{pixelate:f},...p===void 0?{}:{vignette:p},...m===void 0?{}:{dof:m},...u?{interactive:u}:{}};return B.set(r,v),v}let H=[0,0,1,1];function U(e,t,n){let r=e.colors.length?e.colors:Array.from({length:n},(e,t)=>t);return Array.from({length:t.colors},(e,t)=>r[t%r.length])}function W(e,t,n){let r=e.params[n];return typeof r==`number`?r:typeof r==`boolean`?+!!r:t.params[n].default}let G=/* @__PURE__ */ new Map;function K(e){let t=G.get(e);if(!t){let n=T(e);if(!n.ok)throw Error(n.message);t=n.color,G.set(e,t)}return t}function se(e,t,n){let r=K(e);if(t===`srgb`){let{r:e,g:t,b:n}=S(r,`srgb`);return[e,t,n]}let i=d(S(r,n),n);return[i.l,i.a,i.b]}function q(e,t,n,r){let i=r?.length===t.slots*4?r:new Float32Array(t.slots*4),a=n.rect??H;if(i.set([n.width,n.height,n.time*e.motion.speed,n.scroll,...a],0),t.signal!==void 0){let r=e.modifiers.signal;i.set([n.reduced?0:r.amount,r.shake,r.tearSize,r.separation,r.tracking,r.frequency,r.seed,0],t.signal*4)}if(t.pixelate!==void 0&&i.set([e.modifiers.pixelate.size,0,0,0],t.pixelate*4),t.vignette!==void 0){let n=e.modifiers.vignette;i.set([n.amount,n.radius,n.softness,0],t.vignette*4)}if(t.dof!==void 0){let n=e.modifiers.dof;i.set([n.amount,n.focus,n.aperture,0],t.dof*4)}return t.layers.forEach(({generator:r,params:a,mask:o,transform:s,colors:c},l)=>{let u=e.layers[l],d=Object.keys(r.params);if(s!==void 0&&i.set(n.transforms?.[l]??[0,0,0,0],s*4),i.set([u.opacity,...d.map(e=>W(u,r,e))],a*4),o!==void 0){let e=u.mask;if(e.type===`linear`){let t=e.angle*Math.PI/180;i.set([Math.sin(t),-Math.cos(t),e.start,e.end],o*4)}else i.set([e.x,e.y,e.start,e.end],o*4)}U(u,r,e.palette.length).forEach((n,r)=>{i.set(se(e.palette[n],u.mix,t.output),(c+r)*4)})}),i}let ce=()=>performance.timeOrigin+performance.now();var le=class e{gpu;events;options;stats={surfaces:0,frames:0,frameMs:0};surfaces=/* @__PURE__ */ new Map;generators=/* @__PURE__ */ new Map;pipelines=/* @__PURE__ */ new Map;layout;group;device;adapter;format;timer;drawing=!1;failed=!1;recoveries;now;error;constructor(e,t,n){this.gpu=e,this.events=t,this.options=n,this.recoveries=n.recoveries??1,this.now=n.now??ce}static async create(t,n,r){if(!t)throw Error(`WebGPU is not available.`);let i=new e(t,n,r);return await i.init(),i}async init(){let e=await this.gpu.requestAdapter({powerPreference:`low-power`});if(!e)throw Error(`No WebGPU adapter.`);let t=await e.requestDevice();this.adapter=e,this.device=t,this.format=this.gpu.getPreferredCanvasFormat(),this.group=t.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),this.layout=t.createPipelineLayout({bindGroupLayouts:[this.group]}),this.pipelines=/* @__PURE__ */ new Map,t.lost.then(e=>this.lost(t,e)),t.addEventListener(`uncapturederror`,()=>this.fail())}async lost(e,t){if(!(this.failed||e!==this.device||t.reason===`destroyed`)){if(this.recoveries--<=0)this.fail();else{try{await this.init()}catch{this.fail();return}for(let e of this.surfaces.values())this.reset(e);this.schedule()}}}reset(e){e.buffer?.destroy(),delete e.buffer,delete e.bind,delete e.configured,e.dirty=!0,e.shown=!1}register(e){this.generators.set(e.id,e)}prepare(e,t){if(this.failed)return;let n;try{n=V(e,t,this.lookup)}catch{return}this.pipeline(n)}attach(e,t,n){this.failed||(this.surfaces.set(e,{canvas:t,state:n,dirty:!0,shown:!1}),this.stats.surfaces=this.surfaces.size,this.prepare(n.doc,n.output),this.schedule(!0))}update(e,t){let n=this.surfaces.get(e);n&&!this.failed&&(n.state=t,n.dirty=!0,this.prepare(t.doc,t.output),this.schedule())}lookup=e=>this.generators.get(e)??this.options.generators?.(e);detach(e){let t=this.surfaces.get(e);t&&(this.release(t),this.surfaces.delete(e),this.stats.surfaces=this.surfaces.size)}fail(){if(!this.failed){this.failed=!0,clearTimeout(this.timer),this.timer=void 0;for(let e of this.surfaces.values())this.release(e);this.surfaces.clear(),this.stats.surfaces=0,this.device.destroy(),this.events.fail()}}get isFailed(){return this.failed}release(e){try{e.context?.unconfigure()}catch{}e.buffer?.destroy()}needsFrame(e){let{state:t,dirty:n}=e;return t.visible&&(n||t.pausedAt===void 0&&t.reduced!==`still`&&t.doc.motion.speed>0)}schedule(e=!1){if(!(this.failed||this.drawing)){if(this.timer!==void 0){if(!e)return;clearTimeout(this.timer)}this.timer=[...this.surfaces.values()].some(e=>this.needsFrame(e))?setTimeout(()=>{this.timer=void 0,this.draw()},e?0:1e3/this.options.fps):void 0}}pipeline(e){let t=`${e.key}#${this.format}`,n=this.pipelines.get(t);if(n instanceof Promise)return;if(n)return n;let r=this.device,i=performance.now(),a=r.createShaderModule({code:e.code}),o=r.createRenderPipelineAsync({layout:this.layout,vertex:{module:a,entryPoint:`vs`},fragment:{module:a,entryPoint:`fs`,targets:[{format:this.format}]},primitive:{topology:`triangle-list`}}).then(n=>{r===this.device&&(performance.measure(`aurora:compile`,{start:i,detail:{layers:e.key}}),this.pipelines.set(t,n),this.schedule(!0))},()=>this.fail());this.pipelines.set(t,o)}async draw(){if(this.failed)return;this.drawing=!0;let e=performance.now(),t=this.device;try{let n=t.createCommandEncoder(),r=[],i=!1;for(let[e,a]of this.surfaces){if(!this.needsFrame(a))continue;let{state:o,canvas:s}=a,c=V(o.doc,o.output,this.lookup),l=this.pipeline(c);if(!l)continue;if(s.width!==o.width&&(s.width=o.width),s.height!==o.height&&(s.height=o.height),!a.context){let e=s.getContext(`webgpu`);if(!e)throw Error(`This canvas has no WebGPU context.`);a.context=e}let u=a.context;a.configured!==o.output&&(u.configure({device:t,format:this.format,alphaMode:`premultiplied`,colorSpace:o.output}),a.configured=o.output);let d=c.slots*16;a.buffer?.size!==d&&(a.buffer?.destroy(),a.buffer=t.createBuffer({size:d,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),a.bind=t.createBindGroup({layout:this.group,entries:[{binding:0,resource:{buffer:a.buffer}}]}));let f=o.reduced===`still`?0:((o.pausedAt??this.now())-o.origin)/1e3*(o.reduced===`slow`?.1:1);a.uniforms=q(o.doc,c,{width:o.scene.width,height:o.scene.height,time:f,reduced:o.reduced!==!1,scroll:o.scroll,rect:o.scene.rect,...o.transforms?{transforms:o.transforms}:{}},a.uniforms),t.queue.writeBuffer(a.buffer,0,a.uniforms);let p=n.beginRenderPass({colorAttachments:[{view:u.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:`clear`,storeOp:`store`}]});p.setPipeline(l),p.setBindGroup(0,a.bind),p.draw(3),p.end(),a.dirty=!1,i=!0,a.shown||r.push(e)}if(i&&(t.queue.submit([n.finish()]),await t.queue.onSubmittedWorkDone(),this.stats.frames++,this.stats.frameMs=performance.now()-e),!this.isFailed&&t===this.device)for(let e of r){let t=this.surfaces.get(e);t&&(t.shown=!0,this.events.frame(e))}}catch(e){this.error=e,this.fail()}finally{this.drawing=!1,this.schedule()}}};let J=self,Y=e=>{J.postMessage(e)},X,Z=!1,Q=[],$=[];J.onmessage=({data:e})=>{switch(e.type){case`probe`:le.create(navigator.gpu,{frame:e=>{Y({type:`frame`,id:e})},fail:()=>{Z=!0,Y({type:`fail`})}},{fps:e.fps}).then(e=>{if(!new OffscreenCanvas(1,1).getContext(`webgpu`))throw Error(`No OffscreenCanvas WebGPU.`);X=e;for(let t of Q.splice(0))e.register(t);for(let{doc:t,output:n}of $.splice(0))e.prepare(t,n);Y({type:`ready`,available:!0})}).catch(()=>{Z=!0,Y({type:`ready`,available:!1})});return;case`register`:X?X.register(e.generator):Q.push(e.generator);return;case`prepare`:X?X.prepare(e.doc,e.output):Z||$.push(e);return;case`attach`:Z||!X?Y({type:`fail`}):X.attach(e.id,e.canvas,e.state);return;case`update`:X?.update(e.id,e.state);return;case`detach`:X?.detach(e.id);return;case`stats`:Y({type:`stats`,stats:X?.stats??{surfaces:0,frames:0,frameMs:0}})}}})();
//# sourceMappingURL=worker-D6IDx64S.js.map