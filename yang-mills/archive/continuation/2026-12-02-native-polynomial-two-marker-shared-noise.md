# The actual polynomial trace section admits a shared-edge noise identity

2026-12-02 UTC. This extends a simple fresh-loop overlap calculation to repeated links in the actual fixed polynomial section; it does not equate any descendant evaluation with the full physical trace.

[Native SectionData](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean#L91-L114) is a linear map from the finite [Frame coefficients](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Labels/Basis.lean#L50-L56) into polynomials of entries and conjugate entries on one fixed stencil. Take the largest individual link degree over the finite basis image. It is uniform in N,p even after the running scale and terminal inverse in [Insertion](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L68-L87); these change coefficients only. This degree K need not equal the physical label grade four. Exact finite translations and sums do not raise maximum link degree. The statement does not cover masked, regular or forced stopped coefficients.

## Exact local diagonal operators

Condition on a full actual predicted field Q and its tags, so each fresh input is W_e Q_e independently at the native rate λ_e. On a polynomial in quaternion entries of degree at most K in each used link, the central convolution C_e has strictly positive character multipliers c_n=I_(n+1)(λ_e)/I_1(λ_e) for 0≤n≤K. Invert on this band by D_e=C_e⁻¹. For a polynomial f define its measured version f^# by applying D_e on every used link. Its exact conditional expectation at the true fresh layer is f(Q). Repeated occurrences are handled by degree on the **same** edge, not as independent draws.

Given two such real signed polynomials f,g, use independent placeholders x,y for each shared edge in f⊗g. Integration on each unshared edge cancels its convolution with its inverse, so that variable is evaluated directly at Q. For a shared edge the true conditional expectation is the operator

    L_e = C_e diag (D_e⊗D_e),

where diag puts the two fresh arguments equal before integrating. Write J_e=L_e−diag. All these operators act on disjoint edge slots. Consequently the exact conditional covariance is the sum over nonempty subsets of the overlap, using J_e on the subset, diag elsewhere, and evaluating at Q. Empty overlap gives exact zero; no private perimeter cost appears in the cross term. Under a source weight fixed before these noises the exact conditional identity can be integrated without assuming a random curvature chart. It does not remove the covariance of the predicted observables themselves.

## First shared term and a bound for all higher overlaps

On a fixed spectral band, the true central radial moments give c_n=1−n(n+2)/(2λ)+O_K(λ⁻²): for price x=1−Re W the Haar density is proportional to sqrt(x(2−x)), E x=3/(2λ)+O(λ⁻²), E x²=O(λ⁻²), and the normalized character starts at 1−n(n+2)x/3. Finite-degree projections have bounded sup operator norm; the post-diagonal product degree is at most 2K. Thus C=I+Δ/(2λ)+O_K(λ⁻²) with the unit S³ Laplacian, D=I−Δ/(2λ)+O_K(λ⁻²). The diagonal product rule gives

    J_e(f⊗g) = λ_e⁻¹ Σ_a (X_a f)(X_a g) + O_K(λ_e⁻²)||f||∞||g||∞,

at that edge with all the other variables fixed, for orthonormal invariant derivatives X_a. The sign is positive in the local gradient pairing, which itself can have either sign for different signed sections. More generally ||J_e||∞≤C_K/λ_e on the two-placeholder finite band. Taking norms of the exact subset expansion, the correction from subsets of size ≥2 is bounded by (e^V−1−V)||f||∞||g||∞ where V=Σ_shared C_K/λ_e. Running physical coefficients are included in the literal f,g norms; there is no assumption they stay bounded. This improves the overlap bookkeeping, not the complete normalized covariance.

In particular one may apply an **auxiliary** extra native-central noise to the actual bare field and measure the two corrected physical section packets. For their strictly disjoint bare supports the signed original paired expectation is then unchanged exactly, without locality or normalization assumptions about descendant fields. Applying the same polynomial algebra at an actual coarse layer likewise works conditionally, but identifies only that polynomial at the predicted field, not a verified equality to the pinned bare stress after blocking. The full nonlinear predictor, stopped-singleton and forced sectors, signed physical relative error, coherent curvature and hidden neutral low states remain open. There is no stronger Ward moment or gap and no exclusion of the Maxwell or logarithmic gapless controls. Independently checked and [325 repeated-link checks](verify-native-polynomial-shared-noise.mjs), not external or formal review.
