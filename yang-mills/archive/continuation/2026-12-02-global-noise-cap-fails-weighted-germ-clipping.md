# The full inherited noise ancestry cannot be kept uniformly small

2026-12-02 UTC. An actual-noise obstruction to a global small-field cap and a separate positive weighted clipping estimate for the flat perturbative coefficients. The two estimates concern different events.

## A fixed cap fails on genuinely used inherited links

Fix output level m in the regime where the actual roll count at every step is at least one. Write \(D_i=\prod_{j=m}^{i-1}L_j\) for finer level \(i>m\), and take the terminal bare index \(N\ge i+1\) so the noise at i is present. Use compatible periods with embedded ancestry. In the [stage-centered output link derivative](2026-12-02-stage-centered-quadratic-noise-recursion.md), the transfer from a chosen parallel link direction at level i has nonnegative coefficients. Its weight is the product of dilated roll convolutions and one oriented length-\(D_i\) forward segment. Extract one uniform roll from each level on every axis: its mixed-radix convolution is exactly the uniform law on a translated four-dimensional integer cube of side \(D_i\). Every residual centered roll has positive mass at zero, and the segment includes its initial point. Thus each of the \(D_i^4\) distinct parallel edge positions in that cube has a positive derivative coefficient. This uses actual dependency variables of the centered map, not an arbitrary overestimate of a padding box.

At fixed \(N,p,i\), the central noise variables on these edges are independent. The actual rate obeys
\[
 \lambda_i=b_{\rm kernel}\beta(N,p,i+1)
 \le 2b_{\rm kernel}\big[\widehat\beta_m+
             s(\log D_i+\log L_i)\big],
\]
where s is the positive slope of the [hatted clock](2026-12-02-actual-clock-flat-predictor-control.md). As \(i-m\to\infty\), \(\log L_i=o(\log D_i)\): the length payment and clock give \(\log\widehat\beta_i\le\log\widehat\beta_m+C(i-m)\), so \(\log L_i=O_m(\log(2+i-m))\), whereas \(D_i\ge3^{i-m}\).

Fix \(u>0\) small enough that \(4b_{\rm kernel}s u^2<1/2\), and \(u<1/2\). The Haar annulus \(u<\mathrm{chord}(W)\le2u\) has positive Haar mass \(c_u\). Its price is at most \(2u^2\), and the noise normalizer is at most one. Hence
\[
 \Pr(\mathrm{chord}(W)>u)\ge c_u e^{-2u^2\lambda_i}
                  \ge c_{m,u}D_i^{-1}
\]
for sufficiently deep i, uniformly in \(N,p\) in the band. Even considering only this one layer, the probability that every noise on this actual dependency cube is below the fixed u is at most \(\exp[-c_{m,u}D_i^3]\). In particular no strategy taking \(N\to\infty\) at fixed m can assume with high probability a uniform small cap on all relevant raw noises. This conclusion is about the independent central noises in their actual sampling, not about coarse plaquette flags, the probability of a global link-coordinate gauge chart for the field itself, or whether large raw noises have large *weighted* output. The distinction between small- and large-field regions is also central in [Bałaban's lattice RG analysis](https://deepblue.lib.umich.edu/bitstream/handle/2027.42/46460/220_2005_Article_BF01229380.pdf); no literature priority claim is made for this direct clock calculation.

## A small weighted difference despite almost-certain cap violations

In the flat bare, stage-centered derivative coupling write \(Z=\log W\) and \(Z^u=Z\,1_{\{\mathrm{chord}(W)\le u\}}\). They are coupled per edge and independent across distinct edges and stages. Each clipped variable and difference is centered and isotropic. The principal-log Haar tail yields for \(r=2,4\) at stage j
\[
 E|Z-Z^u|^r
 \le C_r\widehat\beta_j^{-r/2}\exp[-c_r\widehat\beta_j u^2].
\]
Indeed \(\mathrm{chord}(W)\le |Z|\) and the Gaussian-form log tail can be split in half before integrating the \(r\)-th moment. Neither a conditioned small-noise law nor an independence assumption after a global cap is used.

For a composed tangent \(X_j\) and its clipped counterpart \(X_j^u\), the straight-link counting norm and independent fourth moments give
\[
 \sup_e\|X_{j,e}-X_{j,e}^u\|_{L^4}
 \le C\widehat\beta_j^{-1/2}e^{-c\widehat\beta_j u^2},
 \qquad
 \sup_e(\|X_{j,e}\|_{L^4}+\|X_{j,e}^u\|_{L^4})
 \le C\widehat\beta_j^{-1/2}.
\]
The calculation is the [uniform straight-jet summation](2026-12-02-noise-only-quadratic-uniform-depth-bound.md), with one exponential moment gain for each difference and \(\widehat\beta_i\ge\widehat\beta_j\) for all ancestor layers. The output linear plaquette difference, including the direct layer, thus has \(L^2\) bound \(C\widehat\beta_m^{-1/2}e^{-c\widehat\beta_m u^2}\).

For the quadratic difference, in each bracket use
\([V,W]-[V^u,W^u]=[V-V^u,W]+[V^u,W-W^u]\).
The same recursion, including the direct-noise bracket, now bounds the stage-j insertion difference by \(C H_j^2\widehat\beta_j^{-1}e^{-c\widehat\beta_j u^2}\) in \(L^2\). It is centered by color rotation and has the same finite covariance-dependence radius: the clipped and unclipped variables are functions of the same local arrays. Propagate with the same curl current and finite-range covariance row bound, sum by Minkowski, and treat the final perimeter BCH by the same bracket difference. The resulting quadratic log difference at output p satisfies
\[
 \|Q_p^{(2)}(Z)-Q_p^{(2)}(Z^u)\|_{L^2}
 \le
 \frac{C(1+\log\widehat\beta_m)^2(J(m+1)+5)^4}{\widehat\beta_m}
     e^{-c\widehat\beta_m u^2}.
\]
These constants are uniform in N and compatible periods, assuming embedded support. The weighted germ can therefore be clipped cheaply in \(L^2\) even though an entire realized ancestry almost surely violates the cap as depth grows. This tests the right kind of tradeoff for a rare-defect argument, but does not bound the difference of the actual compact predictors at \(t=1\); the nonlinear effect of an exceptional link passing through flatter frames remains open. Nor does this bound the true bare field or give a physical trace rate or mass gap.

Internal independent review checked the positive dependency cube, the upper-rate clock comparison used in the lower-tail estimate, and the weighted clipping proof. The underlying integer support identity is checked by the existing [mixed-radix fixture](2026-12-02-composed-curvature-mixed-radix-fixture.mjs).
