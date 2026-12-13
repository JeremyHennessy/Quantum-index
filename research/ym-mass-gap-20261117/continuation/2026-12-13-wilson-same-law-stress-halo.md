# Localize the complete normalized Wilson stress in its actual retained law

December 13, 2026 UTC · Track A C/D1 · exact base 52a19754b16971031216f505bbba5138eeeda080 · research only.

**Result.** On the original compact SU(2) Wilson pages, the exterior-conditioned mean of the literal pinned scalar stress can be localized to a logarithmic time halo with arbitrarily prescribed mesh-power error. No free-boundary change of law or exponential-in-coupling likelihood penalty is needed. The localized predictor uses the **true marginal** on the visible part of the halo. In the same positive physical transfer and at the original period, it carries the full normalized stress source to that precision in every bounded Bohr-difference window, with both common thermal energies retained. This pays a source-matching step, **not** an upper bound on the predictor's actual low-energy weight.

## 1. Actual observable, unchanged law

Use the exact homogeneous compact Wilson law, compatible nonaliasing even spatial sides and even time length N, on the pages with the [uniform joint marked-action bound](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). Fix a spatial direction i and select its full time trajectories in one transverse checkerboard parity as in the [mixed-face time innovation](2026-12-13-wilson-mixed-face-time-innovation.md). Let E be the sigma-field of all unselected links. A spatial face sees at most one selected link; a temporal face sees two only if they are neighbors on the same selected trajectory. Conditional on E all these time cycles are independent. No temporal gauge fixing or exclusion of wrapping holonomy is used.

Let F_t be a signed spatial packet at time t of the [actual fixed local scalar polynomial](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) with its unchanged coefficient a^(-4)b_(a,p). Additive constants may be removed since all errors are centered. Use exact packet weights; no bare B−E or ordinary plaquette surrogate. Its fixed stencil lies in time [t−r,t+r] for a regulator-independent integer r. Write F as a sum of bounded local summands f_l (finite number at each center); let M be the sum of their supremum norms after multiplication by their exact weights and actual coefficient. For a fixed physical test on fixed volume, M grows at most polynomially in 1/a, by the native coefficient bound; all inequalities below simply carry M. Nothing is assumed about sign, nonzero anchors, or equality of the two finite-cutoff Euclidean time orientations.

For R≥r+2 and a nonwrapping interval I_t=[t−R,t+R], let D_t be the retained link variables there, including all side staples and temporal connectors defining the internal selected-link law on I_t. A temporal connector on a bond going outside the interval need not be included. Use the actual E-marginal conditional on D_t to define
\[
 m_t=\mathbb E_\mu[F_t\mid E],\qquad G_t=\mathbb E_\mu[F_t\mid D_t].
\]
G is a gauge-invariant slab mark. Compactness and positivity give a version by integration of the original law, or invariance follows by uniqueness under gauge rotations preserving the measured coordinates. Its definition does not require the rest of E as input but does require its true marginal law when evaluating the predictor.

## 2. Same-law posterior twins pay the endpoints

Draw D_t from its actual marginal. Given it, draw two independent **full** retained exteriors E^X,E^Y from the actual conditional marginal; given these, draw both selected-link configurations under their respective original conditional Wilson laws. Every full replica separately has exactly the original law. Conditional on E^X,E^Y, the two replicas agree on all side fields and internal connectors in the interval; their conditional means differ by m_t(E^X)−m_t(E^Y). Now additionally condition on the selected links outside I_t in the two replicas. The only different factors in the selected interiors are the boundary bonds at the two ends.

On each internal selected trajectory bond use the exact two-copy expansion: write its same-copy pair factor as the lesser of same-copy and crossed factors plus the nonnegative excess. Call an excess bond open. Conditional on the replicas these choices are independent. A component exchange leaves the augmented density unchanged when it does not touch an end, because the one-body factors, the bond common part, and the same-copy excess on a whole open component are invariant. This is the compact product-kernel version of a replica exchange argument; compare the distinct spin-glass exchange algorithm of [Houdayer](https://arxiv.org/abs/cond-mat/0101116). For an individual summand swap the union of **all** components meeting its selected support. If none touches the ends, it exchanges f_l(X) and f_l(Y) even if the stencil is nonlinear and spans multiple trajectories. Any retained links of the summand are identical between replicas. This gives the exact signed identity
\[
 m_{f_l}(E^X)-m_{f_l}(E^Y)=
 \mathbb E[(f_l(X)-f_l(Y))\,1_{\{\text{a support component hits an end}\}}\mid E^X,E^Y].
\]
With no selected support the difference is zero identically. No marker is replaced by its linear coefficient and no near-flat comparison is used.

Each support vertex has only two candidate internal paths to ends of its own trajectory. On any such simple path of L edges the edge contrast is bounded by a universal multiple of the sum of the scaled incident reference-face prices of the two replicas. To see this, at each vertex use a single genuine incident spatial face with the same retained unit target in both copies; squared distance to that target is twice its true face price. Apply 2uv≤u²+v² to the angular cross product. The reference faces along this *one* path are distinct by time. Cauchy–Schwarz between the two genuine marginals and the uniform marked-action budget bound the exponential moment of the sum of edge contrasts by C^(L+1); inter-copy independence is neither used nor true after averaging measured data. For large fixed K, the chance that ≥ L/2 contrasts exceed K is ≤C'e^(−cL). On the complement the conditional probability of the whole path being open is ≤(1−exp(−K))^(L/2), by independence of the bond choices conditional on both fields. Union only over the bounded number of support vertices of a single summand. Thus the annealed connection probability is ≤C exp(−c(R−r)), even when the far exteriors differ arbitrarily.

By conditional Jensen in the exchange identity and then in the tower identity
\[
 m_{f_l}(E^X)-G_{f_l}(D_t)
 =\mathbb E[m_{f_l}(E^X)-m_{f_l}(E^Y)\mid E^X],
\]
we get \(\|m_{f_l}-G_{f_l}\|_p\le 2\|f_l\|_\infty C^{1/p}e^{-c(R-r)/p}\) for fixed finite p≥1. Sum the individual bounds to obtain the same estimate with M. This differs from the [explicit free temporal halo](2026-12-04-wilson-retained-temporal-mean-localization.md), which is evaluable from open-chain weights and pays exp(4β) for importing a replica from the free law. Here both are genuine; removing that cost is possible because this G uses Bayesian conditioning in the true ensemble rather than a free-chain ratio.

## 3. Positive same-period error for the full source

Set U_t=F_t−G_t. This has exact original-law mean zero. For separated stencils the ordinary two-copy identity given the same full E also extends to two full local summands: swap the support union in copies of the actual cycles unless an open component connects the two supports. Only a common trajectory can connect them. At most a fixed number of endpoint pairs per summand pair, two arcs for each, use the same path estimate. Consequently, for a second packet with its own size M', and time-center circular distance d_N,
\[
 |\mathbb E\operatorname{Cov}(F_t,F_{t'}'\mid E)|\le CMM'e^{-c(d_N-2r)_+}.
\]
The exact other term for U,U' is Cov(m_t−G_t,m'_{t'}−G'_{t'}). By the L² bound it costs CMM'e^(−c(R−r)), **without assuming the two halo means themselves are independent or small**. Use the reflected packet F' for the antipodal mark; time reflection preserves the chosen spatial parity and maps D to the reflected slab. This works even if F is not itself time-reflection even.

Let T be the strictly positive physical [original Wilson transfer](https://bib-pubdb1.desy.de/record/396349), with eigenvalues t_j>0 and orthonormal basis, Z=Tr(T^N). Use the centered insertion B_H for a mark H on a slab of 2R steps, with the original endpoint half weights and gauge projection. A constant inserts T^(2R); reversing a real slab observable gives the adjoint insertion. For centered F and G define their centered formal middle matrix entries \(A_H(i,j)=t_i^{-R}(B_H)_{ij}t_j^{-R}\); this is **only a matrix-entry definition**, not a bounded operator assertion about T^(-R). When 4R<N, the other two arcs in the antipodal pairing both have N/2−2R steps. Inserting the transfer and reversing the second mark yields
\[
 \frac1Z\sum_{i,j}(t_it_j)^{N/2}
       |A_F(i,j)-A_G(i,j)|^2
 = Z^{-1}\operatorname{Tr}(T^{N/2-2R} B_U T^{N/2-2R} B_U^*)
 \le CM^2(e^{-c(N/2-2r)_+}+e^{-c(R-r)}).
\]
The nonnegative sum is the physical midpoint norm, not a frequency fit from noisy time values. Bounded marks and the positive transfer kernel justify the finite antipodal integral and the trace; equality uses the spectral basis and no common-energy truncation. The same midpoint norms for F and G are ≤M after centering since the reflected covariance is bounded by their variances, and \(\operatorname{Var}(G)\le\operatorname{Var}(F)\). This is the [original halo transfer mechanism](2026-12-04-actual-wilson-halo-original-period-spectral-error.md) applied here to the full pinned stress via a different genuinely paired localization, not a new transfer positivity theorem.

Write B=Na, \(E_i=-a^{-1}\log(t_i/\max t)\). On \(|E_i-E_j|\le\Lambda\), replacing symmetric thermal weights by forward weights costs at most \(\exp(B\Lambda/2)\), keeping all common hot legs. Cauchy–Schwarz applied to \(|\,|A_F|^2-|A_G|^2|\) therefore bounds the **total variation** of the difference of the two same-period Bohr measures restricted to any bounded physical window by \(CM^2 e^{B\Lambda/2}(e^{-c(N/2-2r)_+/2}+e^{-c(R-r)/2})\). Forward weights can be restricted to just positive differences or also test the null block. At fixed physical period, set R=C_q log(1/a) with C_q large enough for any prescribed mesh power after actual polynomial amplification. This halo radius does not pay β directly, but the joint-action hypotheses of §1 must still hold. The statement does not justify volume-first, unbounded-period, or all-frequency uniformity.

## 4. What remains and adversarial checks

This lets us target a *local-in-physical-time* true exterior predictor while retaining all of the physical-band spectral weight of the exact calibrated scalar, with no small relative effect inferred from a merely thermal error. It does not simplify the **distribution** of the observed exterior and is not an algorithm for evaluating its original marginal. The localized G may carry the full low-energy signal. A genuine fixed-spatial-separation estimate for the interacting covariance of two such G's remains unpaid. Localizing more colors successively would require new kernels for their interacting marginals; do not iterate the original conditional-factorization assumption.

The total-variation comparison is useful for bounded nonnegative tests or weights truncated below a positive polynomial regulator floor, via choice of precision. It does not control the uncut inverse-5/2 moment: a line at s=e^(−1/a) of mass e^(−1/a) has tiny ordinary weight yet weighted contribution e^(3/(2a)). Maxwell and log-soft spectra can retain weight in the localized predictor, and the argument neither drops coherent fields nor removes rare normalized contributions by ignoring them. Hidden states and gapped systems with extensive common thermal energy both remain allowed. The proof yields no absolute spectral debit and no claim about common dense threshold. Next target true interacting spatial covariance or source weight of these halo predictors, not further refinements of the temporal localization.

[Exact arithmetic checks](verify-wilson-same-law-stress-halo.mjs) test genuine posterior normalization, the signed swap cancellation with unequal far boundaries, a two-site nonlinear source, and adjoint transfer exponents at the original period. They do not replace the analytic Wilson marked-action inputs or constitute external review.
