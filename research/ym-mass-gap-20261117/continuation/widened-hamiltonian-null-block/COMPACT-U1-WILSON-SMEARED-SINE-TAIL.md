# Unconditioned compact Wilson tails for local sine-curvature tests

In the actual compact **U(1) cosine Wilson measure**, without boundary frustration, all real linear combinations of sine plaquette variables have a global, volume-independent sub-Gaussian bound. This gives the all-scale cluster test for a compact gauge-invariant observable that is local in the fine curvature. It is not a tail bound for lifted angles or for the nonlinear cutoff holonomy.

[Bhattacharjee, Bhattacharya, Lockwood and Romanov, v7, Theorem 404 and Corollary 405](https://hexagonmath.org/pdf/2610.00341v7#page=222) already prove sine force bounds for coefficients in the image of the free-link curvature map, including a projected coarse flux. Their translation proof accommodates fixed exterior data in its force directions. The short character-expansion argument here applies to **arbitrary coefficients**, in particular the unprojected, compactly supported smeared surfaces and signed combinations needed for disjoint witness tests. The price is identity boundary data or no imposed boundary. No literature-priority claim is made.

## Positive-character domination

Let D be the integer plaquette incidence matrix on free links. All exterior links, if any, are set to identity (more generally their induced plaquette offset may be absorbed by changing free variables). Write F=D A mod 2π, and integrate free angles A with normalized product Haar. For positive coordinates R_p and shifts δ_p define
```
Z(R;δ) = ∫ exp[∑_p R_p cos(F_p−δ_p)] dA.
```
The Fourier expansion of exp(R cos x) has nonnegative coefficients I_m(R): for example expand exp(R e^(ix)/2) exp(R e^(−ix)/2) and collect modes. At each coordinate the coefficients sum to exp(R), so the finite product is absolutely summable. Haar integration retains precisely integer multi-indices satisfying Dᵀm=0. Their coefficients at δ=0 are nonnegative. Hence by termwise triangle inequality, 0<Z(R;δ)≤Z(R;0).

For arbitrary real plaquette coefficients l and λ∈R, set R_p=sqrt(β²+λ² l_p²) and choose δ_p so that R_p cos δ_p=β, R_p sin δ_p=λ l_p. The Wilson normalizer differs from Z(β;0) only by the cancelling constant from writing the action as one minus cosine. Using cos F_p≤1,
```
E exp(λ∑_p l_p sin F_p) = Z(R;δ)/Z(β;0)
  ≤ Z(R;0)/Z(β;0)
  ≤ exp[∑_p (R_p−β)]
  ≤ exp[λ²||l||²/(2β)].
```
The last step uses sqrt(1+x)≤1+x/2 for x≥0. The tests have mean zero by the link inversion symmetry, also a consequence of the two-sided bound near λ=0. The argument is valid for every finite lattice and β>0; it does not assert independence or an exact Gaussian law. Unlike conditioning on a particular sheet or mask, it includes all compact configurations.

## All-scale consequence for local smeared sin F

Use the same finite supports and weights as in the [Gaussian benchmark](LINEAR-EUCLIDEAN-BLOCKED-CURVATURE-TAIL.md): average the sum of sin F over the translated b×b square surfaces at each dyadic scale b≤L/2 in the four-dimensional periodic torus. The squared coefficient norm is (2+b^−2)^2/9≤1. For a collection of s such probes with disjoint fine supports the signed sum has squared coefficient norm at most s, so the joint tail of absolute exceedances above u is at most (2 exp(−βu²/2))^s. In particular there is no need to compare conditional means or identify winding sectors for this observable.

At each scale a coarse cube with one of its at most 24 oriented faces having smeared sine curvature magnitude >u has one of 24 witness tests. Select an independent subcollection of ceil(r/13⁴) from r such coarse cells by the radius-six coarse-anchor conflict graph, as in the Gaussian benchmark. Each chosen witness has disjoint fine support, and union over its 24 choices gives the intersection bound (48 exp(−βu²/2))^ceil(r/13⁴) when the base is at most one. A rooted connected r-set is counted by at most 6400^r walks. At β≥B log L with B>0 and fixed u>0, every integer r>8·13⁴/(B u²) therefore makes the probability of an r-cube cluster at any dyadic scale go to zero (union over at most log₂L scales and L⁴ anchors at each). This reaches fixed physical spacing for these test-defined bad cubes alone; these are not the propagated error masks of the nonlinear cutoff map.

## Remaining bridge

The test is a local average of sin F, not sin of a blocked angle and not the average of principal angles. Neither sin F−F accumulated over a surface nor the winding and fallback of successive cutoff holonomies is controlled by this proof. The unfrustrated character positivity argument also does not supply the affine coordinate mechanism for non-Abelian SU(2). Those are separate comparisons. No continuum or mass-gap claim.
