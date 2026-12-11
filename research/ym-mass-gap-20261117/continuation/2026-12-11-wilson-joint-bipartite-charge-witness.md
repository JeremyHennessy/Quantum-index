# The two Wilson vertex-color paths must carry one common charge witness

December 11, 2026 UTC · Track A C/D1 · actual finite isotropic compact SU(2) Wilson replicas · base f8765d485d4682a40d33d581363eff6d7aabc0e4.

**Result.** The previous single-color paths can both connect the literal source supports while the complete conditional source pairing is exactly zero. Keeping their joint incidence, rather than two unrelated paths, gives a normalized upper bound on the **original** two-source covariance, always no worse than either individual positive projected connection probability. The new factor has a positive minimal-witness expansion with a \(\tanh |J_i|\) price per necessary row. This strengthens the retained-law estimate, but does not prove the requisite annealed weak-coupling bound at fixed physical separation.

## 1. One common source charge in the actual two replicas

Use the [original unordered-pair Wilson expansion and signed opening law](2026-12-10-wilson-wired-replica-bridge.md) and the [even periodic bipartite geometry](2026-12-10-wilson-replica-bipartite-incidence.md), with nonaliasing plaquette boundaries. Let \(H\) be all unordered link pairs, \(r_i\) the original binary two- or four-link row and \(J_i(H)\) its actual signed compact Wilson coefficient. Keep the original source functions \(F,G\) on vertex-disjoint regions \(S,T\), their prescribed original normalization, and their replica differences. Each Walsh mode of \(\Delta F=F(U)-F(V)\) is supported on its own links and contains an odd number of links, since flipping all those swaps exchanges the sources in the two independent copies. The same holds for \(\Delta G\). No pointwise positivity of that signed product is assumed.

Use the **joint** linear incidence \(d=(d_0,d_1)\) of actual endpoint sites on the two colors. A four-link boundary has zero image; a two-link row has either one color diagonal or both, and the same opening contributes to both whenever it has a double image. Each source Walsh mode is odd on its two support-color sets after projection: every retained link has exactly one endpoint of each color. Let \(\mathcal T\) be the binary vertex charges supported in \(S\cup T\) with odd parity in each of \(S_0,S_1,T_0,T_1\). One can narrow \(\mathcal T\) to images of the actual supported source-Walsh products, without changing the argument. Write \(E\) for the event that \(\operatorname{span}\{d r_i:i\in\omega\}\) meets \(\mathcal T\).

For each consistent opening set \(\omega\), the actual swap orientations are uniform on an affine subspace. The conditional average of a Walsh character is zero unless its original row vector lies in the original open span. Thus, on the complement of \(E\), the conditional signed source pairing vanishes. The exact original identity is
\[
2\operatorname{Cov}_\mu(F,G)=
 \mathbb E_{\mathrm{actual}}\!\left[{\bf1}_E\,\Delta F\,\Delta G\right].
\]
It begins with independent full Wilson replicas; conditioning has not removed either component of the covariance decomposition.

Let \(P_d^+\) be the **unwired**, all-positive rank-weighted opening law on the images \(d r_i\), with opening weights \(v_i=e^{2|J_i|}-1\). Using the [conditional-odds projection argument](2026-12-10-wilson-wired-replica-bridge.md#2-wiring-and-normalized-domination) from original rows to \(d\), and conditional Cauchy–Schwarz on the actual law, gives
\[
 |\operatorname{Cov}_\mu(F,G)|\le
 \tfrac12\mathbb E_H\!\left[\sqrt{H_d(H)}\,L(H)\right],\qquad
 H_d=P_d^+(E\mid H),\quad L^2=\mathbb E_{\rm actual}[(\Delta F\,\Delta G)^2\mid H].
\tag{1}
\]
On every \(E\) configuration both single-color graph events \(E_c\) hold. Indices and their exact \(v_i\) are unchanged when further projecting \(d\) to \(d_c\); projection decreases rank and stochastically dominates increasing events in the positive law. Hence \(H_d\le\min_c P_{d_c}^+(E_c\mid H)\). The two graph laws are *not* made independent and no square of a one-color probability is assumed. No rank inequality is proposed for a signed projected law.

## 2. A normalized minimal common-witness price

For a fixed \(\tau\in\mathcal T\), first expand the positive multispin model on the actual vertex-chart signs with terms \(|J_i|\chi_{d r_i}\). The row-spin correspondence is the ordinary generalized Ising expansion; compare [Wegner, §§2 and 7](https://arxiv.org/pdf/1411.5815). With \(t_i=\tanh|J_i|\), the conditional character expectation in the positive opening representation is exactly the probability that the open span contains \(\tau\). Expanding the same positive spin average gives
\[
 P_d^+(\tau\in\operatorname{span})
 =\frac{\displaystyle\sum_{D:\,\bigoplus_{i\in D}d r_i=\tau}\prod_{i\in D}t_i}
 {\displaystyle\sum_{D:\,\bigoplus_{i\in D}d r_i=0}\prod_{i\in D}t_i}
 \le \sum_{W\in\mathcal M_\tau}\prod_{i\in W}t_i ,
\tag{2}
\]
where \(\mathcal M_\tau\) is the family of inclusion-minimal subsets giving \(\tau\). For each numerator set choose any minimal subset of this set with the same charge. The remaining disjoint set has zero charge, so its weight is bounded by the **entire** denominator for each chosen witness. A witness is minimal precisely when its rows are independent over \(\mathbb F_2\): a dependent subset sums to zero and can be dropped, and conversely deleting any set to preserve the charge would be a dependence. No four-link zero-image row is in a minimal witness; those rows may remain arbitrarily strong under the true Wilson law. Both single-color transits must occur in the **same** selected witness, whose total weight is counted only once. Taking the sum over \(\mathcal T\) and truncating at one is a sufficient upper bound on \(H_d\), not an independence approximation or a good bound for every field. One may take the minimum with the previous path budgets to avoid a poor union over large source supports.

## 3. Strict actual compact test, beyond a graph abstraction

In a sufficiently large even four-torus, take the parallel \(xy\) faces at \(z=0,1,w=0\), with \(A=(0,0,0,0),B=(1,1,0,0)\) their lower black diagonal, and \(a=A+e_z,b=B+e_z\) the upper white diagonal. On each of the two faces let its two opposite \(x\)-edges have unordered pairs \(\{\exp(i\delta\sigma_3),\exp(-i\delta\sigma_3)\}\); other edges of those faces agree between the replicas and are identity. Each of the two intended two-edge rows then has strength \(2\beta\sin^2\delta>0\), since its face gives \(2\beta\cos(\delta(s_1-s_2))\). Also make the two vertical edges \(A\to a,B\to b\) active with the same unordered pairs. For each source use a separate \(zw\)-plaquette extruded from the vertical edge, with a fixed common Cartan angle \(\alpha\) supplied by a private edge, all its other links identical between replicas. These two full plaquette source supports are vertex-disjoint. Their literal differences for \(F=\beta\,\Re\operatorname{tr}(U_{p_S})/2,\ G=\beta\,\Re\operatorname{tr}(U_{p_T})/2\) have single-swap amplitudes of magnitude \(2\beta|\sin\alpha\sin\delta|\), nonzero and of constant order with \(\alpha,\delta\) fixed multiples of \(\beta^{-1/2}\).

Open just the two designated opposite-edge rows and close every other row, including any induced by activating the two vertical source edges. This is a compatible opening of positive conditional probability at finite \(\beta\) since the two original rows are disjoint and each has nonzero weight. Its projected charges are
\[
 r_{\mathrm{lower}}=A+B+c+d,\qquad
 r_{\mathrm{upper}}=a+b+C+D ,
\]
where \(c,d\) are the other two lower vertices and \(C,D\) the other two upper ones. None of these four spectator vertices lies in the source support. Both individual color graphs reach from \(S_c\) to \(T_c\), but each nonzero joint row combination retains some private charged spectator. Thus it cannot supply **any** \(\mathcal T\) vector. The zero of the conditional pairing on this opening follows from exact orientation integration, not cancellation between approximated covariances. For the positive \(P_d^+\) law the same opening has positive probability, so the joint bound is strictly below each projected one-color probability on this texture, and also on an open neighborhood because both witness row weights stay positive. This is not a lower bound on the ambient source variance or claim of typicality.

## 4. What is now payable

Single-colored paths can overcount two-source transmission even when both are imposed; the exact common witness tightens the comparison in the finite **original isotropic** Wilson ensemble and supplies a normalized finite expression for what remains. To obtain a physical estimate now requires a bound on \(H_d\) under the **actual \(L\)-weighted joint law**, including correlated nearly-flat and exceptional fields, and the full source support and coefficients in the ordered physical construction. Independent near-alignment of individual links, a typical-field assertion without source weights, and summing unrelated colored path estimates do not supply that. Maxwell and logarithmically soft benchmarks, hidden states and surviving neutral/coherent channels remain controls; no stress moment, physical threshold, or originality claim follows.

[Fixture](verify-wilson-joint-bipartite-charge-witness.mjs): 160 exact rational generalized-Ising rank/partition and minimal-witness comparisons, 52 strict relative to both one-color laws; 40 genuine Cartan angle evaluations for the selected two-row and source coefficients. These support the finite proof, not a simulation at physical refinement or a separate referee review.
