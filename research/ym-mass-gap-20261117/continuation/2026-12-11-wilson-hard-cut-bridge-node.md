# A thermally rare Wilson deletion can create a pole in the changed marked bridge

December 11, 2026 UTC · Track A C/D1 · base fb918c44975259f9d8eecddb18c8f94f1befb389.

**Result.** The [balanced two-cut law bound](manuscript-partial-color/BALANCED-CUT-AFFINITY-PRIORITY-2026-12-11.md) cannot be completed by assuming a fourth moment for the *recalculated* compressed source. In a genuine compact Wilson open-square control with a single thermally arbitrarily rare discarded representation, the hard half-kernel has a regular zero where the actual interior plaquette mark does not vanish. The compressed marked ratio is in \(L^2\) of its balanced endpoint law but in **no \(L^p\) with \(p\ge3\)**. The original conditional mark is bounded by one. A useful replacement estimates the changing source in \(L^2\) directly from marked amplitudes and an envelope on the **original**, not on the singular recalculated, predictor.

## 1. A zero of the genuine compressed two-cut denominator

Use the actual compact SU(2) Wilson open square and its Gauss-invariant class Hilbert space, with \(\pi(dx)=(2/\pi)\sin^2x\,dx\) and orthonormal characters \(\chi_j(x)=\sin((j+1)x)/\sin x\). As in the [exact neutral bridge](2026-12-05-wilson-neutral-bridge-variance-versus-tv.md), the zero spatial-coupling reference transfer is \(K_\beta\) with eigenvalues
\[
 \lambda_j=\left[I_{j+1}(\beta)/I_1(\beta)\right]^4,\quad j\ge0,\quad \lambda_0=1.
\]
This is the true compact temporal link weight, not a heat-kernel substitute. Let \(N=4\) be the original time period, so the antipodal half contains two actual steps. Excise just the exact midpoint projection \(P=|\chi_1\rangle\langle\chi_1|\), \(Q=I-P\). In the true site chart \(C_0=K_\beta^{1/2}QK_\beta^{1/2}\), which commutes with \(K_\beta\) at this reference only. The unmarked original and hard half-kernels are
\[
 k(x,y)=K_\beta^2(x,y),\qquad
 c(x,y)=C_0^2(x,y)=k(x,y)-\lambda_1^2\chi_1(x)\chi_1(y).
\]
All other modes stay in the full heat trace. The actual discarded thermal mass is \(p_0=\lambda_1^4/\sum_{j\ge0}\lambda_j^4\to0\) as \(\beta\to\infty\), because every fixed finite set of \(\lambda_j\)'s tends to one by the [fixed-order Bessel expansion](https://dlmf.nist.gov/10.40.E1). The period does not grow in this comparison.

Put \(y_0=\pi/6\) and \(x_0=\pi/2\). On a small fixed neighborhood \(U\) of \(x_0\), \(k(x,y_0)\) and \(\partial_x k(x,y_0)\) are exponentially small as \(\beta\to\infty\), allowing a polynomial prefactor. To verify that directly for the genuine kernel, start with the normalized central single-link Wilson density \(w_\beta(U)\propto e^{\beta\operatorname{Re}\operatorname{tr}(U)/2}\) on SU(2). Eight-fold convolution followed by class averaging has exactly the \(K_\beta^2\) multipliers. The class-pair distance is bounded below by the difference in angles, hence uniformly by \(\delta>0\) on this neighborhood for every relative conjugation. Any point in the convolution integral has eight increments whose product covers that distance, so at least one increment has group distance at least \(\delta/8\) from the identity. A Haar cap of radius \(\beta^{-1/2}\) gives the normalization lower bound \(c e^\beta\beta^{-3/2}\). Therefore the eight-factor integrand is bounded by \(C\beta^{12} e^{-\beta(1-\cos(\delta/8))}\). Differentiating the final kernel at the smooth representatives costs at most \(C\beta\); the remaining exponential bound is uniform before class integration. This explains the smallness in true kernel units, including the first derivative.

Now \(c(x_0,y_0)=k(x_0,y_0)>0\), but a fixed distance to its left gives \(c<0\) for large β. Since \(\partial_x(-\lambda_1^2\chi_1(x)\chi_1(y_0))=2\lambda_1^2\sin x\,\chi_1(y_0)\) is bounded below on U, the zero \(x_\beta\) is regular and exponentially close to \(x_0\). This is not a diagonal or pointwise positivity assumption for a hard transfer.

## 2. The literal midpoint plaquette is nonzero there

Use the original bounded signed gauge-invariant mark \(V(x)=\cos x=\chi_1(x)/2\) at the intermediate site. The literal marked half is \(M=C_0 V C_0\), not a marker assigned after conditioning. Multiplication by \(V\) has entries \(1/2\) between adjacent character labels and zero diagonal. Hence
\[
 M(x,y)=(K_\beta V K_\beta)(x,y)-
 \tfrac{\lambda_1}{2}\big[\chi_1(x)S(y)+S(x)\chi_1(y)\big],
 \qquad S(x)=1+\lambda_2\chi_2(x).
\]
There is no double-deletion term because \(\langle\chi_1,V\chi_1\rangle=0\). Positivity of the original kernel gives \(|K_\beta V K_\beta|(x,y)\le k(x,y)\) pointwise. At the zero above \(\chi_1(x_\beta)\) is exponentially small and \(\chi_2(x_\beta)=-1+O((x_\beta-x_0)^2)\). Thus
\[
 M(x_\beta,y_0)
 =-\tfrac12 \lambda_1\chi_1(y_0)(1-\lambda_2)
   +O(\beta^{13}e^{-c_0\beta}),\qquad
 1-\lambda_2=16/\beta+O(\beta^{-2}).
\]
It is nonzero for each sufficiently large β. A global vacuum centering subtraction of \(V\) changes \(M\) by a multiple of c, so cannot cancel this nodal value.

This persists in an **actual nonzero spatial Wilson action**. Use
\(R_u=K_\beta^{1/2}e^{uV/2}\), \(B_u=R_u^*R_u\), \(C_u=R_u^*QR_u\) and the same literal \(C_u V C_u\). For each sufficiently large fixed β, continuity of these smooth kernels and first derivatives preserves the regular nodal curve and nonzero mark for all sufficiently small \(u>0\). The trace and \(p_u=\operatorname{Tr}(P(R_uR_u^*)^N)/\operatorname{Tr}B_u^N\) are continuous in u by trace-ideal continuity of the bounded congruences. Thus one can choose genuine \(u_\beta>0\) with \(p_{u_\beta}\le2p_0\to0\). There is no assertion of a fixed nonzero spatial-tilt interval uniform in β, a four-dimensional logarithmic limit, or that this single irrep is the full manuscript cutoff.

On a patch of the zero curve the balanced compressed law has density \(c_u^2/Z_Q\) relative to \(\pi(dx)\pi(dy)\), and the recalculated signed ratio is \(h_Q=M_u/c_u\) off the zero set. In the patch \(|M_u|\) is bounded below at the fixed regulator and the change of variable \(r=c_u(x,y)\) has a nonsingular Jacobian. Haar class weights are positive there. For \(p\ge3\),
\[
 \int |h_Q|^p\,d\nu_Q
 \ \ge\ c_{\beta,u,p}\int_{|r|<\eta}|r|^{2-p}\,dr
 =\infty.
\]
At \(p=3\) the divergence is logarithmic. In contrast the global second-moment integral is bounded by \(\|M_u\|_{S_2}^2/Z_Q\). The original conditional mean lies in \([-1,1]\) since it is the actual positive Wilson bridge expectation of the same V. This separates weighted L² amplitudes from fourth moments of a *changed* conditional field even for arbitrarily rare deletion. The signed hard path need not be a probability off the balanced endpoints, so ordinary conditional Jensen cannot enforce \(|h_Q|\le1\).

## 3. Quantitative replacement: compare the predictor in its actual L² law

For any actual balanced comparison on a finite cutoff, use \(a=B^b/\sqrt Z,\ c=C^b/\sqrt{Z_Q}\) as real kernel amplitudes in their common chart, and \(m_A,m_Q\) as the separately normalized signed marked half-kernels. Denote the two cut measures by \(a^2d\eta,c^2d\eta\). Original \(h_A=m_A/a\) on the positive kernel, and recomputed \(h_Q=m_Q/c\) where \(c\ne0\). Values on cut-null components are immaterial to these norms; any truly singular marked amplitude on \(c=0\) has to be tracked separately if one wants to reconstruct the complete marked pairing. In this analytic control the regular zero patch has zero reference area.

On \(c\ne0\) use \(c(h_Q-h_A)=(m_Q-m_A)+h_A(a-c)\). The [ordered-power affinity argument](manuscript-partial-color/BALANCED-CUT-AFFINITY-PRIORITY-2026-12-11.md#2-ordered-power-proof-and-physical-use) actually bounds the **signed amplitude** error \(d_2=\|a-c\|_{2,\eta}\le\sqrt{2(1-\sqrt{Z_Q/Z})}\). For \(q>1\), write \(\omega=(a^2+c^2)d\eta\). Hölder applied to \(|a-c|/\sqrt{a^2+c^2}\le\sqrt2\) gives the estimate
\[
 \boxed{\ \|h_Q-h_A\|_{2,\nu_Q}
 \le \|m_Q-m_A\|_{2,\eta}+
       2^{1/(2q)}\|h_A\|_{2q,\omega}\,d_2^{\,1-1/q}.\ }        \tag{1}
\]
The bounded \(q=\infty\) version has coefficient \(\|h_A\|_\infty d_2\). This does not use inverse heat or a pointwise lower bound on the compressed kernel. For both complete source legs use (1) separately. The change of their centered covariance at fixed \(\nu_Q\) then costs
\[
 \|h_{F,Q}-h_{F,A}\|_{2,\nu_Q}\|h_{G,Q}\|_{2,\nu_Q}
 +\|h_{G,Q}-h_{G,A}\|_{2,\nu_Q}\|h_{F,A}\|_{2,\nu_Q},
\]
by \(L^2\) contractivity of centering. The separate law change for the **fixed original** predictors is handled by the earlier affinity theorem when their products and means have the requisite two-law moments. In particular no recalculated compressed fourth moment is needed in these steps. The actual norm \(\|m_Q-m_A\|_2\) must still be paid by an original-period marked comparison, and any required original-source moment under the second law must be verified. This is how to change the actual predictors without hiding a failed regularity hypothesis.

**Limits.** This is an exact rare-deletion failure of naive high-moment regularity on genuine compact Wilson pages, not a failure of the prior signed Schatten method or a proof of physical correlation decay. It neither transfers the nodal control to the literal isotropic stress nor pays the active neutral sector inside the retained law. Massless, logarithmic gapless, hidden state and extensive gapped controls remain necessary: a rare-deletion comparison does not distinguish these by itself. The native inverse-5/2 invariant moment and common gap remain open.

[Verification fixture](verify-wilson-hard-cut-bridge-node.mjs) independently computes the actual Bessel spectral sums, roots and nonzero compressed marked values at four couplings; annulus ratios approach \(2^{p-3}\) at \(p=5/2,3,4\). Exponentially tiny positive original kernel entries can be below floating cancellation, so their signs and asymptotics are taken from the compact convolution proof, not from that diagnostic. No separate referee.
