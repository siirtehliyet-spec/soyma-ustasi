/* Forest Runner · hazır modeller (yaban domuzu, örümcek, yarasa, kelebek, kazık, araba): kare kare köşe animasyonu */
window.H = (function () {
  const T = THREE, DR = x => new T.Color(x).convertSRGBToLinear(); let J = null, BF, OF; const G = {}, MM = {};
  async function yukle(u) { BF = await (await fetch(u)).arrayBuffer(); const n = new DataView(BF).getUint32(0, true); J = JSON.parse(new TextDecoder().decode(new Uint8Array(BF, 4, n))); OF = 4 + n; }
  function geo(n) {
    if (G[n]) return G[n]; const o = J[n], g = new T.BufferGeometry(), P = new Uint16Array(BF, OF + o.p, o.v * 3 * o.k), N = new Int8Array(BF, OF + o.n, o.v * 3 * o.k), pa = new T.BufferAttribute(new Float32Array(o.v * 3), 3), na = new T.BufferAttribute(new Float32Array(o.v * 3), 3); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(BF, OF + o.u, o.v * 2), 2)); g.setIndex(new T.BufferAttribute(new Uint16Array(BF, OF + o.i, o.ni), 1)); g.boundingSphere = new T.Sphere(new T.Vector3(0, .6, 0), 3);
    const q = G[n] = { g, o, P, N, pa, na, f: 0, say: 0 }; kare(q); return q;
  }
  function kare(q) { const { o, P, N } = q, L = o.v * 3, f = q.f * o.k, i = Math.floor(f) % o.k, j = (i + 1) % o.k, t = f - Math.floor(f), a = i * L, b = j * L, X = q.pa.array, Y = q.na.array, m = o.mn, s = [0, 1, 2].map(c => (o.mx[c] - m[c]) / 65535); for (let k = 0; k < L; k++) { const c = k % 3; X[k] = m[c] + s[c] * (P[a + k] + (P[b + k] - P[a + k]) * t); Y[k] = (N[a + k] + (N[b + k] - N[a + k]) * t) / 127; } q.pa.needsUpdate = q.na.needsUpdate = true; }
  const mat = n => MM[n] = MM[n] || (n === 'kelebek' ? M.B(new T.MeshStandardMaterial({ map: M.TX.h_kelebek, side: 2, roughness: .7 }), { ad: 'kelebek', f: [['#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*(.55+gn*2.6);']] }) : M.B(new T.MeshStandardMaterial({ map: M.TX['h_' + n], roughness: .85, envMapIntensity: .4, side: 2, color: DR(n === 'domuz' ? '#d9c2ae' : n === 'yarasa' ? '#ffe2f0' : n === 'orumcek' ? '#7d675a' : '#fff') }), { ad: 'h_' + n, f: [['#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.5)*.5' + (n === 'yarasa' || n === 'orumcek' ? '+diffuseColor.rgb*.45' : '') + ';']] }));
  const mesh = n => { const m = new T.Mesh(geo(n).g, mat(n)); m.castShadow = n !== 'kelebek'; m.receiveShadow = m.castShadow; return m; };
  /* yalnız görünenler oynatılır */
  const HZ = { domuz: 1.55, orumcek: 1.7, yarasa: .85, kelebek: 1.5 }; let nob = 0;
  const tik = (dt, var_) => { nob ^= 1; for (const n in HZ) { const q = G[n]; if (!q || !var_[n]) continue; q.f = (q.f + dt * HZ[n]) % 1; if (n !== 'orumcek' || nob) kare(q); } };
  return { yukle, mesh, tik, geo };
})();
