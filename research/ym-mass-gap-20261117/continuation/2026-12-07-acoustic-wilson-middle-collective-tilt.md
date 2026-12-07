# A middle collective mode: bounded source propagation and a coherent rare-field obstruction

December 7 UTC · C/D1 · ordered compact adjacent-path Wilson vacuum benchmark. A genuine nonlinear change of the intervening block law retains the singleton $h^{-4}$ response if its normalized collective fourth moment stays bounded. Conversely selecting a collective variance of order $h^2$ turns the same bounded endpoint sources into an order-one connected pair. This is a source-weighted result for a specified rank-three intervention, not control of the native typical exterior or a physical spectral estimate.

## Compact realization and Gaussian regression

Use the actual rooted-face charts and vacuum law of the [growing-block estimate](2026-12-07-acoustic-wilson-growing-block-canonical-bound.md). At each fixed width $h$, take the compact weak-coupling limit first. Let A and B be the three color components of two endpoint *marks* at interior fractions (e.g. $1/6,5/6$), each normalized by its limiting standard deviation. Let $Z$ be the three components of the normalized first-sine average on the centered interval of width $h/4$. All three supports are separated by a fixed fraction of $h$; their joint law is Gaussian with independent copies across colors. Write the per-color correlations as $r=\operatorname{Cov}(A_i,B_i)$, $u=\operatorname{Cov}(A_i,Z_i)$ and $v=\operatorname{Cov}(B_i,Z_i)$. By the previous separated-entry estimates, sine-bump variance and same-sign cross entries, $r<0$, $u,v<0$, $|r|\asymp h^{-2}$ and $|u|,|v|\asymp h^{-1}$. The last statement uses an unnormalized unit bump of mass $\asymp\sqrt h$, variance $\asymp h^{-1}$, hence an unnormalized end-to-bump cross covariance $\asymp-h^{-3/2}$. Conditioning on $Z=z$ leaves independent-of-$z$ Gaussian residuals with marginal variance $1-u^2,1-v^2$ and cross $q=r-uv$ in each color.

Reweight the middle region by any nonnegative radial function of $Z$ with positive finite normalizer. The modified distribution of $Z$ is denoted $\nu$. This is one correlated weight across the middle faces, not a product of endpoint weights, and leaves the above conditional residual law unchanged. A bounded chart-continuous weight is implemented on the compact ensemble via the actual transported common-root logarithms and invariant radius. The exact normalizer and connected pair converge at fixed $h$; results for noncontinuous weights are statements in the limiting benchmark unless separately approximated.

## Combined estimate for the actual tilted covariance at separated endpoints

Let $f,g$ be bounded even functions of their three-component marks, with sup norms $M_f,M_g$. For sufficiently large $h$ the residual variances exceed $1/2$. The following bound holds, with dimension fixed at three and a constant independent of the weight:
\[
 |\operatorname{Cov}_{\nu}(f(A),g(B))|
 \le C M_fM_g \left(q^2+|q uv| E_\nu|Z|^2+u^2v^2 E_\nu |Z|^4\right).
\]
Here the subscript on the joint covariance means the full reweighted law, not just the middle marginal. Proof: for independent-of-$z$ marginal residuals $G_a,G_b$ of variances $1-u^2,1-v^2$, set $m_f(x)=E f(G_a+x)$. Differentiating the Gaussian density in unit directions gives a Hessian operator norm bounded by $CM_f$ uniformly in $x$: the directionally differentiated density has integrable absolute value at most $2/(1-u^2)$. Evenness gives $\nabla m_f(0)=0$. Thus $|m_f(uz)-m_f(0)|\le CM_f u^2|z|^2$. Cauchy–Schwarz for the covariance of the two conditional means pays the final fourth-moment term, with no unconditional independence assertion.

For the conditional mixed term, center the shifted marks against their respective residual marginals. In normalized residual Hermites, the degree-one coefficient vector is the residual standard deviation times $\nabla m_f(uz)$ by differentiation of the Gaussian density. Its norm is at most $CM_f|u||z|$; likewise at the other end. The degree-one bilinear pairing is bounded by $CM_fM_g|quv||z|^2$. Degrees two and higher contract by at most $\left(|q|/\sqrt{(1-u^2)(1-v^2)}\right)^2$, giving $CM_fM_g q^2$ by Cauchy–Schwarz. Integrate against $\nu$. Both contributions have been controlled, without discarding the retained conditional mean. A uniform fourth moment implies an $O(h^{-4})$ upper bound for the complete bounded tilted pair. The proof uses parity and the specific joint residual law, not gauge invariance as a substitute for parity.

## Falsification: coherent radial amplification at unchanged endpoint support

Tilt the middle Gaussian radius to variance $\tau=h^2$ per color, using weight proportional to $\exp((1-\tau^{-1})|Z|^2/2)$. In the Gaussian benchmark the new per-color endpoint covariance is $d=r+uv(\tau-1)$, and variances are $x=1+u^2(\tau-1)$ and $y=1+v^2(\tau-1)$. Thus $d$ is positive and bounded away from zero at large $h$, while $x,y$ remain bounded. The legitimate bounded gauge-invariant marks $f(A)=e^{-t|A|^2}$ and $g(B)=e^{-t|B|^2}$ then have exact covariance
\[
 [(1+2tx)(1+2ty)-4t^2d^2]^{-3/2}
 -[(1+2tx)(1+2ty)]^{-3/2}\asymp_t1
\]
for fixed $t>0$. To obtain a bounded compact weight at each $h$, truncate the displayed Gaussian weight at a large finite height, approximate the limiting tilted pair using dominated convergence and choose the cutoff so its covariance differs by $o(1)$ as $h$ grows. Positive continuous bounded chart weights implement each such truncated intervention. There is no uniform weight bound, moment bound, or compact rate claimed. This is an intervention on the original compact one-slice marginal, **not** a statement that the unperturbed Wilson measure selects these rare amplitudes.

## Verification and next target

Independent direct mode sums, two-by-two rotation versus determinant, and Wick mixture controls give 390 numerical consistency checks (widths 24–384, three path parameters). A manually chosen first numerical bracket was too narrow, corrected from the direct results; no analytic constant was obtained from it. The upper proof is the Gaussian regression/Hermite argument and the lower proof is determinant positivity plus the signed mode geometry, not numerical extrapolation. As the proof works for an acoustic Gaussian comparator, this is not mass generation. Nor does ordered weak coupling control the complete normalized native stress trace, its inverse spectral moment, or growth of compact errors with $h$. The next decisive task is a native interacting bound on the **source-weighted joint distribution of multiple retained exterior modes** or a physical-source inequality that does not require this Gaussian conditional law.

[Verification code](verify-acoustic-wilson-middle-collective-tilt.mjs).
