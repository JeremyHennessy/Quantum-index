# Geometric truncation of the bulk response across two full Wilson pulses

December 5, 2026 UTC. Track A / C. Base e60354a366eb128bdc008e7e806c35320590faa6. Same original-period geometry as the [adjacent-pulse scalar floor](2026-12-05-wilson-adjacent-pulse-thermal-scalar-covariance.md): mirrored interacting sides; two adjacent full-strength pulses on one face; other magnetic seam terms absent. The marks may now be arbitrary signed functions of their respective internal side histories (not crossing variables), including supports moving into the bulk. Bounds use L² norms in the unmodified interacting side laws.

**Estimate.** For cutoff \(m\ge1\), covariance is a bilinear form of the first \(m\) damped scalar responses at the boundary plaquette (the centered form has rank at most \(m-1\)), with absolute error
\[
 C\bigl(\sqrt{m+1}\,9^{-m}+o_{\beta\to\infty}(1)+\eta\bigr)\,\|F\|_2\|G\|_2.
\]
The weak-coupling error is uniform in side volume, motion of the supports, and \(m\), under the same side law and relative period hypotheses. This is a quantitative statement about how much boundary information is needed for a given precision, not how quickly the retained responses decay with distance.

## Reduction and error

Use \(x=\beta(1-\operatorname{Re}L)\), \(y=\beta(1-\operatorname{Re}R)\), and their common unmodified-side law \(\lambda_\beta\). Let \(f(x)=\mathbb E[F\mid x]\), \(g(y)=\mathbb E[G\mid y]\) in the unmodified side laws. With the opened crossing complement the side law is the product law tilted by \(K_\beta(x,y)\in(0,1]\). Conditioned on \(x,y\), the full two side histories still factorize exactly in this auxiliary law. The true law differs by relative \(1+O(\eta)\), with the error from closing the crossing rings as before. Conditional expectation is an L² contraction.

The earlier compact-uniform radial limit yields the kernel
\[
 K(x,y)=\exp[-(x+y)/4]\frac{\sinh(\sqrt{xy}/2)}{\sqrt{xy}/2},\qquad 0<K\le1,
\]
locally uniformly in these thermal energy coordinates (use \(\sqrt{\beta}\arccos(1-x/\beta)\to\sqrt{2x}\)). Both kernels are bounded by one. The uniform exponential tail of \(\lambda_\beta\) therefore implies
\(\|K_\beta-K\|_{L^2(\lambda_\beta\otimes\lambda_\beta)}=o(1)\)
uniformly in side volume: split a fixed compact square and its complement. This implies the same operator-norm bound by Cauchy–Schwarz. All means and normalizers are pairings against \(1\) or \(f,g\); the earlier tightness and strictly positive compact kernel give a uniform lower bound for the normalizer. Applying the operator bounds to these pairings and their normalized products pays the connected covariance, not only uncentered expectations. The true-period relative error is \(O(\eta)\|F\|_2\|G\|_2\): the tilted density is bounded by \(1/Z_\beta\), so the signed product is integrable and bounded in L¹ by the product baseline norms. The one-mark errors use the same argument with the other mark set to one.

## Approximation by damped boundary responses

The [hyperbolic series](https://dlmf.nist.gov/4.33) gives \(K=\sum_{i\ge0}\phi_i\otimes\phi_i\) with \(\phi_i(x)=e^{-x/4}x^i/[2^i\sqrt{(2i+1)!}]\). Write \(K_m\) for the sum over \(0\le i<m\); it is a positive kernel, pointwise below \(K\). The existing one-face estimate \(\int e^{tx}d\lambda_\beta\le(1-t)^{-3/2}\) for \(0<t<1\) buys a uniform, geometric operator tail, not just pointwise convergence. Indeed, using \(z^{2i}e^{-z}\le (2i)!\), 
\[
 \|\phi_i\|_2^2\le\frac{(1-t)^{-3/2}}{(2i+1)[4(t+1/2)^2]^i}.
\]
Choose \(t=1-1/(m+1)\). Then \(q=[4(t+1/2)^2]^{-1}=[3-2/(m+1)]^{-2}\le1/4\) and \(q^m\le e^2 9^{-m}\) by \(-\log(1-u)\le u/(1-u)\). The trace of the positive tail bounds its operator norm by \((m+1)^{3/2}q^m/[(2m+1)(1-q)]\). This gives the stated bound. This is an upper bound, not an optimal-rate assertion.

Define \(v_H=(\mathbb E[H\phi_i(x)])_{i<m}\) in the unmodified side law, and let \(Z_m=\|v_1\|^2\ge(\mathbb E e^{-x/4})^2\ge c\) by tightness. The covariance using \(K_m\) is precisely
\[
 Z_m^{-1}\langle P_{v_1^\perp}v_F,P_{v_1^\perp}v_G\rangle .
\]
The term \(i=0\) alone cannot transmit connected covariance. The formula does not require either signed probe to be orthogonal to constants; projection removes constants in the correct tilted measure. Perturbation of \(K_m\) to \(K\) in operator norm pays each of the three expectation terms and the normalizer, since \(K_m,K\le1\) and both denominators are at least \(c\). In a mirror self-pair the infinite limiting form is faithful precisely modulo constant boundary conditional means: orthogonality to all \(\phi_i\) kills all moments of \(e^{-x/4} f(x)\lambda(dx)\); its Laplace transform is analytic on a neighborhood of the imaginary axis and uniqueness of the Fourier transform implies \(f=0\). Apply this to \(f-c\) if its feature vector is proportional to that of \(1\). Alternatively, on any exact finite opened page, the strictly positive character coefficients and polynomial density in \(\cos\theta\) give qualitative faithfulness without taking the Gaussian limit. Neither faithfulness statement gives uniform positivity for a moving arbitrary probe, which can have vanishing low-index response.

## Consequences and stop line

Only a small family of explicitly damped boundary responses needs to be examined at fixed error. But if a bulk mode carries an order-one response to these boundary measurements at macroscopic distance, the established truncation cannot screen it. Gaussian shared modes already provide this failure mechanism, so it does not discriminate the interacting theory from Maxwell or the log-soft gapless controls. The \(o(1)\) error is not shown to beat any physical inverse mesh power; physically amplified norms and the complete signed stress trace remain unpaid. No conclusion on the fully restored seam, coherent exterior means, inverse moment, or spectral threshold. Pivot the next primary investigation to an actual upper estimate for a low-index bulk-to-boundary response; sharpening rank truncation alone cannot produce spatial decay.

[Fixture](verify-wilson-two-pulse-bulk-response-truncation.mjs): 512 exact tail-ratio checks, 720 exact signed covariance comparisons with direct weighted pair sums (including 120 rank-one zeros). These check arithmetic, not the law of the interacting side. Separate internal referee verified the normalization, sharp-in-form upper tail estimate, and limitations; no external peer review.
