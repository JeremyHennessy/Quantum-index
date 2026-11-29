# Villain benchmark: Gaussian tails for the random sector mean itself

Companion to the [fixed-boundary obstruction in compact U(1) Wilson](COMPACT-U1-FIXED-FLUX-MEAN-OBSTRUCTION.md). This is a finite-lattice application of Gaussian domination in a **different action**, the [compact Villain model](https://arxiv.org/abs/2404.09928). Compare the lifted-curvature Gaussian domination in [Goldstein and Guevara, scalar QED₃ Higgs phase, v2, Theorem 3.1](https://hexagonmath.org/pdf/2611.00321v2). The calculation below separates the Gaussian within-sector fluctuation from its random mean using the orthogonal lattice of sectors. No priority claim for Gaussian domination is made.

## Exact decomposition in the pure Villain gauge model

Take a finite oriented plaquette/link complex with no fixed boundary, or all tangential boundary links fixed to the identity. Let D be the real integer plaquette incidence matrix on free links, V=im_R D, and P the orthogonal projection to V^⊥. In the Villain joint law sample the link torus with Haar, and for each plaquette sum over all real lifts of its phase; a lifted array F receives weight exp(−β||F||²/2). These additional lifts are part of the Villain joint law, not principal-angle lifts. The quotient angle law is exactly the ordinary periodized Gaussian Villain action.

Pushing the link Haar to its image subtorus, then summing all lifts, gives constant intrinsic Lebesgue measure on each parallel affine plane V+η with η∈Λ=2πP Z^plaquettes, with the same multiplicative density on each plane. Indeed the deck group for a single such plane is V∩2πZ^plaquettes, whose translations tile it by a fundamental region of the same normalized Haar volume on every plane. Integer translates with the same normal projection simply give that tiling, not extra copies of a point. The projected integer lattice is full rank and discrete in V^⊥ because V is rational; in the zero-dimensional case Λ={0}.

Thus F=Z+N in the Villain law, where Z on V has covariance β^−1 I_V and is independent of N, and N takes lattice values η∈Λ with probability proportional to exp(−β||η||²/2). All sectors have the same within-plane Gaussian partition function. In particular N itself is the conditional mean of F given the sector.

## The sector mean has its own sub-Gaussian bound

For u∈V^⊥, complete the square:
```
E exp(u·N) = exp(||u||²/(2β)) · ΘΛ(u/β)/ΘΛ(0),
ΘΛ(s)= ∑_(η∈Λ) exp(−β ||η−s||²/2).
```
Poisson summation of the Gaussian on the full rank lattice expresses ΘΛ(s) as a Fourier series on V^⊥/Λ with nonnegative coefficients (the values of a Gaussian at dual lattice points times a common positive constant). Hence ΘΛ(s)≤ΘΛ(0) for all s. The degenerate Λ={0} case with V^⊥={0} is trivial. This proves the sub-Gaussian bound for the random sector mean with proxy ||P l||²/β for the scalar test l·N. Multiplying by the independent within-plane Gaussian transform proves the same bound for l·F with proxy ||l||²/β. Both tests are centered by sign symmetry. This proof does not extend the bound to a translated sector lattice from arbitrary fixed tangential data.

For the normalized four-dimensional smeared plaquette tests with disjoint fine supports, a signed sum of s such tests has coefficient norm squared at most s. The resulting joint absolute tail, for the random mean or the full lift, is at most (2 exp(−βu²/2))^s. The connected-set count from the Gaussian benchmark therefore also applies to these Villain tests through block size b=L/2 on a dyadic periodic lattice, with bounded-size clusters at β≥B log L. This controls lifted linear fluxes in the Villain reference, not the actual nonlinear cutoff outputs or the principal angles of the compact Wilson cosine measure.

## What this comparison does not provide

The Wilson cosine law is not the Villain law. Replacing it by a Gaussian weight on each plane loses the equal partition functions and the exact lattice theta ratio; conditioning on a high-angle mask adds still more sector-dependent weights. To apply this logic to the true Wilson conditional mean, one would need a new estimate on those actual sector weights and mask data, not just a within-sector log-concavity bound. Nothing here asserts such an estimate for Wilson U(1), for SU(2), or for the continuum mass gap.
