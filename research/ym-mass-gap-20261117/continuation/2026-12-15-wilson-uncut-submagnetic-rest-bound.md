# A volume-uniform signed Wilson rest-shell bound below the magnetic scale

December 15, 2026 UTC · Track A C/D1 · reviewed base da8b18a0530ccbf02e107b148f1f0eb428237759 · research only.

**Result.** For the full spatially uniform signed source of the actual ordered compact SU(2) Wilson Hamiltonian, there are constants \(C,g_*>0\) independent of the number of spatial sites \(V\) and of the original thermal period \(B>0\) such that
\[
 \mu_{S,B}([\eta,2\eta])\le Cg^5/\eta,\qquad 0<g\le g_*,\quad g^2\le\eta\le g.
\]
Here \(g\) is the magnetic coefficient in electric units, and \(\mu\) is the positive commutator measure, not forward or balanced weight. There is no energy or representation cutoff and no \(gV\) restriction. At rest this is entirely timelike. At \(\eta\asymp g\) the bound is \(O(g^4)\); it also covers submagnetic shells down to \(g^2\). It is not a shrinking-\(\eta\) estimate at fixed \(g\) or a continuum result.

## Setup and local cohomology

Use the [ordered transfer and source identification](2026-12-12-wilson-electric-guard-light-front.md) at each finite torus first. On the gauge-invariant subspace of the full tensor product of link \(L^2(SU(2))\), write \(H=K-gW\), \(K=-\frac12\sum_e\Delta_e\), \(W=\frac12\sum_p\chi_1(U_p)\). The harmless constants from the actual Wilson magnetic action have no positive-frequency entries. The original rest mark is \(V^{-1/2}(H+2gW)\). Write \(\mu_F\) for the positive-frequency measure of an **unnormalized** self-adjoint sum \(F\) with \(V^{-1/2}\) applied in its matrix elements: a pair of energies \(E_m>E_n\) has weight \(V^{-1} Z^{-1}(e^{-BE_n}-e^{-BE_m})|F_{mn}|^2\). Denote \(\mu_{H+2gW}\) by \(\mu_{S,B}\). Real thermal weights are always for the exact Hamiltonian, original period and Gauss space.

The extensive electric spectrum lies in \(\frac12\mathbb Z\) even without Gauss restriction. Its adjoint action on bounded operators is periodic with \(T=4\pi\) and on a local operator acts through only the links of its support. With \(\alpha_t(F)=e^{itK}Fe^{-itK}\), set
\[
 {\cal E}F=T^{-1}\int_0^T\alpha_t(F)\,dt,\qquad
 {\cal I}F=iT^{-1}\int_0^T(t-T/2)\alpha_t(F)\,dt .
\]
These are weak operator integrals, preserve support and gauge invariance, and have norms at most 1 and \(T/4\). Integration by parts as a form on \(D(K)\) gives \([K,{\cal I}F]=(1-{\cal E})F\). In particular \({\cal I}F\) maps \(D(K)\) into itself and has bounded commutator; this follows directly by testing the form on \(D(K)\) in the characterization of the domain of \(K^*=K\). Repeated commutators of \(K\) with *arbitrary* bounded Wilson terms are not assumed bounded. For Hermitian \(F\), \({\cal I}F\) is anti-Hermitian.

Conjugate successively by \(e^{g^j A_j}\), \(1\le j\le5\), taking \(A_j={\cal I}V_j\), with \(V_j\) the coefficient at order \(g^j\) immediately before the \(j\)-th step. Its off-diagonal part is canceled by \([A_j,K]=-(1-{\cal E})V_j\). This produces an exact unitary \(U\) and
\[
 \widetilde H=UHU^*=K+D+R,\quad D=\sum_{j=1}^5g^j D_j,\quad [K,D_j]=0,\quad R=O_{\rm loc}(g^6).
\]
All coefficients are gauge invariant, translation covariant and bounded finite-range interactions. The remainder is bounded in an exponentially weighted interaction norm, not just on an electric band. To verify uniformity, expand one conjugation of a bounded finite-range input by nested commutators, always retaining the union of supports. At step \(k\) at most \(C(k+1)\) generator terms can intersect the union because each term has bounded support cardinality, incidence, and diameter. The \(n!\) resulting bound cancels the exponential denominator, and the exponential diameter weight costs at most another constant to the \(n\)-th power. In the product of the five exponentials, multinomial denominators give the same convergence bound with a constant factor per nested commutator. Summing over roots at a given site costs only a polynomial of the diameter (or a small reduction in the exponential weight). For input \(K\), use \(e^{u A}Ke^{-u A}-K=\int_0^u e^{vA}[A,K]e^{-vA}dv\) on the invariant domain; the integrand starts with the bounded finite-range \([A,K]\). These arguments give uniform local remainders after retaining precisely the Taylor terms of total degree \(\le5\). Commutators of these interactions are bounded in a slightly smaller weighted norm by the product of the input local bounds: pair only overlapping supports, absorb their polynomial sizes in the weight loss. No claim of an infinite-order convergent normal form is made.

Let \(W_o=W-{\cal E}W\). At orders one and two the exact signs are \(A_1=-{\cal I}W_o\), \(D_1=-{\cal E}W\), \(D_2=-\frac12{\cal E}[A_1,W_o]\). The same regularization and rest-source signs as in the [actual six-loop lower](2026-12-14-wilson-six-loop-opposite-slope-rest.md) are essential. The use of an integer-spectrum normal form is a specialization of the prethermal mechanism of [Abanin, De Roeck, Ho and Huveneers](https://arxiv.org/abs/1509.05386); their quantum-spin framework is not being invoked as a theorem about unbounded compact link energies. The domain and support argument above gives the finite order used here. No novelty claim is made for the mechanism.

## Signed source and two off-electric inversions

In the rotated frame take \(Q=\widetilde H-D=K+R\). Then \([\widetilde H,Q]=[D,R]=O_{\rm loc}(g^7)\). This step is why one uses \(Q\), rather than commuting \(K\) twice with \(R\), which need not have two bounded electric derivatives. It is a control on matrix elements of \(\widetilde H\) itself and not an identification of electric and physical energies. On positive-frequency pairs the transformed stress is \(2Q+2(gUWU^*+D)\), since the omitted \(-\widetilde H\) is strictly diagonal.

Write \(gUWU^*+D=J+T_o+E_0\) by keeping orders 1 through 5, with \(J\) the electric-diagonal polynomial and \(T_o\) its complement. The first-order diagonal part vanishes and the second equals \(-g^2D_2\); hence \(J=O_{\rm loc}(g^2)\), \([K,J]=0\), \(T_o=O_{\rm loc}(g)\), \(E_0=O_{\rm loc}(g^6)\). Solve the formal equation \([K+D,Y]=T_o\) through degree five on the off-electric subspace, applying \({\cal I}\) to each coefficient after moving the contributions from \([D,Y]\) to the right. That subspace is invariant under \([D,\cdot]\) because \(D\) commutes with \(K\). Solve similarly \([K+D,X]=Y\) through degree five. These are finite polynomials with \(X=X^*\), \(Y=-Y^*\), both \(O_{\rm loc}(g)\). Thus exact bounded form identities read
\[
 T_o=[\widetilde H,Y]+E_1,\qquad Y=[\widetilde H,X]+E_2,\qquad
 E_i=O_{\rm loc}(g^6).
\]
The commutators with \(R\) are bounded, and the ones with \(K\) are paid by a single application of \({\cal I}\) in each construction. On a true positive energy difference \(\omega\) one gets \((T_o)_{mn}=\omega^2X_{mn}+\omega(E_2)_{mn}+(E_1)_{mn}\). This is a statement about matrix elements and never asserts that a second unbounded operator power may act on all the relevant domains.

## Thermal shell estimate with no volume loss

For any bounded self-adjoint localized interaction sum \(F=O_{\rm loc}(f)\) in the transformed frame, the per-site commutator satisfies
\[
 V^{-1}\|[F(t),F]\|\le C f^2(1+g|t|)^3 .
\]
In the interaction picture of \(K\), all supports and norms are unchanged, so \(D+R\) obeys the ordinary commutator-chain bound (time-ordered iteration, each next support intersects the previous one) \(Cf^2\exp(-c(d-vg|t|))\) for the pair of anchored terms at distance \(d\). For exponentially localized terms first sum over their support radii with a loss in exponent. Combine the resulting bound with the trivial pair norm bound, then sum pair distances: the ball of radius \(O(1+g|t|)\) contains \(O((1+g|t|)^3)\) sites and the exterior exponential contributes at most the same order. The full-space argument bounds the norm after restricting to Gauss space; no comparison of Gibbs sectors is used.

The [positive odd compact-time filter](2026-12-15-wilson-finite-ball-magnetic-shell.md), e.g. \((\omega/\eta)\mathrm{sinc}(\omega/(4m\eta))^{2m}\) with fixed \(m\ge2\), majorizes a positive multiple of the indicator of \([\eta,2\eta]\), is nonnegative on positive frequencies and uses only \(|t|\le1/(2\eta)\) with Fourier \(L^1\) norm uniformly bounded. Therefore \(\mu_F([\eta,2\eta])\le C f^2 L_\eta\), where \(L_\eta=(1+g/\eta)^3\), at any \(B\). Apply this to anti-Hermitian variables after multiplying by \(i\). For \(J\) we do better: the exact positive first moment is \(\langle[J,[\widetilde H,J]]\rangle/(2V)\). As \([K,J]=0\), the double commutator contains only \(D+R\); its bound is \(Cg^5\) per site. Thus \(\mu_J([\eta,2\eta])\le Cg^5/\eta\). Positivity and the triangle inequality for the array of weighted pair amplitudes, then the square bound for a fixed number of terms, give
\[
 \mu_{S,B}([\eta,2\eta])
 \le C\left[g^5/\eta+L_\eta\left(g^{14}/\eta^2+g^2\eta^4+g^{12}(1+\eta^2)\right)\right].
\]
The \(g^{14}/\eta^2\) term uses the exact energy-difference multiple of \(Q\), namely \([\widetilde H,Q]\). Each term in the parentheses times \(L_\eta\) is bounded by \(Cg^5/\eta\) on \(g^2\le\eta\le g\); e.g. \(g^{14}L_\eta/\eta^2\le 8g^{17}/\eta^5\le 8g^5/\eta\). This estimate retains every common thermal energy, near degeneracy in the window, and the full signed source with its exact \(V^{-1/2}\) normalization.

## Falsification and interpretation

The genuine opposite-slope six-loop line is not canceled: at order \(g^2\) the effective signed mark includes the **nonzero** connected \(-2D_2/\sqrt V\) term. Its rest pair weights are consistent with the bound, including the extra thermal factor for the dilute lower. The new estimate controls all other physical pairs in the same frequency band and does not require the system to lie in any one electric shell. The moving first-shell result is spacelike and does not constrain this rest theorem. No input supposes that the Gibbs state is locally vacuum-like, that thermal contributions are independent, or that the Wilson measure has a gap. Generic oscillators/Maxwell cannot validate the compact cohomology in the required continuum regime; the estimate itself does not exclude gapless, log-soft, or hidden weight below the admitted frequency window. A weighted inverse moment does not follow: \(g^5/\eta\) actually worsens as \(\eta\) decreases at fixed \(g\), and there is no physical calibration or passage to the asymptotically free continuum in this estimate. The useful next test is a Wilson-specific bound on the actually surviving \(J\) before division by \(\eta\), not merely increasing the normal form order.

[Exact algebra and exponent checker](verify-wilson-uncut-submagnetic-rest-bound-2026-12-15.mjs) uses 31 independent-input finite matrices with a degenerate electric block, their nonzero sign and retained-block controls, and 11 window exponent checks. It tests both recursively solved cohomologies and the complete native source sign with all five grades; it does not replace the operator, locality or spectral proof above.
