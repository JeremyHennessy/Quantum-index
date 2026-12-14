# A pressure-free fixed-coupling frequency band of the actual hot Wilson stress

December 14, 2026 UTC · Track A C/D1 · base afdfbaccc702188ddd5c5e46decfe4324b459144. Filled compact SU(2) cubic spatial tori \(4\mid L,\ L\ge8\). Original period, time refinement first and then the hot electric limit at each fixed spatial lattice. The hot clock is the actual rescaled temporal one, not spatial transfer. No assertion is made about a simultaneous spatial and isotropic physical limit.

**Result.** At every sufficiently small **fixed** magnetic tilt \(z>0\), the complete signed hot Wilson rest source has strict positive mass at least \(c z^2\) on one volume-independent two-sided hot-frequency band. The same is true of the original near-rest packets described below. The lower band edge no longer costs a static pressure or susceptibility bound: the center-conditioned magnetic mean may have a large static norm, but its actual time derivative is uniformly \(O(z)\) in spatial square norm. This is a lower on one nonzero-frequency band, not a gap or an upper on arbitrarily soft spectral mass.

## 1. Original clock and the center-conditional derivative estimate

Use the [actual hot Gauss clock](2026-12-14-wilson-hot-gauss-dynamics.md) with \(H=\sum_e |p_e|^2+z W\), \(F_q=\tfrac12\operatorname{tr}U_q\), \(W_q=1-F_q\), \(W=\sum_q W_q\), and \(L G=\{G,H\}\). The actual thermal conditional \(p\mid U\) is Gaussian of covariance \(P_U/2\), where \(P_U\) is the horizontal projection. Let \(W_b=\sum_q b_q W_q\) for a real face profile \(b\), and let \(QW_b\) be its conditional mean given all adjoint links. Expected values and all norms in this section are in the unchanged interacting hot Gibbs law.

Given adjoint links, write each lift as \(U_e=s_e\widehat U_e\) with edge signs \(s_e=\pm1\), and \(\eta_q=\prod_{e\in q}s_e\). The exact sign law from the [conditional sign calculation](2026-12-14-wilson-hot-sign-innovation.md) is proportional to \(\exp(z\sum_q F_q(\widehat U)\eta_q)\). The horizontal Gaussian and determinant Jacobian are unchanged by center flips. The influence matrix between edge signs has row and column sums at most \(12 z\). Indeed a single edge belongs to four faces and each face adds at most three other signs of variation at most \(z\). Use [Föllmer's conditional Gibbs covariance inequality](https://doi.org/10.1016/0022-1236(82)90053-2) with the resolvent \((I-C)^{-1}\). For \(z\le z_0\) with \(12z_0<1\), its rows and columns sum to an absolute constant and its tail past radius \(n\) is \(O((12z_0)^n)\). Consequently
\[
 \|W_b-QW_b\|_2\le C\|b\|_2,\qquad
 |\operatorname{Cov}_s(\eta_q,\eta_{q'})|\le C e^{-c d(q,q')}.
 \tag{1}
\]
For the norm, use the oscillation envelope \(2\sum_{q\ni e}|b_q|\) and bounded edge-face multiplicity. Independently, \(|E_s\eta_q|\le4z\): integrate one edge sign in that face, whose conditional mean is a hyperbolic tangent with argument of absolute value at most \(4z\). These are sign-conditional estimates with no assumption on the marginal of the adjoint field.

To differentiate \(QW_b\), choose the given \(U\) itself as lift in the finite sign sum; the resulting conditional mean is smooth and unchanged under changing the lift. For an invariant link derivative \(\partial_e\), the exact single-face derivative of \(Q F_q\) is
\[
 (\partial_e F_q)E_s\eta_q
  + z F_q\sum_{q':\,e\in q'}(\partial_e F_{q'})
                          \operatorname{Cov}_s(\eta_q,\eta_{q'}).    \tag{2}
\]
This includes the derivative of the normalized conditional density. The first coefficient is local \(O(z)\), the second exponentially localized \(O(z)\) by (1) and bounded compact derivatives. Both operator row and column sums from face profiles to link derivatives are \(O(z)\). Thus pointwise \(|\nabla QW_b|\le C z\|b\|_2\). Since a position-only mark has \(L G=2\langle p,\nabla G\rangle\), the exact Gaussian fiber gives
\[
 \boxed{\ \|L QW_b\|_2\le C z\|b\|_2.\ }                           \tag{3}
\]
Gauge invariance descends (2) to the true quotient, and using the bound \(P_U\le I\) does not assume independence of momenta. No Poincaré or decay claim is made for \(QW_b\) itself. Its static variance is not subtracted from the original spectral measurement.

## 2. Both actual derivative moments with no pressure cost

First,
\(\|L W_b\|_2^2=2 E_z|\nabla W_b|^2\), since the gradient of the original gauge-invariant mark is horizontal. There is a uniform lower \(c\|b\|_2^2\). To see it, at a link \(e\) condition on the adjoint links and on signs outside the union of all edges of faces incident on \(e\). This union has bounded cardinality and touches boundedly many action terms, so the conditional density of the remaining signs dominates a fixed multiple of uniform for bounded \(z_0\). Each incident face has a distinct complete sign monomial within this union. Their orthogonality under uniform signs bounds the local squared force below, after averaging exactly, by \(c\sum_{q\ni e} b_q^2|\nabla_e F_q|^2\) in any lift.

It remains to bound \(E_z|\nabla_e F_q|^2\) below for a single incident link, not on a globally typical event. Under the [actual same-torus auxiliary law](2026-12-14-wilson-periodic-center-neutral.md), condition on \(v\) and all other links. When both endpoint radii of \(e\) are at most a fixed \(M\), the compact one-link density dominates \(c_M\) times Haar, because its auxiliary alignment exponent and the four incident magnetic terms have bounded oscillation. The event has probability at least \(1/2\) by the [uniform radial moment](2026-12-14-wilson-radial-chessboard.md), with no conditional typicality assertion. Haar integration varies the plaquette word uniformly by left/right multiplication or inversion. In the round metric it integrates \(1-F_q^2\) to \(3/4\) (or the same fixed positive number times a common metric factor). This pays the required force lower for all real weights, including cancellation-prone opposing weights.

Next \(\|L^2 W_b\|_2^2\le C\|b\|_2^2\). For smooth gauge-invariant polynomial-momentum observables the reduction bracket is the restriction of the upstairs bracket, and Gibbs Hamiltonian integration gives \(E\{F,G\}=E[(LF)G]\). Take \(F=W_b\), \(G=L^3W_b\); skew symmetry of \(L\) yields
\[
 \|L^2W_b\|_2^2=-\sum_{p,q} b_p b_q E\{W_p,L^3 W_q\}.
 \tag{4}
\]
There is a direct fiber justification of this particular bracket identity: \(W_b\) depends only on position and its gradient is horizontal. At fixed regular \(U\), its bracket with a polynomial is the momentum derivative in direction \(\nabla W_b\); Gaussian integration by parts on that same horizontal fiber gives \(2\langle p,\nabla W_b\rangle=LW_b\). Thus no integration boundary near singular quotient coordinates is needed. Skewness and the generator domain for iterated local polynomial observables follow from the complete energy-preserving flow at fixed graph, by polynomial moment domination of difference quotients. Each local \(L^3 W_q\) is supported in a fixed link neighborhood of \(q\) because the upstairs Hamiltonian has bounded interaction range. Its coefficients in link momenta are bounded smooth finite-order derivatives of compact plaquette functions. Thus the bracket with \(W_p\) is literally zero for distant supports and has bounded expectation for nearby pairs by \(p\mid U\sim N(0,P_U/2)\). Its row and column sums in (4) are bounded independent of volume. This avoids estimating the \(L^2\) norm of a sum of even momentum marks by pretending their covariances vanish.

## 3. A strict band of the complete source, at each fixed small coupling

Write \(E_I\) for the true spectral projector of the skew generator \(L\), using real frequency \(u\) for its self-adjoint version. For the low end, (1) and (3) give
\[
 \|E_{|u|\le a} L W_b\|_2
 \le a\|W_b-QW_b\|_2+\|LQW_b\|_2
 \le C(a+z)\|b\|_2 .
\]
The high end above \(D\) has norm at most \(C D^{-1}\|b\|_2\) by (4). Choose \(a>0\) and a reduced \(z_0>0\) small enough, and \(D>a\) large enough, relative to the force lower. The annulus \(a<|u|<D\) then has \(\|E L W_b\|_2\ge c\|b\|_2\); endpoints may be moved slightly outwards while retaining a positive margin. No static variance \(E W_b^2\) or good set of magnetic parameters was used.

For the literal site profile \(f\), take the original two-endpoint kinetic weights \(a_e^f\) and four-corner magnetic weights \(b_q^f\). Put \(H_f=\sum_e a_e^f |p_e|^2+z W_{b^f}\), \(S_f=H_f-2zW_{b^f}\). The actual classical local energy cancellation is
\[
 L H_f=2z\sum_{q,e\in q}(b_q^f-a_e^f)\langle p_e,\nabla_e W_q\rangle .
\]
Conditional momentum covariance and bounded compact derivatives give \(\|L H_f\|_2\le Cz\|\nabla_{\rm lat} f\|_2\), by summing the squared local weight differences. At rest it vanishes exactly; for \(\|\nabla_{\rm lat} f\|_2\le\varepsilon\|f\|_2\) the corner averages have norm \(\|b^f\|_2\ge c'\|f\|_2\), by comparing each orientation's average to a translated vertex coefficient and using the discrete gradient. Choosing \(\varepsilon>0\) sufficiently small and taking the reverse triangle inequality on the strict annulus yields \(\|E L S_f\|_2\ge c z\|f\|_2\). Since \(|u|\le D\) and the real stationary thermal correlation has an even spectral measure, the **positive** branch has
\[
 \mu_{\mathrm{hot},S_f}((a,D))\ge c_* z^2\|f\|_2^2 .
\]
This holds for every sufficiently small fixed \(z>0\), simultaneously for all admitted volumes and profiles. It includes nonzero sufficiently small lattice momenta and the exact signed rest profile; the staggered null fails the gradient gate as it must. The exact [Gauss hot-clock weak convergence](2026-12-14-wilson-hot-gauss-dynamics.md) transfers the lower by Portmanteau at each fixed graph, in the original forward law after \(u=B\omega/\sqrt{B\Delta}\) rescaling. Midpoint normalization agrees in that fixed-graph ordered limit on the bounded band. This is **not** a uniform semiclassical error estimate in \(L\), and the shrinking physical position of the band is explicit.

The derivative bound leaves room for arbitrarily large static mass or sufficiently low moving mass, since multiplication by \(u^2\) suppresses it. Massless Maxwell, hidden soft states and logarithmically softened low spectra can all pass finite-band lower tests. The result cannot be used as a spectral gap, an unweighted infrared upper, or the missing inverse-5/2 bound, but removes the previous pressure good-set restriction from this specific dynamical signature of the original mark.

[Checks](verify-wilson-hot-pressure-free-annulus-2026-12-14.mjs): 24 normalized sign-gradient finite differences, 288 sign-star lower checks, 12 derivative low-band controls allowing arbitrary static mass, and one exact rotor Gibbs-bracket sign check. None is a substitute for the physical scale limit.
