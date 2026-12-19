# Complete unmarked pressure cannot determine the retained midpoint source

December 19 UTC · Track A C/D1, falsification control. This rules out an inference from unmarked pressure analyticity and the weaker moment to the complete retained derivative. It does not refute an estimate making essential use of the Wilson kernel.

## Original midpoint normalization

For a differentiable positive transfer \(T\), let \(r_a,r_b>0\) be its exact eigenvalues, \(x=\log(r_a/r_b)>0\), and \(J=\{T,T'\}/2\) the symmetric derivative of the two-step transfer. The relevant nondegenerate matrix element after division by the two original step weights is
\[
 J_{ab}/(r_a r_b)=\frac{r_a+r_b}{2r_a r_b}T'_{ab}.
\]
For a rotation \(T'= [A,T]\) with anti-Hermitian \(A\), its modulus is \(\sinh(x)|A_{ab}|\). This uses the same midpoint prescription as the [actual Wilson boundary-clock calculation](2026-12-19-wilson-boundary-clock-subtraction.md). In Wilson it refers to the derivative term, not the separate placement correction or the complete calibrated source. The general distinction between eigenvalue data and eigenvector response is standard; e.g. [You–Li–Gu, Eq. (7)](https://arxiv.org/pdf/quant-ph/0701077#page=2). The test here retains the original cyclic transfer period, positive kernels and the actual midpoint multiplier.

## An exact paired positive-transfer test

Use clock one. For \(j\ge1\), set \(d_j=2^{-j}\), \(k_j=\lceil\sqrt j\rceil\), \(r_j=(1-d_j)/(1+d_j)\), \(a_j=d_j/k_j\), \(\omega_j=-\log r_j\). On a two-state site use the real symmetric transfer
\[
 T_j(t)=R(\pi/4+a_jt)\operatorname{diag}(1,r_j)R(\pi/4+a_jt)^{\mathsf T}
\]
with the standard plane rotation \(R\). Its comparison is the identical matrix at \(t=0\) held constant. The rotating kernels have strictly positive entries for \(|t|\le1/2\): the angle stays strictly between 0 and \(\pi/2\), diagonals are positive and the off-diagonal is \((1-r_j)\sin\theta\cos\theta>0\). The matrices are positive definite, share exact spectra for every parameter, and are analytic on every fixed complex parameter disk, with local matrix norms bounded uniformly in j on each disk. For every integer period N, both have exactly the trace \(1+r_j^N\), even under complex continuation, hence exactly the same unmarked pressure and all its derivatives. No pressure approximation or transition-window rounding is involved.

Take \(V=2^m\) independent sites, with \(2^{m-j}\) copies of type j for \(1\le j\le m\) and one dormant filler site. The derivative is the derivative of the **product** transfer and the midpoint mark is divided by \(\sqrt V\) in addition to its two step weights. It has no equal-energy matrix elements: every nonzero entry flips exactly one site by its strictly positive transition energy. All other site eigenvalues cancel in the normalized matrix element, and all other Gibbs occupations sum to one when taking its spectral measure. In particular the normalized vacuum spectral weight of type j is exactly
\[
 w_j=d_j\left[a_j\sinh(\omega_j)\right]^2
      =\frac{4d_j^5}{k_j^2(1-d_j^2)^2}.
\]
The positive-frequency finite-period forward weight is \(w_j/(1+r_j^N)\), which lies between \(w_j/2\) and \(w_j\) even at fixed N. The true dissipative weight is \(w_j(1-r_j^N)/(1+r_j^N)\). Thus no high common energies were discarded; in the dissipative case the cold order is needed for this obstruction, for example \(N\ge2^m\) makes the KMS factor \(\ge\tanh(1)\) at every occupied j, since \(\omega_j=2\operatorname{arctanh} d_j\ge2d_j\).

The inequalities \(2d_j\le\omega_j\le(8/3)d_j\), \(j\le k_j^2\le4j\) give \(w_j/\omega_j^4\asymp 2^{-j}/j\) and \(w_j/\omega_j^5\asymp1/j\), with uniform constants. Restricting to \(0<\omega\le1\) only deletes at most the first type. Consequently the uniform weaker inverse-fourth moment holds, and the inverse fifth diverges as \(m\to\infty\) in vacuum and in the forward readout at every period. For a dissipative estimate uniform in period it also diverges by the displayed cold order, not necessarily at fixed N. In the constant isospectral comparison all these marked weights are identically zero. This yields a log-soft negative control using the intact derivative-generated source, an exactly matched family of pressure functions and the exact thermal trace, rather than prescribing a spectral measure or changing the normalization afterward.

## Decision

A proof using only unmarked pressure derivatives, local analyticity, positivity, the entire eigenvalue trajectory and the weaker moment cannot yield the retained midpoint inverse fifth. Even the operators agree at the comparison point; their parameter-dependent eigenspaces are what differ. This neither identifies a Wilson gapless state nor removes the need to prove the interacting, source-weighted exterior estimate. No side condition covering the actual Wilson curvature, nonabelian semigroup or collective sector was established. Do not recycle this as a bound on the full Wilson mark or use it to optimize its placement correction.

The decisive next mechanism should use actual spatial transport of the derivative-marked off-diagonal neutral block (or a source-twisted response whose covariance, not just zero-source pressure, is controlled). It must keep fixed-physical-scale correlated exterior means and the complete Wilson normalization. This control is gapless along the sequence of volumes; by contrast a gapped extensive family can already have large heat trace, so a small global heat condition is neither an inferred nor a necessary substitute. Existing Maxwell, hidden-light-state, rare-event, perimeter, and sign controls remain in force.

[Exact rational verification](verify-wilson-isospectral-source-obstruction-2026-12-19.mjs): 8,100 assertions separately check positive entries, complete finite-period trace, midpoint derivative, KMS normalization and the coarse dyadic coefficients. The analytical comparison above, not the finite fixtures, proves divergence.
