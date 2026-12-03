# Actual filled Wilson seam: radial midpoint screening under reflected source weights

December 3, 2026 UTC. Track A / C. Retain the actual homogeneous isotropic mirror seam, including both interfaces on a periodic split, all interior Wilson faces and original period. Use [the exact filled seam convolution](2026-12-03-full-planar-seam-gauge-convolution-tail.md) and [the positive Gaussian midpoint and its retained-center obstruction](2026-12-03-full-seam-source-local-gaussian-regression.md). The theorem controls **only lengths of Gaussian midpoint edge variables**, even with arbitrary angular dependence in the original Wilson law. A fixed-loop control below explains why it does not pay the neutral physical source.

## Actual Wilson alignment with positive reflected weights

Let y_e=1−X_e·Y_e for the two rotated tangent edges of the true Gaussian augmentation. In the marginal without the Gaussian variables this is the bona fide crossing-plaquette defect. Write f_b(U)=exp[−b(1−Re U)]/z_b, z_b the probability-Haar integral. For a set J of j edges let K_- use b_e=beta/2 on J, otherwise beta. This is an auxiliary quadratic comparison, not a replacement of the reference law. All projected edge convolutions commute and the normalized SU(2) character multipliers kappa_n(b)=I_(n+1)(b)/I_1(b) increase with b (strictly for n>0), by the Bessel differential inequality in the [midpoint action proof](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md). Thus 0<=K_-<=K by simultaneous spectral order. This is not a pointwise kernel assertion.

Take a bounded nonnegative real mark H wholly internal, and its reflected copy H', with positive E_full[HH']. The special case H=1 is the original law. Let P_H be the actual augmented law tilted by HH'/E_full[HH']; conditional Gaussian factors given histories and frames are unchanged. With h_H the common tilted half-boundary density (unnormalized) the exact change in the product crossing weights gives
```
E_H exp[(beta/2) sum_(e in J) y_e]
  = (z_(beta/2)/z_beta)^j 〈h_H,K_- h_H〉/〈h_H,K h_H〉
  ≤ 2^(3j/2).
```
The partition factor follows by substituting t=2y in the beta Haar integral with radial density proportional to sqrt(y(2-y)), so z_beta≥2^(-3/2) z_(beta/2). All interior integrations are unmodified and the same mark appears on both sides. This inequality cannot be claimed for a signed weight HH' that is not a probability, or for arbitrary unmatched marks. At a finite regulator it also extends by monotone truncation to nonnegative reflected marks for which the original product has finite positive mass. In particular the one-edge estimate implies E_H[y_e^k]≤2^(3/2) k! (2/beta)^k for integers k≥1. This is uniform in the number of other edges and under the stated reflected tilt.

## Conditional information bound for the entire radial patch

Let O=Z_(J^c) be the complete outside Gaussian data, R=(|Z_e|)_J, and U the complete two half histories and frames. Given U, the Z_e are independent unit-covariance Gaussians with means M_e=sqrt(beta)(X_e+Y_e); conditioning additionally on O does not change the inside noise. Put d_e=2sqrt(beta)−|M_e|. Then
```
d_e = sqrt(beta) y_e / (1+sqrt(1-y_e/2)) ≤ sqrt(beta) y_e,
E_H d_e² ≤ C/beta.
```
For a product reference Q take the laws of the radii of independent N(2sqrt(beta) e_1,I_4). Rotate each conditional mean to |M_e|e_1 before taking its radius; the radial law is unchanged. Data processing and the exact identity for equal-covariance Gaussian relative entropy give
```
E_H KL(P_(R|U,O) || Q) ≤ (1/2) sum_(e in J) E_H d_e² ≤ C j/beta.
```
Neither centers nor their direction fields are assumed independent. The chain rule for conditional KL splits the left into I_H(U;R|O)+E_H KL(P_(R|O)||Q), both nonnegative. The bound therefore controls information in the radial block about **any part of the actual half histories**, beyond all the retained outside data.

For an arbitrary real bounded internal source F, applying conditional Pinsker to the laws of F given (O,R) and O gives the explicit regression estimate
```
E_H | E_H[F|O,R] − E_H[F|O] |²
   ≤ 2 ||F||_infty² I_H(F;R|O)
   ≤ C ||F||_infty² j/beta.
```
The same bound holds if F is any bounded function of U. It is not an assertion about E[F|all Z] or the directional variables on J. Another consequence for any bounded radial test phi(O,R) is
```
E_H Var( E_H[phi(O,R)|O,U] | O )
  ≤ ||phi||_infty² sum_(e in J) E_H d_e².
```
Here compare to the outside-measurable Q-mean and use Pinsker at the conditional channel. These bounds bypass the exponential all-mixtures Poincare prefactor on the radial component only. In physical units the factor ||F||_infty² may grow, and j/beta is no longer small on a fixed physical patch. Neither issue is hidden by the positive reflected tilt.

## Coherent angular control: a contractible loop survives radial screening

As a falsification control on a four-cycle, choose a hidden sign with equal probabilities and aligned endpoint pairs X_e=Y_e; take three links 1 and one link equal to the sign. Then every local y_e=0. To impose gauge symmetry apply independent Haar vertex frames to the common link configuration on the cycle. The holonomy sign is unchanged. With the same conditional Gaussian noise, all radius laws are independent of the hidden sign even given the frames, so the radial information is exactly zero. But when each |Z_e−2sqrt(beta)X_e|≤sqrt(beta)/16, each normalized direction differs in Euclidean norm from X_e by at most 1/16 (normalizing a perturbation changes the direction by at most 2 times the relative error). Telescoping the product of the four unit quaternions puts the loop scalar within 1/4 of its true sign. Independent Gaussian tails make the exceptional probability O(exp(−c beta)), up to a polynomial factor absorbed by diminishing c. This survives frame averaging. It is an aligned-mean comparator, not a claim about the Wilson posterior frequency of such coherent histories. It shows why energy-defect estimates and radial screening alone cannot pay the contractible angular source. A Maxwell-like coherent mode is not ruled out by this calculation.

## Verification and next step

A separate internal referee checked the normalized edge-likelihood ratio, reflected operator order, radial entropy and limits of the conclusion. [Executable fixtures](verify-wilson-seam-radial-channel.mjs) check 1,620 exact integer finite-group reflected-temperature comparisons and 180 numerical finite-channel KL/Pinsker identities. They are algebra controls, not simulation of the SU(2) continuum. The exact relative-entropy/data-processing and Bessel ingredients are standard; no scientific-priority claim. Next seek a genuine full-Wilson bound on the angular part of one specified contractible midpoint loop under an unchanged source-weighted marginal, or pivot if it needs the same unpaid retained coherent mode. No decay at fixed physical separation is established here.
