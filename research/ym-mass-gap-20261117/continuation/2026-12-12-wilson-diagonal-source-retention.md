# Diagonal Wilson bridges retain the complete signed curvature response

December 12, 2026 UTC · Track A C/D1 · exact base d4cca6f163b66fcbd0d5456e1bb071676d7611a2 · branch-only research.

**Result.** On the actual time-refined compact SU(2) Wilson lattice, a short block of length \(\ell\) with **equal left and right gauge-field anchors** has an exact signed local source whose free electric diagonal contact is known. After subtracting that contact, the interaction correction to a local electric mark is \(O(\gamma\ell/\kappa)\), exponentially local with the **same** prefactor, uniformly in volume and in the diagonal anchor. There is no inverse short-time endpoint derivative loss. The opposite-signed magnetic mark still reads the actual anchor curvature. At nonzero axial Fourier momentum, two fields with all plaquette actions \(O((\kappa\gamma)^{-1})\) already give distinct normalized conditional means when \(\gamma\ell\) is small enough. At the larger still-near-flat scale \(O((\kappa\gamma)^{-1/2})\), the difference is of the natural cell-source size and survives arbitrary spatially spread changes of disjoint links. This is a source-specific obstruction to uniform conditional flattening, not a quantitative thermal probability estimate or a proof about the low positive spectrum.

## 1. Original setting and exact electric subtraction

Use a finite three-dimensional periodic cubic spatial graph of side lengths at least four, unit-quaternion metric and positive parameters \(\kappa,\gamma\). The exact time-continuum Wilson Hamiltonian is \(H=(2\kappa)^{-1}\sum_e(-\Delta_e)+\gamma\sum_p(1-w_p)\), \(w_p=\Re U_p\), and we keep the exact site Gauss closure at the original period. Time is refined first at fixed graph, as in the [native transfer result](2026-11-27-wilson-bridge-hamiltonian-limit.md) and [all-coupling short-bridge reduction](2026-12-12-wilson-short-bridge-reduction.md). In a marked block let
\[
 \rho=\ell/\kappa\le1,\qquad b=\gamma\ell\le b_0,\qquad u=\kappa\gamma
\]
where \(b_0>0\) is a small absolute constant. This allows arbitrary \(u\) by choosing the short block; no original period is changed. Both endpoints are the same raw anchor \(Q\), in the same frame; choose the marked block away from the closing gauge seam. The remaining anchors and seam stay in the physical path. No statement in this proof identifies all near-diagonal, unequal endpoint bridges with the diagonal ones.

A right translation of each link path writes \(U_e(t)=V_e(t)Q_e\). Under the free conditioned law each \(V_e\) is a compact loop bridge \(1\to1\), independent over links. On the first half \(h=\ell/2\), use the short-bridge electric score for a fixed unit direction \(X\):
\[
 L=-\sqrt\kappa\int_0^h f'(t)dW^X_t,\quad f(t)=1-t/h,\qquad
 Y=(L+\mathcal M_1)^2-\kappa/h+\mathcal M_2 .
 \tag{1}
\]
Here \(\mathcal M_j\) is the \(j\)-th magnetic log-weight derivative of the deterministic shift \(\exp(\theta f(t)X)\) on \(U_e(t)\). Thus the exact electric marker is \(-1/(2\kappa)\sum_{X}Y\) over the three quaternion directions. This is the full likelihood derivative in the same original path, not an auxiliary heat-current operator. For completeness, \(L\) is the component of the forward Brownian anti-development before conditioning, well defined on the initial half also under the bridge; the factor \(-\kappa/h\) is the derivative of the Girsanov normalization. \(\mathcal M_1,\mathcal M_2\) are linear functions of the selected \(V_e(t)\) or its inverse with time-dependent coefficients once other link paths are fixed. This follows by differentiating a raw one-link factor of its at most four plaquettes. Their pointwise absolute values are \(\le4b\).

The free diagonal score is the same at every \(Q\):
\[
 C_\ell^{\rm free}= -\partial_\ell\log k_\ell(1,1).
 \tag{2}
\]
Indeed the raw insertion of the one-link electric generator into its forward free heat kernel is \(-\partial_\ell k_\ell\); the bridge gives the ratio, and bi-invariance makes it independent of \(Q_e\). It is of order \(1/\ell\), not the small interacting part. Directly \(k_\ell(1,1)=e^{\rho/2}\sum_{m\ge1}m^2 e^{-\rho m^2/2}\) for normalized Haar, hence \(\ell C_\ell^{\rm free}=3/2-\rho/2+O(e^{-c/\rho})\) by Poisson summation (absorb differentiated powers in the remainder). At equal anchors a symmetric average of the two block endpoint insertions agrees by self-adjointness/heat symmetry; this is not an identification with every possible insertion in the middle of the block.

## 2. An exact inversion cancellation at a compact diagonal bridge

Under its free law a diagonal bridge is invariant under the isometry \(V\mapsto V^{-1}\). Its first half is dominated by a constant times free Brownian motion started at 1: the conditional density is \(k_{\ell-h}(V_h,1)/k_\ell(1,1)\le C\) by compact on-diagonal lower and Gaussian upper heat bounds ([Li–Yau, Theorem 3.2 and §4](https://projecteuclid.org/journals/acta-mathematica/volume-156/issue-none/On-the-parabolic-kernel-of-the-Schr%C3%B6dinger-operator/10.1007/BF02399203.pdf)). The second half is handled by free bridge reversal. In particular the averaged distance \(d(V_t,1)\) has \(L^p\) norm \(O_p(\sqrt\rho)\) on the whole block (and its square is \(O_p(\rho)\)). The first-half comparison constant is independent of \(\rho\), which would not be true in worst-case unequal endpoints.

The right Maurer–Cartan anti-development of \(V^{-1}\), expressed in the original free noise, has coefficient \(-\operatorname{Ad}_{V^{-1}}\) in the Stratonovich integral. Its Itô correction vanishes: in the orthonormal basis each contribution differentiates \(\operatorname{Ad}_{V^{-1}}X_i\) along the path \(e^{tX_i}V\), giving the bracket \([X_i,X_i]=0\). Consequently the sum \(L(V)+L(V^{-1})\) is a free martingale integral with coefficient \(I-\operatorname{Ad}_{V^{-1}}\), bounded by a constant times \(d(V,1)\). The Burkholder–Davis–Gundy estimate on the first half gives
\[
 \|L\|_{p}\le C_p\rho^{-1/2},\qquad
 \|L(V)+L(V^{-1})\|_p
 \le C_p\sqrt{\kappa}\big(h^{-2}\textstyle\int_0^h(t/\kappa)dt\big)^{1/2}
 \le C_p .
 \tag{3}
\]
The free estimates pass through the dominated initial half of the original diagonal bridge. They use the actual noncommuting adjoint, not the incorrect equality \(L(V^{-1})=-L(V)\) pathwise. Under polarity denote even/odd parts by subscripts \(+,-\). For \(F_0=L^2-\kappa/h-\mathbb E_{\rm free}(L^2-\kappa/h)\) this yields
\[
 \|(F_0)_+\|_2=O(\rho^{-1}),\quad
 \|(F_0)_-\|_2=O(\rho^{-1/2}),\quad
 \mathbb E_{\rm free}(F_0)_+=0.
\]
For \(\mathcal M_1\) the even norm is \(O(b)\), the odd norm is \(O_p(b\sqrt\rho)\), and the same pointwise bound \(4b\) holds on all paths. Indeed any real linear plaquette factor \(F(V)\) or differentiated one satisfies \((F(V)+F(V^{-1}))/2=(\Re V)F(1)\) since \(V+V^{-1}=2(\Re V)1\). The odd part costs at most \(C\,d(V,1)\). These exact quaternion parity facts apply after fixing **all other** path variables, including a nontrivial and nonflat exterior.

## 3. Tagged cluster weight with no inverse short-time loss

In a block the exact retained marginal factor can be written as \(\mathbb E_{\rm free}\prod_p(1+f_p)\) with \(f_p=e^{\gamma\int_0^\ell w_p}-1\) and \(\|f_p\|_\infty\le\epsilon=2b\) for \(b\le b_0\). Fix all paths other than the selected \(V_e\) just for a local tag estimate; the full law subsequently integrates them. For a face touching \(e\), compare \(f_p(V)\) with \(f_p(1)\). The exponent difference has odd \(L^p\) norm \(O_p(b\sqrt\rho)\) and even \(L^p\) error \(O_p(b\rho)\), by the exact quaternion identity and bridge bounds above. Expanding the exponential to second order, with the exponent bounded by \(2b\), gives the same two bounds for the odd \(f_p\) part and for its even part minus \(f_p(1)\). Nonincident \(f_p\)'s do not vary with this \(V_e\).

For a product \(G=\prod_{p\in A} f_p\) of \(k\) distinct plaquettes, at most four factors touch the selected link. Expanding the varying product into even and odd parts now gives
\[
 \|G_-\|_p\le C_p\epsilon^k\sqrt\rho,\qquad
 \|G_+-G(1)\|_p\le C_p\epsilon^k\rho.
 \tag{4}
\]
For example, a single odd factor costs \(\sqrt\rho\), and an even correction needs one even error or two odd factors; only a fixed number of such factors can occur. This does not use an exponent proportional to the size of the polymer. If no factor touches the link, both errors are exactly zero. By (3)–(4),
\(\left|\mathbb E_{\rm free}F_0G\right|\le C\epsilon^k\) for \(k\ge1\), and it is zero at \(k=0\); its even part can subtract the constant \(G(1)\) since it is centered. The interacting term in (1) has the same cancellation: the even part of \(L\mathcal M_1\) costs \(O(b)\) from \(L_+\mathcal M_{1,+}\) and \(L_-\mathcal M_{1,-}\), and the odd part of size at most \(O(b\rho^{-1/2})\) is paid by \(G_-\). The other terms \(\mathcal M_1^2+\mathcal M_2\) are bounded by \(C(b+b^2)\) directly. Combining all axes and averaging the other link paths proves a centered electric tag bound
\[
 \left|\mathbb E_{\rm free}
       [\,(\mathcal E_e-C_\ell^{\rm free})\prod_{p\in A}f_p\,]\right|
 \le (C/\kappa)(b+\mathbf1_{k\ge1})\epsilon^k .                 \tag{5}
\]
Here \(\mathcal E_e\) is the exact path marker (1) summed over axes. No probability of a selected other-path history is used; in particular a rare exterior costs no extra factor in (5).

Use the same connected polymer expansion as [the previous all-coupling reduction](2026-12-12-wilson-short-bridge-reduction.md#3-absolute-convergent-retained-action-and-marked-response), adding the factor \(1+s(\mathcal E_e-C_\ell^{\rm free})\). No \(L^\infty\) bound on the centered tag is needed. Distinct connected factors have the true free bridge supports. For each polymer containing the tag and \(k\) magnetic vertices, (5) bounds its activity by \(C(|s|/\kappa)(b+\mathbf1_{k\ge1})\epsilon^k\). Summing all such activities with two exponential size weights costs \(O(|s|b/\kappa)\), because the number of connected \(k\)-extensions is at most \(D^{2k}\) for fixed maximum degree \(D\), and there is a factor \(\epsilon\asymp b\) whenever \(k\ge1\). Taking \(b_0\) and \(|s|/\kappa\) below fixed constants supplies the usual rooted tree bound; the unmarked activity bound is unchanged. One may use the [hard-core tree expansion of Fernández–Procacci](https://arxiv.org/pdf/math-ph/0605041) or the explicit recursion in the previous proof. The log difference from the untagged partition has only clusters containing a tag polymer, whose total exponentially weighted absolute series is \(O(b)\) on that complex disk. Repeated occurrences in the log cause no difficulty; the derivative picks exactly one tag. Cauchy's inequality, including for the tail beyond total cluster size \(r\), gives
\[
 W_e(Q,Q)= C_\ell^{\rm free}+ R_e(Q),\qquad
 \|R_e\|_\infty\le C b/\kappa,\qquad
 \|R_e-R_{e,r}\|_\infty\le (C b/\kappa)e^{-r}.                \tag{6}
\]
The truncated remainder depends only on diagonal anchors within \(O(r)\) of \(e\). The original block Gibbs normalization is in the log derivative, so (6) is stronger than applying pointwise tiny absolute Girsanov transforms to a large bare score. It controls the **complete** electric interaction correction, not just the difference of two naive path-energy substitutes.

## 4. Source-specific retention including a nonzero Fourier mode

Use the complete signed local cell \(S_x=\sum_{e\ {\rm based\ at}\ x}(-\Delta_e)/(2\kappa)-\gamma\sum_{p\ {\rm based\ at}\ x}(1-w_p)\). Its diagonal bridge row has exact \(3C_\ell^{\rm free}+\sum_{e\ {\rm based\ at}\ x}R_e(Q)-\gamma\sum_{p\ {\rm based\ at}\ x}(1-w_p(Q))\). This is the actual magnetic multiplication at the original insertion anchor. Take a flat anchor and rotate one outgoing direction-1 edge at \(x_0\) by angle \(\theta\), and repeat the same anchor at both block ends. All affected plaquettes have action \(1-\cos\theta\); all other plaquettes remain flat. There are exactly four affected magnetic faces, two based at \(x_0\) and one each at \(x_0-\mathbf e_2,x_0-\mathbf e_3\). For the spatially normalized mode \(S_p=|\Lambda|^{-1/2}\sum_x e^{ip\cdot x}S_x\), with any common centering subtracted, the difference is therefore
\[
 \delta W_{S_p}=|\Lambda|^{-1/2}
 \left[-\gamma(1-\cos\theta)e^{ip\cdot x_0}(2+e^{-ip_2}+e^{-ip_3})
                   +O(b/\kappa)\right].                   \tag{7}
\]
The error constant is independent of volume: at a link \(e\) far from \(x_0\), choose the truncation \(r\) in (6) smaller than its distance up to a geometry constant, so its truncated functions coincide; then sum the exponential error over space. The free contact cancels exactly, and centering changes neither side. For a genuinely nonzero axial momentum \(p=(p_1,0,0)\), the form factor is exactly four, so subtracting an exactly conserved **total** energy at zero momentum cannot alter this normalized Fourier computation. Nor does the argument permit subtracting the local energy at nonzero momentum as if it were conserved.

For weak \(u\ge1\), set \(\ell=b/\gamma\). With \(\theta=u^{-1/2}\), every plaquette action is at most \(1/(2u)\), and the leading scaled difference in the brackets in (7) is \(-2e^{ip\cdot x_0}/\kappa+O(u^{-1}/\kappa)\). Thus it dominates the error by choosing \(b\) below a fixed nonzero threshold. With \(\theta=u^{-1/4}\) the leading absolute difference is asymptotic to \(2\sqrt u/\kappa\), the natural Hamiltonian cell-energy scale \(1/t_*=\sqrt{\gamma/\kappa}\) times 2, while the electric error divided by that scale is \(O(b/\sqrt u)\). No pointwise Gaussian replacement of a curvature distribution was used to obtain the result. For a set of direction-1 edges with no shared plaquette the magnetic differences add exactly, and the summed electric errors are bounded by \(C |J|b/\kappa\) by telescoping (6) through intermediate arbitrary diagonal anchors. If their Fourier phases lie in a fixed sector with nonzero real projection, the same relative estimate holds for this spatially spread coherent change. This is a prescribed-anchor source sensitivity result, not a joint-probability assertion about these changes.

At each fixed finite graph all original transfer kernels are positive and smooth. The centered source functions used here are continuous in the endpoints (a finite-volume local generator applied to a positive heat kernel and divided by that kernel), and the exact periodically retained density is strictly positive. Hence separation of two diagonal configurations implies a nonconstant retained source and positive actual variance at that regulator, witnessed by open sets. No uniform size or source weight of those open sets has been estimated. In particular diametric diagonal comparisons and any such pointwise continuity argument do not furnish a volume- or refinement-uniform covariance lower bound, a thermal plateau subtraction, or an estimate on the original positive physical Bohr band.

## 5. Checks and disposition

The [reproduction](verify-wilson-diagonal-source-retention.mjs) tests 105 actual quaternion directional contractions of the Itô correction, 420 exact-form quaternion parity evaluations including inverted link factors, 60 signed even/odd finite-score fixtures, 16 original torus Fourier incidences, and the true free compact diagonal contact. The probabilistic proof uses the entire diagonal free bridge and full marked normalization, not a fit to these fixtures. Compact Brownian path inversion and drift changes are standard; compare [Driver](https://mathweb.ucsd.edu/~bdriver/DRIVER/Papers/Drivers_Papers/A19a-Loop-IBP.pdf#page=14). The source-specific estimate is the two simultaneous parity gains in (3)–(5) and their actual interacting, localized summation.

The Maxwell and logarithmically soft gapless controls are consistent with keeping source-relevant neutral fields after conditioning. So are coherent curvature and rare relative amplification. The result does not replace the open normalized inverse-\(5/2\) target, near-null exclusion, dense-state common threshold, or the full weak-coupling continuum construction. Compared with the previous worst-case transfer obstruction, this proves that the **complete signed source itself** stops being uniformly insensitive, even after removing its exact free diagonal electric contact and at nonzero spatial momentum. Next: move from diagonal anchors to the interacting source-weighted near-diagonal population and control its separated covariance. An estimate that drops that population's magnetic component or merely shrinks conditional innovations is not sufficient.
