# One crossing Wilson face: exact separator transmission and weak-face cusp

December 6, 2026 UTC · Track A C/D1. A bounded falsifier for inferring ambient independence when a corridor is exactly conditionally independent. The [three-face open-strip geometry and thermal limit](2026-12-05-wilson-interacting-open-strip-neutral-covariance.md) are reused, but the middle square couples both end squares with a tunable magnetic coefficient. The estimate keeps the actual Wilson law and global Gauss projection before taking a fixed-geometry limit. It is not a claim at fixed physical spatial distance.

## Model and conditioning

Take three consecutive spatial unit squares in an open row. Put temporal coefficient β on every original temporal plaquette, spatial coefficient β on the two outer squares, and λβ on the middle square, λ>0. Use original Wilson time period N and untouched Gauss constraints. Let F=βh(p₁), G=βh(p₃) on one time slice, with h=1−Re tr/2. Condition on the **whole middle square cylinder** H: its four spatial edges at all times and temporal edges at all four of its vertices, including the periodic time seam. No plaquette involves both remaining sets of links. Under the original product Haar Gibbs measure the conditioned density factors exactly into the two outer sets of links, each with its own normalizer. Therefore Cov(F,G|H)=0 identically for every finite β,N,λ, and the entire ambient covariance equals Cov(E[F|H],E[G|H]). This is a statement about retained physical plaquette sources, not an inference from fixing one shared path in a projected transfer kernel. It also applies when the ends are measured at different fixed time slices, though only the equal-time value is computed here.

## Compact to Gaussian, with the original period

At any fixed λ>0, the earlier rooted Haar chart and density proof applies: multiply the endpoints by exp[−βΣ wᵢh(pᵢ)/2] with w=(1,λ,1). Its Gaussian envelope uses min(1,λ)>0. The signed incidence Gram per color is still C=tridiag(−1,4,−1); the shared edges are present in every temporal step. Private-edge density domination and polynomial endpoint marks establish weighted HS convergence as in the earlier proof. Thus normalized transfer A has a simple positive vacuum and nonvacuum norm ≤q(λ)<1 uniformly in all sufficiently large β. The positive vacuum is Gauss invariant by uniqueness; finite-period traces use the actual projected space. For any of the multiplication marks B=F,G,FG, write Tr(BA^N)=Tr((BA)A^{N−2}A). Subtracting the vacuum uses the bounded weighted HS norm of BA and unmarked HS norm of A, yielding Oλ(q(λ)^{N−2}) at N>2. Likewise Tr(A^N)=1+Oλ(q(λ)^{N−2}). Weighted HS and vacuum convergence give the equal-time Gaussian covariance along **any N(β)→∞** at fixed positive λ. This does not give estimates uniform as λ→0.

In y=diag(1,√λ,1)x, the spatial Gaussian weight is Euclidean and the kinetic covariance is the 3×3 matrix D with diagonal (4,4λ,4) and neighboring entries −√λ. The outer energy marks equal |yᵢ|²/2. Scalar Gaussian ground integration (also the [classical Mehler kernel](https://dlmf.nist.gov/18.18.E28)) gives equal-time positional covariance v(D)=√(D/(D+4I)) per color. Wick gives the limiting energy covariance V(λ)=(3/2) v(D)₁₃².

## Exact formula and nonanalytic onset

Use the probability arcsine law dμ(t)=dt/(π√(t(4−t))) on (0,4). The identity v(z)=∫z/(t+z)dμ(t), verified by t=4 sin²θ, holds in the matrix spectral calculus. The endpoint entry of the inverse is the one connecting cofactor divided by its determinant:
```
[(t+D)^(-1)]₁₃ = λ / [(t+4)((t+4)(t+4λ)−2λ)].
```
Hence put d(t)=4−2/(t+4). Then
```
−v(D)₁₃/λ = c(λ) = ∫ (t+4)^(-2) t/(t+λ d(t)) dμ(t).
```
In particular c(λ)>0, and at isotropy the covariance of the two retained conditional means stays strictly positive in the fixed strip despite zero conditional covariance. Its Gaussian limit at λ=1 is approximately 0.0000802093942183. This is because the middle face is permitted to interact, not because a boundary charge was discarded.

By domination c(0+)=a=∫(t+4)^(-2)dμ(t)=6/32^(3/2), using the derivative of (z(z+4))^(-1/2). Substitution t=λu in a−c(λ) shows (a−c(λ))/√λ→b=√(7/2)/32. On t∈(0,2] the rescaled integrand is dominated by a constant times u^(-1/2)/(1+u), using 7/2≤d(t)<4; on [2,4) the unscaled integral is O(λ). The limiting integral uses ∫₀∞ d(0) u^(-1/2)/(u+d(0)) du=π√d(0), the coefficient 1/16 from (t+4)^(-2) and 1/(2π) from μ. Consequently, in the indicated order of limits,
```
v(D)₁₃ = −aλ + bλ^(3/2) + o(λ^(3/2)),
V(λ) = (27/16384) λ² − 3ab λ^(5/2) + o(λ^(5/2)).
```
Thus even the weak-face response after refinement is not an ordinary integer-power expansion. The square-root correction is from the soft middle eigenmode as λ→0, not a physical assignment of a stochastic eigenvalue to the stress trace. It also forbids transplanting a fixed-interface α>0 spectral isolation constant uniformly toward zero magnetic face weight.

## Checks and scope

An independent symmetric/antisymmetric split has exact odd eigenvalue 4. The even block [[4,−√(2λ)],[−√(2λ),4λ]] has determinant 14λ and its spectral decomposition gives the same cofactor result with two scalar v evaluations. The [numerical fixture](verify-isotropic-crossing-face-cusp.mjs) compares this independent expression with the Stieltjes integral at 257 couplings and tests the rescaled cusp at four smaller values (1,050,624 quadrature probes). Finite calculations check normalization, determinant signs and limiting coefficients; no compact sampling is claimed. The zero-conditional-covariance counterexample is stronger than a tensor-product approximation and is consistent with massless comparators. It supplies neither a long-distance upper bound, a fixed-physical-scale limit, the normalized native stress source, nor a mass gap. Next: test whether a block separator with genuine coupled faces supplies a summable conditional-mean upper bound without setting a weak-link cutoff that kills actual isotropic low modes.
