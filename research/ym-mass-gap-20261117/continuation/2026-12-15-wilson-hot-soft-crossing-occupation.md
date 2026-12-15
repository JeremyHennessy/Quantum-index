# Occupation of mixed Wilson resonances pays a square-root improvement in the first-hit bound

December 15, 2026 UTC · Track A C/D1 · parent ab79acf80c59473f8e014f04735d57901e3e31d9. Actual ordered hot compact SU(2) Hamiltonian Gibbs flow on \(4\mid L,\ L\ge8\). One prescribed three-plaquette strip and one of its signed outline frequencies. No independence of successive visits. First core-guard failure still stops the estimate; this is not a physical spectral bound.

**Theorem.** Use only the exact first stage \(\Phi_{\chi_1}^{z}\) of the [core-only construction](2026-12-15-wilson-hot-core-only-guard.md), and let \(A\) denote the signed cubic bare detuning in its pulled-back coordinates. Let \(G_1\) require fixed positive first-frequency margins on the core faces and fixed compact, nonzero link-length windows on the core and its one-neighbor collar. It has **no** exterior-primary or secondary-frequency restrictions. Starting in \(G_1\), let \(\tau_1\) be its first exit and include the limiting point if necessary. For \(0<g\le1/4\), \(0<\epsilon\le c\), set \(w=\epsilon+C_*z^2/g\), with the fixed \(C_*\) large enough for the correction below. If \(w\le c'\), then
\[
 \mathbb P_{\pi_z}\{X_0\in G_1,\ \inf_{0\le t\le T\wedge \tau_1}|A(X_t)|\le\epsilon\}
 \le \min\{1,C[w+T(z^2g+z^3/g)]\}.
\]
Here and below \(X_t\) is the flow in the first pulled-back coordinates, and \(\pi_z\) in the probability notation is the original law carried to them as stated below. Constants do not grow with the volume. On the cubic clock \(\epsilon\asymp z^{3/2}\), \(T\asymp z^{-3/2}\), take \(g=\sqrt z\) for sufficiently small \(z\). This gives \(O(z)\), compared with the elementary first-only Lipschitz grid's \(O(z^{1/2})\). It allows arbitrary secondary crossings before \(\tau_1\). It is **weaker** than the \(O(z^{3/2})\) bound obtained when the complete second-order guard persists, and it does not give that scale on the cubic horizon without that guard.

## 1. Soft division of the marked observable, not a moving chart

Let \(H_1=H_z\circ\Phi_{\chi_1}^{z}\). The exact first-stage expansion on \(G_1\) gives
\[
 \{A,H_1\}=z^2\{A,B_2\}+O(z^3).
\]
The order-one remainder outside the core has no marked edge; the bound on the derivative of the order-three term is the local Lie remainder from the previous argument. Globally \(H_1-K\) has componentwise derivatives \(O(z)\) in product cotangent frames: one integrates the first bracket of \(K\) with the bounded local generator and the bracket of \(V\), and uses the column flow bound. This bound is per coordinate, not on the sum of all gradients. For one strip, every function below depends on only a bounded neighborhood.

Write \(f_\nu\) for the axial character components of \(\{A,B_2\}\), indexed by a finite list of pair motifs (include repeats and shared-link cancellations); keep every component with its full coefficient. An identically zero Fourier weight or a weight orthogonal to the signed outline does not contribute, since \(\{A,\cdot\}\) is the corresponding axial rotation. All surviving \(d_\nu=\nu\cdot I\) are genuine lower-order detunings of the [mixed-coincidence theorem](2026-12-15-wilson-hot-mixed-guard-crossings.md). Use an even smooth cutoff \(\rho\) zero on \([-1,1]\) and one off \((-2,2)\). Construct \(u_\nu\) by the free homological equation
\[
 \{u_\nu,K\}=-\rho(d_\nu/g)f_\nu
\]
on the guard, extending smoothly using a fixed invariant length cutoff equal to one on a neighborhood of the retained pair window. This uses division only off \(|d_\nu|\le g\); the extension outside the window vanishes before any axial action becomes nonsmooth. Radial cutoffs commute with \(K\). The support includes the pair and no remote variable. Pair derivatives of coefficients on the extended window are bounded; direct differentiation of the cutoff and denominator gives
\[
 |u_\nu|\le \frac C{g+|d_\nu|},\qquad
 |\nabla u_\nu|\le \frac C{(g+|d_\nu|)^2}
\]
on \(G_1\), since all its pertinent lengths are bounded. A uniform bound \(C/g\) is also valid on the support. Take conjugate pairs to form the real scalar
\(\Lambda=A+z^2\sum_\nu u_\nu\).
This modifies a single marked observable, not the Hamiltonian or probability measure. Its exact derivative obeys
\[
 |\{\Lambda,H_1\}|\le
 C z^3+C\sum_\nu\left[z^2\mathbf1_{\{|d_\nu|\le2g\}}
             +z^3(g+|d_\nu|)^{-2}\right].
\]
The latter term is the bracket with \(H_1-K\), not a uniformly small surrogate for a resonant interaction. All estimates hold in the same first chart through a stopped approach to the first boundary. Interactions on both sides of each pair remain present.

## 2. True Gibbs occupation and ramp flux

The stationary law \(\mu=(\Phi_{\chi_1}^{-z})_*\pi_z\) on the first chart has density \(e^{O(z)}\) relative to the original Gibbs law, by the one-generator version of the exact Liouville transport. Thus the proved bare probabilities give \(\mu(|A|\le a)\le C a\) and \(\mu(|A|\le a,|d_\nu|\le b)\le C a b\) simultaneously for a given genuine pair and \(0<a,b\le1\). No mixed estimate between arbitrary different charts is invoked. If \(|\Lambda|\le2w\), then \(|A|\le3w\). Fixed-time expectation of the first residual restricted to this band is at most \(C w z^2g\). For the second, split \(|d_\nu|\le g\), dyadic annuli to 1, and the remainder. The inner band contributes \(Cw/g\); an annulus at radius \(2^j g\le1\) contributes \(Cw2^{-j}/g\), with a last truncated annulus controlled by the same bound up to a fixed factor. The region \(|d_\nu|>1\) costs \(O(w)\). This proves the truncated flux bound
\[
 \mathbb E_\mu[ \mathbf1_{G_1,\,w\le|\Lambda|\le2w}\,|\{\Lambda,H_1\}|]
       \le C w(z^2g+z^3/g).
\]

If the target is hit, \(|\Lambda|\le w\) at that time. Initially, \(\mathbb P(|\Lambda|\le2w)\le Cw\) by the original mark width. Otherwise the capped Lipschitz ramp, zero for \(|\Lambda|\ge2w\) and equal to \(w\) for \(|\Lambda|\le w\), must change by \(w\) by the first hit. Its variation is bounded by the time integral of \(|\dot\Lambda|\) in the intermediate band while inside the guard. Divide by \(w\), enlarge the integral to \([0,T]\) with the guard indicator, and use stationarity and the last bound. The stopped process is **not** assumed stationary. This is a bounded ramp debit, not an upper on the number of exact level touches; it needs no Rice density, transversality or independence of recrossings. For context compare the different hypotheses and crossing count in [Borovkov–Last's Rice formula](https://doi.org/10.1239/jap/1339878791). A grazing trajectory cannot evade the ramp debit. A prior fail of the length or core-primary guard is deliberately outside the theorem.

## Interpretation and stop line

The estimate treats all secondary guard crossings as occupation time plus compensated flux, not as certain failures. The balance \(z^2g=z^3/g\) explains the achieved exponent. Taking \(g\) much smaller makes the derivative term worse and the scalar displacement wider than the cubic width. Simply regridding, moving the cutoff, or calling the absolute debit a relative source estimate cannot reach \(O(z^{3/2})\) here. There is no bound for the complete normalized stress, true near-zero quantum differences, correlated exterior means, bad starts, or continued motion after the first core-guard exit. This hot ordered bound does not rule out transverse Maxwell, logarithmically soft spectra, perimeter attenuation, rare relative amplification, or hidden neutral weight. It improves a local dynamical estimate, not the inverse-5/2 moment or common gap. A genuine signed source cancellation or change to the calibrated original-period quantum mechanism is now the next decisive test, rather than optimizing this absolute-flux inequality.

[Exact companion checks](verify-wilson-hot-soft-crossing-occupation-2026-12-15.mjs): 12880 dyadic annulus checks, 160 exact scale identities and 4913 finite ramp variation checks. These are checks of the debit algebra, not a replacement for the compact Gibbs and homological arguments or external review.
