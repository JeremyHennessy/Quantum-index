# The original Wilson exterior: uniform fourth-moment currents and finite-distance short-time propagation

December 13, 2026 UTC · Track A A2/C/D1 · exact base b767a3548f797aebe37bdf91c163e89df14d60c7 · research only.

**Result.** The actual checkerboard-time Wilson marginal admits an all-auxiliary-time fourth-moment bound for the gradient of an evolved **complete physically normalized stress source**. It is polynomial in the cutoff and keeps the exceptional exteriors. Consequently the annealed Hessian tails may be cut in the one-form evolution, with a positive diagonal compensation and a quantitative error, **without changing the Gibbs law**. At fixed physical separation the short auxiliary-time part of the actual full scalar covariance is negligible to any prescribed power of the mesh, up to times of order \(a^{-2}/\log^4(1/a)\) for spatial separation (and \(a^{-2}/\log^6(1/a)\) with a temporal component). The complete late auxiliary-time covariance still contains the interacting ambient neutral sector. Its decay and its comparison to original physical low spectrum are not inferred.

## 1. Uniform current bound without a pointwise positive Hessian

Use exactly the retained links \(E\), the periodic native action \(S\), and the original retained law \(\bar\mu\propto e^{-\beta\bar S}\,d\text{Haar}\) of [the annealed tail theorem](2026-12-13-wilson-retained-hessian-tail.md). Use the product round metric; states are finite original isotropic pages with the original thermal moment and nonaliasing hypotheses. Take the reversible scalar operator \(A_0=-\beta^{-1}\Delta+\nabla\bar S\cdot\nabla\) and its nonnegative Witten one-form operator
\[
 A_1=\beta^{-1}\nabla_{\bar\mu}^*\nabla+
       \beta^{-1}{\rm Ric}+{\rm Hess}\bar S.
\]
The finite compact smooth law has no singular boundaries. Use the smooth core and the positive self-adjoint closures; ordinary spectral smoothing and compact integration by parts justify the identities. In particular \(d e^{-tA_0}=e^{-tA_1}d\). These are auxiliary operators, not the physical Wilson Hamiltonian.

Let \(m\) be any smooth real centered retained source and \(u=e^{-tA_0}m\). Write \(U=\|m\|_4\), \(L=\|A_0m\|_4\), \(X=\|du\|_{L^4(\ell^2)}\), and \(Y^2=\int|du|^2|\nabla du|^2d\bar\mu\). Positivity and invariance of the diffusion imply \(\|u\|_4\le U\), \(\|A_0u\|_4\le L\). Let \(K\ge0\) be any deterministic lower-curvature price, so \(\beta^{-1}{\rm Ric}+{\rm Hess}\bar S\ge-K I\); no positive lower bound is used. Testing the one-form heat equation with \(|du|^2du\) gives
\[
 {1\over4}{d\over dt}X^4\le-\beta^{-1}Y^2+K X^4.               \tag{1}
\]
Indeed the rough term also includes the nonnegative cross term \(2\beta^{-1}\int\sum_i\langle du,\nabla_i du\rangle^2\), which can be dropped. Separately integrate \(d(u|du|^2)\) against \(du\) in the same law. Cauchy–Schwarz and Hölder give
\[
 X^4\le\beta U L X^2+2 U X Y.                                  \tag{2}
\]
In the second term use \(\|u\,|du|\|_2\le U X\); hence the proof does **not** substitute an unnormalized source sup norm for its fourth moment. If \(U=0\) the conclusion is trivial. At any time with \(X^2\ge2\beta U L\) and \(X>0\), (2) gives \(Y\ge X^3/(4U)\). Thus (1) cannot increase \(X^4\) whenever \(X^2\) exceeds both \(2\beta U L\) and \(16\beta U^2 K\). By the scalar differential barrier,
\[
 \sup_{t\ge0}\|d e^{-tA_0}m\|_4
 \le M(m):=\max\{\|dm\|_4,\sqrt{2\beta U L},4U\sqrt{\beta K}\}.
                                                                    \tag{3}
\]
This is an integrability bound, not decay. Real and imaginary parts give the complex version with a fixed factor if desired.

For the actual Wilson marginal the Hessian formula gives a deterministic **polynomial**, not uniform, bound: each block is pointwise at most \(C(1+\beta)\) from bounded actual scores and mixed action derivatives; it vanishes beyond the fixed transverse width since the selected trajectories are conditionally independent and each force touches only a fixed number of them. At most \(CN\) time-origin blocks can contribute per row on an \(N\)-slice page. Ricci is nonnegative, so \(K=C(1+\beta)(1+N)\) is valid. The pinned rare exterior of the tail theorem remains allowed and does not violate this bound.

For \(m=\mathbb E[F\mid E]-\mathbb E F\) with \(F\) the unchanged native marked scalar or a finite packet, write \(B_F\) for the sum of the fixed-stencil \(C^2\) sizes of its summands **including** all signed packet weights and the actual \(a^{-4} b_{a,p}\) coefficient. From (6) of the tail theorem and Minkowski on link sums, \(\|dm\|_4\le C B_F\sqrt{\beta}\) and \(\|m\|_4\le2B_F\) for \(\beta\ge1\). Also \(\|A_0m\|_4\le C B_F\): the Laplacian is a sum of diagonal Hessian blocks against the product metric, and the drift term is bounded by \(\sum_j \|\bar S_j\|_8\|m_j\|_8\). The first factor is at most \(C\beta^{-1/2}\) by conditional Jensen and original compact score moments. The temporal tails sum separately per summand and there are only fixed transverse neighborhoods, so neither bound requires taking a supremum over the exterior. In particular \(M(m)\le C B_F(1+\beta)\sqrt{1+N}\). The argument estimates the actual full signed source; there is no replacement by an individual plaquette, vacuum-only statistic, or peaked approximation.

## 2. Compensated truncation on the original form

Discard only mixed blocks of \({\rm Hess}\bar S\) at cyclic time-origin distance greater than \(R\) in the one-form generator, and call the discarded symmetric multiplication operator \(H_R\). Define \(D_R\) as the block diagonal with \(j\)-entry \((\sum_k\|(H_R)_{jk}\|_{\rm op}) I_j\). For every exterior, the pairwise inequality \(2|\langle v_j,(H_R)_{jk}v_k\rangle|\le\|(H_R)_{jk}\|(|v_j|^2+|v_k|^2)\) gives
\[
 0\le B_R=D_R-H_R\le 2D_R,\quad
 \widetilde A_1=A_1+B_R\ge A_1\ge0 .
\]
The compensation is essential; deleting blocks alone need not preserve nonnegativity. No scalar action or probability law is truncated. The coefficient blocks are bounded at each finite page and the norms in \(D_R\) are bounded measurable, sufficient for the form perturbation. For \(\delta_R=\|\|D_R\|\|_{L^2(\bar\mu)}\) the same row Minkowski/max argument as in the tail theorem gives \(\delta_R\le C|E|^{1/2}e^{-cR}\). This controls the **row sum**, not from an unjustified converse to the operator Schur bound.

Let \(v_t=e^{-tA_1}dm\), \(\tilde v_t=e^{-t\widetilde A_1}dm\), \(w_t=v_t-\tilde v_t\). Then \(w'_t=-\widetilde A_1 w_t+B_R v_t\). The form comparison gives
\[
 \frac12\partial_t\|w_t\|_2^2
 \le -\langle w_t,B_Rw_t\rangle+
             \langle B_R^{1/2}w_t,B_R^{1/2}v_t\rangle
 \le\frac12\langle v_t,B_Rv_t\rangle .
\]
The weak-form identities also follow by approximation with bounded smooth row majorants at any finite page. Since \(v_t=de^{-tA_0}m\), (3) and the \(L^2\) row sum yield
\[
 \|w_t\|_2\le (2t\delta_R)^{1/2}M(m).
                                                               \tag{4}
\]
Only the **original** current needs the fourth moment. The comparison never assumes the same derivative bound for the modified bundle or a small operator norm on the rare pinned exteriors. Conjugation under gauge transformations preserves each block norm and the compensation.

## 3. Physical-distance separation, but only for the early auxiliary contribution

The off-diagonal index hops of \(\widetilde A_1\) now have transverse range \(W\) and time range \(R\), with deterministic absolute block row bound \(K_R=C(1+\beta)(1+R)\). Its connection terms and \(D_R\) preserve the link index. Measure spatial support distance \(d\) in lattice graph units and set \(h=\max(1,W)\); for joint space–time distance use \(h=\max(1,W+R)\). Conjugation by the constant-in-configuration diagonal weights \(e^{\lambda\operatorname{dist}(j,X)/h}\) increases the real quadratic form cost by at most \(K_R(\cosh\lambda-1)\). Indeed for a pair of directions the antisymmetric sinh part drops out of the real part while \(|\operatorname{dist}(j,X)-\operatorname{dist}(k,X)|/h\le1\); Schur controls the remaining cosh difference. Applying this to the positive semigroup and taking the support projections yields
\[
 \|1_Y e^{-t\widetilde A_1}1_X\|
 \le \exp[-c\min(d/h,\,(d/h)^2/(K_Rt))].                       \tag{5}
\]
For example choose \(\lambda=\min(1,d/(2hK_Rt))\) and use \(\cosh\lambda-1\le\lambda^2\) on \([0,1]\). This weights indices, not positions on configuration space. Spatial gradients of conditional local summands have exact finite enlarged spatial support. For joint separated supports, truncate only their gradient entries outside an additional logarithmic temporal halo using (6) of the tail theorem in \(L^2(\ell^2)\). This is a source approximation at the endpoints, not a claim that \(m\) itself is spatially local in the entire configuration.

For centered retained \(m,n\), differentiate the scalar semigroup pairing:
\[
 \langle m,n\rangle_{\bar\mu} =
 \beta^{-1}\int_0^T\langle dm,e^{-tA_1}dn\rangle\,dt+
 \langle e^{-TA_0/2}m,e^{-TA_0/2}n\rangle_{\bar\mu}.             \tag{6}
\]
The first term is bounded by (5) times the actual endpoint gradient budgets and \(T/\beta\), plus the error from (4) at most \(C\beta^{-1}T^{3/2}\delta_R^{1/2}\|dm\|_2 M(n)\), and the analogous gradient-halo error in joint separation. At fixed physical box and original period, \(N=O(a^{-1})\), \(|E|=O(a^{-4})\), \(\beta=O(\log(1/a))\); the source sizes are polynomial in \(1/a\) under the stated native normalization. With \(d\ge c_*/a\) and \(R=C_Q\log(1/a)\), (5) has exponent at least of order \(\log^2(1/a)\) if \(T\le a^{-2}/\log^4(1/a)\) in pure space or \(T\le a^{-2}/\log^6(1/a)\) in joint distance. Choose \(C_Q\) large enough to make (4) and the endpoint tails smaller than any prescribed \(a^Q\) after multiplication by the original budgets. No new assumption of pointwise exterior regularity, source-relative smallness, or gaps has been made.

In particular at positive fixed spatial separation the two bare marked neighborhoods share no selected trajectory once the mesh is sufficiently fine. Their conditional covariance is then exactly zero by true product across trajectories at fixed exterior. Consequently the retained pairing in (6) is the **complete original** connected Wilson covariance (not just one part). For fixed temporal separation where conditional trajectories overlap, add the previously proved actual two-marker innovation with its full source normalization. Either way it is the **last term** in (6), with the same law and the complete original correlated inputs, that now needs a physical-scale estimate.

## 4. Falsification and decision

The split cannot establish decay merely by taking \(T\) of the paid order. An exact transparent control is the periodic scalar Gaussian chain at \(a=1/n\), probability proportional to \(\exp[-\langle x,(\Delta_n+a^2 m_*^2)x\rangle/2]\), \(m_*>0\), \(\Delta_n x=2x_j-x_{j-1}-x_{j+1}\). Its Hessian has **zero** long tail, and every step of the compensated comparison is trivial. The sources \(\sqrt a x_j\) have covariance \(a(\Delta_n+a^2m_*^2)^{-1}_{0j}\) tending at \(j/n\to r\in(0,1)\) to the nonzero periodic Green kernel \(\sum_{k\in\mathbb Z}e^{2\pi i k r}/((2\pi k)^2+m_*^2)\). This follows by the exact lattice Fourier diagonalization and the bound \(4n^2\sin^2(\pi k/n)\ge16k^2\) for \(|k|\le n/2\). At \(T=a^{-2}/\log^4(1/a)\) the multiplier of the late term is \(\exp[-(4\sin^2(\pi k/n)+a^2m_*^2)T]\to1\) for every fixed \(k\). Dominated convergence shows the late term carries the entire continuum covariance. It can contain an arbitrarily light collective mode as \(m_*\downarrow0\). In the same way the early comparison is not a barrier to the previously established transverse Maxwell, log-soft or hidden-state controls; it has made no estimate at all on the slow unchanged component. It also neither subtracts coherent means nor upgrades small absolute errors to relative rare-source accuracy. In particular the original physical energy spectrum does not equal the auxiliary one, even when there is a separately proved gap.

**Decision:** the requested higher integrability and rare Hessian debit for the interacting retained current are paid, and an early fixed-distance comparison of the literal normalized observable follows. Repeating sharper bounds on that early term cannot estimate the last term of (6). The next decisive test must supply a genuinely source-restricted relaxation or signed estimate on the original late covariance, or directly control normalized physical low-band weight. The inverse-\(5/2\) moment, null exclusion and dense physical threshold remain open. The Witten representation and exponential conjugation are classical; see [Helffer, decay of correlations and Witten Laplacians](https://www.sciencedirect.com/science/article/pii/S0022123697932390) and [Davies, sharp heat kernel bounds](https://academic.oup.com/qjmath/article-abstract/40/3/281/1514477). No originality or outside referee claim is made.

[Reproduction fixture](verify-wilson-retained-current-crossing.mjs) checks both weighted differential identities through a separate circle calculation, verifies the compensating and exponential-conjugation inequalities in finite noncommuting matrices, and illustrates the exact Fourier late-component control. These are checks of the algebra and negative control, not experimental evidence for Wilson mass generation.
