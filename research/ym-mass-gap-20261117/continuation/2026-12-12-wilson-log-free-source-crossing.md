# Log-free source-weighted covariance at the diffusive physical scale

December 12, 2026 UTC · Track A A2/C/D1 · base 5902bb93a1b9a73b670265b2140c5c31b03e5a1c · research only.

**Result.** The previous original-law compact Wilson diffusive estimate splits covariance at time \(r^2/\log r\) if used with its raw derivative norms. The logarithm is not a necessary loss when one has a local source autocorrelation budget: a positive auxiliary-time dyadic localization of the exact one-form semigroup multiplies the distance suppression and the *same* source's decay. A \(t^{-4}\) bound on the squared norm of the thermally normalized scalar source through the finite window \(t\le (1+r)^2\) is enough for an \(r^{-8}\) bound on its complete separated covariance, with no logarithm. The actual interacting starting norms in this test are established by the compact Wilson marked-action moment; the long local autocorrelation budget itself is not established. A transverse Maxwell control attains the power and is gapless.

## 1. Source-only localization with no heat kernel positivity

Use the [original Wilson Witten notation](2026-12-12-wilson-diffusive-covariance.md), in particular \(Q_t=e^{-tA_1}\) on the full \(L^2(\mu)\) one-form space. Let \(u\) be supported on a link index set \(X\) and suppose only that
\[
 \|Q_s u\|\le B(1+s)^{-q},\qquad 0\le s\le T_*,\quad q\ge0. \tag{1}
\]
There is no assumption about other vectors or the spectrum bottom. From the previous weighted bound, taking \(\eta=(1+s)^{-1/2}\), every pair of link sets separated by \(d\) satisfies
\[
 \|1_E Q_s 1_H\|\le e^{K}e^{-d/\sqrt{1+s}}. \tag{2}
\]
This also holds for a positive Gibbs law with fixed central plaquette signs, not for a signed sector projection. The norm refers to the complete Gibbs law and to geometric projections on one-form factor labels only.

Then for all \(0\le t\le T_*\) and \(R\ge0\),
\[
 \|1_{\{d(\cdot,X)\ge R\}}Q_t u\|
   \le C_q B(1+t)^{-q}\exp[-cR/\sqrt{1+t}],                 \tag{3}
\]
where only \(K,q\) enter the constants. In particular this is a product of decay and locality, not their minimum. Proof: the case \(R/\sqrt{1+t}\le1\) is (1), and \(t\le1\) is (2) with \(u\) supported on \(X\). Otherwise put \(t_j=2^{-j}t\) and stop at the first \(J\) with \(t_J\le1\). Let \(R_0=R,\ R_{j+1}=R_j-\delta_j\), \(\delta_j=\tfrac12(1-2^{-1/4})R\,2^{-j/4}\). All \(R_j\ge R/2\). For \(j<J\), use \(Q_{t_j}=Q_{t_{j+1}}Q_{t_{j+1}}\). Separate \(Q_{t_{j+1}}u\) into its part inside radius \(R_{j+1}\) and its complement. The inside part must cross \(\delta_j\), so its contribution is bounded by \(e^K B (1+t_{j+1})^{-q} e^{-\delta_j/\sqrt{1+t_{j+1}}}\). Contractivity takes the other part to the next tail with no multiplier. Iterating gives a sum of these costs plus the terminal tail of \(Q_{t_J}u\) beyond \(R_J\). Since \(t_j>1\),
\[
 \frac{\delta_j}{\sqrt{1+t_{j+1}}}\ \ge c x\,2^{j/4},\qquad
 (1+t_{j+1})^{-q}\le 2^{q(j+1)}(1+t)^{-q},\qquad x=R/\sqrt{1+t}.
\]
For \(x>1\), \(\sum_{j\ge0} 2^{q(j+1)}e^{-cx2^{j/4}}\le C_q e^{-c x/2}\). The terminal tail is at most \(C B e^{-cR}\) by (2) and support of \(u\); half of its exponential absorbs \((1+t)^q\) since \(R>\sqrt{1+t}\). Both parts yield (3). This proof leaves all common thermal configurations in the original probability law and works with signed matrix blocks. It does not need a scalar heat kernel, entrywise positivity, a uniform on-diagonal estimate on all sources, or a continuum small-time Gaussian bound for the discrete graph.

## 2. Complete source crossing and the normalized finite-window criterion

Let \(F,G\) be ordinary smooth real scalar insertions with derivative supports separated by \(r\ge1\). Put \(T_*=(1+r)^2\). Suppose for \(V=F,G\) that for a scalar \(p_V>0\),
\[
 \beta^{-1}\|dV\|_2^2\le M_V^2,\qquad
 \|P_t\bar V\|_2^2\le M_V^2(1+t)^{-p_V}\quad(0\le t\le T_*). \tag{4}
\]
For \(t\ge1\), functional calculus for the nonnegative \(A_0\) and the exact identity \(\|dP_tV\|_2^2=\beta\langle P_t\bar V,A_0P_t\bar V\rangle\) give
\[
 \|Q_t dV\|_2^2\le \frac{\beta}{e t}\|P_{t/2}\bar V\|_2^2
      \le C_{p_V}\beta M_V^2(1+t)^{-p_V-1}.
\]
Initial derivative energy and contractivity provide the same bound with a changed constant on \(0\le t\le1\). This pays (1) for the actual one-form \(dV\) with exponent \((p_V+1)/2\).

Every link index is at distance at least \(r/2\) from one of the two initial derivative supports. Split the pairing of the two evolved derivatives along this partition, apply (3) to that factor and the full norm (1) to the other. With \(p=(p_F+p_G)/2\) this gives
\[
 \big|\langle Q_t dF,Q_t dG\rangle\big|
 \le C\beta M_F M_G (1+t)^{-p-1}
                 e^{-c r/\sqrt{1+t}},\qquad 0\le t\le T_* .
\]
Use the [exact finite-time covariance identity](2026-12-12-wilson-diffusive-covariance.md#2-crossing-of-the-complete-normalized-stress-source) at \(T_*\). The late term is at most \(M_F M_G(1+T_*)^{-p}\). For its short complement, the substitution \(y=r/\sqrt{1+t}\) bounds the integral by \(2r^{-2p}\int_0^\infty y^{2p-1}e^{-cy}\,dy\). Therefore
\[
 |\operatorname{Cov}_{\mu}(F,G)|\le C_{p_F,p_G,K} M_F M_G(1+r)^{-p_F-p_G}. \tag{5}
\]
The assertion only needs (4) through a diffusive finite window, even if more distant auxiliary-time behavior is unknown. The same proof is a sufficient test for a different pair of local exact-contact representatives if one can establish their corresponding starting and time-dependent bounds with the required supports. The identity does not establish that a contact replacement improves any of the bounds.

The logarithmic difference is real at the level of estimates. A bare minimum of \(e^{-c r^2/t}\) and \((1+t)^{-p-1}\) has integral at least \(c_p r^{-2p}(\log r)^p\) already on \([L,2L]\) with \(L=C r^2/\log r\) and fixed \(C>c/(2p+2)\), for sufficiently large \(r\). On that interval the exponential is larger and the minimum is the time-decay term. This is a diagnostic of estimate-combination, not a lower on Wilson covariance. The dyadic localization in (3) is what pays both factors without that artificial loss.

## 3. Actual Wilson starting budget and the unresolved interacting estimate

In the [compatible original unshifted isotropic torus marked-action estimate](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) retain the stated tiling and \(\log(2+\beta)/N\) envelope, with \(N\) the time extent in cells. For a fixed contractible cubical stencil, let \(S_x\) be its containing local sum of Wilson face prices. Those marked moments give \(\mathbb E(\beta S_x)^2\le C\) and \(\mathbb E(\beta S_x)\le C\) without discarding any field. The [actual trace section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) is one fixed smooth gauge-invariant \(\Psi_x\). Fix a local tree in the cube. Each gauge-fixed nontree edge is the holonomy of its finite contractible tree loop, writable as a bounded product of conjugated plaquettes in that cube. The quaternion chord triangle and Cauchy bound the tree-coordinate distance from identity by \(C S_x^{1/2}\). At flat identity the first differential vanishes by global color invariance. Smoothness gives
\[
 |\Psi_x-\Psi_x(1)|\le C S_x,\qquad |d\Psi_x|^2\le C S_x .
\]
For the gradient, compare at the gauge-fixed point using the isometry of that *fixed* gauge transformation; no derivatives of a field-dependent gauge are needed. Compactness covers the complementary configurations where \(S_x\) is bounded below. For thermal \(F_x=\beta(\Psi_x-\mathbb E_\mu\Psi_x)\), this proves the two exact initial quantities in (4): \(\|F_x\|_2^2+\beta^{-1}\|dF_x\|_2^2\le C\). Linear smearing with uniformly bounded absolute total mass preserves the norm estimates.

The decisive remaining C/D1 test is now the actual \(\|P_tF_x\|^2\) in (4) for mesoscopic to diffusive \(t\). In thermal units, if \(p_F=p_G=4\) were paid uniformly, (5) would give \(C(1+r)^{-8}\). Restoring the unchanged physical coefficients yields for the separated calibrated sources
\[
 |\operatorname{Cov}(\Theta_{a,x},\Theta_{a,y})|
   \le C\,a^{-8}(b_{a,p}/\beta)^2(1+r)^{-8}.               \tag{6}
\]
At graph distance comparable to \(R/a\), the corresponding power is \(C(b_{a,p}/\beta)^2 R^{-8}\), with no logarithm from the spatial crossing. Neither a uniform upper nor a positive lower on \(b/\beta\) is presumed. Fixed signed translates or bounded absolute-weight smears with genuinely separated supports inherit the paired bound by linearity. The connected covariance using the original Gibbs law is never identified with an auxiliary energy spectral measure.

There is also a useful **no-overmixing test**. On any calibrated separated pair or bounded-weight smears for which a nonzero normalized original covariance is independently established, a *uniform* exponent \(p_F=p_G>4\) in thermal units is impossible along the logarithmic clock with \(|b|\le a^{-o(1)}\). Indeed (5) would give \(O(a^{2p_F-8-o(1)})\) at fixed separated supports after restoring the true prefactor. It would erase the actual nonzero anchor, not prove its physical gap. The same argument shows a critical uniform \(p_F=p_G=4\) cannot be combined with \(b/\beta\to0\) along such an anchored subsequence. These tests concern a specific nonzero source and its dimension; they are not arguments against an exponential bound in *large physical distance* with the correct physical scale.

## 4. Controls and scope

For [the genuine transverse Maxwell comparator](2026-12-12-wilson-diffusive-covariance.md#4-falsification-and-next-decisive-estimate), the Gaussian quadratic source has squared auxiliary norm of order \(t^{-4}\) between unit and box diffusion times. The continuation past box diffusion is bounded above by the same power: rank three per nonzero Fourier mode, with the zero mode excluded, and when \(t\ge N^2\) the four-dimensional shifted Gaussian sum is bounded by \(C N^{-4}e^{-c t/N^2}\) for the one-site curvature covariance matrix. Squaring yields the claim. The continuum connected quadratic source has a nonzero \(R^{-8}\) lower along an axis. For example on the direction orthogonal to the \(12\) plane, the curvature \(F_{12}\) covariance for a fixed unit Maxwell color is
\[
 -(\partial_1^2+\partial_2^2)\frac1{4\pi^2 |x|^2}
      =\frac1{\pi^2 R^4},
\]
and the sum-of-squares Wick pairing bounds below by half its square. Its exact physical spectrum is still gapless. Log-soft and hidden channels are not ruled out by this criterion; the auxiliary time is a different time. Concentrated rare source contributions are included in the original \(L^2\) norms; no source-unweighted TV approximation enters. Magnetic signs and coherent fields are not rejected. The proof does not ask for a full volume heat trace or uniform ergodicity in an extensive gapped system. It has no consequence for real-time near-null physical transfer weights without a separate verified physical comparison.

**Next test:** derive a genuinely interacting bound on (4) through \(t\asymp r^2\) with the correct amplitude, or falsify the proposed mechanism on the true compact Wilson source. Do not pursue a uniformly too-fast thermal tail that contradicts a nonzero anchor. The original inverse-\(5/2\) target, null/hidden-state control, and common positive threshold are still open.

**Attribution and check.** Real-time on-diagonal-to-off-diagonal heat estimates are classical; compare [Coulhon–Sikora, §4.1 and §4.3](https://arxiv.org/pdf/math/0609429#page=14) and [Grigor’yan–Hu, §3.1](https://www.math.uni-bielefeld.de/~grigor/gh08.pdf#page=13). Those discussions use kernel or Markov form estimates for their stated settings. Here the input is a norm bound for one physical mark gradient over a finite time window, the spatial index is the cotangent-factor label of the full original Wilson Gibbs differential operator, and it has a graph rather than a continuum small-time Gaussian estimate. No novelty or external-peer-review claim. [Independent numerical diagnostics](verify-wilson-log-free-source-crossing.mjs) check the stage geometry, cutoffs, covariance integral via two substitutions, the min-combination log trap, and one explicit transverse Maxwell component. The proof is the inequality argument above, not a fitted simulation.
