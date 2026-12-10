# Arbitrarily subdivided Wilson kinetic bridges: a maximal mark comparison

December 10, 2026 UTC · Track B, theorem-level audit and additive refinement · exact base 07631a7ce71bed26b87d9c0e94906d495fa2aa3e. The frozen manuscript is unchanged.

**Result.** The interacting rare-action input to frozen Theorem 2 can pay a bounded *total* weight of arbitrarily many observations of the **same** marked spatial face inside a genuine compact kinetic step. The cost is still exponential only in the number of marked faces, with no subdivision-count or minimum-time-spacing factor. This includes a maximum over the tested fractions on that face. It keeps the original Wilson transfer and period. It does not imply that all those times can be declared physical midpoints for the separate spectral projection argument.

## 1. What is already known

- [Kent 1977, pp. 359–384](https://doi.org/10.1112/plms/s3-35.2.359) proves spherical infinite divisibility of the von Mises–Fisher law. The accessible primary treatment [Baringhaus–Grübel, Remark 17 and (44)](https://link.springer.com/article/10.1007/s00362-023-01393-5) explicitly records the convolution law and positive spherical Brownian roots. Equation (45) there concerns a different distributional coupling, not the root identity. Their Theorem 16 rules out a homogeneous process staying in the same von Mises–Fisher *parameter family* at all times; our fractional powers are **not** that family with a reparameterized concentration.
- [Szewczak, “On the Maximal Lévy–Ottaviani Inequality,” (1.2), p. 156](https://www.impan.pl/shop/en/publication/transaction/download/product/85620) gives the classical independent-vector maximal comparison. The argument below is its short first-hit analogue in a group with a bi-invariant distance. We claim no new general maximal inequality.
- [Brydges–Fröhlich–Seiler, I, §2.4, Theorems 2.8 and 2.10](https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/FROHLICH/1978-1980/P_78_237/P_78_237_web.pdf#page=41) gives same-period dissemination. [Draper–Gupta, §§3.1–3.3, (38)–(54)](https://arxiv.org/html/2610.23681v1#S3) gives Wilson transfer splitting and seamed irrep/intertwiner observables; it does not turn such a seam into a maximally marked positive kinetic subdivision.
- Our [earlier midpoint proof](../2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md) and [varying-page audit](REPEATED-MIDPOINT-DISSEMINATION-PRIORITY-2026-12-09.md) already treat one sampled interior midpoint per native step and varying spatial marked tiles over physical steps. They do not pay a maximum within each kinetic step uniformly over the number of subdivisions. Direct Hölder over individual subdivisions of the same link either enlarges the budget or assumes the uniform maximal estimate we now prove.

## 2. Compact convolution and the uniform unconditioned maximum

Use SU(2) probability Haar, chord \(d(g,h)=|g-h|\), \(h(g)=1-\mathrm{Re}\,g=d(e,g)^2/2\), and \(c_\beta(g)=Z_\beta^{-1}e^{-\beta h(g)}\), the exact normalized native one-link kinetic weight. Let \(p_{\beta,t}\) be its central convolution power for \(t\in(0,1]\). Its nth scalar Fourier coefficient is \(r_n^t\), \(r_n=I_{n+1}(\beta)/I_1(\beta)\). For rational powers one may square the corresponding even root to force positive Fourier coefficients, then use compact weak limits for real t. Fourier uniqueness supplies the convolution identity and inversion symmetry. The earlier midpoint proof's coefficient bound \(r_n\le e^{-c n^2/(\beta+n)}\) gives bounded continuous densities for each fixed positive t and in particular
\(\|p_{\beta,1/2}\|_\infty\le C\beta^{3/2}\).
For all \(0\le t\le1\),
\[
 \mathbb E_{p_{\beta,t}}\beta h
   =\beta(1-r_1^t)\le\beta(1-r_1)\le C .
\]
The last constant follows from the original compact radial cap bound, uniformly for β≥1. The t=0 interpretation is the point mass at the identity.

Include one half and both endpoints in an arbitrary **finite** grid of fractions. Starting at identity take independent central increments with powers equal to the successive lengths. The whole product has law \(c_\beta\). For \(u\ge C_0/\sqrt\beta\), condition on the first grid index k in the left half with \(d(e,X_k)>u\). Given the past on this event the remaining product is independent and has \(p_{\beta,1-t_k}\) law. Its chord from identity is ≤u/2 with conditional probability at least 1/2 by the uniform first moment and Markov. The triangle inequality and invariance of chord then give \(d(e,X_1)>u/2\). Thus
\[
 \Pr\left(\max_{t_j\le1/2}d(e,X_{t_j})>u\right)
 \le 2\Pr_{c_\beta}(d(e,X_1)>u/2).
\]
This argument never makes the conditioned bridge increments independent. The original density and cap volume give \(\Pr_{c_\beta}(\beta h>z)\le C e^{-c z}\). Hence the unconditioned left-half maximum \(M_L=\max_{t_j\le1/2}\beta h(X_{t_j})\) has \(\mathbb E e^{\kappa M_L}\le C\) for sufficiently small uniform \(\kappa>0\), independent of the grid or its mesh. No path-continuity hypothesis is needed.

## 3. Bridge with endpoints fixed and no partition substitution

Fix the terminal group element g; equivalently fix endpoints U,V with \(g=U^{-1}V\). Let \(d\omega_g\) be the unnormalized genuine bridge measure of mass \(c_\beta(g)\). On the left half its final density factor is \(p_{\beta,1/2}(X_{1/2}^{-1}g)\). For \(0<\theta<1/2\), Hölder and the previous maximum give
\[
 \int e^{aM_L}\,d\omega_g
 \le c_\beta(g)^{1-\theta}
       (C\beta^{3/2})^\theta
 \quad\text{if }0\le a/\theta\le\kappa .
\]
Define \(M_R=\max_{t_j\ge1/2}\beta h(g^{-1}X_{t_j})\). Reversing the actual increments with inversion symmetry, and using the reversed grid and inverse endpoint, gives the same estimate for \(M_R\); both include the actual half. Cauchy–Schwarz with respect to \(d\omega_g\) then bounds \(\int e^{a(M_L+M_R)}\,d\omega_g\) by the displayed right side for \(2a/\theta\le\kappa\). Returning one unnormalized native factor \(Z_\beta\) gives
\[
 Z_\beta\int e^{a(M_L+M_R)}\,d\omega_g
       \le C e^{-(1-\theta)\beta h(g)},
\]
since \(Z_\beta\beta^{3/2}\asymp1\). No divide-by-small-density shortcut is allowed: at the antipodal endpoint \(g=-1\), the two half maxima are at least the two half-location costs whose sum is exactly \(2\beta\). A uniformly bounded conditional exponential moment of the two maxima without paying any endpoint cost is therefore false for the actual compact kernel.

## 4. True repeated marked pages

On a native kinetic step put auxiliary links at the chosen fractions with the exact product of central powers, and integrate the relative temporal gauges just as for the midpoint. The factorization is exactly the original kinetic factor on integrating these insertions. A marked gauge-invariant plaquette \(p\) satisfies at any tested fraction the same product-chord bound from the nearer time endpoint as in the earlier proof. In particular
\[
 \max_j \beta h_p(W_{t_j})
   \le 5\left[\beta h_p(U)+\beta h_p(V)
                +\sum_{e\in p}(M_{L,e}+M_{R,e})\right].
\]
The two spatial endpoint prices are gauge-invariant; relative gauges only relabel endpoints in the single-link integrals. For m faces with edge-disjoint support, an exponential of a weighted collection of marks with nonnegative total weight ≤1 per face, or of the sum of their maxima, is bounded by this expression face by face. Choose a small fixed \(\theta\), then the weight tilt small enough for the bridge lemma. Integrate each touched link once and retain the exact unmarked convolution on all others. This yields a pointwise majorant \(C^m\) times an actual native marked Wilson step with small spatial tilts at both physical ends of each face and a small temporal tilt at each of the 4m links. Any seam duplicate counts at most twice. The published-style comparison uses exactly the previously verified [joint marked-face dissemination and periodic partition ratio](REPEATED-MIDPOINT-DISSEMINATION-PRIORITY-2026-12-09.md), with its compatible pages, isotropic coupling and \(\log(2+\beta)/N\) hypothesis. Consequences are the original-period normalized moment ≤\(\exp(C_B m)\), or ≤\(\exp(C_B\sum m_i)\) for varying marked pages, and the corresponding one-step norm bound \(\Lambda\exp(Cm)\) by the same pointwise majorant argument. The positive rare cost applies to any event defined by that nonnegative total, by Markov. It is **not** an independent signed compression theorem on multiple noncommuting fractional pages.

## 5. Attribution and falsification disposition

Positive subdivision, scalar Bessel coefficients, the maximal argument, interpolation and dissemination are respectively established or direct consequences of established tools. The verified refined claim is the **endpoint-priced, grid-uniform maximum** on the exact compact kinetic bridge combined with the interacting native Wilson normalization. This is a nontrivial extension of the present manuscript's midpoint input, with priority **unresolved**, not an unsupported claim of a new general theorem. The same mechanism can work for massless Gaussian bridges and must not be sold as physical infrared suppression. The norm of a typical correlated low-action source and signed physical near-zero frequency weight are unestimated; the frozen theorem, readiness B and physical mass-gap status are unchanged.

[Reproducible fixture](verify-maximal-subdivision-bridge.mjs) uses 120 exact checks on nonabelian quaternion increments, including right-to-left endpoint-relative reversal and first-hit triangle signs, and 80 numerical SU(2) Fourier coefficient quadratures. The finite subgroup is a control for the algebra, not physical Wilson data. The endpoint estimate itself follows from the analytic proof. Separate internal referee and a broader priority check of endpoint-sensitive bridge estimates remain open.
