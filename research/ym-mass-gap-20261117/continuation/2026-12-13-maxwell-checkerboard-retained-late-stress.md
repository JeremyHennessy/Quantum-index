# The same checkerboard exterior leaves the entire separated Maxwell scalar response in the late auxiliary term

December 13, 2026 UTC · Track A C/D1 · exact base 89ca29992f775f75a337fafc179ec1f5ff3cc74d · negative control, not a compact interacting limit theorem.

**Result.** On the actual transverse noncompact lattice Maxwell comparator, use the **same trajectory checkerboard** as the original Wilson retained-law construction, and the complete quadratic six-face scalar normalized by \(a^{-4}\). The original retained energy is the exact Schur complement. With no change to that law the late term of its auxiliary heat split retains the **entire fixed-physical-distance connected scalar signal** up to error smaller than any mesh power, throughout the paid Wilson early-time range. This remains true after Gauss nulls, contact and harmonic modes have been removed. Unlike the earlier scalar-chain control, this checks the actual cut geometry and a gauge-invariant quadratic scalar, not a linear spin. At a nonzero axial distance \(r\ll L\) the common continuum value is positive and of order \(r^{-8}\). This is a falsification of the proposed late estimate based only on local Hessian/index propagation and gauge neutrality, not of an estimate using genuinely interacting signed source structure.

## 1. Keep the exact checkerboard exterior and gauge quotient

Work on an even periodic nonaliasing \(n^4\) lattice of fixed physical side \(L=na\), with Gaussian action \(\|D A\|^2/2\), \(D=d_1\) the oriented nearest-neighbor coboundary on real link variables. Fix all flat directions (longitudinal gauge and harmonic flat links) by a linear quotient. Curvature is independent of the representative. Retain E and erase I exactly as in the [original Wilson same-law geometry](2026-12-13-wilson-same-law-stress-halo.md): a set of entire spatial direction-i trajectories in a transverse checkerboard class. No plaquette in a purely spatial plane sees two I-links. In a temporal plane the only such pair lies at adjacent time origins of a single selected trajectory. With \(Q=D^*D\) this gives \(Q_{II}=4+\Delta_t\) on each selected line, where \(\Delta_t=2-U_t-U_t^*\). In particular the conditional inverse \(G_I=Q_{II}^{-1}\) is uniformly bounded with exponential cyclic time tails and exactly zero spatial line-to-line coupling. One way to see the tail is the convergent positive geometric expansion of \((6-U_t-U_t^*)^{-1}\).

The complete square is
\[
 A_I=-G_I Q_{IE}e+\eta,\qquad
 S=Q_{EE}-Q_{EI}G_I Q_{IE},\qquad
 DA=De_{\rm eff}+D_I\eta,\qquad De_{\rm eff}:=B e,\quad B=D_E-D_I G_I Q_{IE}.
\]
Here e is a retained representative, \(\eta\sim N(0,G_I)\) is independent of e, and \(e\sim N(0,S^+)\) on \((\ker S)^\perp\) with Euclidean link metric. This is the same quotient law: the triangular change of variables is linear, maps the full nullspace to \(\ker S\) with \(\eta=0\), and has constant Jacobian before/after quotient. In particular \(B\ker S=0\). It is *not* the law obtained by simply deleting all interactions touching I. Hence the exact transverse curvature covariance is
\[
 P=DQ^+D^*=D_I G_I D_I^*+B S^+ B^*.
\]
For two local stencils with spatial origins separated by more than a fixed number of steps, the first term is exactly zero between them because they touch disjoint I-lines. The conditional covariance of the two quadratic stencils is also zero after conditioning on E, by independence of their actual line innovations. No gauge null mode contributes to the source.

Set \(F_x=a^{-4}\sum_{p\in{\rm cell}(x)}c_p (DA)_p^2/2\) with a fixed real diagonal six-face sign profile \(|c_p|=1\), and subtract the true expectation. Allow fixed local face anchor shifts. Its centered retained mean \(m_x\) equals the same centered quadratic in \(B e\); the conditional innovation's variance contribution is a deterministic additive constant. The all-plus Euclidean Maxwell scalar is included. This is not an identification of the compact Wilson calibration or a continuum trace anomaly in free Maxwell.

## 2. Exact calculation of the remaining late term

Use the scalar reversible generator \(A_0=-\Delta_E+(S e)\cdot\nabla_E\) on the retained quotient in the rescaled Gaussian coordinates, the analogue of the genuine Wilson \( -\beta^{-1}\Delta+\nabla\bar S\cdot\nabla\) after linear thermal rescaling. At time \(T/2\) the Ornstein–Uhlenbeck action sends each centered quadratic to the centered quadratic with linear argument \(e^{-TS/2}e\). The independent integrated noise contributes only the centering constant. Thus Wick's rule gives, at exact finite mesh,
\[
 \langle e^{-TA_0/2}m_x,e^{-TA_0/2}m_y\rangle
 =\tfrac12 a^{-8}\sum_{p\in{\rm cell}(x),q\in{\rm cell}(y)}c_pc_q |K_T(p,q)|^2,\qquad
 K_T=B e^{-TS}S^+ B^* .
\]
One can work with matrix heat on *all* retained link indices for the right side: gauge components are annihilated by B. No locality is claimed for the orthogonal projection to the gauge quotient. Instead the **exact canceled difference** is
\[
 K_0-K_T=B\!\left(\int_0^T e^{-tS}dt\right)\!B^* .
\]
There is no low-momentum division in this difference and no need to discard a heat-null component by hand.

The original S has uniformly bounded row/column sums and finite spatial range, since every Schur path proceeds through a single spatial I-line with geometric temporal hopping. B is likewise spatial finite range and has bounded row/column sums; in particular all constants are uniform in the number of retained closed lines. For a spatial distance weight \(\exp(\lambda\,{\rm dist}(\cdot,x))\) the real conjugated S-cost increases by at most \(C\lambda^2\) for \(|\lambda|\le\lambda_0\): use symmetry in the off-diagonal pair, whose sinh contributions cancel in the real part, and the bounded row sum with \(\cosh(W\lambda)-1\). The conjugated B endpoints have norms bounded by a fixed constant. The usual exponential conjugation therefore bounds each entry of this difference by
\[
 C T \exp[-c\min(d,d^2/(1+T))],
\]
with \(d\) the spatial distance after the fixed face-incidence margins. No pointwise nonnegativity of S's off-diagonal coefficients is assumed. Further \(0\le K_T\le K_0\le P\le I\) as operators by the positive Schur covariance and \(S^+\), so \(|K_T(p,q)|+|K_0(p,q)|\le2\). For fixed positive spatial separation \(d\asymp r/a\), \(T\le a^{-2}/\log^{2+\delta}(1/a)\) with any fixed \(\delta>0\), the difference of the Wick squares, **including \(a^{-8}\)**, is \(O(a^M)\) for every fixed \(M\). This includes the entire early-duration range paid by the original Wilson spatial estimate. At such separation \(K_0=P\) on the cross-block and the separated innovation covariance is exactly zero. Thus the late term, not a newly inserted source, equals the original complete bare Maxwell response plus the stated small error.

## 3. The surviving separated response is not an equal-time contact

Let the separation be \(x-y=r\hat e_1\) in space, equal time, with \(0<r\ll L\). After \(a^{-4}\) normalization on each curvature covariance the limiting cross-block is the continuum periodic second-derivative cochain kernel. One rigorous off-diagonal convergence argument is to use the symbol \(d\wedge\iota_{\bar d}/|d|^2\) at all nonzero lattice momenta, \(d_j=e^{ia p_j}-1\), with identically zero mode at the origin. Each fixed physical momentum tends to its transverse continuum multiplier. For a smooth dyadic annulus of physical size R, derivatives of order h in the annular multiplier are bounded by \(C_hR^{-h}\), by homogeneity near the origin and compact smoothness away from it; on the last annulus use periodic highest-frequency coordinates. On the nonzero separated coordinate summation by parts h times bounds an entire annulus by \(C_{h,r,L}R^{4-h}\), uniformly in the cutoff. The bound follows from the at most \(C_LR^4\) grid sites, the order-h discrete difference estimate and the nonzero phase factor \(1-e^{2\pi i(x_1-y_1)/L}\). Choose \(h>4\), sum the tails, and pass each fixed annulus to its limit. Fixed shifts of the cell anchors do not change this argument or the limit. No convergence claim at contact is used.

The periodic scalar Green's function near such a separation is \(1/(4\pi^2 r^2)\) plus a smooth remainder whose second derivatives are \(O(L^{-4})\) by scaling and subtraction of the Euclidean fundamental singularity. At the Euclidean axis the one-color limiting six-by-six curvature cross-block is diagonal, with entries \(-1/(\pi^2r^4)\) for the face types containing axis 1 and \(+1/(\pi^2r^4)\) for the other three: each diagonal is \(-(\partial_\mu^2+\partial_\nu^2)G\). The Euclidean leading square therefore gives \(3/(\pi^4r^8)\) for every such sign profile. The smooth periodic correction is \(O(r^{-4}L^{-4}+L^{-8})\), strictly smaller for sufficiently small fixed \(r/L\). All these terms have already lost the longitudinal, flat harmonic and contact contributions. This response is a separated one, not an inference of a new lightlike atom or spectral threshold. The finite-box comparator remains gapless in its physical large-volume limit.

## 4. Decision and independent checks

The [earlier scalar-chain falsifier](2026-12-13-wilson-retained-current-crossing.md) allowed a suspicion that gauge projection, literal quadratic marking or the actual checkerboard Schur geometry might remove the collective late term. They do not. The precise failed mechanism is to use only locality/annealed tail control, the auxiliary heat split, gauge-invariant source form and subtraction of zero/contact modes to bound the actual late covariance. Do not extend the paid interval or optimize its logarithms to answer that question. Next decisive task: use a Wilson-specific signed or non-Gaussian dynamical inequality on the original complete scalar, or estimate the unchanged physical Bohr/source window directly. No interacting covariance bound, comparison of auxiliary rates with physical excitation energies, inverse-5/2 moment, null exclusion or dense mass gap follows.

[Control fixture](verify-maxwell-checkerboard-retained-late-stress.mjs) checks the original incidence-coboundary Schur result through two independent finite-grid range solves, conditional off-line locality, retained gauge nulls and equivalent Taylor/Poisson heat actions. Analytic bounds above do not rely on those finite calculations. Standard Gaussian/cochain interpretation is consistent with [Cao–Chatterjee’s continuum Gaussian short-distance discussion](https://link.springer.com/article/10.1007/s00220-023-04870-y), not a claimed consequence about their nonlinear state space; [Helffer’s Witten covariance approach](https://www.sciencedirect.com/science/article/pii/S0022123697932390) is classical. No originality claim, change to manuscript readiness or external release.
