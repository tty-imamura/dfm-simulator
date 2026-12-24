// 銀河の円盤を環に分けた時の、環どうしの核(重みの行列)を書き出す。出力は標準出力に約 6.8 MB の JSON で、この階には置いていない。
// 走らせ方(公開の木の根から): node tests/repro/p4/ring-inverse-chain/ring_dump.mjs paper/data/cluster-galaxy-observations.csv [fine] > <書き出す先>
//   fine = 刻みを半分にした比べ。重みの次数は p = 1 と 2 を書き出す。
// 運ぶ: V = a v + M_s V(M_s = Σ w C ÷ (W_s + W_o)・a = W_s ÷ (W_s + W_o))。読み A v = v_N・読み B v V = v_N²。
import fs from "node:fs";
const csvPath = process.argv[2];
const FINE = process.argv[3] === "fine";
const t0 = Date.now();
const lines = fs.readFileSync(csvPath, "utf8").split(/\r?\n/);
const vobsT = [], sigT = [];
for (const L of lines) {
  if (!L.startsWith("NGC 3198,")) continue;
  let m = L.match(/^NGC 3198,v_rot\(r=([\d.]+) kpc\),([\d.e+]+),m\/s,"SPARC/);
  if (m) vobsT.push([+m[1], +m[2] / 1000]);
  m = L.match(/^NGC 3198,sigma_hi\(r=([\d.]+) kpc\),([\d.]+),/);
  if (m) sigT.push([+m[1], +m[2]]);
}
function interp(tab, x, outside) { if (x <= tab[0][0]) return tab[0][1] * (outside === "lin0" ? x / tab[0][0] : 1); for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) { const [x0, y0] = tab[i - 1], [x1, y1] = tab[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return outside === "zero" ? 0 : tab[tab.length - 1][1]; }
const RdS = 3.14;
const sigNGC = (U) => (r) => (3.828e10 * U) / (2 * Math.PI * RdS * RdS) * Math.exp(-r / RdS) + 1.33 * interp(sigT, r, "zero") * 1e6;
// 天の川〔文献の値・原典は未照合〕: 円盤 3 つ + Hernquist バルジの射影の面密度〔置いた形〕
const expSigma = (M, Rd) => (r) => M / (2 * Math.PI * Rd * Rd) * Math.exp(-r / Rd);
function hernSigma(M, a) { return (R) => { const s = Math.max(R, 1e-6) / a; let X; if (Math.abs(s - 1) < 1e-3) return 2 * M / (15 * Math.PI * a * a); if (s < 1) X = Math.acosh(1 / s) / Math.sqrt(1 - s * s); else X = Math.acos(1 / s) / Math.sqrt(s * s - 1); return M / (2 * Math.PI * a * a * (1 - s * s) ** 2) * ((2 + s * s) * X - 3); }; }
const mwDiskSig = (r) => expSigma(3.5e10, 2.6)(r) + expSigma(0.6e10, 2.0)(r) + expSigma(1.0e10, 4.0)(r);
const mwBulSig = hernSigma(0.9e10, 0.5);
const sigMW = (s) => (r) => s * (mwDiskSig(r) + mwBulSig(r));
let Sigma = sigNGC(0.5);
const vobs = (r) => interp(vobsT, r, "lin0");
const Rmax = 50;
const dRr = FINE ? 0.0125 : 0.025, NR = Math.round(Rmax / dRr);
const Rn = new Float64Array(NR); for (let n = 0; n < NR; n++) Rn[n] = (n + 0.5) * dRr;
const NI = 100, Ri = Array.from({ length: NI }, (_, i) => 0.5 * (i + 1));
const table = [10, 15, 20, 30, 44], tIdx = table.map(R => Ri.indexOf(R));
const rloc = 2.0, edges = []; for (let j = 0; j <= 42; j++) edges.push(10 ** (-5 + j / 8)); edges.push(rloc);
const NB = edges.length - 1;
const nSub = FINE ? 24 : 12, nPsi = FINE ? 480 : 240, nPhiFar = FINE ? 2048 : 1024;
const WIN = Math.ceil(2 * rloc / dRr) + 4;
const PS = [1, 1.25, 1.5, 1.75, 2], NP = PS.length;
// r^-p を r^-1・r^-1/2・r^-1/4 の積で(p = 1, 1.25, 1.5, 1.75, 2)
function powsInto(out, inv) { const h = Math.sqrt(inv), q = Math.sqrt(h); out[0] = inv; out[1] = inv * q; out[2] = inv * h; out[3] = inv * h * q; out[4] = inv * inv; }
function build() {
  const res = [];
  const cosT = new Float64Array(nPhiFar / 2), dphi = 2 * Math.PI / nPhiFar;
  for (let k = 0; k < nPhiFar / 2; k++) cosT[k] = Math.cos((k + 0.5) * dphi);
  const pw = new Float64Array(NP);
  for (let i = 0; i < NI; i++) {
    const R = Ri[i];
    const far = { W: [], A: [], Q: [] }; for (let p = 0; p < NP; p++) { far.W.push(new Float64Array(NR)); far.A.push(new Float64Array(NR)); far.Q.push(new Float64Array(NR)); }
    const w = new Float64Array(NP), aa = new Float64Array(NP), qq = new Float64Array(NP);
    for (let n = 0; n < NR; n++) {
      const Rp = Rn[n], dm0 = Sigma(Rp) * Rp * dRr * dphi * 2;
      w.fill(0); aa.fill(0); qq.fill(0);
      for (let k = 0; k < nPhiFar / 2; k++) {
        const c = cosT[k], x = Rp * c - R; const r2 = x * x + Rp * Rp * (1 - c * c);
        if (r2 <= rloc * rloc) continue;
        powsInto(pw, 1 / Math.sqrt(r2)); const q = R - Rp * c;
        for (let p = 0; p < NP; p++) { const kk = dm0 * pw[p]; w[p] += kk; aa[p] += kk * c; qq[p] += kk * q; }
      }
      for (let p = 0; p < NP; p++) { far.W[p][n] = w[p]; far.A[p][n] = aa[p]; far.Q[p][n] = qq[p]; }
    }
    const n0 = Math.max(0, Math.floor((R - rloc) / dRr) - 2);
    const near = { n0, W: [], A: [], Q: [] }; for (let p = 0; p < NP; p++) { near.W.push(new Float64Array(NB * WIN)); near.A.push(new Float64Array(NB * WIN)); near.Q.push(new Float64Array(NB * WIN)); }
    const dpsi = 2 * Math.PI / nPsi;
    for (let b = 0; b < NB; b++) {
      const l0 = Math.log(edges[b]), l1 = Math.log(edges[b + 1]), dl = (l1 - l0) / nSub;
      for (let s = 0; s < nSub; s++) {
        const rho = Math.exp(l0 + (s + 0.5) * dl), drho = Math.exp(l0 + (s + 1) * dl) - Math.exp(l0 + s * dl);
        powsInto(pw, 1 / rho);
        for (let k = 0; k < nPsi; k++) {
          const ps = (k + 0.5) * dpsi, x = R + rho * Math.cos(ps), y = rho * Math.sin(ps), Rp = Math.hypot(x, y);
          if (Rp >= Rmax) continue;
          const dm = Sigma(Rp) * rho * drho * dpsi, cosd = x / Rp, q = R - x;
          let tt = Rp / dRr - 0.5, nl = Math.floor(tt); let lam = tt - nl;
          if (nl < 0) { nl = 0; lam = 0; } if (nl >= NR - 1) { nl = NR - 2; lam = 1; }
          for (const [nn, la] of [[nl, 1 - lam], [nl + 1, lam]]) {
            if (la === 0) continue; const idx = b * WIN + (nn - n0); if (nn - n0 < 0 || nn - n0 >= WIN) throw new Error("win");
            const ac = cosd * Rp / Rn[nn] * la;
            for (let p = 0; p < NP; p++) { const kk = dm * pw[p]; near.W[p][idx] += kk * la; near.A[p][idx] += kk * ac; near.Q[p][idx] += kk * q * la; }
          }
        }
      }
    }
    for (const key of ["W", "A", "Q"]) for (let p = 0; p < NP; p++) { const arr = near[key][p]; for (let b = NB - 2; b >= 0; b--) for (let w2 = 0; w2 < WIN; w2++) arr[b * WIN + w2] += arr[(b + 1) * WIN + w2]; }
    res.push({ far, near });
  }
  return res;
}
function arraysFor(B, i, pi, a) {
  const { far, near } = B[i]; const W = Float64Array.from(far.W[pi]), A = Float64Array.from(far.A[pi]), Q = Float64Array.from(far.Q[pi]);
  const la = Math.log10(a); let jf = (la + 5) * 8; if (jf < 0) jf = 0; if (jf > NB) jf = NB;
  let j0 = Math.floor(jf), t = jf - j0; if (j0 >= NB) { j0 = NB - 1; t = 1; }
  const nw = near.W[pi], na = near.A[pi], nq = near.Q[pi];
  for (let w = 0; w < WIN; w++) {
    const n = near.n0 + w; if (n >= NR) break;
    const s0 = j0 * WIN + w, s1 = (j0 + 1) * WIN + w, has1 = j0 + 1 < NB;
    W[n] += (1 - t) * nw[s0] + t * (has1 ? nw[s1] : 0);
    A[n] += (1 - t) * na[s0] + t * (has1 ? na[s1] : 0);
    Q[n] += (1 - t) * nq[s0] + t * (has1 ? nq[s1] : 0);
  }
  return { W, A, Q };
}
function coefs(form, arr, R, Rc) {
  const { W, A, Q } = arr, c = new Float64Array(NR);
  if (form === "R0") for (let n = 0; n < NR; n++) c[n] = A[n];
  else if (form === "F2") for (let n = 0; n < NR; n++) c[n] = A[n] + Q[n] / Rn[n];
  else if (form === "F3") for (let n = 0; n < NR; n++) c[n] = R * W[n] / Rn[n];
  else if (form === "F1") for (let n = 0; n < NR; n++) c[n] = Rn[n] < Rc ? R * W[n] / Rn[n] : A[n];
  else if (form === "X") for (let n = 0; n < NR; n++) c[n] = A[n] + R * W[n] / Rn[n];
  else if (form === "F4") {
    for (let n = 0; n < NR; n++) { c[n] += A[n] + Q[n] / (2 * Rn[n]); const h = Q[n] / 2;
      if (n === 0) { c[1] += h / dRr; c[0] -= h / dRr; } else if (n === NR - 1) { c[n] += h / dRr; c[n - 1] -= h / dRr; } else { c[n + 1] += h / (2 * dRr); c[n - 1] -= h / (2 * dRr); } }
  }
  let Wo = 0; for (let n = 0; n < NR; n++) Wo += W[n];
  return { c, Wo };
}
function agm(a, b) { for (let i = 0; i < 40; i++) { const a1 = (a + b) / 2, b1 = Math.sqrt(a * b); a = a1; b = b1; if (Math.abs(a - b) < 1e-15 * a) break; } return a; }
function ellK(k2) { return Math.PI / (2 * agm(1, Math.sqrt(1 - k2))); }
const G = 4.30091e-6;
// 見える質量だけの速さ v_N(NGC 3198: 47 kpc まで 3000 輪)・天の川(円盤 40 kpc まで 3000 輪 + 球のバルジ)
function makeDisk(sigmaFn, rmax, n = 3000, z0 = 0.05) { const da = rmax / n, rings = []; for (let i = 0; i < n; i++) { const a = (i + 0.5) * da; rings.push([a, 2 * Math.PI * a * da * sigmaFn(a)]); } const phi = (R) => { let s = 0; for (const [a, dm] of rings) { const D2 = (R + a) ** 2 + z0 * z0, k2 = 4 * R * a / D2; s += -2 * G * dm * ellK(k2) / (Math.PI * Math.sqrt(D2)); } return s; }; const v2 = (R) => { const h = 1e-3 * Math.max(R, 0.05); return R * (phi(R + h) - phi(R - h)) / (2 * h); }; return { v2 }; }
function vN2_NGC(R) { const n = 3000, da = 47 / n, z0 = 0.05; const phi = (X) => { let s = 0; for (let i = 0; i < n; i++) { const a = (i + 0.5) * da, dm = 2 * Math.PI * a * da * Sigma(a); const D2 = (X + a) ** 2 + z0 * z0; s += -2 * G * dm * ellK(4 * X * a / D2) / (Math.PI * Math.sqrt(D2)); } return s; }; const h = 1e-3 * R; return R * (phi(R + h) - phi(R - h)) / (2 * h); }
const mwDisk = makeDisk(mwDiskSig, 40);
const vBul2 = (R) => G * 0.9e10 * R / (R + 0.5) ** 2;
const R0kpc = 2.530e20 / 3.0857e19, v0MW = 9.090e-16 * 2.530e20 / 1000;
const P = []; for (let n = 0; n < NR; n++) { const x = Rn[n] / 0.5 - 1; if (x < 0) P.push([[0, Rn[n] / 0.5]]); else { let j = Math.floor(x); if (j >= NI - 1) j = NI - 2; const t = x - j; P.push([[j, 1 - t], [j + 1, t]]); } }
const toRing = (ui) => { const r = new Float64Array(NR); for (let n = 0; n < NR; n++) { let s = 0; for (const [j, w] of P[n]) s += w * ui[j]; r[n] = s; } return r; };
const vobsI = Ri.map(vobs), vobsRing = Float64Array.from(Rn, vobs);
const Yk = 8.808e-27, kpcm = 3.0857e19, MsunKg = 1.989e30, RdSun = Yk * MsunKg / kpcm;
const WP = { 1: 1.5 / RdSun, 2: 3 / (RdSun * RdSun) };
let vNi = null;
function frameAt(cf, den, v) { let s = 0; const c = cf.c; for (let n = 0; n < NR; n++) s += c[n] * v[n]; return s / den; }
function buildM(cfs, dens) { const M = []; for (let i = 0; i < NI; i++) { const c = cfs[i].c, row = new Float64Array(NI); for (let n = 0; n < NR; n++) { const cn = c[n] / dens[i]; if (cn === 0) continue; for (const [j, w] of P[n]) row[j] += cn * w; } M.push(row); } return M; }
const mv = (M, x) => { const y = new Float64Array(NI); for (let i = 0; i < NI; i++) { let s = 0; const r = M[i]; for (let j = 0; j < NI; j++) s += r[j] * x[j]; y[i] = s; } return y; };
const vinB = (uu, vN) => (-uu + Math.sign(vN || 1) * Math.sqrt(uu * uu + 4 * vN * vN)) / 2;
const rnd = (x, d = 4) => (x === null || x === undefined || !isFinite(x)) ? null : +(+x).toPrecision(d);
const pick = (arrI) => tIdx.map(i => arrI[i]);
const slopeUR = (fR, vR) => (fR[0] > 0 && fR[4] > 0) ? Math.log((fR[4] * vR[4] * 44) / (fR[0] * vR[0] * 10)) / Math.log(4.4) : null;
const atR0 = (arr) => { const i0 = Ri.indexOf(8), t = (R0kpc - 8) / 0.5; return arr[i0] * (1 - t) + arr[i0 + 1] * t; };

// ---- 本体: 分子の行列(列 = 0.5〜50 kpc の 100 点の速さ)と周りの重み W_o
const rot = (arr, T, half) => { // T = Q(腕つき)か W(角速度)に、源の角速度 Ω_j = v_j/R_j(half 0)か 半渦度(half 1)を掛ける
  const c = new Float64Array(NR); for (let n = 0; n < NR; n++) { if (!half) { c[n] += T[n] / Rn[n]; continue; }
    c[n] += T[n] / (2 * Rn[n]); const h = T[n] / 2;
    if (n === 0) { c[1] += h / dRr; c[0] -= h / dRr; } else if (n === NR - 1) { c[n] += h / dRr; c[n - 1] -= h / dRr; } else { c[n + 1] += h / (2 * dRr); c[n - 1] -= h / (2 * dRr); } }
  return c; };
const out = { fine: FINE, Ri, R0kpc, v0MW, gal: {} };
const ones = Ri.map(() => 1), sig = (x) => +x.toPrecision(9);
function dump(name, sigmaFn, vNfn) { Sigma = sigmaFn; const B = build(); const g = out.gal[name] = { vN: Ri.map(R => Math.sqrt(Math.max(0, vNfn(R)))).map(sig), p: {} };
  for (const p of [1, 2]) for (const ex of [1e-4, 1e-3, 1e-2]) { if (ex !== 1e-4 && name !== "N0.5") continue; const pi = PS.indexOf(p);
    const ar = Ri.map((R, i) => arraysFor(B, i, pi, ex)); const r = {}; r.Wo = ar.map(a => sig(a.W.reduce((s, x) => s + x, 0)));
    const mk = (f) => buildM(ar.map((a, i) => ({ c: f(a, i) })), ones).map(row => Array.from(row, sig));
    r.mov = mk(a => a.A); r.leverO = mk(a => rot(a, a.Q, 0)); r.leverH = mk(a => rot(a, a.Q, 1)); r.angO = mk(a => rot(a, a.W, 0)); r.angH = mk(a => rot(a, a.W, 1));
    // 中心部(R < 3.14 kpc)だけが角速度 1 で回る時の、腕つきの和と角速度の和
    r.cenQ = ar.map(a => { let s = 0; for (let n = 0; n < NR; n++) if (Rn[n] < RdS) s += a.Q[n]; return sig(s); }); r.cenW = ar.map(a => { let s = 0; for (let n = 0; n < NR; n++) if (Rn[n] < RdS) s += a.W[n]; return sig(s); });
    g.p[p + "_" + ex] = r; } }
for (const U of [0.5, 0.3, 0.7]) { const sf = sigNGC(U); dump("N" + U, sf, (R) => { Sigma = sf; return vN2_NGC(R); }); }
dump("MW1", sigMW(1), (R) => mwDisk.v2(R) + vBul2(R));
console.log(JSON.stringify(out)); console.error((Date.now() - t0) / 1000, "s");
