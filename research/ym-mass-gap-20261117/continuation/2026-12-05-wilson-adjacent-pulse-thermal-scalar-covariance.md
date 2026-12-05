# Adjacent full Wilson pulses transmit a thermal scalar covariance

December 5, 2026 UTC. Track A / C. Base c447054e38aa1f9987bcc672c069cf8e80865b49. This sharpens the [two-pulse covariance witness](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md), not just the [retained-law TV floor](2026-12-05-wilson-short-repeat-thermal-likelihood-floor.md).

**Result.** Take the same two mirrored finite SU(2) Wilson sides with actual internal actions, both marked side rectangles ordinary one-step temporal plaquettes, each with a link occurring exactly once. Restore one crossing magnetic face at times 0 and 1 at the full coupling β, keeping other seam magnetic terms absent and retaining the original temporal period and all crossing kinetics. If β is sufficiently large and the previous relative period error η is sufficiently small, then the true coupled law has
\[
\operatorname{Cov}(X_{\beta,L},X_{\beta,R})\ge c>0,\qquad X_\beta=\beta(1-\operatorname{Re}U).
\]
Here c is independent of side volume in this setup; the hypotheses exclude self-identified plaquettes. For the unscaled fundamental character this strengthens the previous lower bound from order β⁻¹⁰ to order β⁻² on qualifying pages. It is a lower bound, not physical decay.

## Normalized two-rectangle tilt

For probability Haar, let \(k_\beta(U)=e^{\beta\operatorname{Re}U}/a_0(\beta)\), \(a_0(\beta)=2I_1(\beta)/\beta\). The two-pulse formula has \(w_n=\kappa_n(\beta)^4\); by the character conjugation identity its tilt, scaled by a constant that cancels in expectations, is
\[
 K_\beta(L,R)=\int\frac{k_\beta^{*4}(LhR^{-1}h^{-1})}{k_\beta^{*4}(1)}\,dh\in(0,1].
\]
The bound follows from positive Fourier multipliers and the character bound at identity. This uses the standard Wilson [Bessel integral](https://dlmf.nist.gov/10.32.E2) and ordinary [compact character integration](https://arxiv.org/abs/hep-th/0008095). The original side marginal, with the whole original period retained, is relatively \(1+O(\eta)\) to the product of unmodified mirror side laws tilted by \(K_\beta\), with \(\eta=\epsilon_{N-1}+m\epsilon_N\) as in the earlier two-pulse proof. In particular the approximation is not obtained by first throwing away the signed probe.

Put \(r=\sqrt\beta\,\theta(L)\), \(s=\sqrt\beta\,\theta(R)\). Under \(k_\beta dU\) the rescaled log converges to a standard Gaussian in three dimensions by the \(\sin^2\theta\) Haar factor and Gaussian domination. Integrate the first three increments against their probability laws; the last factor divided by \(k_\beta(1)\) is at most one and tends, uniformly on compact arguments, to the Gaussian of the residual vector. Gaussian integration gives \(4^{-3/2}e^{-|z|^2/8}\); the analogous identity denominator cancels \(4^{-3/2}\). Group multiplication in the rescaled logs tends uniformly on compacts to addition. Conjugation rotates a fixed unit imaginary axis uniformly over its sphere, hence its dot product with another unit axis is uniform on \([-1,1]\). The resulting compact-uniform radial limit is
\[
 K(r,s)=e^{-(r^2+s^2)/8}\frac{\sinh(rs/4)}{rs/4}
\]
with the continuous convention at zero. It lies in \((0,1]\).

## Uniformity under the actual internal side laws

The [one-face exponential estimate](2026-12-05-wilson-two-time-electric-adjoint-insertion.md#uniform-ceiling-and-what-it-does-not-buy) gives \(\mathbb E e^{X_\beta/2}\le 2^{3/2}\) on each full unmodified side. It yields tightness of \(r\) via \(X_\beta\ge 2r^2/\pi^2\); it also gives uniform integrability of first and second mark moments and of two-mark products under the independent product laws. Conditional on all other links, the selected link has density \(k_b(UV)\) with \(b\le6\beta\), since the sum of fundamental staples is a quaternion. Its Haar density supremum is at most \(C(1+b)^{3/2}\) by integrating the cap near the center of the tilt. Pullback to the plaquette is Haar preserving. Thus the rescaled radial law has density at most \(Cr^2\) on bounded \(r\)-intervals uniformly for \(\beta\ge1\), from its \(\sin^2(r/\sqrt\beta)/\sqrt\beta\) radial Haar density. Every weak limit is a probability and is nonatomic, even if the side volume varies.

On any fixed compact in \(r,s\), \(K_\beta\) has positive lower bound for all sufficiently large β, so tightness gives a uniform lower bound on its product-law normalizer. Since \(0<K_\beta\le1\), the product uniform-integrability bounds pass to the normalized tilt. A relative density error \(O(\eta)\) therefore changes each covariance term by \(O(\eta)\), including for the unbounded thermal mark.

Now extract a side-law weak limit along any sequence of qualifying β tending to infinity. Push it forward by \(x=r^2/2\), denoting the resulting nondegenerate law by \(\lambda\). Both tilted moments converge to those under the tilt of \(\lambda\otimes\lambda\), by compact-uniform convergence (\(X_\beta\to r^2/2\)) and uniform integrability. In x,y variables the limiting kernel is
\[
 e^{-(x+y)/4}\sum_{i\ge0}\frac{(xy)^i}{4^i(2i+1)!}.
\]
Set \(u_i=\int x^i e^{-x/4}\,d\lambda(x)\), \(a_i=1/[4^i(2i+1)!]\), \(Z=\sum_i a_iu_i^2\). Positivity justifies each expansion by monotone convergence and all moment sums are finite by the preceding bounds. The Gram determinant identity for the covariance of x,y gives
\[
 \frac1{Z^2}\sum_{i<j}a_i a_j(u_i u_{j+1}-u_j u_{i+1})^2
 \ge \frac{(u_0u_2-u_1^2)^2}{24 Z^2}>0.
\]
Strictness is the positive variance under the one-body tilt of the nondegenerate marginal. If no volume-uniform positive bound existed in the large-β, small-η regime, a sequence with β tending to infinity, η tending to zero and covariance tending to zero or below would contradict the extracted strictly positive limit. This proves the stated bound with existential constants; it does not assign a universal covariance limit.

## Scope and checks

The covariance is connected and uses a literal scalar energy mark, not a detector chosen to maximize total variation. The positive limiting kernel is already Gaussian: a suitable Maxwell-type thermal comparator also transmits energy across this seam. It cannot exclude a logarithmically improved gapless spectrum, hidden low-energy weight, or collective neutral transmission. The probes are microscopically adjacent, not at positive physical separation. There is no estimate for coherent exteriors, rare-event amplification at physical source normalization, the fully active seam, or cancellation in the signed native stress trace. No advancement of the inverse-5/2 moment or manuscript readiness follows.

[Fixture](verify-wilson-adjacent-pulse-thermal-scalar-covariance.mjs): 1,156 numerical compact SU(2) kernel values across β=32,128,512,2048 and 400 exact finite Gram checks. Maximum grid discrepancies were approximately 0.02485, 0.005836, 0.001443 and 0.000360 respectively. Trapezoid, Fourier cutoff and floating-point values are diagnostics, not a rigorous enclosure. The referee review is internal, not peer review.
