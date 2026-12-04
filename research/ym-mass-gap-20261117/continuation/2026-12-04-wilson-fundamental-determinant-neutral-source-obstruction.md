# A locally responsive determinant can carry the bare neutral magnetic source

December 4, 2026 UTC · Track A / C and D1 · base `6d5eba8b0a284f5d315f13ca559a3ac8e446de03` · separate internal review of the compact walk reduction. We test a possible inference from [auxiliary determinant response locality](2026-12-04-wilson-adjoint-determinant-finite-response-locality.md) to an ambient scalar covariance bound. A normalized large-regulator determinant density contains the actual bare magnetic plaquette source. Its finite-link mixed response nevertheless decays deterministically, for every connection, including a matched gapless test. The conclusion concerns a genuine gauge-invariant observable of the original compact law; the determinant is not added to the Wilson action.

## 1. An actual-law uniform extraction of the signed scalar source

On one spatial slice of the unchanged periodic SU(2) Wilson law let A_U be nearest-neighbor oriented adjacency using the fundamental transport in C², with reverse edges using the adjoint. Thus ||A_U||≤2d, d=3. Assume the same fixed physical page and marked-action hypotheses as the prior results, with log coupling and spatial systole L_min≥6 for sufficiently fine pages. Define the gauge-invariant diagonal density
     
    D_R(x)= tr₂ [log(RI−A_U)−log(RI−A_1)]_(x,x),   R≥4d.

Here A_1 is the flat adjacency on the same periodic page. The uniformly norm-convergent logarithm series gives, exactly,
    
    D_R(x)= Σ_(n≥1) (1/(nR^n)) Σ_(walks x→x, length n) [2−tr₂ Hol_U(w)].

Each term is real nonnegative because it is the deficit of a fundamental SU(2) character. Length one through three give zero; at length four only a geometric plaquette gives a nontrivial loop word, with exactly two directions per incident plaquette at x. The 1/4 times the two orientations times the fundamental trace deficit 2h(P) give
     
    R⁴ D_R(x) = Σ_(p incident x) h(P) + tail_R(x),
    ||β tail_R(x)||_(L^p(W)) ≤ C_p R⁻²,  p fixed,
     
uniformly at R≥4d on sufficiently fine fixed physical pages. In particular centering before comparison costs at most a factor two in the error. For spin one the analog has leading term Σ(4h−2h²); the fundamental representation avoids the separate O(1/β) replacement needed to recover its linear term in thermal units.

To prove the uniform remainder, lift a closed walk of zero winding to the lattice. Sorting its steps by axis using at most n(n−1)/2 adjacent inter-axis swaps transforms it to a trivially cancellable word. Each swap changes the word by a parallel transported plaquette, possibly inversed. The quaternion chord triangle and quadratic Cauchy imply h(Hol(w))≤A Σ_(i≤A) h(P_i), where A is the number of swaps. This permits repeats and arbitrary original fields. The original marked-action bounds for single plaquette moments and Minkowski therefore give ||β h(Hol(w))||_p≤C_p n⁴, without joint Gaussianity. A zero-winding closed walk has even length, so after order four its terms start at six. Use no more than (2d)^n walks and sum (2d/R)^n n³ to get O(R⁻²) after multiplying by R⁴. Nonzero winding requires n≥L_min. Its trivial bound costs Cβ R⁴ (2d/R)^L_min; after extracting R⁻², the remainder is dominated by Cβ 2^(-[L_min−6]), uniformly bounded on these physical pages. No physical limit of a winding term is assumed by deleting it.

Thus an ambient covariance bound for the centered, βR⁴-normalized D_R(x) that is uniform in large R would, by taking R→∞ on each fixed page, control the corresponding original bare magnetic scalar pairing. Compare such a statement with either local separated marks or appropriately qualified spatially aggregated bounds: the local L^p comparison alone does not permit interchanging volume sums or refinements. This bare magnetic scalar is not yet identified with the complete native stress.

## 2. The same normalized observable already responds locally to distant changes

For any connection and any prescribed two sets of link replacements with disjoint endpoint sets at distance ℓ≥3, inclusion-exclusion in the walk expansion cancels all walks that use no changed edge from either one of the two sets. A surviving closed walk visits both sets and has length at least 2ℓ. In the sum over x, a crude count for each n is at most 2 n K_A (2d)^(n−1) such walks: choose a hit edge of the first set (K_A options), its direction, the position of that step in the word, and the remaining step directions, which fix x. Thus, with constants uniform over realizations, replacement values and R≥4d,
    
    |Δ_AB (β R⁴ Σ_x D_R(x))| ≤ C β K_A R⁴ (2d/R)^(2ℓ) ≤ C_d β K_A 2^(-2ℓ).

This mass-regularized finite-response estimate needs no nontrivial-spin Green theorem. It controls derivatives in evaluation links on fixed fields, not the redistribution of probability under the Wilson law or the joint random values of D_R at two sites.

## 3. Matched gapless scalar control for that inference

Take the quadratic Cartan tangent of the **same** normalized readout R⁴ D_R, with R fixed. Replace thermal Wilson statistics for this falsification control only by the vacuum one-color lattice Maxwell field, using the standard transverse free transfer of the [rectangle benchmark](2026-12-04-maxwell-zero-momentum-rectangle-mixed-spectrum.md). The quadratic density is a positive series of squares of Abelian closed-loop circulations: the fundamental trace deficit is angle² at this order. On the infinite spatial lattice this series is summable for R≥4d because every walk's length and area grow only polynomially. Its spatially summed zero-total-momentum quadratic Fourier symbol M_R(p) is a sum of positive semidefinite outer products of circulation symbols. It annihilates longitudinal polarizations. For transverse modes at small nonzero lattice momentum, the elementary plaquette terms already imply M_R(p)≥c |p̂|² I on the transverse subspace, since summing their squares gives the discrete transverse curl norm. Conversely any length-n contractible loop can be sorted through O(n²) plaquettes, so its linear circulation symbol is bounded by C n² |p̂| on a unit polarization. The exponentially weighted walk sum gives M_R(p)≤C |p̂|² I; these constants can be chosen uniformly R≥4d by the same tail sum. The analogous connected mixed derivatives in two separated evaluation-link supports are exponentially small, since only walks touching both can contribute and their derivative multiplicities introduce only polynomial factors in n. This remains a localization property of the functional, not of the field.

On the infinite-volume slice in zero-momentum, per-spatial-volume normalization, Wick's identity gives the centered source covariance, up to positive constant, as the integral of Tr(M_R(p)²) exp(−2t E(p))/(2 sinh E(p))² over momenta, with E=2 asinh(|p̂|/2) for the two transverse polarizations. The preceding two-sided bounds give positive spectral density of order ω⁴ at ω=2E↓0 (radial measure r²dr, numerator of order r⁴ and denominator of order r²). Hence the temporal covariance is of order t⁻⁵, not exponential. Both exact compact finite-response locality and the positive gapless scalar control are compatible. This rules out a geometry-only implication from the auxiliary evaluation response to ambient spectral decay, not any theory-specific interacting scalar inequality. The calculation is a tangent Maxwell comparator, not a claim of massless Wilson thermodynamics.

## Verification and decision

[Exact fixture](verify-wilson-fundamental-determinant-neutral-source.mjs): 46,700 geometry/sorting checks, including 12 distinct incident spatial plaquettes with two closed directions each; eight numerical envelope checks. Separate internal review verified the trace prefactor, winding cost, normalizations, and the lack of a mixed-response-to-covariance implication. The Maxwell tail is a direct dispersion and positive quadratic form calculation, not an interacting simulation. The decisive next route is an estimate under the actual scalar Wilson measure (or a source-specific expansion with control of correlated exterior means), not a further refinement of the auxiliary response bound. No phase activation, publication, app/protected-main changes or manuscript changes.
