# The three-plaquette Wilson resonance carries genuine signed weight on the cubic clock

December 15, 2026 UTC · Track A C/D1 · base 32b158132127acd1a06add47edb3746a6fb229b8. Same fixed \(L=8\) compact SU(2) regular Gauss stratum, true interacting classical hot Gibbs flow, and correctly normalized original-period time-then-hot reduction as the [cubic strip coefficient](2026-12-15-wilson-hot-third-order-strip.md). Classical rotating pendulum background: [Sussman–Wisdom, Chapter 7](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/9579/sicm_edition_2.zip/chapter007.html) and [DLMF §22.19(ii)](https://dlmf.nist.gov/22.19.ii).

**Theorem.** For any fixed \(0<b_1<b_2<\infty\), the complete signed hot stress source satisfies
\[
 N^{-1}\|E_{[b_1 z^{3/2},b_2 z^{3/2}]}S_{\rm rest}\|_2^2\ \ge c_{b_1,b_2}\,z^{15/2},\qquad N=8^3,
\]
for sufficiently small \(z>0\). This is below the true secondary \(z\) scale and is a lower bound on the *interacting* spectral measure, not the free inverse. In particular the nonzero cubic coefficient cannot be dismissed as an artifact that cancels after including the lower orders of the signed source. Constants depend on the prescribed window and fixed torus. No upper on the rest of the measure is implied.

## 1. Keep every forced cubic coincidence, without treating it as absent

At an aligned positive scalar current use the exact cubic strip character \(k\) and exclude the finitely many generated cubic detuning planes which do not contain the hyperplane \(\lambda_k=0\) in the real divergence-free scalar space. This choice is compatible with all earlier guards because their inequalities and the computed nonzero cubic coefficient hold on a relatively open set. The new two-stage cubic source coefficient also has finite Fourier support. Make the same exclusion for its own modes. A nonzero character whose linear form vanishes identically on the hyperplane is called forced, including the possibility that the form is identically zero throughout scalar divergence-free space.

Every contributing nonzero aligned fundamental face term is the actual oriented cycle up to a sign. In the common-axis cotangent stratum, global axial conjugation kills each first transverse derivative, and the Poisson brackets in the coefficient calculations reduce to diagonal directions. Hence every nonzero aligned term in the third Hamiltonian coefficient, or in the third signed-source coefficient, is a sum of at most three actual signed cycles, with edge \(\ell^1\) norm at most 12. This includes the \(\{V,\chi_2\}\) part of the signed source; its second generator's scalar coefficient likewise comes from two actual cycles. A forced character that is itself a scalar circulation has to be a real multiple of \(k\): pair the putative difference with the full divergence-free space, to which both vectors belong. Since \(k\) has eight unit entries, any integer multiple other than \(0,\pm k\) has norm at least 16; no fractional nonzero multiple has integer coefficients. Thus all *other* forced cubic coefficients vanish at alignment, including forced scalar forms arising from non-circulation characters. This is a statement about their **amplitudes at alignment**, not removal of their actual compact frequencies or a claim that such coincidences do not occur.

Continue to true regular, noncommuting Gauss data as in the cubic coefficient proof and retain \(\lambda_k=0\) as a transverse coordinate. The sum of the moduli of the finitely many additional forced coefficients can be made arbitrarily small in a fixed regular neighborhood (with any fixed character multipliers included). The same holds for the discrepancy of the ratio of the signed and Hamiltonian \(k\) coefficients from the aligned value \(-6\): express this as a small coefficient of \(W_3+6H_3\) at \(k\), requiring no division. Moduli are free-invariant, so these smallness margins hold on the full axial orbits of that neighborhood. The other cubic detunings remain uniformly guarded on the chosen neighborhood. The final compact regular Gibbs chart has positive density; the alignment distance can be chosen small but fixed before sending \(z\to0\).

## 2. Exact dynamics, including the second-order zero harmonic

Use the two earlier canonical transforms, then remove the nonforced nonzero terms of \(H_3\) by a third guarded, time-\(z^3\) transform. With \(D=H_{2,0}\), the exact result on the guard is
\[
 H'''=K+z^2D+z^3(H_{3,0}+h+\bar h+J_*)+O_{C^1}(z^4),\qquad
 \{I_e,D\}=0,
\]
where \(J_*\) is the finite sum of all other forced harmonics (not assumed to commute with \(K\)) and \(h=(H_3)_k\) includes its phase. With \(\epsilon=z^{3/2}\), take slow time \(s=\epsilon t\), \(y=\lambda_k/\epsilon\) and \(\phi=\arg h\). The exact equations satisfy, on bounded slow intervals,
\[
 \phi'=y+O(\sqrt z),\qquad
 y'=4|k|^2 |h(0)|\sin\phi+O_S(\sqrt z)+O(\gamma).
\]
Here \(\gamma\) bounds the unwanted amplitudes including the multiplier from differentiation by the actions. The second-order zero harmonic does affect the phase and transverse variables at \(O(\sqrt z)\); it gives **no** force in the scaled detuning because it commutes with all actions. The remainder in the force costs \(O(z^4/\epsilon^2)=O(z)\). The amplitude's free-invariant \(|h|\) drifts by \(O(\sqrt z\,|s|)\). The same drift estimate on a free-invariant cutoff proves a guard on \(|s|\le 2 R\) with \(R=z^{-1/4}\) for paths from a smaller compact chart, without long-time angle shadowing.

On a fixed interval, compare these two real slow variables by Gronwall with the exact rotating pendulum. The error can be made arbitrarily small, first choosing the alignment distance (and hence \(\gamma\)) small enough for this fixed interval and then \(z\) small enough. The phase varies through the circle under axial transformations since \(k\ne0\). A nontrivial open slice of initial scaled \(y,\phi\) and regular transversals has mass \(\gtrsim \epsilon\) by transverse coarea in the true conjugate Gibbs measure. This argument retains the light modes instead of identifying them with any auxiliary electric cutoff.

## 3. Verified lower-order source debits at the new time scale

Let \(B=S_{\rm rest}-H+\mathrm{const}\). As an exact global observable, \(B=-2zV\) so \(|B|\le C_L z\), and its canonical transform has the same bound wherever defined. On the guard the actual transformed source is
\[
 B'''=-2zV-4z^2(D+J)+z^3 W_3+O(z^4),
 \quad W_3=-3H_3-2\{V,\chi_2\},\quad J=H_2-D.
\]
The third change starts at \(z^4\) in \(B\); gauge-invariant cutoffs are constant on the larger guard. In particular \(D\) cannot merely be declared stationary under all dynamics, nor can the primary tail be bounded by the previous two-primitive estimate without checking its new order.

Choose a smooth compact spectral window test away from zero, with inverse Fourier transform \(g\), and use \(g_R(s)=g(s)\eta(s/R)\) as in the [secondary exact-window theorem](2026-12-15-wilson-hot-secondary-exact-window.md). All fixed weighted derivative norms of \(g_R\) are bounded. The true global tail divided by \(z^3\) is \(O(z^{-2}R^{-M})\) for arbitrary \(M\). On its support \(\mathcal L'''=\mathcal L_0+z^2\{\cdot,D\}+O(z^3)\). For each guarded harmonic \(F\), put \(P_F=F/(\mathrm i\lambda_F)\). Then
\[
 \epsilon\,\tfrac{d}{ds} P_F(\Phi'''(s/\epsilon))=F+z^2\{P_F,D\}+O(z^3).
\]
A single integration against \(g_R\) costs \(O(\epsilon+z^2)\). For the primary \(V\), apply that once more to both \(P_F\) and \(\{P_F,D\}\); each has the same guarded character. **Pay the actual \(z^2\) term before discarding it.** This gives \(O(\epsilon^2+z^2\epsilon+z^4+z^3)=O(z^3)\) before the signed factor \(z\). Thus primary contributions are \(O(z^4)\) in the original source and guarded secondary contributions \(O(z^{7/2})\).

The static secondary \(D\) is killed only after using \(\{D,D\}=0\): its slow-time drift is \(O((z^3/\epsilon)|s|)\) from the cubic term, not \(O(\sqrt z\,|s|)\). Subtract its initial value and use \(\int g=0\) and the weighted \(L^1\) norm of \(g_R\), so \(z^2D\) contributes \(O(z^{7/2})\) plus a negligible cutoff-mass error. The zero harmonic of \(W_3\) costs \(O(\sqrt z)\) before multiplying by \(z^3\) by the simpler free-invariance estimate. A single primitive integrates its guarded harmonics to \(o(1)\) before that same factor. The only remaining signal at order \(z^3\) is the \(k\)-mode with aligned coefficient \(-6h\), plus the small retained-coefficient errors from §1. These estimates integrate the fast error directly and do not presume cancellations in the absolute global tail.

## 4. Exact frequency selection, lower bound and limitations

Choose an aligned rotation whose fundamental frequency in slow units lies strictly in \((b_1,b_2)\). The positive rotation period strictly decreases from infinity to zero as energy rises, and the first harmonic of its cosine is nonzero by the half-period monotone covariance argument in the preceding exact-window theorem (shifting \(\phi\) or the phase of the test if necessary). Use a real even \(\widehat g\) supported in disjoint neighborhoods of its two fundamental frequencies but no other harmonics, inside the desired two-sided window. Then the test's paired pendulum signal is a nonzero number at the chosen initial point. First pick \(S\) to pay the bounded normalized cubic integrand's \(|s|>S\) tails. Next pick alignment accuracy and a regular initial family to preserve a positive fraction of the signal on \([-S,S]\), and finally take \(z\) small enough for the exact drift and preceding fast error bounds. This proves a true filtered magnitude \(\gtrsim z^3\) on a Gibbs slice of mass \(\gtrsim z^{3/2}\). The spectral theorem and symmetry for the real signed source yield the positive window in the theorem. There is no subtraction of mode probabilities from independent volumes, no replacing the Hamiltonian by its free spectrum, and no exchange of the order of these limits.

Maxwell lacks this magnetic nonlinear channel but remains gapless. It does not follow that this hot signal sets the continuum mass gap: logarithmically soft or hidden modes can still carry weight, overlapping nonlinear sectors are not bounded, and no comparison at fixed physical scale or in volume is proved. This is not an inverse-5/2 moment estimate, a relative perimeter bound, or a demonstration of mass generation. Next test a volume-compatible estimate on overlapping lower- and higher-order resonances, including the other forced compact modes and the dependence of the guard constants on the geometry. Do not infer an all-orders normal form by induction on the first three examples.

[Independent scale and oriented-cycle fixture](verify-wilson-hot-cubic-signed-window-2026-12-15.mjs): exact half-power error bookkeeping, 512 oriented integer checks and 12 tail-budget checks. The full compact support and dynamics proof is analytic. No external referee or originality claim.
