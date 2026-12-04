import{t as e}from"./dist-BP07hXGz.js";import{n as t}from"./index-NE3mJKDI.js";var n={hash:{requires:[],wgsl:`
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
`}};function r(e){let t=new Set,r=[],i=e=>{if(!t.has(e)){t.add(e);for(let t of n[e].requires)i(t);r.push(n[e].wgsl)}};for(let t of e)i(t);return r.join(``)}function i(e,t,n){let r=n===void 0?`_aurora_scene_sample`:`_aurora_dof_render`;return`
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
`}var a=`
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
`,o=2,s=[`x`,`y`,`z`,`w`],c=e=>`U.v[${Math.floor(e/4)}].${s[e%4]}`;function l(e,t){let n=[...e.wgsl.matchAll(/\b(?:fn|const)\s+(\w+)/g)].map(e=>e[1]),r=RegExp(`\\b(${[...n,`Params`].join(`|`)})\\b`,`g`);return e.wgsl.replace(r,`${t}$1`)}function u(e,t){return`struct ${t}Params { ${Object.keys(e.params).map(e=>`${e}: f32`).join(`, `)} };`}function d(e,t,n){return e.mix===`oklab`?t===`srgb`?`color_srgb_encode(color_oklab_to_linear_srgb(${n}))`:`color_srgb_encode(color_oklab_to_linear_p3(${n}))`:t===`srgb`?n:`color_srgb_encode(color_linear_srgb_to_linear_p3(color_srgb_decode(${n})))`}function f(e,t){let n=`U.v[${t}]`;return e.mask.type===`linear`?`(1.0 - smoothstep(${n}.z, ${n}.w, dot(suv - 0.5, ${n}.xy) / (abs(${n}.x) + abs(${n}.y)) + 0.5))`:`(1.0 - smoothstep(${n}.z, ${n}.w, length((suv - ${n}.xy) * vec2f(aspect, 1.0)) / (0.5 * length(vec2f(aspect, 1.0)))))`}var p={none:void 0,y:`smoothstep(0.0, 0.22, suv.y) * (1.0 - smoothstep(0.78, 1.0, suv.y))`,x:`smoothstep(0.0, 0.22, suv.x) * (1.0 - smoothstep(0.78, 1.0, suv.x))`};function m(e,t){let n=e.layers.map(e=>[e.type,e.blend,e.mix,e.mask?.type??`-`].join(`:`));return[t,e.canvas.fade,...n,...[`signal`,`pixelate`,`vignette`,`dof`].filter(t=>!!e.modifiers?.[t]),...e.interactions?.length?[`input`]:[]].join(`|`)}var h=new Map;function g(t,n,s){let g=m(t,n),_=h.get(g);if(_)return _;let v=new Map,y=new Set,b=[],x=[],S=o,C=!!t.interactions?.length;t.layers.forEach(e=>{let t=s(e.type);if(!t)throw Error(`Unknown generator "${e.type}". Validate documents with validateDocument() first.`);let r=`${t.id.replace(/-/g,`_`)}_`;v.has(t.id)||v.set(t.id,`${u(t,r)}\n${l(t,r)}`);for(let e of t.requires??[])y.add(e);let i=Object.keys(t.params),a=S;S+=Math.ceil((i.length+1)/4);let o=e.mask?S++:void 0,p=C?S++:void 0,m=S;S+=t.colors,b.push({generator:t,params:a,colors:m,...o===void 0?{}:{mask:o},...p===void 0?{}:{transform:p}});let h=a*4,g=i.map((e,t)=>c(h+1+t)).join(`, `),_=Array.from({length:t.colors},(e,t)=>`U.v[${m+t}].xyz`).join(`, `),w=[`s.a * ${c(h)}`,...o===void 0?[]:[f(e,o).replace(/\bsuv\b/g,p===void 0?`suv`:`(suv - U.v[${p}].xy / U.v[1].zw)`)]].join(` * `);x.push(`{
${p===void 0?``:`var input_ctx = ctx;\ninput_ctx.uv -= U.v[${p}].xy;\ninput_ctx.time = mix(ctx.time, U.v[${p}].z, U.v[${p}].w);\n`}let s = ${r}render(${p===void 0?`ctx`:`input_ctx`}, ${r}Params(${g}), array<vec3f, ${t.colors}>(${_}));
let a = ${w};
acc = blend_${e.blend}(vec4f(${d(e,n,`s.rgb`)} * a, a), acc);
}`)});let w=t.modifiers?.signal?S:void 0;w!==void 0&&(S+=2,y.add(`hash`));let T=t.modifiers?.pixelate?S++:void 0,E=t.modifiers?.vignette?S++:void 0,D=t.modifiers?.dof?S++:void 0,O=w!==void 0||T!==void 0||E!==void 0||D!==void 0,k=O?`
fn _aurora_scene(ctx: Ctx, suv: vec2f, aspect: f32) -> vec4f {
  var acc = vec4f(0.0);
${x.join(`
`)}
  return acc;
}
${i(w,T,D)}`:``,A=p[t.canvas.fade],j={key:g,code:`${a}${e}
struct Uniforms { v: array<vec4f, ${S}> };
@group(0) @binding(0) var<uniform> U: Uniforms;
${r(y)}${[...v.values()].join(`
`)}${k}
@fragment fn fs(in: VOut) -> @location(0) vec4f {
let suv = vec2f(in.uv.x, 1.0 - in.uv.y);
let aspect = (U.v[0].x * U.v[1].z) / (U.v[0].y * U.v[1].w);
var ctx = Ctx(U.v[1].xy + suv * U.v[1].zw, U.v[0].xy, U.v[0].z, U.v[0].w);
${O?`var acc = ${w===void 0?D===void 0?`_aurora_scene_sample`:`_aurora_dof_render`:`_aurora_signal_render`}(ctx.uv);`:`var acc = vec4f(0.0);\n${x.join(`
`)}`}
${E===void 0?``:`let v = U.v[${E}];
let sh = 1.0 - v.x * smoothstep(v.y, v.y + v.z, length((ctx.uv - 0.5) * ctx.res / min(ctx.res.x, ctx.res.y)));
if (v.x > 0.0 && acc.a > 0.0) { acc = vec4f(color_srgb_encode(color_srgb_decode(acc.rgb / acc.a) * sh) * acc.a, acc.a); }
`}${A?`acc *= ${A};\n`:``}return acc;
}`,slots:S,layers:b,output:n,...w===void 0?{}:{signal:w},...T===void 0?{}:{pixelate:T},...E===void 0?{}:{vignette:E},...D===void 0?{}:{dof:D},...C?{interactive:C}:{}};return h.set(g,j),j}var _=()=>performance.timeOrigin+performance.now(),v=class e{gpu;events;options;stats={surfaces:0,frames:0,frameMs:0};surfaces=new Map;generators=new Map;pipelines=new Map;layout;group;device;adapter;format;timer;drawing=!1;failed=!1;recoveries;now;error;constructor(e,t,n){this.gpu=e,this.events=t,this.options=n,this.recoveries=n.recoveries??1,this.now=n.now??_}static async create(t,n,r){if(!t)throw Error(`WebGPU is not available.`);let i=new e(t,n,r);return await i.init(),i}async init(){let e=await this.gpu.requestAdapter({powerPreference:`low-power`});if(!e)throw Error(`No WebGPU adapter.`);let t=await e.requestDevice();this.adapter=e,this.device=t,this.format=this.gpu.getPreferredCanvasFormat(),this.group=t.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),this.layout=t.createPipelineLayout({bindGroupLayouts:[this.group]}),this.pipelines=new Map,t.lost.then(e=>this.lost(t,e)),t.addEventListener(`uncapturederror`,()=>this.fail())}async lost(e,t){if(!(this.failed||e!==this.device||t.reason===`destroyed`)){if(this.recoveries--<=0)this.fail();else{try{await this.init()}catch{this.fail();return}for(let e of this.surfaces.values())this.reset(e);this.schedule()}}}reset(e){e.buffer?.destroy(),delete e.buffer,delete e.bind,delete e.configured,e.dirty=!0,e.shown=!1}register(e){this.generators.set(e.id,e)}prepare(e,t){if(this.failed)return;let n;try{n=g(e,t,this.lookup)}catch{return}this.pipeline(n)}attach(e,t,n){this.failed||(this.surfaces.set(e,{canvas:t,state:n,dirty:!0,shown:!1}),this.stats.surfaces=this.surfaces.size,this.prepare(n.doc,n.output),this.schedule(!0))}update(e,t){let n=this.surfaces.get(e);n&&!this.failed&&(n.state=t,n.dirty=!0,this.prepare(t.doc,t.output),this.schedule())}lookup=e=>this.generators.get(e)??this.options.generators?.(e);detach(e){let t=this.surfaces.get(e);t&&(this.release(t),this.surfaces.delete(e),this.stats.surfaces=this.surfaces.size)}fail(){if(!this.failed){this.failed=!0,clearTimeout(this.timer),this.timer=void 0;for(let e of this.surfaces.values())this.release(e);this.surfaces.clear(),this.stats.surfaces=0,this.device.destroy(),this.events.fail()}}get isFailed(){return this.failed}release(e){try{e.context?.unconfigure()}catch{}e.buffer?.destroy()}needsFrame(e){let{state:t,dirty:n}=e;return t.visible&&(n||t.pausedAt===void 0&&t.reduced!==`still`&&t.doc.motion.speed>0)}schedule(e=!1){if(!(this.failed||this.drawing)){if(this.timer!==void 0){if(!e)return;clearTimeout(this.timer)}this.timer=[...this.surfaces.values()].some(e=>this.needsFrame(e))?setTimeout(()=>{this.timer=void 0,this.draw()},e?0:1e3/this.options.fps):void 0}}pipeline(e){let t=`${e.key}#${this.format}`,n=this.pipelines.get(t);if(n instanceof Promise)return;if(n)return n;let r=this.device,i=performance.now(),a=r.createShaderModule({code:e.code}),o=r.createRenderPipelineAsync({layout:this.layout,vertex:{module:a,entryPoint:`vs`},fragment:{module:a,entryPoint:`fs`,targets:[{format:this.format}]},primitive:{topology:`triangle-list`}}).then(n=>{r===this.device&&(performance.measure(`aurora:compile`,{start:i,detail:{layers:e.key}}),this.pipelines.set(t,n),this.schedule(!0))},()=>this.fail());this.pipelines.set(t,o)}async draw(){if(this.failed)return;this.drawing=!0;let e=performance.now(),n=this.device;try{let r=n.createCommandEncoder(),i=[],a=!1;for(let[e,o]of this.surfaces){if(!this.needsFrame(o))continue;let{state:s,canvas:c}=o,l=g(s.doc,s.output,this.lookup),u=this.pipeline(l);if(!u)continue;if(c.width!==s.width&&(c.width=s.width),c.height!==s.height&&(c.height=s.height),!o.context){let e=c.getContext(`webgpu`);if(!e)throw Error(`This canvas has no WebGPU context.`);o.context=e}let d=o.context;o.configured!==s.output&&(d.configure({device:n,format:this.format,alphaMode:`premultiplied`,colorSpace:s.output}),o.configured=s.output);let f=l.slots*16;o.buffer?.size!==f&&(o.buffer?.destroy(),o.buffer=n.createBuffer({size:f,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),o.bind=n.createBindGroup({layout:this.group,entries:[{binding:0,resource:{buffer:o.buffer}}]}));let p=s.reduced===`still`?0:((s.pausedAt??this.now())-s.origin)/1e3*(s.reduced===`slow`?.1:1);o.uniforms=t(s.doc,l,{width:s.scene.width,height:s.scene.height,time:p,reduced:s.reduced!==!1,scroll:s.scroll,rect:s.scene.rect,...s.transforms?{transforms:s.transforms}:{}},o.uniforms),n.queue.writeBuffer(o.buffer,0,o.uniforms);let m=r.beginRenderPass({colorAttachments:[{view:d.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:`clear`,storeOp:`store`}]});m.setPipeline(u),m.setBindGroup(0,o.bind),m.draw(3),m.end(),o.dirty=!1,a=!0,o.shown||i.push(e)}if(a&&(n.queue.submit([r.finish()]),await n.queue.onSubmittedWorkDone(),this.stats.frames++,this.stats.frameMs=performance.now()-e),!this.isFailed&&n===this.device)for(let e of i){let t=this.surfaces.get(e);t&&(t.shown=!0,this.events.frame(e))}}catch(e){this.error=e,this.fail()}finally{this.drawing=!1,this.schedule()}}};export{v as Renderer};