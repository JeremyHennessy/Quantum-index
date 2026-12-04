# The periodic Wilson quotient keeps a hard parity sector after sign suppression

December 4, 2026 UTC. Track A, C/D1. Exact base `08b86a5ad9cb1af7eb869a817631561be9cfd9e2`. Companion to the [native sign-innovation theorem](2026-12-04-periodic-wilson-sign-innovation.md). This identifies the bulk measure that remains after the controlled sign elimination and gives an exact obstruction to treating it as an unconstrained local absolute-action model. No claim about an infinite-volume transfer spectrum or novelty.

## Exact continuous quotient with a hard global constraint

Retain the original untwisted four-dimensional periodic SU(2) Wilson law W and its compatible marked-action pages. Use the two-dimensional periodic base with B plaquettes and a transverse torus of M sites. Given quotient variables S, let H_p be the sum of representative half-traces over the transverse block above p, eta_p the actual plaquette sign, and s_p=sgn(H_p), taking + in ties. Write W_out(S) for the original Boltzmann weight of all mixed and transverse faces, including any common action constants; those faces have no dependence on the common base link signs. Let nu_0 be product-Haar quotient reference, with the original Haar reference for transverse links.

Set E={eta_p=s_p for all p}. The local marked Wilson estimate proved in the companion gives
```
delta := W(E^c) <= min(1, B exp(-c beta M)).
```
By the equal fibers of the base-edge to plaquette-sign map, the exact density of S under W conditioned on E, whenever delta<1, is proportional relative to nu_0 to
```
W_out(S) exp(beta sum_p |H_p|) 1{product_p s_p = +1}.
```
Indeed E selects exactly one even face pattern where that preferred parity is even and no pattern elsewhere. All constant factors from the common edge sign have disappeared into normalization. The event E, away from ties, is equivalently that every grouped sum of original half-traces is positive. Changing the quotient section by edge signs multiplies s_p by an even plaquette coboundary away from ties, leaving the parity invariant. Ties can be ignored for the densities: the zero sets of the original grouped trace polynomials have Haar measure zero (real analytic and nonzero identically on the connected compact link manifold); the quotient law inherits this for |H_p|.

This is an exact identification of the measure after conditioning, not a replacement of the true original Wilson action before estimating E. On quotients it gives total variation distance at most delta between the original quotient and the displayed hard-parity measure, under the convention TV=sup_event |nu(event)−nu'(event)|. On the lifted original variables W(.|E) itself is at distance exactly delta from W. The winding signs, if needed for a probe, must still be averaged over the legitimate fiber, not fixed by the condition. For a genuinely local gauge-invariant nonwinding probe the allowed pattern and S determine its sign dependence on E by the patch criterion of the companion.

More generally for F in actual L^p(W), p>1, and delta<1, splitting its expectation on E and E^c gives
```
|E_W F − E_W[F|E]|
 <= [delta^(1−1/p) + delta (1−delta)^(-1/p)] ||F||_(L^p(W)).
```
This applies to supported products by Hölder and preserves polynomially normalized finite-regulator estimates. In a fixed finite physical four-torus, B and M grow at polynomial rates in a^(-1), with M proportional to a^(-2) when both transverse side lengths stay positive. Thus, at logarithmic running, this error is smaller than any prescribed power of a for polynomial actual norms and fixed p. This is **not** a volume-uniform approximation at fixed M; the estimate includes the explicit factor B, unlike the localized two-probe innovation comparison.

## Why local absolute curvature does not justify dropping global parity

Here is an exact configuration on the original untwisted lattice, not a twist imposed on its boundary conditions. With base coordinates x=0,...,L_1−1 and y=0,...,L_2−1, let every x-direction link crossing from x=L_1−1 to x=0 be A=i sigma_1, every y-direction link crossing its y seam be B_0=i sigma_2, and the other base links be identity. Repeat these links identically over the transverse coordinates and make all transverse links identity. Mixed and transverse plaquettes are all identity. Along either individual seam the two equal links cancel; the single common corner has plaquette A B_0 A^(-1) B_0^(-1)=−1, since A and B_0 anticommute. All others are +1. In quotient variables, |H_p|=M for every p while the preferred parity is odd, invariant under changes of section. That is the **same value of every local absolute action term** as the all-identity configuration, where preferred parity is even. The standard relation between anticommuting SU(2) lifts and commuting adjoint holonomies is also the geometry used with an explicitly twisted boundary condition in [Misumi v1 §II.1](https://arxiv.org/html/2612.00849v1#S2.SS1); here the original links are periodic with a genuine costly corner. If a chosen section has edge trace ties at A or B_0, choose representatives in their orbits or perturb A,B_0 slightly. The grouped absolute trace and the negative parity persist on an open neighborhood, with arbitrarily small absolute action excess at a fixed regulator. No claims about this neighborhood’s integrated weight are needed.

For the exact finite-volume sign sum, remove the common uniform fiber factor and divide by the **unconstrained preferred maximum weight** exp(beta sum |H_p|). At that odd corner configuration its ratio is
```
sum_(k odd) binom(B,k) u^k <= B u (1+u)^(B−1),   u=exp(−2 beta M).
```
The sign sum on the even all-identity configuration is at least 1 in the same ratio. Thus the ratio on the odd configuration is exponentially small for B u≪1 despite identical local absolute action. On neighborhoods with all |H_p|≥M/2 the same argument gives the corresponding upper bound with u replaced by exp(−beta M). This proves that the local absolute action alone cannot support a **uniform pointwise** comparison to the true Wilson quotient. It does not estimate the mass of the odd sector in the unconstrained absolute-action ensemble, nor the relative normalization of that ensemble to W.

## Implication for the main research route

At fixed physical pages one may suppress rare continuous sign defects and simultaneously keep the exact hard parity constraint, without losing polynomially sized original source moments. An unconstrained quotient can instead admit a distinct zero-local-action configuration excluded by the hard constraint. This does not mean the even quotient has a mass: continuous untwisted neutral modes remain, the quotient covariance has no new spatial decay estimate, and an isolated sector comparison does not establish reflection positivity or a mass gap for the replacement measure. Next examine the interaction and source overlap in the **even** continuous sector; do not infer it from eliminating either sign defects or the artificial odd sector.

Independent internal referee checked the conditioning/fiber identity, quotient invariance, sign sum and quaternion corner. [Fixture](verify-wilson-hard-parity-quotient.mjs) checked 39,100 exact quaternion face evaluations across 340 rectangles and 70 exact parity sums. Uniform probability control is analytic, not inferred from the fixtures.
