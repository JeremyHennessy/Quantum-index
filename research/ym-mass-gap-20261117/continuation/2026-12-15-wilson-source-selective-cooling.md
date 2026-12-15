# Source-selective cooling at actual Wilson rest without a small-period hypothesis

December 15, 2026 UTC · Track A C/D1 · base f84b34cdcb012e1900cf920cb757517b47b6ea68. Fixed spatial mesh, ordered compact SU(2) Wilson Hamiltonian. Research only.

**Result.** Let \(\mu_{J,B}\) be the positive commutator weight of the surviving electric-diagonal \(J=O_{\rm loc}(g^2)\) source in the [exact rest cohomology](2026-12-15-wilson-uncut-submagnetic-rest-bound.md), including the original \(V^{-1/2}\) normalization. For every fixed \(0<\kappa<6\), and sufficiently small \(g>0\), on even cubic periodic lattices of side at least eight, for all \(B\) sufficiently large and **without** \(Bg\ll1\), there is the volume-uniform bound
\[
 \mu_{J,B}([\eta,2\eta])
  \le C_\kappa g^4 r_B\big(1+g/\eta+|\log r_B|\big)^3,\qquad
 r_B=g^{12}+B^{-1}e^{-\kappa B}.
\]
We can take \(r_B<1/2\) by the stated parameter choices; constants otherwise absorb a fixed finite interval. This resolves a source-weighted cooling budget in a nonphysical strong-electric regulator regime, with an explicit remainder floor. If \(B\ge C\log(1/g)\) and \(\eta=g^2\), it gives \(O(g^{13})\) for \(J\); the full true signed source then has the upper \(O(g^7)\) from the existing exact off-electric remainders, uniformly in lattice size, even at arbitrarily large \(Bg\). There is no truncated Gibbs projector. The result does not remove the fixed-\(g\) virtual floor, establish the inverse moment, or calibrate a continuum frequency.

## 1. Quadratic virtual-occupation cost in the exact rotated law

Use the same original ordered Hamiltonian \(H=K-gW\), the same order-five unitary \(U\), and write its exact image \(G=UHU^*=K+D+R\). The interaction norms are \(D=O_{\rm loc}(g)\) and \(R=O_{\rm loc}(g^6)\) in the exponential size and distance weights of the two preceding cycles. All operators, including each local term in a translated decomposition, respect Gauss invariance. Let \(\Omega\) be the tensor constant vector (a physical vector). For a link set \(X\), let \(K_X\) sum its link Casimirs, \(P_X\) project to its constant local vacuum, and \(Q_X=1-P_X\). Each link has excitation cost at least \(\Delta=3/2\); \(Q_X\le K_X/\Delta\).

Every local zero-electric-grade term \(D_X\) in the decomposition of \(D\) commutes with \(K_X\) and after subtracting its scalar value on \(P_X\) is supported between \(Q_X\)'s. Thus its negative form is paid by \(2\|D_X\|K_X/\Delta\). For \(R_X\) subtract its local vacuum mean and write the remaining form as its \(Q_X\)-diagonal part and \(P_XR_XQ_X+Q_XR_XP_X\). The latter has the two-sided form bound
\[
 \pm(P_XR_XQ_X+Q_XR_XP_X)
 \ \le\ a_X Q_X+a_X^{-1}\|R_X\|^2 P_X .
\]
Indeed this is \(2ab\le a_X a^2+a_X^{-1}b^2\) on the two components of each vector. For \(\tau=\sup_e\sum_{X:e\in X}\|R_X\|=O(g^6)\), choose \(a_X=\alpha\|R_X\|/\tau\) where \(\alpha>0\) is fixed and terms of zero norm are omitted. If \(\tau=0\) the error is absent. Then the first sum is at most \((\alpha/\Delta)K\), and the scalar debit is at most \(C_\alpha\tau^2V\) because \(\sum_X\|R_X\|\le 3V\tau\). The remaining \(Q_X\)-diagonal \(R\) cost is \(O(\tau)K\). Hence for any fixed small \(\lambda>0\), after taking \(g\) sufficiently small,
\[
 G_0:=G-\langle \Omega,G\Omega\rangle\ \ge\ (1-\lambda)K-C_\lambda g^{12}V .
\]
This is not a statement that \(\Omega\) is the interacting ground state. Its vacuum expectation is a reference scalar only. The quadratic rather than linear term in the remainder is essential; the exact two-level avoided-crossing control shows why even zero-temperature virtual occupation need not be zero.

Let \(Z(s)=\operatorname{Tr}_{\rm phys} e^{-B(G_0-sK)}\) for a fixed small \(s>0\), and use the original real Gibbs state \(\langle\cdot\rangle_B\) of \(G\). The Gibbs variational inequality (equivalently nonnegativity of relative entropy, e.g. [Ruskai's review of Klein's inequality](https://arxiv.org/abs/quant-ph/0205064)) applied to that state gives
\[
 Bs\,\langle K\rangle_B \le \log Z(s)-\log Z(0).
\]
All partition functions and first moments are finite at fixed lattice: \(G-K\) is bounded, \(K\) has compact resolvent and finite heat traces, and \(G_0-sK\) is a bounded perturbation of \((1-s)K\). Also \(Z(0)\ge1\) by applying the scalar Jensen inequality to the spectral law of \(G_0\) in \(\Omega\). Min–max bounds \(Z(s)\) above by \(e^{C_\lambda B g^{12}V}Z_K((1-\lambda-s)B)\), using the exact Gauss-space bare heat function for comparison only.

The [bare Gauss heat-polymer bound](2026-12-14-wilson-first-shell-spacelike-stress-weight.md#4-exact-full-thermal-normalization-and-the-extensive-patch) supplies \(V^{-1}\log Z_K(b)\le C e^{-6b}\) for \(b\) large. Briefly, a physical occupied edge set has no degree-one vertex, hence every nonempty connected component contains a cycle of at least four edges on these tori. The multiplicities are bounded by the full local label dimension products, giving a per-edge nontrivial heat cost \(O(e^{-3b/2})\). Summing all rooted connected supports by a depth-first walk of length at most twice their edges, and allowing incompatible components for an upper bound, costs \(CV e^{-6b}\) in the logarithm. Choose \(\lambda,s>0\) with \(6(1-\lambda-s)>\kappa\). We get
\[
 \langle K\rangle_B/V\ \le C_\kappa (g^{12}+B^{-1}e^{-\kappa B}) .
\]
This estimates mean local excitation density in the **actual** rotated Wilson Gibbs state by a tilted trace inequality; it does not substitute a bare law in a correlation function or require the full heat trace to be near one. Translation invariance of \(G\) and of the exact normal-form unitary gives \(\langle Q_X\rangle_B\le C_\kappa |X|r_B\) for any fixed support \(X\); each link orientation has \(V\) translates, so its per-link mean is at most the total per-site kinetic density divided by \(\Delta\).

## 2. Pay the original signed residual using stationarity and locality together

Write \(J=\sum_X J_X\) with \(J_X\) bounded finite-range at order five and each term zero-grade for \(K_X\). Subtract its scalar on \(P_X\) without changing any positive frequency or commutator. Then \(J_X=Q_XJ_XQ_X\) and \(\langle J_X^2\rangle_B\le \|J_X\|^2 C_\kappa |X|r_B\). Cauchy–Schwarz under the actual Gibbs state and stationarity of that state give
\[
 |\langle[J_X(t),J_Y]\rangle_B|
 \ \le 2\sqrt{\langle J_X^2\rangle_B\langle J_Y^2\rangle_B}
 \ \le Cg^4 r_B .
\]
It is important that both factors use the same stationary state; an operator-norm bound on one would lose a square root of the small density. The time evolution here is by \(G\), not by \(K+D\) and not by a restriction to a finite ball. This retains all common-energy transitions and any covariance transmitted by the exterior.

Independently, the bounded interaction picture has exponential Lieb–Robinson bound \(Cg^4\exp[-c(d(X,Y)-C g|t|)]\), with the arbitrary onsite \(K\) evolved exactly; see the nearby [uncut rest proof](2026-12-15-wilson-uncut-submagnetic-rest-bound.md#thermal-shell-estimate-with-no-volume-loss) and [Nachtergaele–Sims–Young, §3](https://arxiv.org/pdf/1810.02428#page=16). Combine the two bounds by taking the minimum for each pair. With \(r_B<1/2\), set a radius of order \(1+g|t|+|\log r_B|\). Summing pairs within the radius gives \(C V g^4 r_B\) times the radius cubed; outside, the exponential tail starts at \(O(r_B)\) and is no larger. The same torus ball-count upper holds when the radius exceeds the box diameter. Divide by \(V\) before applying the positive odd compact-time shell majorant of the [actual finite-ball estimator](2026-12-15-wilson-finite-ball-magnetic-shell.md), which uses \(|t|\le(2\eta)^{-1}\) and uniformly bounded Fourier \(L^1\) cost. This proves the claimed shell upper with no small \(Bg\) assumption. No detailed-balance factor is required in this proof, although it can be used in the separate moderate-period estimate.

For the original full \(S\), the [exact cohomology identity and its period-independent error terms](2026-12-15-wilson-uncut-submagnetic-rest-bound.md) give
\[
 \mu_{S,B}([\eta,2\eta])
 \le C\left[g^4 r_B(1+g/\eta+|\log r_B|)^3
       +(1+g/\eta)^3\big(g^{14}/\eta^2+g^2\eta^4+g^{12}(1+\eta^2)\big)\right] .
\]
The source and Hamiltonian errors are still paid separately. At \(\eta=g^2\) and \(B\ge C\log(1/g)\) with \(\kappa C\ge12\), \(r_B\asymp g^{12}\); the first term is \(O(g^{13})\), the two leading known debits are \(O(g^7)\), and the other debit is \(O(g^9)\). The comparison with the earlier \(O(g^5/\eta)\) estimate at that frequency is strict; it does not extend unchanged to arbitrarily lower frequencies at fixed \(g\).

## 3. What remains open

This proves source-selective suppression through cooling on the actual compact Wilson ensemble, without any global vacuum-dominance assumption. The remaining floor \(O(g^{12})\) in kinetic occupation is virtual, not necessarily measurable thermal soft weight. The upper can worsen as \(\eta\downarrow0\) at fixed \(g\); in the earlier \(Bg\ll1\) window the [direct Gauss covariance bound](2026-12-15-wilson-gauss-polymer-source-shell.md) gives the distinct linear-\(\eta\) estimate. The two estimates must not be spliced into a fixed-\(g\) vacuum threshold or the continuum inverse moment. A rare excited doublet can in general have a line proportional to its density, so a second density factor would require specific Wilson dynamics. Maxwell, coherent curvature, rare relative amplification and hidden-state countercontrols remain applicable to the broader physical problem. The new local use of bare electric excitation cost is not assumed at the asymptotically free coupling. Next, either distinguish virtual occupation from actual low-frequency weight in the full source or demonstrate a cooling scheme for the relevant physical normalized observable that pays the singular frequency test.

[Exact controls](verify-wilson-source-selective-cooling-2026-12-15.mjs): 12,870 finite block completions, 22 exact two-level virtual occupations, all 648 plaquette supports on an independent six-cube-periodic graph calculation and no triangles, 101 window exponent checks, and 197 rational controls showing a rare thermal doublet can spend one, not two, factors of excited occupation. The controls check algebra and scope; the analytic operator forms, heat pressure and local commutator bound establish the Wilson statement.
