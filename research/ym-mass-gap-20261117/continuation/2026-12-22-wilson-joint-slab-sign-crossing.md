# Joint rare plaquette crossings in a whole Wilson time slab

December 22 UTC · Track A1/A3/C · original Gauss Gibbs loop, fixed spatial regulator and ordered continuous Hamiltonian time. This bounds the full-time occurrence of specified exceptional magnetic fields, not only simultaneous fixed-time observations. No projection of the ambient dynamics, no assumption of independently small noises, and no claim of decay for the ordinary stress signal.

## 1. Multiple clocks at the original period
Use \(H=-a\Delta+\sum_p \kappa(1-c_p)\), \(a=(2\kappa)^{-1}\), \(c_p=\operatorname{tr}U_p/2\), on the reflection boxes and original period \(B\ge 2+b\log(2+\kappa)\) in the [natural-energy exponential estimate](2026-12-20-wilson-natural-energy-magnetic-chessboard.md). The genuine compact path is continuous (also with the Gauss trace gluing), and the gauge-invariant \(c_p\) is cyclic. Equally, use the vacuum-first limit at each finite spatial volume.

Let \(I_p=[s_p,t_p]\subset[0,B]\) be one deterministic interval per selected distinct plaquette, and let \(\lambda_p\in\mathbb R\). Partition \([0,B]\) at all endpoints; on each elementary interval \(J\) of length \(\ell_J\) put \(f_J=\sum_{p:I_p\supset J}\lambda_p c_p\). Multiplication operators commute at a common endpoint. Thus the path tilt is exactly the ordered product of \(C_J=e^{-f_J}e^{-\ell_J H}e^{f_J}\) under the original trace (or the reversed convention for the cyclic product); telescoping gives \(\sum_p\lambda_p(c_p(t_p)-c_p(s_p))\). A sign convention change is harmless because the following estimate permits all signs. On each link at most four \(c_p\) differentiate and \(|\nabla_e c_p|\le1\); each face uses four links. The pointwise estimate
\[
 \sup|\nabla f_J|^2\le16\sum_{p:I_p\supset J}\lambda_p^2
\]
holds even with spatial overlaps and arbitrarily chosen signs. Apply the [one-interval antisymmetric-power estimate](2026-12-21-wilson-fixed-time-magnetic-increment.md) to each factor. Its Schatten exponent is \(B/\ell_J\); the trace Hölder product of the \(Z_B^{\ell_J/B}\) factors is exactly \(Z_B\), including unmarked intervals. It follows that
\[
 \mathbb E_B e^{\sum_p\lambda_p(c_p(t_p)-c_p(s_p))}
 \le e^{16a\sum_p\lambda_p^2 |I_p|}. \tag{1}
\]
Zero-length increments may be dropped. This is a joint deterministic multi-clock estimate on one original thermal trace, not repeated conditional transition estimates or a product of marginal probabilities. It bypasses any assumed pointwise gradient bound on the vacuum logarithm. For the single-state limit, take \(B\to\infty\) with the intervals fixed and use bounded cylinder expectations; the path continuity and stationarity hold for the positive ground-state transform. The finite-box two-time proof uses the ordinary [Davies heat-kernel conjugation](https://www.cambridge.org/core/books/heat-kernels-and-spectral-theory/39DC7EE2A5DCCE9DEF581D2F52A73E1F), not a new generic maximal inequality. The useful added input is the uniform squared-source overlap cost in the original time-ordered trace.

## 2. A joint continuum-time exceptional-field bound
Let \(E_p=\{\min_{0\le t\le 1} c_p(t)\le 1/2\}\); this guard includes every path with a sign reversal, without identifying absence of a reversal with harmless ordinary fluctuations. For any finite set \(S\) of distinct faces,
\[
 \mathbb P_B\Big(\bigcap_{p\in S} E_p\Big)\le (C_b e^{-d_b\kappa})^{|S|},\qquad d_b>0. \tag{2}
\]
Proof: if \(E_p\) occurs then either \(c_p(0)\le3/4\) or \(\sup_t|c_p(t)-c_p(0)|\ge1/4\). Partition \(S\) over these two alternatives, counting all choices. For a specified initial-bad subfamily \(A\), the original [joint natural-energy estimate](2026-12-20-wilson-natural-energy-magnetic-chessboard.md) gives
\(\mathbb P(c_p(0)\le3/4\ {\rm for\ all}\ p\in A)\le (K_b e^{-s\kappa/4})^{|A|}\).
This uses the genuine joint exponential bound, including adjacent plaquettes, not a product of estimated single probabilities.

For each remaining \(p\), if the time variation exceeds or equals \(1/4\), there is at least one dyadic parent-child step at level \(n\ge1\) with \(|\Delta c_p|\ge\theta_n=2^{-\lceil n/4\rceil}/32\). Apply the floor approximations of \(t\in[0,1)\), starting at zero, and then continuity also at \(t=1\); \(\sum_{n\ge1}\theta_n=1/8\). Candidate nonzero step intervals have length \(2^{-n}\), with at most \(2^n\) choices. For a choice of one actual witness step and its sign for every remaining face in \(F=S\setminus A\), use (1) and optimize each nonnegative coefficient in Markov's inequality. The joint bound is
\(\exp[-\sum_{p\in F}\theta_{n_p}^2/(64a\,2^{-n_p})]\le\exp[-c\kappa\sum_{p\in F}2^{n_p/2}]\).
The geometric witness counts can be summed independently *after this joint estimate*: for \(\kappa\ge1\),
\[
 \sum_{n\ge1}2^{n+1}e^{-c\kappa 2^{n/2}}\le C e^{-d\kappa}.
\]
Use Cauchy–Schwarz on the **events** for the initial and variation alternatives rather than asserting their independence. Summing \(2^{|S|}\) partitions now yields (2) with fixed constants. The same derivation holds in the continuous vacuum law. For a slab of any fixed bounded duration the mesh lengths can be rescaled, changing the constants explicitly; the elementary bound then has a crossing exponent proportional to \(\kappa/T\) for duration \(T\), and does not justify uniformity when \(T\) grows in lattice units. Standard drift-canceling maximal methods for reversible diffusions go back to [Lyons–Zheng](https://www.numdam.org/item/AST_1988__157-158__249_0.pdf); (1) keeps the original thermal loop and does not replace its conditional drift by a vacuum diffusion.

## 3. What this removes and what it cannot remove
Connect spatial faces that share a link, with degree bounded by a fixed \(D\). The number of connected sets of size \(m\) containing a given face is at most \(\max(1,D)^{2m-2}\): assign one deterministic rooted spanning tree and traverse it in \(2m-2\) steps; the walk identifies its vertex set. If the root lies in a component of exceptional faces of size at least \(m\), it lies in such a set of exactly \(m\). Thus (2) gives a geometric component tail in the *true* period for all sufficiently large \(\kappa\). It bounds arbitrary connected witnesses of bad fields observed at possibly different instants in the same slab. In particular the [center-blind readout](2026-12-22-wilson-center-blind-rest-fsum.md) agrees with the native magnetic source term at every instant on each nonexceptional face; there is no need to presume an entire spatial volume is clean, and this does not authorize replacing the Hamiltonian.

The result controls rare paths, not their full physically normalized infrared influence at arbitrary depth or ordinary center-even covariance. It is not joint control of components built from crossings in different slabs, nor summability after a refinement that makes the relevant physical interval long in these lattice units without a further budget. Maxwell and log-soft comparators can have ordinary contributions even with no such rare crossings. The observable-specific null normalization, complete inverse fifth, common physical threshold and continuum construction remain open. Do not use another rare-component count as an ordinary-field bound. The next decisive issue is the unchanged even response or a source-calibrated physical-scale coupling of slabs.

[Exact internal arithmetic](verify-wilson-joint-slab-sign-crossing-2026-12-22.mjs) checks composition of multi-clock costs and dyadic witness budgets. No external refereeing.
