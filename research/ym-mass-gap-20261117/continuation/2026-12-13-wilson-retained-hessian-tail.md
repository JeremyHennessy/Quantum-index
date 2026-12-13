# The actual Wilson exterior has summable mixed Hessian tails, but not pointwise short memory

December 13, 2026 UTC · Track A C/D1 · exact base 304fcd2a7317919eadd716a0d166e5cf7c3de8cf · original isotropic periodic compact SU(2) Wilson law and original retained marginal; no weak-field replacement.

**Result.** After integrating the same actual time-trajectory colors used to localize the complete scalar, the **effective action of the retained links** has off-diagonal Hessian blocks with a coupling-uniform exponentially summable temporal tail in every fixed Gibbs \(L^p\), with a fixed transverse interaction range. The factor of \(\beta\) introduced by differentiating the true conditional density is canceled by the thermal scale of the two actual Wilson force insertions. The literal normalized stress mean has first/second exterior derivatives with untrimmed annealed temporal tails as well. A single actual zero-side-staple Wilson trajectory shows the distinction: at separation of order \(\beta\), its retained Hessian can have size \(c\beta\) in the essential supremum. Thus the effective law admits source-weighted estimates, but one cannot use a pointwise bounded finite-range argument on it.

## 1. Effective action and the paid original conditional connection

On a native nonaliasing periodic page, select any subset of the spatial direction-\(i\) trajectories in a transverse checkerboard class. Keep every other link as \(E\). The [same-law halo geometry](2026-12-13-wilson-same-law-stress-halo.md) has no spatial face containing two selected links, and each temporal face touches at most one selected trajectory, with two links only on neighboring times. Their conditional laws given \(E\) are product **across** trajectories, with full interacting compact cycles **within** a trajectory. Let
\[
 S=\sum_p h_p,\quad h_p=1-\Re U_p,\qquad
 \bar S(E)=-\beta^{-1}\log \int e^{-\beta S(E,I)}dI .
\]
The density of \(\bar\mu\) with respect to full retained probability Haar is proportional to \(e^{-\beta\bar S}\). This is the exact marginal, not the Wilson action with the removed faces dropped. Use retained link metric unit directions and separate link-factor labels \(j,k\). Differentiating the original ratio on the compact manifold gives
\[
 \bar S_j=\mathbb E[S_j\mid E],\qquad
 \bar S_{jk}=\mathbb E[S_{jk}\mid E]
             -\beta\,\operatorname{Cov}(S_j,S_k\mid E).          \tag{1}
\]
For diagonal link blocks read this in geodesic directions, or subtract the local connection term; the off-diagonal blocks are unaltered. All score terms are gauge-covariant in their designated tangent directions; rotating the frames preserves block norms.

For two marks \(A,D\) with fixed-size unions of selected supports, take the original two replicas given \(E\), including both arcs of the ring, and the [whole-component swap identity](2026-12-13-wilson-mixed-face-time-innovation.md#2-actual-separated-two-marker-innovation-including-the-electric-faces). It works for nonsymmetric and signed marks. If there is no connection it swaps every cluster meeting the first support, retains the second mark, and preserves the conditional augmented density. Thus
\[
 \left\|\operatorname{Cov}(A,D\mid E)\right\|_{L^p(\bar\mu)}
 \le C\|A\|_{L^{3p}(\mu)}\|D\|_{L^{3p}(\mu)}
          \mathbb P(\text{connection})^{1/(3p)},\quad 1\le p<\infty. \tag{2}
\]
Indeed apply conditional Jensen to the signed two-copy product, followed by three-factor Hölder in the original joint replica experiment. Each full replica still has marginal \(\mu\). The original-law folded-arc bound used in the cited result gives \(C e^{-c d_N}\) for a pair on one trajectory, up to fixed support widths; take a finite union over endpoints. Distinct trajectories do not connect. Intersecting supports simply use the same estimate with probability one. Formula (2) is stronger than bounding only the **average signed** covariance; it controls its \(L^p\) before it is used in a retained form. This uses a physical-law auxiliary exchange, not a new temperature or a heuristic independent-cluster process.

## 2. A coupling-uniform annealed retained interaction

For unit \(\partial_j\) and an incident face, \(|\partial_j h_p|\le\sqrt{1-(\Re U_p)^2}\le\sqrt{2h_p}\). The first inequality follows by taking the tangent projection of a unit quaternion coefficient on that link. The [actual joint compact plaquette action moments](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) therefore give \(\|\partial_j h_p\|_{L^r(\mu)}\le C_r\beta^{-1/2}\) for every fixed finite \(r\), uniformly in the declared pages. Two link derivatives are bounded by a fixed constant by literal unit tangent insertions and the round connection. Each term of \(S_j\) touches at most one selected trajectory; purely retained terms have identically zero conditional covariance. Similarly \(S_{jk}\) is exactly zero unless the two links share a plaquette or coincide.

Let \(d_t(j,k)\) be cyclic time-origin distance and \(d_\perp(j,k)\) the spatial lattice graph distance of the link origins. Combining (1) and (2), and taking a fixed three-dimensional tangent basis in each link, gives constants \(C_p,c_p,W>0\) on the actual Wilson pages such that
\[
 \|\bar S_{jk}\|_{L^p(\bar\mu;\mathrm{op})}
 \le C_p \mathbf1_{\{d_\perp(j,k)\le W\}} e^{-c_p d_t(j,k)} .
                                                               \tag{3}
\]
Both forces retain their interaction with the actual trajectory, and the product of their \(\beta^{-1/2}\) moments exactly pays the \(\beta\) in (1). No auxiliary high-energy cutoff, small value bound at fixed exterior, or restriction to smooth coherent fields was used. The bound concerns the effective action \(\bar S\), unscaled by \(\beta\).

A useful consequence for arbitrary source currents is obtained by setting the diagonal and all entries with \(d_t(j,k)\le R\) to zero, calling the resulting symmetric block operator \(H_{>R}\). Its pointwise square-summable-vector norm is at most its maximum absolute block row sum by Schur. Minkowski's inequality, the finite transverse neighborhood and (3) imply
\[
 \big\|\|H_{>R}\|_{\ell^2\to\ell^2}\big\|_{L^p(\bar\mu)}
       \le C_p |E|^{1/p} e^{-c_p R}.                            \tag{4}
\]
At fixed physical volume this is beyond any prescribed mesh power for \(R=C\log(1/a)\) with a sufficiently large \(C\). The corresponding matrix element between random currents is bounded by (4) times their two \(L^{2p/(p-1)}(\bar\mu;\ell^2)\) norms for \(p>1\). This pays a **source-weighted nonlocal Hessian truncation in the actual exterior**; it does not replace the original Gibbs measure by a truncated action. A similar bound for PDE solutions requires the stated higher current norms, not merely their \(L^2\) lengths.

## 3. The original source remains signed and retains its derivatives

For a local summand \(F\) of the [literal normalized scalar](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) carry its actual \(a^{-4}b_{a,p}\) and all packet coefficients inside a fixed-stencil \(C^2\) size \(M_F\). Let \(m=\mathbb E[F\mid E]\). The first two covariant derivatives differentiate the exact original marginal ratio, giving
\[
 \begin{split}
 m_j &=\mathbb E[F_j\mid E]-\beta\operatorname{Cov}(F,S_j\mid E),\\
 m_{jk}&=\mathbb E[F_{jk}\mid E]-\beta[
   \operatorname{Cov}(F_j,S_k\mid E)+\operatorname{Cov}(F_k,S_j\mid E)
   +\operatorname{Cov}(F,S_{jk}\mid E)]
   +\beta^2\operatorname{Cum}(F,S_j,S_k\mid E).
 \end{split}                                                   \tag{5}
\]
The third cumulant is the central three-fold conditional product. To bound it, for the three time centers take a pair at cyclic diameter \(D_t\); one of them has distance at least \(D_t/2\) from each of the other two by the triangle inequality. Subtracting all three actual conditional means, write the cumulant as the covariance of the isolated mark and the product of the other two. Those conditional means are constants when performing the conditional component swap. Apply (2) to the union support of the product and use Hölder for its norm. The centers may be around the cycle, and the support widths cost only a fixed factor. In each contributing score term the corresponding selected trajectory must be in the source's finite transverse support: a score independent of the others, or both scores simultaneously independent of the source, has zero joint cumulant. The first two covariance terms in (5) have one contact with the actual source derivatives; the \(S_{jk}\) term is a same-face contact in the two exterior indices before applying (2).

As a result, at transverse positions outside a fixed neighborhood the derivative vanishes; in the neighborhood one has the untrimmed bounds
\[
 \|m_j\|_{L^p(\bar\mu)}\le C_p M_F(1+\sqrt\beta)e^{-c_p d_t(j,F)},
 \qquad
 \|m_{jk}\|_{L^p(\bar\mu)}\le C_p M_F(1+\beta)e^{-c_p D_t}.
                                                               \tag{6}
\]
Here time distances may use any fixed source center, absorbing the stencil sizes. Sum these estimates per actual summand for a packet; on fixed logarithmic physical pages the polynomial source factor is carried, not canceled. Their tails beyond the logarithmic halo have arbitrary absolute mesh precision. Equations (3) and (6) are not bounds on the value or long-distance covariance of \(m\); in particular every collective mode still lives in \(\bar\mu\).

## 4. A genuine pinned exterior violates the pointwise upgrade

Keep one selected \(i\)-link trajectory. Set every retained transverse and temporal link central \(+1\). In the neighboring parallel \(i\)-link rail assign sign \(-1\) on the two neighbors in one transverse spatial axis, and \(+1\) on the two neighbors in the other axis, at each time. Then the four spatial staples cancel exactly at each active time. The two temporal connectors remain the identity, so the actual conditional selected law is the pure compact cycle \(e^{\beta\sum_t\Re(U_t^{-1}U_{t+1})}\) on \(S^3\), without an external field. Choose a retained transverse edge at the endpoint of the active link in the selected \((i,\mathrm{transverse})\) face. It shares exactly one plaquette with any selected variable. In a fixed imaginary-quaternion tangent direction its score is, up to a fixed sign, the corresponding coordinate of \(U_t\); all other terms involving only retained links are constant in the active variables. Use the same edge at time \(t+d\), \(d=\lfloor\beta\rfloor\), on a cycle \(N\ge4\beta\) for large \(\beta\). There is no direct \(S_{jk}\) term. The actual cycle expectation of the coordinate is zero by common rotation.

On the circle the normalized convolution transfer has \(\mathbf r_n=I_{n+1}(\beta)/I_1(\beta)\) with multiplicity \((n+1)^2\). This follows from the classical [SU(2) radial integral](https://dlmf.nist.gov/10.32) and character orthogonality as in the [Wilson product transport result](2026-12-13-wilson-cross-section-haar.md#2-product-group-uniform-inversion). In the covariance trace all summands are nonnegative squared matrix elements of the same real coordinate. The constant-to-first representation term alone is \(\mathbf r_1^d/(4\sum_n(n+1)^2\mathbf r_n^N)\), because the Haar coordinate squared norm is \(1/4\). The ratio satisfies \(\mathbf r_1\ge1-C/\beta\) by the original one-link radial moment, and \(\mathbf r_n\le e^{-n/(8\beta)}\) by the cited ratio bound, so this contribution is bounded below by a positive constant. Thus (1) exhibits a true Hessian entry of magnitude at least \(c\beta\) at separation \(d\). Smoothness and strict positivity of the retained density give the same essential-supremum conclusion (on some open neighborhood at each finite \(\beta,N\)); no uniform probability of that neighborhood is asserted. The annealed estimate (3) never replaces this rare configuration by a flat Gaussian.

**Decision.** Use (4) for the original retained action with adequate source-current integrability, not a bounded pointwise finite-range Hessian hypothesis. A summable interaction tail is not decay of a long mode; Maxwell or a neutral collective gapless sector remains compatible with it. The next problem is an actual coercive or signed cancellation inequality for the original retained **source coupling** at physical scale, beyond truncation of a Hessian. No infrared sublevel estimate, inverse-\(5/2\) moment, null exclusion, or mass threshold follows. Classical differentiation of Gibbs normalizers and [replica cluster switches](https://arxiv.org/abs/cond-mat/0101116) are credited; the conclusion is about the specified original Wilson marginal, not a new general covariance representation or external review.

[Fixture](verify-wilson-retained-hessian-tail.mjs) checks 256 exact independent normalized derivative identities, 89,964 cyclic diameter splits, the literal central-sign four-staple and retained-score geometry, and six compact convolution quadratures. The Wilson estimates are analytical, not inferred from the fixture or a bulk simulation.
