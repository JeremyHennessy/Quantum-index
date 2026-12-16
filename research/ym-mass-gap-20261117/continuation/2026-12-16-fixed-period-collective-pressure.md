# Fixed-period collective countertest to homogeneous pressure transfer

December 16 UTC · Track A D1/C · base 4187fc2157cce0adbc2770c8479d4a94d96fe09e. **Negative control, not an SU(2) lower bound.**

**Result.** At one fixed thermal period \(B=8\), a translation-invariant finite-range spin Hamiltonian admits the same opposite-positive-coefficient pressure construction as the textured Wilson estimate. Its averaging bound is uniform in volume. Yet its unmodulated, normalized staggered source has **zero exact stationary block**, an inverse-first positive response at least \(cV\) entirely from the window \(0<\omega\le V^{-1}\) for the stated lower bound, and a plateau-subtracted Euclidean two-time difference \(O(V^{-3})\). All four statements hold in the same sequence, with a shrinking transverse coefficient chosen as specified below. Thus a fixed thermal period, exact subtraction of static pairs, a uniformly bounded modulation average, and even a small absolute two-time difference do not together pay a uniform pointwise inverse-first budget. This closes the fixed-period collective loophole in the previous independent-cell pressure countertest, which took \(B\to\infty\).

## 1. Finite-range model, positive coefficients and exact stationary exclusion

On an even periodic cubic \(L^3=V\) torus (\(L\ge4\)) let \(f_x=(-1)^{x_1}\), \(Z_x,X_x\) be Pauli matrices, and
\[
Q_x=5I-\sum_{j=1}^3 f_x f_{x+e_j}Z_x Z_{x+e_j}-h X_x,\qquad
P_x=(Q_x+Z_x)/2,\quad D_x=(Q_x-Z_x)/2.
\]
For \(0<h<1\), both \(P_x,D_x\) are positive since \(Q_x\ge(2-h)I\). Each is finite range and uniformly norm bounded. Use \(H(u)=\sum_x(e^{u f_x}P_x+e^{-u f_x}D_x)\). Exactly,
\[
H(u)=\cosh(u)H_0+\sinh(u)\sqrt V\,S,\qquad
H_0=\sum_x Q_x,\qquad S=V^{-1/2}\sum_x f_x Z_x.
\]
The coefficients \(f_xf_{x+e_j}\) are translation invariant. Translation by one step flips \(S\) but not \(H_0\), so the pressure is even. The entire transfer \(e^{-aH(u)}\) is positive definite for every \(a>0\). It is also entrywise positive in the \(Z\) basis at positive \(h\), because the negative spin-flip terms connect the finite configuration graph. All original positive Gibbs weights are retained.

Let \(U=\prod_x X_x\). Then \([U,H_0]=0\) and \(USU=-S\). For each fixed \(V\), the two parity blocks of \(H_0\) have disjoint spectra outside finitely many \(h\): their characteristic polynomials have a resultant polynomial in \(h\), which is not identically zero. Indeed the large-positive-\(h\) unperturbed \(X\)-term levels in opposite parity sectors differ by at least \(2h\), since the number of negative \(X\) eigenvalues has opposite parity. The remaining operator after subtracting \(5VI\) has norm at most \(3V\), so \(h>3V\) witnesses disjointness for this polynomial argument only. Now choose any \(0<h_V<V^{-2}\) outside those finitely many roots. Degeneracies within a parity block are allowed; all exact stationary matrix elements of \(S\) still vanish by parity. This does not assume or assert a uniform vacuum gap.

## 2. Extensive positive susceptibility in a shrinking strict-positive window

At \(h=0\), flipping the \(Z\) signs on odd first-coordinate sites gives the ordinary nearest-neighbor ferromagnet, and \(S\) becomes the normalized total magnetization. Apply [Fröhlich–Simon–Spencer, finite-volume Eq. (2.3)](https://math.caltech.edu/SimonPapers/65.pdf): for nonzero Fourier modes, the normalized variance is at most \(1/(B\lambda_k)\), where \(\lambda_k=4\sum_j\sin^2(k_j/2)\). To make the uniformity explicit, represent modes by signed integers with \(|n_j|\le L/2\). Then \(\lambda_k\ge16\|n\|_\infty^2/L^2\), and the \(m\)-th shell has at most \(24m^2+2\) modes. Thus \(V^{-1}\sum_{k\ne0}\lambda_k^{-1}\le26/32\). The exact Parseval sum rule with on-site variance one gives \(\langle S^2\rangle_{h=0}/V\ge1-26/(32B)\). There is no appeal to a pure state or a zero-temperature ensemble.

The Gibbs perturbation satisfies \(|\partial_h\langle O\rangle_h|\le 2B V\|O\|\) for fixed \(O\): differentiate both numerator and normalization, and bound each Duhamel integrand by Schatten Hölder against the two powers of the exact density matrix. With \(O=S^2\) this costs at most \(2B V^2 h_V\) in \(\langle S^2\rangle\). Hence \(\langle S^2\rangle_{h_V}\ge V/2\) for all sufficiently large \(V\). The mean is exactly zero.

With Gibbs probabilities \(p_i=e^{-B E_i}/Z\) of \(H_0\), introduce the positive *paired* mass \(w(d\omega)=\sum_{E_j>E_i}(p_i+p_j)|S_{ji}|^2\delta_{E_j-E_i}(d\omega)\). The stationary exclusion gives \(\int w=\langle S^2\rangle\). Also
\[
\int\omega^2 w(d\omega)=\langle[H_0,S]^\dagger[H_0,S]\rangle
\le 4h_V^2 V.
\]
Here all diagonal bond terms commute with \(S\); the triangle inequality for \([X_x,Z_x]\) yields the norm bound. For \(\epsilon=V^{-1}\), the tail \(w((\epsilon,\infty))\le4/V\). In the remaining positive window the commutator mass is exactly \(\mu(d\omega)=\tanh(B\omega/2)w(d\omega)\), and \(\tanh(B\omega/2)/\omega\ge B/4\) when \(B\omega\le1\). Therefore
\[
\int_{(0,V^{-1}]} \omega^{-1}\mu(d\omega)
\ge (B/4)(V/2-4/V).
\]
In contrast, for the Euclidean \(C_s=\mathrm{Tr}(\rho e^{sH_0}S e^{-sH_0}S)\),
\[
0\le C_s-C_{B/2}
\le (B/2-s)^2\int \omega^2 w(d\omega)\le B^2 V^{-3},
\qquad 0\le s\le B/2 .
\]
The kernel bound uses \(\exp(-s\omega)[1-\exp(-(B/2-s)\omega)]^2\le (B/2-s)^2\omega^2\) with the lower-endpoint weight \(p_i\le p_i+p_j\). This is the same type of two-time difference as in the signed Wilson check, for this distinct observable, not a substitution for its physical source.

## 3. The textured pressure average still passes

On a fixed bounded modulation interval all norms of \(H'(u)\) and \(H''(u)\), divided by \(V\), are uniformly bounded by the local stencil norm. The original-period pressure identity is precisely that in the [actual textured Wilson note](2026-12-16-wilson-textured-pressure.md), with \(H'(u)/\sqrt V\), complete commutator response and the nonnegative stationary block. Integration gives \(\int du\int\omega^{-1}\mu_u(d\omega)\le C_{u_0}\), even while the actual homogeneous value diverges at the same fixed period. In the two-time test a small absolute upper can coexist with macroscopic inverse response concentrated at a much smaller frequency; this does not contradict a **frequency-matched** upper on every required shell.

## Scope and pivot

This is a local interacting, translation-invariant countermodel at a named nonzero *cell* momentum, not the exact SU(2) Gauss law, a physical timelike sector, or a continuum result. The classical order calculation and the finite quantum spectral exclusion are logically separate; the tiny \(h_V\) transports order but makes the transitions truly nonstationary. It illustrates a surviving coherent contribution, not a claim that this Ising order exists in Wilson theory. Maxwell/log-soft and hidden-state controls still stand. The estimate does not pay the inverse-5/2 moment, nor imply anything about a dense physical threshold. Do not try a third homogeneous extraction using only pressure or absolute clock precision. Return to the actual undeformed law and charge the retained neutral covariance at the frequency scale, e.g. an interacting bound on the positive bridge response relative to both exact source insertions before normalization. The [53,492-check fixture](verify-fixed-period-collective-pressure-2026-12-16.mjs) verifies finite spin-flip/translation identities, opposite-parity \(X\)-level separation, and thermal multiplier constants. The volume argument is analytic, not a fitted eigensystem.
