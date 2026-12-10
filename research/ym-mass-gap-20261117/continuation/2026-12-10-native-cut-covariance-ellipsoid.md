# Covariance-preconditioned Wilson collar score and the Maxwell physical-scale test

December 10, 2026 UTC · Track A C/D1 · base 8c5ad1285d24cfe0c1d6c62524f9e16dc6ba5e01. The [source-side centered collar identity](2026-12-10-native-source-side-collar-score.md) has a matrix form that controls all its signed derivatives jointly in the actual compact Wilson law, with no trace factor and no exceptional-field remainder **in that metric**. An explicit transverse Maxwell mode shows why merely applying ordinary Poincaré to the previous averaged Euclidean score cannot give physical-scale decay, even in a massive Gaussian comparison. The new metric still needs an independent physical bound in the actual interacting theory.

## 1. Exact actual-Wilson covariance ellipsoid

At a moved rung \(j\ge1\) keep the same complete exterior \(\mathcal E_j\), boundary, signed normalized \(F\) and actual source-side entering forces from the prior theorem. Let \(h_j=E[F\mid\mathcal E_j]\), \(\delta=h_{j-1}-h_j\), \(L=E[\delta^2\mid\mathcal E_j]\), \(D_j=E L\). In an orthonormal left-invariant frame concatenate the selected cut derivatives into \(v=\nabla h_j\), and the corresponding force vectors into \(A\). In what follows all conditional centerings are by the genuine normalized original Wilson exterior law. Put
\[
 \Sigma=\operatorname{Cov}(A,A\mid\mathcal E_j),\qquad
 \Gamma=\beta\Sigma,\qquad
 v=\beta E[\delta(A-E[A\mid\mathcal E_j])\mid\mathcal E_j].
\]
For \(w\in\ker\Sigma\) the centered scalar \(w\cdot A\) vanishes in conditional \(L^2\), hence \(v\perp\ker\Sigma\). Nonnegativity of the squared residual in the conditional linear regression of \(\delta\) on the entire centered vector gives \(v^\top\Sigma^+v\le\beta^2 L\), using the Moore–Penrose inverse. This also follows from the Schur complement on the range of \(\Sigma\) in the joint positive covariance of \((\delta,A)\); no matrix inverse outside that range is used. Thus
\[
 \boxed{\ \beta^{-1}E[v^\top\Gamma^+v]\ \le\ D_j.\ }
\]
It is invariant under the block-orthogonal frame changes induced by boundary gauge transformations. It survives all degeneracies of the force covariance, needs no independence, and holds for all chosen distinct forces simultaneously, or for the full cut. Summing spends only \(B_0-B_m\), without a field cutoff or a rare-field sup-norm term. This does not establish coercivity of the displayed form: a large covariance eigenvalue reduces the price of its derivative direction. The existing scalar energy tail gives only a trace bound and does not bound that operator norm. For example a matrix with every entry one has unit diagonal and eigenvalue equal to the number of coordinates.

An independently justified ambient estimate \(\operatorname{Var}(h_j)\le C_{\Gamma,j}E[v^\top\Gamma^+v]\) on the actual source family would give \((1+(\beta C_{\Gamma,j})^{-1})B_j\le B_{j-1}\). It requires a genuine gauge-invariant inequality on the complete retained measure, with \(\beta C_{\Gamma,j}\lesssim a^{-1}\) or the comparable summed rate. A sufficient alternative is to prove \(\Gamma\preceq K I\) in the relevant derivative directions (or with an independently paid source-weighted exception) and an ordinary complete-cut \(C_P\lesssim (a\beta)^{-1}\). No such full-strength interacting uniform bound is asserted.

## 2. Ordinary complete-cut inverse metric is too expensive for the old average

Use noncompact free lattice Maxwell with positive probability on transverse modes after gauge quotient; remove unphysical harmonic degeneracy and choose a real unit \(\ell^2\)-normalized nonzero transverse Fourier polarization, e.g. a link-direction-2 polarization with momentum only in direction 1 on a tangential 3-torus. The resulting coordinate \(q_j\) on a complete cut is gauge invariant under periodic additive gauge transformations; equivalently use its tangential curvature Fourier coefficient divided by its nonzero lattice momentum. Normal period \(N a=P\). The quadratic action of that sector is
\[
 \frac{\beta}{2}\sum_{j\bmod N}\{(q_{j+1}-q_j)^2+\widehat k^2 q_j^2\},\qquad
 \widehat k=2\sin(ak/2),\quad \omega=2\operatorname{arsinh}(|\widehat k|/2).
\]
An independent massive Gaussian control replaces \(\widehat k^2\) by \(\widehat k^2+a^2m_0^2\), \(m_0>0\). It is not the compact Yang–Mills theory. The Fourier reduction agrees with the standard [noncompact formulation, FLAG 2019 §3.1.3](https://doi.org/10.1140/epjc/s10052-019-7354-7) and [lattice photon-dispersion comparison](https://arxiv.org/abs/1207.0320); the cut result below is obtained by inverting the actual one-dimensional cyclic precision in that sector.

The covariance is
\[
 g_d=\frac{\cosh((N/2-d)\omega)}
             {2\beta\sinh\omega\,\sinh(N\omega/2)}\quad (0\le d\le N).
\]
This solves the homogeneous tridiagonal recurrence away from zero, the unit delta jump at zero and periodicity. At two cut sites separated by \(D\) lattice units, the normalized even endpoint coordinate \(x=(q_{j_1}+q_{j_2})/\sqrt2\) has variance \(\lambda_+=g_0+g_D\). The cut link gradient of \(x\) has exact Euclidean squared norm one by the normalization on both cuts. Consequently for the **even** source direction \(x^2-\lambda_+\), its variance/gradient ratio is \(\lambda_+/2\), since the two expectations are \(2\lambda_+^2\) and \(4\lambda_+\). A valid complete-cut unweighted even \(C_P\) must be at least this price. This is a real direction of the source posterior, not merely a test function that never occurs: the centered dimensionless quadratic source below projects to a nonzero multiple of it. For fixed \(k\ne0\), \(P\), \(Da\), and fixed massive or massless choice, \(a\beta\lambda_+\) tends to a strictly positive finite constant.

The old averaged-score route uses \((C\,C_P\beta M)^{-1}\) as one-layer gain. On a full physical cut, \(M\) grows as \(a^{-3}\); the rate it could certify is at most order \(a/M\). Even at fixed volume and nonzero physical mass, summing over order \(1/a\) layers gives a vanishing gain. This is failure of the **estimate**, not failure of the actual Gaussian correlation to decrease. It excludes both an ambient ordinary Poincaré shortcut and that same shortcut restricted only to a centered even source family containing this posterior.

## 3. The matrix estimate retains the physical scale in Maxwell, but not a mass gap

Condition on the exterior of the source slab. On its admissible interior link degrees (modulo the kernel of the plaquette quadratic form), let \(D_{\rm plaq}\) be the linear curl on all plaquette increments. The conditional covariance of these increments is
\[
 \beta^{-1}D_{\rm plaq}(D_{\rm plaq}^\top D_{\rm plaq})^+D_{\rm plaq}^\top.
\]
It is exactly \(\beta^{-1}\) times the orthogonal projection onto the image of the restricted curl. Any conditional affine shift from the fixed boundary drops out. The selected forces are signed distinct coordinate restrictions of that curl, so \(\Gamma\preceq I\), uniformly even for the growing full cut. Adding a positive Gaussian mass term amounts to adding rows to the quadratic form, and the corresponding submatrix bound remains true. Therefore the matrix ellipsoid pays \(\beta^{-1}E\|v\|^2\le D_j\) in these models with no factor \(M\). On the stated single mode one may use \(C_P=\lambda_+/2\) for its actual even posterior, giving certification at order \(a\) for fixed nonzero physical momentum.

To check the real retention, take symmetric cuts at \(\pm r\) lattice sites with \(N/4\le r<N/2\) and
\(F=((q_0/\sqrt{g_0})^2-1)/\sqrt2\). Gaussian bridge regression gives
\[
 E[q_0\mid q_{-r},q_{r}]=\frac{q_{-r}+q_r}{2\cosh(r\omega)},\quad
 B_r=\|E[F\mid q_{-r},q_r]\|_2^2
 =[1-\tanh(r\omega)\tanh(N\omega/2)]^2 .
\]
One way to check the norm is to set \(\mu=E[q_0\mid q_{-r},q_r]\); subtracting its actual variance leaves \(E[F\mid\mathrm{cut}]=(\mu^2-E\mu^2)/(\sqrt2 g_0)\) and \(B_r=(E\mu^2/g_0)^2\). Both endpoints are the genuine conditional sufficient data for this source mode under the original, unmodified finite-period law. At fixed physical period and \(k\to0\) in increasing tangential volume, \(a\beta\lambda_+\) grows as \(2/(P k^2)\). Both the sharpened certificate and the actual per-unit-width relative loss go to zero at order \(P k^2\). A proof that only recovers independent conditional Maxwell innovations cannot distinguish this gapless source from a massive theory; the missing step is the actual interacting low-physical-frequency estimate. This is a transverse mode and an even neutral quadratic mark, not the full interacting stress observable or an identification of Bohr frequencies with electric labels.

**Next decisive step:** use the new exact metric to study the original compact slab's correlated force operator in the surviving neutral direction or establish an inverse inequality on the selected signed source family without requiring all cut functions. A source-weighted tail of large \(\|\Gamma\|\), if used, must be paid with the retained conditional variance. Neither a per-link variance, trace average, flat Taylor expansion, nor positive auxiliary screening closes this condition. The inverse-5/2 stress moment and dense-family mass gap stay open.

**Verification:** [fixture](verify-native-cut-covariance-ellipsoid.mjs) independently inverts cyclic and open precisions and checks the projection and singular regression identities: 35,808 cyclic covariance entries, 810 bridge/Poincaré checks, 33,690 projector identities, and 216 singular regression checks, all by exact finite-field arithmetic. The mesh table is a numerical sanity check; all limits and inequalities use the analytic formulas. No independent external review.
