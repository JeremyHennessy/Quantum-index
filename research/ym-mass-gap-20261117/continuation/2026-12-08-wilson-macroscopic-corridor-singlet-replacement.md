# Relative Haar comparison for an actual macroscopic Wilson corridor

December 8 UTC · Track A, C/D1. The [previous exterior perimeter filter](2026-11-30-exterior-wilson-perimeter-filter-for-seam-words.md) pays singly visited links or specified nonsinglet factors in fixed word expansions; it does not compare a complete signed packet in a relative norm. For packets depending on active links solely through **one common open holonomy**, we can integrate every representation channel at fixed physical corridor length in the actual four-dimensional isotropic Wilson law. The surviving neutral moment is explicit and has a uniform positive lower bound in the stated example. This pays the colored propagation in this geometry, not the full scalar stress correlation.

## 1. Actual conditional holonomy law

On a nonaliasing finite periodic SU(2) Wilson lattice let C be a simple open lattice path, x to y, with L its oriented ordered holonomy. Mark k of its links sharing no Wilson plaquette, keeping every other link as the exterior field H. A straight segment away from the endpoint stencils admits all its internal links; a general simple path has an independent subset of at least one nineteenth of the eligible links by the maximal conflict degree 18. The original unconditioned law is not edited. Given H the marked positively oriented link variables are independent and each has Wilson one-link density proportional to exp(v_e·q) on unit quaternions, with κ_e=|v_e|≤6β. This follows directly from the full Wilson action. Zero staples are permitted.

Write each marked variable as a central random quaternion times its unit staple direction (identity for zero staple). Reversing an oriented edge inverts its central noise, which leaves its law invariant, and moves its deterministic staple to the other side. Moving fixed products through the word conjugates the central factors without changing their laws or conditional independence. Thus L, conditionally on H, is a deterministic right shift of the central convolution with parameters κ_1,…,κ_k. There is no mixing of unrelated exterior gauges; the law of the shifted holonomy and the Haar comparison are both equivariant at the two endpoints.

The normalized irrep coefficient of the single central density on the degree-n SU(2) carrier is λ_n(κ)=I_(n+1)(κ)/I_1(κ), n≥0, by character integration against e^(κ cos θ) sin²θ and the [Bessel recurrence](https://dlmf.nist.gov/10.29). At κ=0 the nontrivial coefficients are zero. For κ>0 write r_ν=I_(ν+1)/I_ν. The [integral representation](https://dlmf.nist.gov/10.32.E2) and differentiation give r_ν=E_ν t under density proportional to e^(κt)(1−t²)^(ν−1/2) on [−1,1]. Given |t|=u, E[t|u]=u tanh(κu) is increasing; the |t| laws for increasing ν are ordered by a decreasing likelihood ratio in u. Hence 0<r_ν≤r_1 for ν≥1. Under ν=1, with z=1−t, the normalizer excluding the constant factor e^κ is at most C(1+κ)^(-3/2); the first-moment numerator is at least c(1+κ)^(-5/2) on z in [1/(2(1+κ)),1/(1+κ)]. This gives 1−r_1≥c/(1+κ), also at κ=0. Multiplying the ratios proves λ_n(κ)≤exp(−cn/(1+κ)) for every n≥1.

Relative to normalized Haar dg the full conditional density p_H of L therefore satisfies
```
||p_H−1||_∞ ≤ Σ_(n≥1) (n+1)^2 exp(−cn k/(1+6β)) =: δ.
```
Indeed central convolution multiplies the scalar Fourier coefficients, the character expansion has prefactors n+1 and |χ_n|≤n+1; the uniform convergent nontrivial series identifies the density by compact-group Fourier completeness. The deterministic right shift preserves the inequality. For k/(1+β)≥1 the sum is at most C exp(−c′k/(1+β)). At k proportional to a⁻¹, β=O(log(1/a)), this is smaller than every power of a. The proof is uniform in the original volume, periodic time, geometry of the remaining Wilson interactions and **all** exteriors, including rough and exceptional ones. It is not a Markov update estimate or a statement about physical Hamiltonian eigenvalues.

## 2. The signed source comparison is relative and retains both pieces

For the full law on (H,L) write μ, and let μ° mean the **actual same exterior marginal** with L replaced by one independent Haar variable. Then 1−δ≤dμ/dμ°≤1+δ. For arbitrary real square-integrable signed packets F(H,L),G(H,L), in particular any sums with interference and any original physical scalar multipliers, this implies
```
|E_μ FG−E_μ° FG| ≤ δ ||F||_(2,μ°) ||G||_(2,μ°).
(1−δ) Var_μ° F ≤ Var_μ F ≤ (1+δ) Var_μ° F.
|Cov_μ(F,G)−Cov_μ°(F,G)| ≤ (δ+δ²) sqrt(Var_μ°F Var_μ°G).
```
For the variance use the infimum over all real centers. For the covariance subtract the μ° means before comparing; the product of the μ means of the centered functions costs δ². The result is not a separate absolute approximation of each path term. It is relative to packet second moments, **not** necessarily relative to a signed cross-pairing that is itself nearly zero. A physically normalized error tends to zero if its packet norm budget grows at most polynomially, but no such premise is supplied for the full native observable.

Under μ° the connected response is exactly
```
E_H Cov_dg(F(H,g),G(H,g)) + Cov_H(E_dg F(H,g),E_dg G(H,g)).
```
Neither term is dropped. Using independent Haar rotations separately in the two packets would wrongly delete the first one when both see the same corridor. Making the endpoint exteriors independent would wrongly replace the second. The theorem does not apply when the packets see additional marked-link data not encoded in L, or if several overlapping path products are independently replaced without a joint law.

## 3. A nonvanishing neutral response in the original Wilson law

For a general real signed end tensor K(H) (written in the two endpoint adjoint frames), let F(H,L)=Σ_ij K_ij(H) Ad(L)_ij. Schur orthogonality in the real irreducible three-dimensional adjoint gives E_dg F=0, E_dg F²=||K||_F²/3 for each H. In particular the actual centered variance is in (1±δ) E_H||K||_F²/3; no cancellation within a signed packet is lost by taking the indicated single Gram norm. For a different tensor the signed cross contraction is the Frobenius pairing divided by three, not a product of independent damped means.

Take X=√β Im(P_x) and Y=√β Im(P_y), with P_x and P_y genuine local plaquette loops based at the separate corridor endpoints, disjoint from the marked corridor links. The actual gauge-invariant packet is F=X·Ad(L)Y, and K=X Yᵀ. Its scalar prefactor β is retained exactly. At fixed positive physical separation and sufficiently fine meshes, select one link from each end plaquette such that the two chosen links share no Wilson face and neither appears in the other end plaquette. Condition now on all except these two endpoint links in the **actual** law (this is a different conditioning, used only to bound an expectation of H). If one end link is q then its face holonomy is a product of fixed unit quaternions with q or q⁻¹, an orthogonal map of its four real coordinates. The conditional second-moment matrix of q has transverse eigenvalue (1−λ_2(κ))/4=r_1(κ)/κ, with the continuous value 1/4 at zero; the longitudinal eigenvalue is no smaller. This is the exact quaternion moment formula from the exterior perimeter calculation. The positive ratio r_1(κ)/κ≥c/(1+κ), by continuity at small κ and monotonic increase of r_1=E_1 t in κ (its derivative is a variance) for κ≥1. Projecting onto three imaginary directions after any of the orthogonal maps gives E[|Im P_x|² | rest]≥c/(1+6β), with the same bound at y. Independence of the two test links yields
```
E_H[||K||_F²] = β² E_μ[|Im P_x|² |Im P_y|²] ≥ c_0 >0  (β≥1).
```
Thus Var_μ F is bounded below uniformly at fixed physical separation despite superpolynomial washout of the conditional mean relative to the same local tensor norm. The leading term is the full separated product of local curvatures' squared lengths in their correlated original marginal. This is an interacting statement about the actual nonlocal transported packet, not a lower bound on connected covariance between two local scalar marks, a physical excitation energy, or the normalized stress measure. No division by a raw perimeter factor was made. The little colored mean does not force the complete second moment to be little.

## Checks, limits and research decision

[Reproducible fixture](verify-wilson-macroscopic-corridor-singlet-replacement.mjs) verifies 576 group products, 81 second-moment entries, 21,480 shifted and inverted convolution coefficients, 180 signed pairing inequalities, and 360 signed-Gram/variance identities using exact integers. Its finite-group fixture uses the binary tetrahedral group, whose first and second adjoint Haar moments match the displayed continuous moments. Another 192 ratio checks and 192 independent angular-quadrature checks calibrate the SU(2) coefficients; the continuous and all-degree bounds above are analytical, not conclusions from finite fixtures. No external or separate mathematical referee review yet.

This leaves the Maxwell and gapless controls intact, does not require a gap or a global small heat trace, retains actual nonlinear end curvature, and bounds likelihood ratios even on rare exteriors. The Haar singlet is a real surviving piece, not a redundant perimeter term. The proof advances C only for the specified one-holonomy projection. It does not supply a decomposition and summable Gram bound for the full native stress packet on arbitrary overlapping corridors, or identify any of these color labels with physical energies. The next test is whether the exact, normalized native source admits a genuine cancellation of its retained Gram covariance across the full family, rather than improving rates for the already-paid colored channels. The first inverse-5/2 target, manuscript readiness and mass gap are unchanged.
