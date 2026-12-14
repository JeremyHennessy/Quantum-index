# Actual interacting radial law: decay of the link-conditioned part, and a local formula for the unpaid mean

December 14, 2026 UTC · Track A C/D1 · base 9c8cb2c5cd6698f53b1f10e6b85e77c134780cc9. Ordered compact SU(2) Wilson Hamiltonian on cubic spatial tori with \(4\mid L,\ L\ge8\); original period \(B\), \(0\le z=Bg\le z_*\). No simultaneous isotropic limit.

**Result.** In the actual interacting same-torus limit \(\mathcal P_z\) of the periodic Wilson Gauss law, the entire covariance of bounded radial observables **conditional on the initial spatial links**, averaged in absolute value over those links, decays exponentially in spatial lattice separation. The estimate allows all moderate fields and their joint tails; it is not a high-pass bound. Moreover the link-dependent conditional mean of a bounded local radial mark is exponentially approximated in \(L^1\) by a genuine finite-domain zero-boundary Gaussian mark built from the links in its neighborhood. Thus for the remaining ambient term there is an explicit local link observable, not arbitrary sensitivity to remote Gaussian boundary data. Its covariance under the actual determinant-weighted link law is still unpaid. An odd-source controlled example is an adjoint-transported two-point field, for which conditional means vanish; this is *not* the even neutral stress trace.

## 1. Full interacting link law and its conditional field

From the [exact periodic original-period limit](2026-12-14-wilson-periodic-center-neutral.md), after removing the independent common center bit, use
\[
 d\mathcal P_z(v,U)\propto
 e^{-zW(U)-\frac14\sum_{e=x\to y}|v_x-O_ev_y|^2}\,dv\,dU,\qquad O_e=\operatorname{Ad}_{U_e}.
\]
All link variables are included, not conditioned to be flat, independent, or typical in a free Haar model. Let \(L_U\) denote the self-adjoint connection matrix with form \(Q_U(f)=\sum_e|f_x-O_ef_y|^2\) (complexify when needed). Given \(U\), \(v\) is exactly centered Gaussian with covariance \(2L_U^{-1}\) for almost every link sample. Indeed, two plaquette holonomies with different fixed axes at one vertex rule out any nonzero parallel field on the connected torus. That property holds outside a Haar null set, and the link marginal, as a marginal of the positive integrable joint density, is absolutely continuous. Its density is proportional to \(e^{-zW(U)}(\det L_U)^{-1/2}\); it is not ordinary Wilson Haar law. The determinant is not replaced by a constant. Connection and Gaussian conventions are standard; see [Kenyon §2](https://arxiv.org/pdf/1001.4028#page=3) for the independent definition of the vector-bundle graph Laplacian.

## 2. True multiblock costs down to moderate radii

Partition into cubes of side two. At the lower corner of each cube select the elementary \(xy\) and \(xz\) plaquettes through that corner. They share one edge, but each has a unique edge. Under product Haar inside the cube the two based holonomies are independent Haar: fix all other links and integrate one separate edge per plaquette. This is only the reference for an event cost, not a statement of independence under \(\mathcal P_z\).

Call the link block good if
\[
 M=(I-H_1)^*(I-H_1)+(I-H_2)^*(I-H_2)\ \ge\delta I,
\]
where \(H_i\) are the two adjoint holonomies. This is gauge invariant. Under Haar, write each SU(2) holonomy as \(\cos t_i+\sin t_i\,u_i\), with independent uniform axes \(u_i\in S^2\) and angle density \((2/\pi)\sin^2t_i\,dt_i\). Its contribution to \(M\) is \(4\sin^2t_i(I-u_iu_i^\top)\). Thus \(\lambda_{\min}(M)\ge4\min_i\sin^2t_i(1-|u_1\cdot u_2|)\). Conditional on the angles, \(|u_1\cdot u_2|\) is uniform on \([0,1]\). Use \(E(\sin^{-2}t_i)=2\) and \(\max(a,b)\le a+b\): the Haar bad probability is at most \(\delta\). The estimate fails for a common abelian axis, even with large individual rotation angles.

Now condition on \(v\) and all links outside the twelve interior cube edges. If all its eight radii are at most \(R\), the oscillation of the link-dependent exponent over that cube is at most \(12R^2+2z_* P_b\), where at most 48 plaquettes touch the changed edges. This bounds the *normalized* conditional density ratio to Haar by \(K_R=\exp(12R^2+96z_*)\), uniformly in boundary fields, orientations and volume. There is no small-z expansion. For any specified set of \(k\) disjoint spatial cubes, expand each bad event by allowing either one of eight high-radius sites or the moderate conditional bad event. Interior link sets are disjoint, so condition and iterate the \(K_R\delta\) bound for the latter events with all \(v\) fixed; the other selected events remain measurable outside those links. For the specified distinct high sites use the [actual original-law radial chessboard bound carried to this limit](2026-12-14-wilson-radial-chessboard.md), not any uniform small-field assumption. This gives simultaneous cost
\[
 \mathcal P_z(\text{all specified }k\text{ cubes bad})
 \le p^k,\quad
 p=8C_{z_*}(1+R)^{-3}+K_R\delta.
\]
Here the safe power 3 is weaker than \(4-1/N\); \(N=L^3\). Choose fixed \(R\) large and then fixed \(\delta>0\) small to make \(10p^{1/4}<1/2\). Exactly the two rotating axes, not just the elimination of exceptional radii, provide a contraction at ordinary radii.

## 3. Relative resolvent through the good blocks

A qualified cube controls its **entire** vector mass. Transport from its root along each four-edge plaquette; Cauchy gives \(\delta|f_0|^2\le8Q_{\rm cube}\). From the root to any site use a path of length at most three, giving \(\sum_{x\in b}|f_x|^2\le16|f_0|^2+48Q_{\rm cube}\). Hence
\[
 Q_U(f)\ge \alpha\sum_{x\ {\rm in\ good\ cubes}}|f_x|^2,\qquad
 \alpha=(128/\delta+48)^{-1}.
\]
There is deliberately no global deterministic gap assumption. Give coarse edges cost one when both endpoint cubes are good and zero otherwise; denote the resulting pseudodistance between supports by \(d_g(S,T)\), with supports mapped to their cubes. A simple length-m block path paying less than \(m/2\) must visit more than \(m/4\) distinct bad cubes: each bad cube meets at most two edges of a simple path. Summing over bad subsets and all self-avoiding paths starting from \(S\) with \(m\ge \ell=\operatorname{dist}_{\rm block}(S,T)\) gives probability at most \(C|S|e^{-c\ell}\) that \(d_g(S,T)<\ell/2\). To see the path implication, take a minimal-cost path and erase loops, which cannot increase cost. An open path count \(6\cdot5^{m-1}\), the subset factor \(2^{m+1}\) and the simultaneous \(p^{m/4}\) bound suffice. The probability does not grow with the size of \(T\), even when \(T\) is the whole exterior.

For fixed links let \(\psi(x)=\min(d_g(S,x),d_g(S,T))\). It is zero on \(S\), constant on \(T\), and varies only on good-good crossing edges. With \(D=\exp(\eta\psi)\), the real part of the conjugated quadratic form differs from \(Q_U\) by the same-bond bilinear terms weighted by \(\cosh(\eta(\psi_x-\psi_y))-1\); skew terms are purely imaginary. With degree six,
\[
 \Re\langle f,DL_UD^{-1}f\rangle
 \ge Q_U(f)-6(\cosh\eta-1)\sum_{\rm good}|f_x|^2
 \ge \tfrac12 Q_U(f)
\]
for a fixed positive \(\eta\) with \(6(\cosh\eta-1)\le\alpha/2\). Preconditioning by \(L_U^{-1/2}\) bounds the inverse of the resulting accretive matrix by 2. Use \(D\) or \(D^{-1}\) to place the positive exponential factor on the required Green matrix entry. For any \(f,g\) supported respectively in \(S,T\),
\[
 |\langle f,L_U^{-1}g\rangle|
 \le 2e^{-\eta d_g(S,T)}
       \big(\langle f,L_U^{-1}f\rangle
            \langle g,L_U^{-1}g\rangle\big)^{1/2}.
\]
This is a relative form of the ordinary weighted resolvent argument, not a fixed energy shift or a uniform lower bound on the smallest eigenvalue. The denominator is the *actual* local conditional covariance. Bad clusters and possible low global eigenvalues were not deleted.

## 4. Exact consequences for the two different covariance terms

For two Gaussian subvectors the maximal correlation between centered square-integrable functions is at most the operator norm of the whitened cross-covariance. To verify this, whiten the marginal covariances, singular-value-decompose the cross block, and use the orthonormal Hermite basis in each variable. Conditional expectation sends a chaos of degree \(j\) to the corresponding tensor product with singular values bounded by \(\rho^j\); independent surplus coordinates map to zero outside constants. Thus the norm is at most \(\rho\), or at most \(\rho^2\) for centered even functions. This is ordinary Gaussian second quantization (see [Janson’s conditioning chapter](https://www.cambridge.org/core/books/gaussian-hilbert-spaces/658C87D5A0E7FB440FC34D82B08167FC/listing)), not a physical spectral comparison. Here \(\rho_U\le\min(1,2e^{-\eta d_g})\); after averaging over links we get
\[
 E_z\big|\operatorname{Cov}_z(F(v_S),G(v_T)\mid U)\big|
 \le C|S|e^{-c\ell}\|F\|_\infty\|G\|_\infty .
\]
The exact relevant even \(R_p=\prod_{xy\in p}L(r_xr_y/2)\) from the leading neutral plaquette response is allowed at its complete bounded values. No spatial differencing removes it.

For local means \(m_F(U)=E_z(F(v_S)\mid U)\), put \(T\) all blocks outside a radius-\(h\) neighborhood of \(S\). By the Gaussian Schur identity the covariance on \(S\) after conditioning on \(v_T\) differs from the original covariance by a positive matrix bounded by \(\rho_U^2\) times the original covariance, in form norm. The conditional precision in the interior is the principal Dirichlet matrix of \(L_U\): it uses only the interior links and diagonal degrees. In particular, when \(v_T=0\) it is centered, with no exterior input. Let \(m_F^D(U)\) be the expectation for this exact Dirichlet Gaussian. If \(\rho_U^2\le1/2\), the centered Gaussian relative entropy formula and \(|-\log(1-\lambda)-\lambda|\le\lambda^2\) for \(\lambda\le1/2\) give \(L^1\) density difference at most \(C\sqrt{3|S|}\rho_U^2\) (Pinsker). On the exceptional link event use \(2\|F\|_\infty\). Hence \(E_z|m_F(U)-m_F^D(U)|\le C_S \|F\|_\infty e^{-c h}\). This comparison is for the complete conditional mean, not a boundary field whose influence was assumed away. For two separated supports choose \(h<\ell/3\): their full ambient covariance is the covariance of these disjointly supported Dirichlet **link** marks under \(e^{-zW}(\det L_U)^{-1/2}dU\), up to an exponentially small additive error. There is no independence claim for that link law. The even scalar stress-source reduction still needs its own physical normalization and comparison.

For an example with no such unpaid mean, insert an arbitrary norm-one matrix \(P(U)\) between \(v_x,v_y\), depending only on the links and transforming covariantly (in particular an adjoint path transporter). At fixed \(U\) only its conditional centered cross covariance contributes. The relative bound gives an integrand bounded by \(\rho_U \sqrt{E(|v_x|^2\mid U) E(|v_y|^2\mid U)}\) by Cauchy on the whitened block. \(p=3\) in the radial moment bound and Jensen give a uniform \(L^{3/2}\) bound on the square root; Hölder with the exponentially small metric event then yields \(|E v_x^\top P(U)v_y|\le C e^{-c\ell}\). This gauge-invariant color-line observable is not the physical normalized scalar; it says neither that the neutral determinant covariance decays nor that the scalar states form a gapped dense family.

For bounded fixed-support chart marks on the **original** compact periodic law, the [all-coordinate bridge comparison](2026-12-14-wilson-gauge-aligned-bridge.md) gives an additional \(C\beta L^3\|F\|_\infty\|G\|_\infty\) error for the conditional covariance bound, with \(\beta=B\Delta\). In detail, if two joint laws differ in total variation by \(\epsilon\), a bounded conditional mean of a mark shifts by at most \(4\epsilon\|F\|_\infty\) in \(L^1\) of either compared marginal: combine total variation of the weighted marginal and that of the unweighted marginal. Apply this to \(F,G,FG\), telescope the two products and change the marginal. This transfers an *absolute* bounded chart result, not a stress-weighted estimate; no claim at volumes or normalizations not paid by that error.

## 5. Falsification, verification and exact next step

A transverse Maxwell or coherent common-axis adjoint law does not provide the requisite two-axis coercivity. Even in a uniform local Gaussian screen, a random common variance \(A\in\{1,2\}\) can multiply independent conditional site normals: the conditional covariance of \(\cos v_x,\cos v_y\) vanishes at every distance, while the ambient covariance is \(\tfrac14(e^{-1/2}-e^{-1})^2>0\). It is exactly the remaining covariance of local link mean analogues. Thus this result cannot discard hidden neutral states, imply any stress inverse moment, or rule out logarithmically soft spectra. It makes no signed-magnetic positivity, perimetric relative-error, dense-family, or isotropic claim. The rare-field control is integrated under the true interacting marginal and not a clipping of the source. The [internal fixture](verify-wilson-two-axis-screen-2026-12-14.mjs) checked 256 holonomy cases and common-axis controls, 64 relative form tests, 64 independent residual-checked inverse block tests, all 16,380 path-pattern cases through length 12, and the exact random-variance obstruction. Analytic arguments, not these finite tests, establish the ranges stated above.

**Next:** establish connected decay for the explicit local Dirichlet link predictors in the determinant-weighted interacting law, or prove that the calibrated scalar stress removes this covariance with a controlled physical cost. Do not infer this from local coercivity or the charged/color-line result. The inverse-5/2 target, physical null exclusion and common gap are unchanged.
