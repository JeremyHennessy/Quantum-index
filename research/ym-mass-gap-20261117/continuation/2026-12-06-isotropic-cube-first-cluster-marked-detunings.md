# Repeated frequencies: a positive compact cube thermal packet and a balanced-source cancellation

December 6, 2026 UTC · Track A C/D1 · base 1d1b421b0d110118d1c8905f441312648efb15c8. The [two-square calculation](2026-12-06-isotropic-two-square-soft-cluster-parity.md) used one spatial mode per frequency for scalar local compression. Here the **actual fully isotropic compact unit cube**, with three repeated soft spatial modes, falsifies that estimate for an unbalanced face mark. A single true thermally scaled face has a strictly positive limiting original-period packet at a genuine positive Bohr separation of order \(\beta^{-1}\). The linear criterion for the vanishing of that packet is explicit. An axis-balanced mark also has \(O(\beta^{-2})\) total positive Bohr weight within the first cluster, and a corner-scalar mark excludes one transition exactly. None of these are estimates for the complete physically normalized stress trace.

## 1. Actual compact level splitting (established input)

Use the standard [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) on the open spatial cube with all its plaquettes and temporal links at coupling \(\beta\). Let \(A_\beta\) be the vacuum-normalized transfer and \(q=r_4^2=(3-2\sqrt2)^2\) its limiting first singlet ratio. The [complete compact splitting certificate](2026-12-03-open-cube-certified-nonlinear-neutral-splitting.md) includes quartic, Haar, cubic feedback and vacuum normalization. Its three limiting first-cluster representations are trace \(T\) (one-dimensional), diagonal traceless \(D\) (two-dimensional), and off-diagonal \(O\) (three-dimensional); their exact compact eigenratios are
\[
 \lambda_\alpha=q+\beta^{-1}c_\alpha+o(\beta^{-1}).
\]
The certified \(c_T>c_D>c_O\) give the positive transition from the lower-energy trace state to either D state at lattice frequency
\[
 \omega_\beta = \log(\lambda_T/\lambda_D)
 =\kappa\beta^{-1}+o(\beta^{-1}),\qquad
 \kappa=(c_T-c_D)/q,\quad 0.70<\kappa<0.71.
\]
The finite-coupling D multiplicity is exactly two for all sufficiently large \(\beta\): the transported proper cube rotation representation on that spectral projection is equivalent to the limiting irreducible, by continuity of the finite character values. Schur's lemma applies to the actual transfer. No oscillator number is identified directly with a nonlinear physical Hamiltonian energy.

## 2. The local compact face projection is not scalar

Write \(F_\beta=\sum_p u_p\beta(1-\Re U_p)\) for fixed real coefficients on the six faces. Let \(w_i\) be the sum of coefficients on the two opposite faces normal to axis \(i\), for \(i=1,2,3\), and \(\bar w=(w_1+w_2+w_3)/3\).

Use outward face orientation. The Gaussian face curl covariance is \(4I-\mathrm{Adj}(\text{octahedron})\), where adjacent faces have opposite induced orientation along the shared edge. The \(\zeta=4\) soft coordinates are the three unit differences of opposite faces. Thus in whitened mode coordinates the soft part of a face row \(l\) is \(\pm \sqrt4/\sqrt2=\pm\sqrt2\) on its corresponding mode and zero on the others. Consequently the face mark \(|l\cdot X|^2/2\) has soft term \(|X_i|^2\). High-mode squares compress to a constant because the high modes remain in their Gaussian vacuum within the first cluster; mixed soft/high terms change high occupations.

For a whitened soft Gaussian color coordinate \(X\), the ground-state variance is \(v=1/\sqrt{4(4+4)}=1/\sqrt{32}\). In the degree-preserving projection, \(|X_i|^2\) is \(v(2N_i+3)\) by the creation/annihilation identity across the three colors. In an orthonormal diagonal-square singlet basis \(e_1,e_2,e_3\), the three occupations are 2 in the named mode and zero in the others. Therefore the limiting face block on their span, modulo a common scalar, is \(4v\,\mathrm{diag}(w_1,w_2,w_3)\). The off-diagonal singlet in modes \(i,j\) instead has one quantum in each, so on it the nonconstant value is \(2v(w_i+w_j)\); the limiting operator has no cross terms between those occupation sectors.

Since \(T=(e_1+e_2+e_3)/\sqrt3\), and \(D\) is the orthogonal complement in their span, the true marked block has the limit
\[
 \lim_{\beta\to\infty}\|P_D(\beta) F_\beta P_T(\beta)\|_{\rm HS}^2
 = (16v^2/3)\sum_i(w_i-\bar w)^2
 = \tfrac16\sum_i(w_i-\bar w)^2 .
\]
For a single face this is \(1/9\). Justification of the limit: the chart expansion of the marked product \(F_\beta A_\beta\) converges in HS norm, by the log-cutoff argument of the [full compact expansion](2026-12-03-actual-wilson-first-nonabelian-neutral-correction.md) with the fixed polynomial weights of the face. Divide the product with the exact compact incoming eigenvalue \(\lambda_T\to q>0\). Both spectral projections converge by the certified separated symmetry components of the second-order matrix. No positive eigenvector approximation is inferred from a magnetic density alone.

## 3. The unchanged period and the resolution tradeoff

At integer period \(N\ge2\) the single orientation \(T\to D\) of the actual positive balanced packet is exactly
\[
 W_{\beta,N}=
 \frac{(\lambda_T\lambda_D)^{N/2}}{\mathrm{Tr}\,A_\beta^N}
 \|P_D(\beta) F_\beta P_T(\beta)\|_{\rm HS}^2.
\]
This does not count the reverse ordered difference or unrelated same-frequency pairs. For fixed \(N\), HS convergence implies convergence of the traces of the \(N\)-th powers: factor the two-product difference into an HS error and an HS-bounded factor, then use operator norm for further powers. Thus \(W_{\beta,N}\to q^N\sum_i(w_i-\bar w)^2/[6\,\mathrm{Tr}(A_\infty^N)]\). This is strictly positive for unbalanced weights at the original fixed period. It sits below the earlier two-square frequency width \(c\beta^{-6/100}\), so a geometry-independent extension of that vanishing local-source bound is false even on the next simple repeated-frequency example. More sharply, for a single face at fixed \(N\) the inverse \(p\)-th **lattice Bohr** moment contribution \(W_{\beta,N}/\omega_\beta^p\) grows as a positive constant times \(\beta^p\), for every fixed \(p>0\).

On a refining fixed-graph clock this is not an accessible physical low-energy state: its common eigenratio tends to \(q<1\). For any periods \(N\to\infty\), the denominator is \(1+o(1)\), because vacuum is simple, the first excited ratio is uniformly bounded by a constant less than one, and \(\mathrm{Tr}(A_\beta^2)\) is bounded. At \(N/\beta\to\tau\in[0,\infty)\), divide by \(q^N\); the packet then has limit \(\exp(\tau(c_T+c_D)/(2q))\sum_i(w_i-\bar w)^2/6\). In particular periods of order \(\beta\) capable of resolving the split carry exponentially small absolute weight. The fixed-period inverse-moment growth cannot be identified with the original target \(\int s^{-5/2}\sigma(ds)\), whose physical limit and source normalization are different.

## 4. Axis balancing pays the first cluster, not the whole spectrum

If \(w_1=w_2=w_3\), both the diagonal and off-diagonal occupations have the same total number contribution. Then the leading first-cluster block is scalar on all six original levels of the cluster. There is a further order gain by inversion parity. Put \(t=\beta^{-1/2}\); in the rooted log embedding let \(J\) invert all logs. The established expansion for \(A_t\) has \(A_0\) even, \(A_1\) odd. The marked product \(B_t=F_t A_t\) has the same even/odd first coefficients. To see the norm remainder, keep its second coefficient as well: in the physical chart the face has exact expansion \(L_2+tL_3+t^2L_4+O(t^3\mathrm{poly}(R))\) on the logarithmic caps, and the weighted kernel comparison expands there through degree two, with uniform Gaussian polynomial envelopes and tails \(o(t^2)\). Each coefficient is HS-bounded, including the second coefficient. Thus \(B_t=B_0+tB_1+O(t^2)\) in norm, without a \(t^2\log\) loss; normalization by the positive vacuum has no odd scalar derivative. No unbounded norm on the whole multiplication operator is used.

Let \(P_t\) denote the whole isolated cluster and \(P=P_0\). Resolvent expansion gives \(P_t=P+tP_1+O(t^2)\), with \(P_1\) odd and \(PP_1P=0\). On the even space \(P\), the canonical isometry \(U_t=P_tP(PP_tP)^{-1/2}\) is \(I_P+tP_1P+O(t^2)\). Because both first coefficients and the first isometry correction are odd, \(U_t^*B_tU_t=dI_P+O(t^2)\). For any compact eigenbasis inside the cluster, the scalar part cannot produce positive detuning weight. Division by column eigenvalues bounded below by \(q/2\) gives \(O(t^2)=O(\beta^{-1})\) amplitudes, hence total selected weight \(O(\beta^{-2})\) at any \(N\ge2\) (fixed cluster dimension, balanced factors at most one). This absolute bound is for the cluster, not for every positive transition outside it.

Two exact symmetry checks complement the estimate. Uniform weighting of all six faces is invariant under the entire proper cube rotation group; it has exactly zero matrix elements between distinct irreducible first-cluster sectors at every sufficiently large \(\beta\). The sum of the three faces incident to **one vertex** is a different, localized axis-balanced mark. It commutes with the exact order-three spatial rotation about that vertex's body diagonal. This fixes the trace sector but has no invariant vector in diagonal-traceless D (a cyclic permutation has no fixed vector in the sum-zero plane), so the localized \(T\to D\) packet is also identically zero. The C3 test does not exclude \(T\to O\), for which the restricted representation may have a fixed vector. A general balanced mark, including an opposite-face difference, need not have either exact symmetry.

## 5. Decision

The repeated-frequency obstruction is now an actual compact marked transition, not just a non-scalar Gaussian number operator. Its existence uses the interacting split absent in the exactly degenerate Gaussian limit; the balance and rotation rules alone also hold in Gaussian comparators and cannot show mass generation. The role of common excitation weight is explicit. We have neither controlled correlated exterior means at physical separation nor classified the fully signed space-time stress insertion. The next test is whether its actual temporal-plus-spatial coefficients inherit a usable axis or source balancing condition in larger geometry, or whether genuine repeated-frequency mixing bypasses it. Do not extrapolate the fixed-graph clock or remove the odd/even sectors of the original source.

Internal referee checked face-row normalization, transition orientation, original-period trace convergence, and the parity and C3 cancellations; not peer review. [Exact fixture](verify-isotropic-cube-first-cluster-marked-detunings.mjs) ran 13,732 checks, using the existing outward splitting enclosure, not a new heavy evaluation of its coefficients. Frozen manuscript and production are untouched.
