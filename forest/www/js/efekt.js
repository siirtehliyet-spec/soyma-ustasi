/* Forest Runner · son işlem: parlama, ışık huzmesi, renk tonu, kenar karartma, hız bulanıklığı, keskinlik */
window.E = (function () {
  const T = THREE; let R, W = 0, H = 0, A = null, B1, B2, C1, C2, D1, q, S, cam, acik = true, ms = true;
  const VS = 'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', mk = (f, u) => new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: 'precision highp float;varying vec2 v;\n' + f, depthTest: false, depthWrite: false, toneMapped: false });
  const t = () => ({ value: null }), P = { es: { value: .8 }, gu: { value: .5 }, is: { value: .35 }, hz: { value: 0 }, vi: { value: .42 }, go: { value: new T.Vector3(1, 1, 1) }, pa: { value: new T.Vector3(1, 1, 1) }, dg: { value: 1.06 }, gm: { value: new T.Vector2(.5, .66) } };
  const mp = mk('uniform sampler2D a;uniform vec2 d;uniform float es;void main(){vec3 c=vec3(0.);float g=0.;for(int i=0;i<4;i++){vec2 o=(vec2(mod(float(i),2.),floor(float(i)*.5))-.5)*d*2.;vec3 x=texture2D(a,v+o).rgb;float l=max(x.r,max(x.g,x.b)),w=1./(1.+l*2.);c+=x*smoothstep(es,es+.22,l)*w;g+=w;}gl_FragColor=vec4(c/g,1.);}', { a: t(), d: { value: new T.Vector2() }, es: P.es });
  const mb = mk('uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,v).rgb*.227;c+=(texture2D(a,v+d*1.3846).rgb+texture2D(a,v-d*1.3846).rgb)*.3162;c+=(texture2D(a,v+d*3.2308).rgb+texture2D(a,v-d*3.2308).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { a: t(), d: { value: new T.Vector2() } });
  const mr = mk('uniform sampler2D a;uniform vec2 gm;void main(){vec2 s=(gm-v)/14.*.62,p=v+s*fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);vec3 c=vec3(0.);float w=1.,g=0.;for(int i=0;i<14;i++){c+=texture2D(a,p).rgb*w;g+=w;w*=.93;p+=s;}gl_FragColor=vec4(c/g,1.);}', { a: t(), gm: P.gm });
  const ms1 = mk(`uniform sampler2D a,b,c1,r;uniform vec2 d;uniform float gu,is,hz,vi,dg;uniform vec3 go,pa;
void main(){vec2 m=v-vec2(.5,.52);float u=dot(m*vec2(1.,.8),m*vec2(1.,.8));vec3 c=texture2D(a,v).rgb;
vec3 o=texture2D(a,v+vec2(d.x,0.)).rgb+texture2D(a,v-vec2(d.x,0.)).rgb+texture2D(a,v+vec2(0.,d.y)).rgb+texture2D(a,v-vec2(0.,d.y)).rgb;c=clamp(c+(c-o*.25)*.32,0.,1.);
if(hz>.01){float k=hz*smoothstep(.045,.26,u);vec3 z=c;for(int i=1;i<6;i++)z+=texture2D(a,v-m*k*.022*float(i)).rgb;c=mix(c,z/6.,smoothstep(0.,.2,k));}
vec3 g=texture2D(b,v).rgb*.55+texture2D(c1,v).rgb*.75;c=1.-(1.-c)*(1.-clamp(g*gu,0.,1.));c+=texture2D(r,v).rgb*is*(1.-c)*.9;
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,dg);c*=mix(go,pa,smoothstep(.12,.72,l));c*=1.-vi*smoothstep(.07,.52,u);
c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`, { a: t(), b: t(), c1: t(), r: t(), d: { value: new T.Vector2() }, gu: P.gu, is: P.is, hz: P.hz, vi: P.vi, dg: P.dg, go: P.go, pa: P.pa });
  const rt = (w, h, o) => new T.WebGLRenderTarget(w, h, Object.assign({ minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, stencilBuffer: false, encoding: T.sRGBEncoding }, o || {}));
  function kur(r) { R = r; S = new T.Scene(); cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); q = new T.Mesh(new T.PlaneGeometry(2, 2), mp); q.frustumCulled = false; S.add(q); }
  function boy() { const z = R.getDrawingBufferSize(new T.Vector2()); if (z.x === W && z.y === H && A) return; W = z.x; H = z.y;[A, B1, B2, C1, C2, D1].forEach(x => x && x.dispose()); A = ms && R.capabilities.isWebGL2 ? new T.WebGLMultisampleRenderTarget(W, H, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, encoding: T.sRGBEncoding, stencilBuffer: false }) : rt(W, H, { depthBuffer: true }); const a = W >> 2, b = H >> 2; B1 = rt(a, b); B2 = rt(a, b); C1 = rt(a >> 1, b >> 1); C2 = rt(a >> 1, b >> 1); D1 = rt(a >> 1, b >> 1); }
  const gec = (m, h) => { q.material = m; R.setRenderTarget(h); R.render(S, cam); };
  function ciz(s, k) {
    if (!acik) { R.setRenderTarget(null); R.render(s, k); return; } boy(); R.setRenderTarget(A); R.render(s, k); const sh = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false;
    mp.uniforms.a.value = A.texture; mp.uniforms.d.value.set(1 / W, 1 / H); gec(mp, B1); const bl = (x, y, w, h, g) => { mb.uniforms.a.value = x.texture; mb.uniforms.d.value.set(g / w, 0); gec(mb, y); mb.uniforms.a.value = y.texture; mb.uniforms.d.value.set(0, g / h); gec(mb, x); };
    bl(B1, B2, W >> 2, H >> 2, 1); mb.uniforms.a.value = B1.texture; mb.uniforms.d.value.set(1.5 / (W >> 3), 0); gec(mb, C1); bl(C1, C2, W >> 3, H >> 3, 1); bl(C1, C2, W >> 3, H >> 3, 2.2); mr.uniforms.a.value = C1.texture; gec(mr, D1);
    const u = ms1.uniforms; u.a.value = A.texture; u.b.value = B1.texture; u.c1.value = C1.texture; u.r.value = D1.texture; u.d.value.set(1 / W, 1 / H); gec(ms1, null); R.shadowMap.autoUpdate = sh;
  }
  return { kur, ciz, P, get acik() { return acik; }, ayar(a, m) { acik = a; if (m !== undefined && m !== ms) { ms = m; W = 0; } } };
})();
