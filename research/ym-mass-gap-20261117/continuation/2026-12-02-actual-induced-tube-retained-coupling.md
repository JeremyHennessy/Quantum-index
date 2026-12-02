# Integrating a genuine Wilson tube induces an adjacent retained coupling at least of order beta

**2026-12-02 | Research only | Parent 1b12902c2c3450956eb4876be8073a68841693d7.** This tests the inactive variables left by [tube contraction and collar localization](2026-12-02-actual-inactive-collar-posterior.md). An exact mixed derivative at a flat **frozen exterior**, with the tube still fully interacting, is at least \(c\beta\). The two varied links have no common bare plaquette. This identifies a transfer of coupling into the retained action, not a physical spectral lower or upper.

## Where the derivative comes from

Freeze inactive Wilson links at the identity in the neighborhood of a packed transverse tube and fix the tube endpoints to identity. Choose internal adjacent slices \(t,t+1\), and at \(t\) vary one far-parallel spatial staple link offset \(+e_j\) from the tube, while at \(t+1\) varying the different far-parallel link offset \(+e_k\), \(j\ne k\) transverse to the active direction. With well-spaced tubes, each mark modifies one staple in just this tube. The two inactive links are different transverse spatial locations at neighboring times, so they do not share a normal plaquette, and being at different slices they share no spatial plaquette. They also do not appear in the same active staple. The pure inactive part therefore has zero mixed Hessian in these directions.

In temporal gauge the exact tube law with these frozen data is proportional to
\[
  \exp\left(4\beta\sum_t x_t^0+\beta\sum_t x_t\cdot x_{t+1}\right)
\]
on unit quaternions with fixed identity endpoints. For the two retained marks choose equal real imaginary Lie direction \(v\) at the flat point, with the orientation chosen to increase the corresponding staple in \(+v\). Differentiating its finite tube partition gives exactly
\[
 \partial_{\varepsilon}\partial_{\delta}\log Z_{\rm tube}
    =\beta^2\operatorname{Cov}(x_t^v,x_{t+1}^v).
\]
There is no additional bare mixed derivative. This is a source-free effective-action derivative and does not replace the signed stress-trace insertion by either mark.

## Exact sign correlation and absolute coordinate size

Condition on all real quaternion coordinates except the signs of the \(v\) components. Haar invariance gives a uniform sign reference at each unfixed site. The sign terms in the action are precisely a zero-field open Ising chain with neighbor coupling \(J_i=\beta|x_i^v x_{i+1}^v|\); endpoint \(v\) components are zero. After converting signs to the initial sign and the successive sign products, these products are independent with means \(\tanh J_i\). In particular the exact adjacent covariance, using simultaneous sign reversal for the individual means, is
\[
 \operatorname{Cov}(x_t^v,x_{t+1}^v)
   =E\!\left[|x_t^v x_{t+1}^v|\tanh\big(\beta|x_t^v x_{t+1}^v|\big)\right].
\]

It is not enough to observe this is positive. Under arbitrary one-site neighbor conditions the actual vMF rate is \(\kappa\le6\beta\) with some center \(n\). The density of the \(v\)-coordinate \(z\), at \(|z|\le1/4\), relative to the Lebesgue coordinate is at most \(C\sqrt{1+\kappa}\). To verify this, disintegrate S³ Haar in \(z\), with slice factor \(\sqrt{1-z^2}\); the remaining S² average gives \(\sinh w /w\) with \(w=\kappa |n_\perp|\sqrt{1-z^2}\), multiplying \(e^{\kappa n_v z}\). The true normalizer is comparable to \(e^\kappa(1+\kappa)^{-3/2}\). For \(|n_\perp|\ge1/2\), the slice factor \(\sinh w/w\) supplies \(e^w/(1+\kappa)\) up to a constant, and the total exponential is at most \(e^\kappa\). For \(|n_\perp|<1/2\) the total exponential is at most \(e^{3\kappa/4}\). This proves the bound uniformly including \(\kappa=0\). Choose \(c_0>0\) sufficiently small so each conditional band \(|z|<c_0/\sqrt\beta\) has probability at most \(1/4\). Both absolute coordinates therefore exceed that threshold with probability at least \(1/2\), independent of the chain length. The sign identity yields \(\operatorname{Cov}(x_t^v,x_{t+1}^v)\ge c/\beta\) and the claimed mixed derivative \(\ge c\beta\).

## Consequence and limit

Even after eliminating a whole tube whose direct long propagation is contractive, retained exterior variables can acquire a **new** adjacent temporal interaction with the original Wilson order of magnitude. Simply composing the good-tube contractions across a spatial packing while ignoring the induced exterior interactions is not justified. The example is evaluated at a specified flat exterior with arbitrary large coupling; the integrated tube itself is never frozen flat or replaced by Gaussian fields. It does not give a typical-field statement, a sign of the normalized trace covariance, or any low physical transfer energy estimate.

Independent internal review checked the exact plaquette geometry, derivative, conditional sign disintegration and uniform coordinate bound. [192 finite sign-model checks](2026-12-02-verify-induced-tube-sign-coupling.mjs) check the exact adjacent Ising sum. No novelty or mass-gap claim.
