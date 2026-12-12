# Two actual Wilson rings transmit a normalized action signal through one adjoint bridge

2026-12-12 UTC · Track A C, relevance to D1 · exact base f99d2040ab33b11fd73d50f0570ac637e6c385e6 · research only.

**Result.** In an unpinned compact SU(2) Wilson complex, two locally marked closed annular rings joined by a single annulus have a strictly positive connected covariance between their physically normalized plaquette action insertions. Conditional on both original junction loops, the mixed covariance is exactly zero: all signal comes from the correlated retained means. No fundamental line crosses this cut in the marked or unmarked amplitude. A single **adjoint** channel nevertheless crosses; it is the sharp leading rate, including a positive coefficient and an upper bound uniform along the stated two-dimensional refinement. In particular, looking only for a closed center-odd circuit through both marked regions misses a genuine shared scalar signal. This is a restricted interacting estimate, not exponential decay of the four-dimensional scalar or a physical mass-gap claim.

## 1. Exact native Wilson complex and source

Make two annuli with distinct plaquettes and no shared interiors. Sew the two boundary loops of each annulus to one another to make a closed ring with a distinguished nonseparating loop (use cellulations with no self-identified face). Call the two distinguished loops x and y. Attach the two boundary loops of a third annulus to x and y; it is the only bridge in the annulus-incidence graph. Three faces may meet around an edge of a glued junction. This is a compact Wilson cell complex assembled by literal link identifications, not a smooth surface there, and not a hypercubic four-dimensional regulator. Use probability Haar on every distinct link. Given the two full junction link configurations, the three interiors are independent. There are no disks, boundary pins, fitted kernels, center twists or discarded configurations.

The known cylinder character sewing (see [Lévy](https://arxiv.org/abs/0804.2230), [Gross–Matytsin](https://arxiv.org/abs/hep-th/9410054) and the [finite Wilson derivation](2026-12-11-wilson-annular-network-relative-decay.md)) gives
\[
 A_L(x)=\sum_{n\ge0} l_n\chi_n(x)^2,\quad
 A_R(y)=\sum_{n\ge0} r_n\chi_n(y)^2,\quad
 D(x,y)=\sum_{m\ge0} b_m\chi_m(x)\chi_m(y).
\]
The left and right rings use \(\beta_L,\beta_R>0\) on their faces, the connector \(\beta_B>0\), with \(l_n=k_n(\beta_L)^{P_L}\), \(r_n=k_n(\beta_R)^{P_R}\), \(b_m=k_m(\beta_B)^{P_B}\), and \(k_n(\beta)=I_{n+1}(\beta)/I_1(\beta)\). The trivial single-face coefficients are factored out, and **cancel only after remembering their marked derivatives**. The serial gluing at x identifies actual full loop link variables; the annulus kernel is a class function in each separately, so all Haar loop coordinates orthogonal to the class integrate to one. The class law is exactly \(A_L(x)D(x,y)A_R(y)/Z\) against probability class Haar in both variables, not an independently chosen law of the two loops.

Choose one actual interior face in each ring. In two-dimensional physical units, use \(W_i=(\beta_i/a^2)(1-\tfrac12\operatorname{ReTr}U_{p_i})\). Insert \(W_i\) by differentiating the Boltzmann factor of **one** face before setting its parameter equal to the others. Subtract the deterministic derivative of the single-face trivial coefficient; covariance is unchanged. For the left ring this replaces \(A_L\) by
\[
   M_L(x)=\sum_{n\ge0} l_n u_n\chi_n(x)^2,\qquad
   u_n=-\frac{\beta_L}{a^2}\,\partial_{\beta_L}\log k_n(\beta_L).
\]
Likewise \(v_n\) on the right. In particular the literal normalized conditional means after this subtraction are \(M_L/A_L\) and \(M_R/A_R\). They are not derivatives of the entire ring multiplied by its face count.

## 2. Pay the original retained covariance exactly

For SU(2), \(\chi_n^2=\chi_0+\chi_2+\cdots+\chi_{2n}\) (ordinary Clebsch–Gordan). Thus every odd bridge label is **exactly absent**, and all retained coefficients are cumulative tails. Put
\[
 L_k=\sum_{n\ge k}l_n,\quad R_k=\sum_{n\ge k}r_n,\quad
 f_k=\frac{\sum_{n\ge k}l_n u_n}{L_k},\quad
 g_k=\frac{\sum_{n\ge k}r_n v_n}{R_k},\quad
 B_k=b_{2k}L_kR_k,\quad \pi_k=\frac{B_k}{\sum_j B_j}.
\]
Character orthogonality first applies to the four separate unmarked/marked integrals, not to a pointwise probability over representations. It shows \(E[W_L]\), \(E[W_R]\), and \(E[W_L W_R]\), with the deterministic subtractions above, equal \(\pi(f),\pi(g),\pi(fg)\). Factorial Bessel tails justify absolute integration at any fixed regulator. Consequently
\[
 \operatorname{Cov}(W_L,W_R)
 =\operatorname{Cov}(E[W_L\mid x,y],E[W_R\mid x,y])
 =\sum_{j<k}\pi_j\pi_k(f_j-f_k)(g_j-g_k).
\]
The first equality also holds conditioning on the **entire** junction link configurations, since these same means depend only on the two classes. No small approximation to the conditional expectation, likelihood, or stress normalization has been made.

There is an exact positivity argument at every finite mesh. For \(n\ge1\) write \(k_n=\prod_{\nu=1}^n q_\nu\), \(q_\nu=I_{\nu+1}/I_\nu\). By the [positive Bessel integral](https://dlmf.nist.gov/10.32.E2) and integration by parts, \(q_\nu\) is the mean of \(z\) in the normalized density \(e^{\beta z}(1-z^2)^{\nu-1/2}\) on \([-1,1]\). It is positive for \(\beta>0\) and \(q'_\nu=\operatorname{Var}(z)>0\). Hence \(\partial_\beta\log k_n\) is strictly increasing in n. Both \(u_n,v_n\) and their nested-tail averages are strictly decreasing. The term \(j=0,k=1\) alone is strictly positive, and every other term is nonnegative. If the bridge is replaced by a normalized product kernel, or is truncated to the trivial and fundamental labels, that covariance is zero; the fundamental-only kernel comparison is used when its density is positive (e.g. \(b_1<1/4\)). This last control does not describe the actual Wilson bridge.

## 3. Uniform sharp source-weighted rate

Hold each endpoint's \(\tau_i=P_i/\beta_i\) and \(\kappa_i=\beta_i a^2\) in compact positive intervals, \(i=L,R\), with \(\beta_i\to\infty\). For fixed ring label let \(C_n=n(n+2)\). The [centered one-face estimates](2026-12-12-wilson-fixed-area-neutral-plateau.md) give \(l_n\to e^{-\tau_L C_n/2}\), \(u_n\to-C_n/(2\kappa_L)\) in the sense of evaluating at limiting parameters, and the analogous right formulas. They also yield a uniform exponential index majorant for the unweighted and marked coefficients. In detail: \(k_n^{P_i}\) has an exponential majorant; for \(n\le\beta_i^{1/8}\) the differentiated bound is at most a fixed polynomial in \(n+1\); for \(n>\beta_i^{1/8}\) use \(\beta_i^2(2+n/\beta_i)\le 2n^{16}+n^9\). Absorb this polynomial into a weaker exponential. Thus
\[
 L_k(f_0-f_k),\ R_k(g_0-g_k)\ \le C e^{-c k}\qquad(k\ge0)
\]
uniformly along refinement, and \(L_0,R_0\) are bounded and at least one.

The exact weighted comparison follows because \(0\le f_j-f_k\le f_0-f_k\) for \(j<k\), with the analogous right inequality. Summing in j first bounds the \(k\ge2\) error by
\[
 Z^{-1}\sum_{k\ge2} b_{2k}\,[L_k(f_0-f_k)]\,[R_k(g_0-g_k)]\le C b_4.
\]
The last step uses \(b_{2(k+1)}\le b_{2k}\), a direct consequence of \(0<q_\nu<1\). This pays the **full** higher bridge tail, not a low-color truncation of the underlying law. Since \(Z=L_0R_0+O(b_2)\), the complete covariance therefore has the sharp uniformly controlled form
\[
 \boxed{\quad \operatorname{Cov}(W_L,W_R)=
 \frac{L_1R_1}{L_0R_0}(f_0-f_1)(g_0-g_1)b_2
       +O(b_2^2+b_4).\quad}
\]
The leading coefficient converges to a strictly positive limit; \(C_0=0\) and every positive label in the \(k=1\) tail has \(C_n>0\). In fact \(f_0-f_1=-f_1/L_0\) and similarly on the right. The coefficient is uniformly bounded away from zero over compact positive endpoint parameter intervals once refinement is sufficiently fine. No smallness of the endpoint action norms or source magnitudes is needed. Also the [Bessel recurrence](https://dlmf.nist.gov/10.29.E1) as in the previous plateau report gives \(k_{n+2}/k_n\le(1+2(n+2)/\beta_B)^{-1}\). For \(\beta_B\ge1\) this bounds both \(b_2\) and \(b_4/b_2\) by \(\exp[-(\log 5)P_B/\beta_B]\), so the asymptotic is relative for a genuinely long bridge even before taking the two-dimensional continuum limit.

With \(t=P_B/\beta_B\) converging to a fixed positive physical area parameter first, \(b_2\to e^{-4t}\) and \(b_4\to e^{-12t}\) in that limit. Sending t to infinity afterwards yields the strictly positive leading continuum coefficient times \(e^{-4t}\) with \(O(e^{-8t})\) error. Keeping \(B_0 B_1/Z^2\) instead of expanding Z improves the additive tail remainder to \(O(e^{-12t})\). At fixed bridge circumference in the continuum, this area parameter is proportional to physical cylinder length. At finite positive area the covariance of the unscaled thermal marks \(\beta_i h_i\) is only \(a^4\) times the displayed covariance; that absolute smallness is not a valid normalized estimate.

## 4. What the calculation resolves and what it does not

The previously paid center-odd joining sets, disjoint local fluctuations and even a single articulation in the incidence graph do not by themselves remove the **even** shared channel. The earlier [one-ring fixed-area plateau](2026-12-12-wilson-fixed-area-neutral-plateau.md) used one flux shared throughout a closed surface. Here distinct rings and a true, arbitrarily long bridge separate the two marks, odd transmission is absent, and the complete source-relative decay is at the adjoint rate with a nonzero coefficient. The [paired-annuli result](2026-12-11-wilson-neutral-paired-annuli.md) studied neutral endpoint loop marks or an odd circuit; here the measure induces the unary source tails from actual differentiated actions on two closed unpinned rings. The calculation credits ordinary character gluing and makes no scientific-priority claim.

The incidence graph is not actual four-dimensional geometry; a single annular connection does not mean a single microscopic lattice-link path. This complex has no translation-invariant physical time generator specified for the pair. The exponent in **bridge area** therefore is not a frequency threshold, a spectral lower bound, or a refutation of the original scalar gap. It also supplies no implication for the massless transverse Maxwell and logarithmically soft comparators, possibly hidden low-energy states, coherent nonlinear curvature, or the full signed normalized stress with magnetic sign cancellations. The next useful test is to bound the actual unpinned center-even transfer and source overlap without assuming this diagonal tail basis; do not send the bare Wilson-loop perimeter to zero and count that as a relative source bound. D1's inverse-5/2 moment and dense-family physical threshold remain open.

[Reproduction fixture](verify-wilson-barbell-adjoint.mjs): 4,225 exact character-polynomial coefficients, 144 native two-seam Haar-quadrature moments, 36 positive finite-Wilson covariances, 36 continuum leading-pair remainder tests, and 15 refinement checks. These are internal checks supporting the analytic derivation, not external referee or a four-dimensional simulation.
