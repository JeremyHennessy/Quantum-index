# The Wilson seam orientation determinant has an extensive, uniform harmonic coefficient

December 3, 2026. Extend the [fixed-box fluctuation selection](2026-12-03-actual-wilson-seam-entropic-rotation-selection.md) to the Hessian of the same genuine Wilson circulation configuration on arbitrarily large repeating transverse boxes. The harmonic log-density preference is of order transverse volume divided by beta at thermal-size endpoint angles, with a Taylor error uniform through the infrared modes. This proves the large-box effect for the **actual Wilson Hessian determinant**, not yet for the full compact conditional density.

## A genuine repeated compact geometry and its constant-mode normalization

Use transverse tori of sides compatible with repeating the side-12 pattern from the [exact rotor-null construction](2026-12-03-actual-wilson-two-sided-floor-rotor-null.md). In each horizontal xy tile place one congruent oriented square circuit at each active z plane. The left U circuits lie at z=2 and z=4 modulo 12 with axes i and j, and the right V circuits at 6 and 8 with axes i and j, respectively. All active circuits are disjoint (also at the periodic seam), and their geometric pattern on any active plane is identical. The exact compact conditional ground configurations remain the uniform crossings H, by the earlier circulation-energy estimate. Write M for the number of transverse sites; the active circuit count is a fixed positive fraction of M, and a plane has circuit count proportional to horizontal area.

The genuine Hessian on crossing rotations, for angle θ, is K_H(θ)=L_cos(θ) tensor I plus sin(θ) times the sum of circuit spatial skew operators tensor the color cross-product matrices, with right color axes rotated by Ad_H. The exact constant rotations are null. Compute determinant ratios on the orthogonal complement of all constant vectors using K_0=L_0 tensor I, with L_0 the scalar torus Laplacian. Anchoring one site as in the fixed-box density is equivalent for ratios: subtracting the mean is a fixed invertible map from anchored vectors to constants-perp, and the two quadratic forms are related by this same orientation-independent change of variables. No volume-dependent change occurs in the ratios, even though their absolute determinants use different scalar Jacobians.

## Uniform trace-log expansion despite the soft scalar spectrum

Let G=L_0^(-1) on scalar constants-perp. The circuit skew form is a sum of fixed oriented skew bilinears along closed unit squares. Because both row and column sums vanish on each circuit, subtract a constant vector separately in each closed square and telescope along its short edges. Path Cauchy–Schwarz bounds the absolute skew quadratic form by a uniform constant times the sum of that square's ordinary squared differences. Summing over all active circuits uses bounded overlap; the cosine-weight change is likewise bounded by C θ² times the ordinary energy. Therefore on the full constants-perp color space the preconditioned perturbation
```
P_H(θ)=K_0^(-1/2)(K_H(θ)−K_0)K_0^(-1/2)
```
has norm <=C|θ| and rank <=C M uniformly in box size and H. This uses the actual closed-circuit gradient structure, not a positive lower bound for the smallest nonzero eigenvalue of L_0. Separating the sine term θ and the even cosine term θ² by their scalar Taylor estimates gives, after preconditioning, the same uniform bounds on each coefficient and remainder. For small fixed |θ|,
```
log det_prime K_H − log det_prime K_0
  = Tr P_H − (1/2)Tr(P_H²) + O(M |θ|³)
```
by the convergent scalar log expansion on the eigenvalues and the rank bound. The linear trace of the skew/color tensor is zero because color cross-product matrices have trace zero. Cosine terms and same-side pairs are independent of H. The only orientation-dependent second-order coefficient is the genuine mixed left/right term from the fixed-box calculation.

## Positive and extensive mixed coefficient

Let L_p now be the **sum** of the disjoint skew circuits on one active plane (same horizontal matrix on every active plane before attaching it to that plane). For vertically separated planes p,q, denote the cross Green map between their horizontal slice coordinates by C_d, d their cyclic displacement. It is symmetric on horizontal coordinates. On every nonzero horizontal Fourier mode it is the inverse entry at displacement d of
```
(λ_xy+2)I−Adj_z,      0<λ_xy<=8 .
```
The Neumann series has nonnegative terms, and a length-d path gives a lower bound (λ_xy+2)^(-(d+1))>=10^(-(d+1)) for any fixed chosen short displacement. The horizontal zero mode is killed on both sides by L_p. Consequently C_d is positive definite on horizontal constants-perp. For each pair of congruent active planes,
```
d_pq := −Tr(L_p G L_q G)
      = || C_d^(1/2) L_plane C_d^(1/2) ||_(HS)^2 >= 0.
```
For matching near planes with d=4 this is >=c ||L_plane||_(HS)^2, and the latter is proportional to horizontal area because the circuits have disjoint spatial entries. There are a fixed fraction of such near pairs per vertical length. Thus the sum D_match of d_pq over left/right planes with the same color axis is at least c M. It is also at most C M without summing a slow Green tail in absolute entries: use the volume-independent preconditioned norm on the **summed** left and right skew operators, bound their cross trace by rank times the two norms, and use that all contributing matching coefficients are nonnegative. This also treats possible very long vertical displacements correctly.

Write W_harm(H)=det_prime[K_H(θ)]^(-1/2) for the harmonic weight. At H=I, the dot products of matching i or matching j are +1; at the rotation H_π by π about k they are −1; all different-axis dots vanish at both orientations. The color identity Tr(J_aJ_b)=−2 a·b and the one-half log-weight factor then give
```
log W_harm(I) − log W_harm(H_π)
       = 2 θ² D_match + O(M |θ|³),      c M <= D_match <= C M.
```
In particular θ=ε/sqrt(beta) gives Θ(M/beta) uniformly on these growing patterns, with an error smaller by a power beta^(-1/2). This compares Hessians of actual compact Wilson stationary configurations and not an unrelated free oscillator assigned to their physically normalized energies.

## What still separates this from the actual physical law

At every fixed box the earlier exact Laplace theorem transfers determinant selection to the true anchored phase density with an orientation-dependent anharmonic remainder. Its constants were fixed-geometry constants. The volume-uniform **determinant** estimate above does not bound the corresponding full compact remainder by o(M/beta) on boxes of fixed physical size with growing lattice volume. Nor does it say this prescribed repeated endpoint pattern carries appreciable weight under the native Wilson source. A meaningful next step must bound a connected orientation-dependent anharmonic free-energy difference (not the full extensive absolute remainder), or derive a genuinely typical source-weighted joint endpoint condition. No physical mass gap, stress-trace moment, or claim of a new determinant method. Internal independent review checked the uniform relative form bounds, positivity of the matching cross-layer Green terms, counting and scope. [125 finite checks](verify-uniform-wilson-seam-harmonic-orientation.mjs) support the block-pattern trace identities and scaling.
