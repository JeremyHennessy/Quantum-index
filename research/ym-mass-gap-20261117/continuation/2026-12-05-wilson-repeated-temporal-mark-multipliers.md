# Repeated temporal plaquette powers on the original Wilson clock

December 5, 2026 UTC. Base 5ce249acb9e76894cf2ef907d8f4e4b92c8f572c. Research-only follow-up to [the mixed original-step bound](2026-12-05-wilson-literal-mixed-mark-soft-cut.md). It removes that result's requirement that temporal factors be at distinct links, for fixed declared powers. It does not identify the complete native trace as such a polynomial.

## Relative multiplier for all fixed powers

For x=β≥1 let \(c_n(x)=2e^{-x}I_{n+1}(x)/x\) be the unnormalized kinetic coefficient and \(W_n=n(n+2)/(x+n+1)\). The exact signed multiplier for \((x h)^k\) on that same temporal plaquette is \((-1)^kx^k c_n^{(k)}(x)/c_n(x)\). For every fixed integer k≥0,
\[
|x^kc_n^{(k)}(x)/c_n(x)|\le C_k(1+W_n)^k .
\]
Using [DLMF 10.32.2](https://dlmf.nist.gov/10.32.E2), set α=n+1/2 and \(C_n>0\) independent of x. The same coefficient has the two positive integral forms
\[
c_n(x)=C_n x^n\int_0^2 e^{-xt}t^\alpha(1-t/2)^\alpha dt
=C_n x^{-3/2}\int_0^\infty e^{-y}y^\alpha(1-y/(2x))_+^\alpha dy .
\]
For n≥x use the first form and Leibniz, including differentiation of \(x^n\). After normalization terms are moments of \((-xt)^{k-l}n^{\underline l}\), bounded by \(C_k(x+n)^k\). In this range \(1+W_n\) dominates x+n.

For n≥k and x≥max(n,4), let \(D=x\partial_x\), \(v=y/(2x)\), \(w=(1-v)_+\). Apply \(x^k\partial_x^k=\prod_{j=0}^{k-1}(D-j)\) to the second formula. Apart from the prefactor the resulting terms are \(a_{k,l}\alpha^{\underline l}v^lw^{\alpha-l}\), \(0\le l\le k\), with \(a_{0,0}=1\) and \(a_{j+1,l}=-(3/2+j+l)a_{j,l}+a_{j,l-1}\), absent terms zero. The terminal powered factors have exponent at least 1/2, so no boundary terms occur at y=2x when differentiating up to k. For \(l\ge1\), use Gamma(α+1,1) tilted by decreasing \(w^{\alpha-l}\). Opposite monotonicity bounds its lth moment by the original Gamma moment \(O_k((n+1)^l)\), and its mean y by α+1. Convexity of \((1-y/(2x))_+^l\) gives \(\mathbb E_{\rm tilt}w^l\ge (1-(\alpha+1)/(2x))^l\ge(5/16)^l\). It follows that the normalized integral of \(v^lw^{\alpha-l}\) over that of \(w^\alpha\) is at most \(C_k x^{-l}(n+1)^l\). Including the falling factor yields \(C_k[(n+1)^2/x]^l\), bounded by \(C_k(1+W_n)^k\) in the stated range.

For n<k and large x choose a smooth fixed cutoff χ(t) equal to one for t≤1/2 and zero for t≥1 before rescaling. On the removed tail, the first integral and Leibniz give scaled derivatives \(O_k(x^{n+k}e^{-x/2})\). The denominator is at least \(c_k x^{-3/2}\) for large x by the y integral on [0,1]. In the cutoff part the scaled y derivative acts on smooth factors of t=y/x supported at t≤1; all derivatives of fixed order are bounded and integrate against \(e^{-y}y^\alpha\). The finitely many bounded-x, bounded-n cases follow by positivity and continuity.

## Application: repeated marks and fixed exponential marks

For multiple distinct temporal links with respective multiplicities \(k_e\), take \(k=\sum k_e\), \(W=\sum W_{n_e}\), and strengthen each **distinct** link once. The product of relative multipliers is bounded by \(C_k(1+W)^k\) for fixed support. The prior strengthened-link tail and endpoint arguments now give the original-period mixed defect \(C u^2[1+\log(1/u)]^{s_-+s_++k}\), even when a single temporal face is repeated. The visible thermal-source subclass now includes the square of one temporal deficit and any bounded-degree polynomial in the scalar deficits on a fixed literal slot. The [audited native trace section](2026-12-04-actual-wilson-native-section-polynomial-moment-bridge.md) is a link-entry stencil; no identification of its color-sensitive terms with these scalar deficits is asserted. In particular, a fixed local moment bound for that stencil is not an appropriate replacement for this transfer factorization.

For \(0<s\le1\) monotonically compare the second integrands at sx and x to get
\[
0< c_n(sx)/c_n(x)\le s^{-3/2}.
\]
Dominated convergence at fixed n as x→∞ gives equality in the limit. This is a positive bounded spectral multiplier for the **actual** insertion \(\exp[(1-s)x h]\), even though the position-space supremum grows exponentially in x. At a bare kinetic midpoint the \(S_N/z\) defect with soft Q is therefore at most \(s^{-3/2}u^2\) with no logarithm. For distinct links multiply the constants. Repeated exponential factors at one link must be combined first and have effective \(s=1-\sum_i(1-s_i)>0\); the displayed bound then uses that effective s rather than multiplying separate same-link bounds. Finite signed mixtures may be integrated against total variation when the budget is finite. All comparisons are relative to original Z and original N.

**Verification:** separate internal mathematical referee checked the scaled derivative recurrence, endpoint regimes, convexity, and exact repeated-link scope. Background calculation counted 2,790 derivative-budget, 1,400 scaled-vs-unscaled derivative, and 2,790 ratio numerical checks. The [additive fixture](verify-wilson-repeated-temporal-mark-euler.mjs) verifies 8,866 exact scaled Euler coefficients on polynomial exponents. No novelty, D1, surviving neutral decay, complete native stress identification, or gap claim.
