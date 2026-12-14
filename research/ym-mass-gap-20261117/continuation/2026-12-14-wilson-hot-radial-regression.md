# At fixed weak magnetic strength, the hot Wilson nonlinear energy debt reduces to two radial terms

December 14, 2026 UTC · Track A C/D1 · base af07335fb92d4caaf79522f353596b1749781ff6. Actual compact SU(2), original finite period, full zero-Gauss-charge ensemble after the ordered hot limit at each fixed spatial torus, then growing tori. Fixed strictly positive small \(z=Bg\), not a vanishing-coupling path. This is an estimate on the classical **energy-measurable** part of the plateau, not an upper on the complete quantum dephased block or the physical positive-frequency source.

**Result.** Conditional on the actual retained exterior radii, a volume-independent power bound makes the nonlinear part of the energy regression vanish in volume. This follows from the real compact magnetic interaction on the original period, even for extreme fixed radial configurations, and genuine independent kinetic Gamma smoothing. It does **not** imply ambient cancellation. The actual ambient regression differs by only this paid error from an explicit radial posterior involving the conditional magnetic **mean** and its conditional **variance**. In particular even perfectly constant conditional means are not sufficient: a variance mixture leaves a positive nonlinear plateau. This identifies two separate physical estimates that a volume or multiscale continuation must confront.

## 1. The actual law and order

Use the [periodic center reduction](2026-12-14-wilson-periodic-center-neutral.md) and [hot classical Gauss quotient](2026-12-14-wilson-hot-gauss-dynamics.md) with \(N=L^3\), \(E=3N\), \(\beta=B\Delta\downarrow0\) **at fixed** \(L,B,z\). The configuration probability in this limit is obtained by integrating the actual joint density
\[
  \mathcal P_z(dv,dU)\ \propto\
          e^{-zW(U)}
          \prod_{e=xy}\exp[-|v_x-\operatorname{Ad}_{U_e}v_y|^2/4]\,
          dv\,dU,\quad W=\sum_f W_f,\quad 0\le W_f\le2.
\]
It agrees with the quotient configuration Gibbs density (the inverse gauge Gram factor comes from Gaussian integration of \(v\)). Conditional on a configuration, the horizontal kinetic energy \(T=|p|^2\sim\Gamma(3N,1)\) is independent of configuration. We may attach the same independent \(T\) to this joint probability on \(v,U\); this does not change \(T,W\)'s joint law. Given \(v\) at \(z=0\), links are independent under their genuine tilted Haar laws, with no norm or typicality restriction on \(v\). Under real \(z\) the actual full plaquette potential tilts this product measure. Gauge transformations can align the axes of \(v\) independently and leave \(W\) invariant; thus the resulting conditional law of \(W\) depends only on the radii \(r_x=|v_x|\). The common center sign is not the retained variable of interest.

Let \(Y=(zW-\mathbb E zW)/\sqrt N\), \(G=(T-3N)/\sqrt N\), \(X=G+Y\). The centered signed rest cell is \(X-2Y\) in original dimensionless \(BH\) units. Write
\[
 \mu(r)=\mathbb E[Y\mid r],\quad
 \nu(r)=\operatorname{Var}(Y\mid r),\quad
 \theta(r)=\nu(r)/(3+\nu(r)).
\]
These are expectations over the actual conditioned magnetic system; the norm with no conditioning is in the true \(\mathcal P_z\) Gibbs law with independent \(T\). The relevant nonlinear energy-only plateau measured after its best linear subtraction is
\[
 D_{1,N}(z)=4\|(1-P_1)\mathbb E[Y\mid X]\|_2^2,
\]
where \(P_1\) projects onto the span of \(1,X\). This is the same energy-measurable quantity identified in the [fixed-graph nonlinear plateau](2026-12-14-wilson-hot-nonlinear-plateau.md); it does not edit any actual positive transition.

## 2. True conditional cumulants uniform in the whole exterior

Given \(r\) and aligned axes, let \(Z_r(w)=\mathbb E_{0,r}\prod_f e^{-wW_f}\) for a complex coupling \(w\). Expand \(e^{-wW_f}=1+(e^{-wW_f}-1)\). Product expectation factors across disjoint link supports regardless of the size or alignment of \(r\); components of selected faces in the shared-link graph give a hard-core polymer partition. A \(k\)-face connected activity has norm at most \(b^k\), \(b=e^{2|w|}-1\). The face graph has degree at most 12 since each of its four distinct links belongs to four faces. A connected \(k\)-set through a fixed face is bounded by \(12^{2(k-1)}\), via the doubled-tree walk of its first chosen spanning tree. Choose a fixed \(\eta>0\) so small that
\[
  13\sum_{k\ge1}12^{2(k-1)}(e^{4\eta}-1)^k e^{2k}<1 .
\]
For \(|w|\le2\eta\) this is a uniform rooted Kotecký–Preiss bound, including a positive exponential weight, by summing over at most 13 adjacent faces per face of a given polymer. Hence \(\log Z_r(w)\), continued from zero, is analytic with \(|\log Z_r(w)|\le C N\) there. Use [Ueltschi, Theorem 1](https://arxiv.org/pdf/math-ph/0304003#page=2) for the absolute pinned cluster bound, not positive connected coefficients. The factors remain whole compact plaquette characters: this argument does not expand about a flat magnetic background.

Cauchy's estimate on disks centered at real \(z\in[0,\eta]\) bounds each conditional connected cumulant of \(W\) by \(C N\,j!R^{-j}\) with a common \(R>0\). Thus \(Z=Y-\mu(r)\) has bounded variance \(\nu\) and bounded fourth moment uniformly in \(N,r,z\). Its conditional characteristic function \(F_r(t)\) satisfies
\[
 \log F_r(t)=-\nu t^2/2+O(|t|^3/\sqrt N),\qquad
 \partial_t\log F_r(t)=-\nu t+O(t^2/\sqrt N)
\]
for \(|t|\le c\sqrt N\) after choosing a smaller constant \(c\). These are statements about the conditional magnetic interaction at its actual coupling, not a choice of shorter circle. The real moment generating function also obeys \(\log \mathbb E_r e^{s Z}\le C s^2\) on the same real scale using its analytic cumulant expansion and centering. At \(z=0\) the centered \(Z\) is zero and all bounds hold directly. An unconditional CLT for \(W\) has **not** been assumed.

## 3. A quantitative conditional regression bound via exact kinetic smoothing

Let \(X_r=G+Z=X-\mu(r)\). Its density \(a_r\) and signed numerator \(b_r\) for \(\mathbb E_r[Z\mid X_r=x]=b_r(x)/a_r(x)\) are the convolutions of the actual Gamma density of \(G\) with the law of \(Z\) and with that law weighted by \(Z\), respectively. In Fourier variables:
\[
 \widehat a_r=\widehat g_N F_r,\qquad
 \widehat b_r=\widehat g_N F_r'/i,\qquad
 \widehat g_N(t)=e^{-i3\sqrt N\,t}(1-i t/\sqrt N)^{-3N}.
\]
The reference pair is the centered Gaussian density \(a_\nu^*\) of variance \(3+\nu\), and \(b_\nu^*(x)=\theta x a_\nu^*(x)\). Uniformly in \(r,z\),
\[
 \|a_r-a_\nu^*\|_\infty+\|b_r-b_\nu^*\|_\infty\le C N^{-1/2}.              \tag{1}
\]
Indeed on \(|t|\le K\sqrt{\log N}\) Taylor expand the exact Gamma log and the displayed conditional log and its derivative. After multiplication by \(\widehat g_N\) the errors are bounded by \(C N^{-1/2}(|t|^2+|t|^3+|t|^4)e^{-c_0t^2}\), with an inessential extra constant at the origin. Beyond this window, \(|F_r|\le1, |F_r'|\le\sqrt\nu\), and the exact Gamma factor has Gaussian decay up to \(|t|\le\sqrt N\). On its remaining tail \(1+s^2\ge2|s|\) gives an exponentially small integral. Choose \(K\) fixed sufficiently large and integrate; the target Gaussian has the same integrable tails. Fourier inversion applies to both signed finite measures and returns (1), including the case \(\nu=0\).

To pay the relative numerator in the regression, split at \(|x|=R_N=\sqrt{(3/2)\log N}\). On the inner interval \(a_\nu^*(x)\ge c N^{-1/4}\) because \(3\le3+\nu\le C\). By (1), for sufficiently large \(N\) also \(a_r(x)\ge c N^{-1/4}/2\). Consequently
\[
 \int_{|x|\le R_N}\frac{|b_r(x)-\theta x a_r(x)|^2}{a_r(x)}dx
   \le C N^{-3/4}(1+R_N)^3 .
\]
For the complement, the preceding real cumulant bound and the real Gamma log give a Chernoff bound \(\Pr_r(|X_r|>R_N)\le 2e^{-c R_N^2}\); optimization only uses real \(s=O(R_N)\) in the allowed interval. Conditional Jensen and Cauchy–Schwarz give \(\mathbb E_r[|\mathbb E_r(Z\mid X_r)|^2\,1_{\{|X_r|>R_N\}}]\le(\mathbb E_r Z^4)^{1/2}\Pr_r(|X_r|>R_N)^{1/2}\). The regression comparison term \(\theta X_r\) is paid the same way by its uniform fourth moment. Enlarging constants for bounded \(N\), for some \(\gamma>0\) independent of \(N,r,z\),
\[
 \big\|\mathbb E[Y\mid X,r]-\mu(r)-\theta(r)(X-\mu(r))\big\|_{2\mid r}
    \ \le C N^{-\gamma}.                                             \tag{2}
\]
We do not infer a posterior error simply from weak convergence, nor use absolute heat errors in a small denominator. The inner relative estimate and the conditional tail estimate are independent.

## 4. Spend the conditional estimate without discarding the exterior

Take the conditional expectation of (2) given \(X\) and use contraction in \(L^2\). This gives the original ambient approximation
\[
 \Big\|\mathbb E[Y\mid X]-
       \Big(X\,\mathbb E[\theta(r)\mid X]+\mathbb E[(1-\theta(r))\mu(r)\mid X]\Big)\Big\|_2
         \le C N^{-\gamma}.                                            \tag{3}
\]
Projection with \(1-P_1\) preserves the same error. Thus (3) determines the energy-only nonlinear debt up to a paid error given an actual two-variable radial posterior. In particular, for any constant \(b\),
\[
 \frac12\sqrt{D_{1,N}(z)}
 \le C N^{-\gamma}
   +\left(\mathbb E[(3+\nu)(\theta-b)^2]+(1-b)^2\,\mathbb E\mu^2\right)^{1/2}.     \tag{4}
\]
The two terms inside the root are orthogonal **before** conditioning because \(\mathbb E[X-\mu\mid r]=0\). This works even when \(\mu\) itself is not uniformly bounded in \(L^2\); a large radial term is retained, not hidden in an error. In particular \(b=\mathbb E\theta\), \(\operatorname{Var}(\nu)\to0\) and \(\mathbb E\mu^2\to0\) suffice for this energy-only debit to disappear. They are not claimed necessary. Formula (3), not an arbitrary replacement of the radial field by its overall mean, is the stronger statement.

Both required radial quantities have exact physical inputs, \(\mathbb E\mu^2=z^2\operatorname{Var}(\mathbb E[W\mid r])/N\) and \(\nu=z^2\operatorname{Var}(W\mid r)/N\). Controlling the original unconditional pressure curvature alone cannot force either sufficiently sharp radial statement. Indeed \(\mathcal P_z\)'s radial marginal is the interacting correlated exterior from the actual law, not an independent sampling measure. The earlier [center-neutral result](2026-12-14-wilson-periodic-center-neutral.md) has a strictly positive connected coefficient through that same marginal. Nothing here bounds the covariance of these exterior data at fixed physical separation. Nor is this an upper bound on all quantum zero-frequency states: the energy-measurable part is only a lower detector for the quantum block in the previous finite-graph result.

## 5. Negative controls, scope and next decisive test

In a comparator let a fair retained bit choose two distinct variances \(\nu_1,\nu_2\), and, conditional on it, take \(Z_N\) as the normalized sum of \(N\) independent two-valued increments at that variance. Its conditional means vanish exactly, conditional analytic cumulants have the required uniform bounds, and each finite \(N\) magnetic analogue is bounded. In the Gaussian limit the same kinetic smoothing yields \(X E[\theta\mid X]\), with the posterior weights ratios of two different Gaussian densities. The ratio varies on every positive interval in \(|X|\), hence \(X E[\theta\mid X]\) is not a single linear coefficient times \(X\); its best affine residual is strictly positive. The analogous two-mean mixture with no conditional fluctuations gives an \(X\)-dependent posterior mean, so either exterior term is allowed. These models falsify a generic promotion of (2) or of a variance bound alone. As distinct controls, the earlier gapped hopping model retains moving inelastic weight at finite original temperature and Maxwell does not certify a scalar mass through a kinetic conservation identity. Log-soft spectra, hidden-state coverage, coherent fields, magnetic sign, and raw normalization/perimeter/rare effects remain undecided by this energy-only reduction.

The independent [fixture](verify-wilson-hot-radial-regression-2026-12-14.mjs) integrated the exact Gamma noise against literal finite bounded Rademacher sums at three volumes and three fixed conditional variances, separately against a stationary two-variance mixture. The latter retained a nonzero residual (about 0.03705 at its largest size) while the fixed-variance conditionals decreased. It also reconstructed the original four-face-per-link incidence for 5184 faces. The numerical values are comparator checks, not a measured lattice Wilson plateau. The conditional CLT mechanism is standard connected cumulants (compare [Janson, Ann. Probab. 16 (1988)](https://doi.org/10.1214/aop/1176991903)); the contribution here is the uniform actual conditional Wilson/Gamma estimate and explicit noncircular posterior remainder.

**Next:** prove a genuine concentration or assess an obstruction for the *actual* radial conditional-pressure derivatives, with both original exterior contributions; alternatively use a signed Wilson-specific cancellation directly in (3). This would advance an energy-only prerequisite, not substitute for the orthogonal quantum dephasing block or positive slow frequencies. No interchange with simultaneous spatial refinement, no calibrated-stress conclusion or proof of the inverse-5/2 moment, null exclusion or common physical threshold.
