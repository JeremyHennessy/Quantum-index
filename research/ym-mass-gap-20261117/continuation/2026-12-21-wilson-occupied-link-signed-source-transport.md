# Occupied-link bound for the summed original signed magnetic source

Track A C/D1 · base f9d9cba8953c814b332a43d500b9d0e88a82859c · finite spatial compact SU(2) Wilson Hamiltonian, continuous time, original physical bands and Gibbs weights. Using a different exact Schur lift for each plaquette insertion removes the volume cost of the global source operator norm at fixed spatial regulator. It does not produce a single compressed transfer or control the surviving signal.

## Actual Wilson occupation floor

Use [Wilson's Hamiltonian framework](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) with its nonnegative magnetic convention: H=T+V, V≥0 (a sum of positive multiples of 1−Re Tr U_p/2), T=a_e Σ_l n_l(n_l+2), a_e>0. The constant change from a bare trace potential shifts E₀=inf spec H by precisely the same amount; K=H−E₀ and every physical label are unchanged. The local Casimir projections preserve the physical Gauss space and kinetic domain. Use elementary nondegenerate plaquettes (each chosen link occurs once in its mark). Write the original bounded magnetic representative as O=α Σ_x O_x, where O_x is a bounded real signed plaquette multiplication mark (including constant terms already in that representative), with ||O_x||≤m. Keep the original normalization α. For each mark x choose one incident link l(x); a link is chosen at most M times, where M is a spatial coordination constant.

Let Q_x(n) be the projection onto highest weight at least n on l(x). For n≥1, as forms,

    Σ_x Q_x(n) ≤ M T/[a_e n(n+2)] ≤ M(K+E₀)/[a_e n(n+2)].          (1)

For the inclusion F_i of I_i=[ib,(i+1)b) in the original spectrum, set q_i(n)=M(E₀+(i+1)b)/[a_e n(n+2)]. Then Σ_x ||Q_x(n)F_i u||² ≤ q_i(n)||u||². The SU(2) tensor rule V_n⊗V_1=V_(n+1)⊕V_(n−1) (omit the down term at n=0) gives O_x Q_x(n)=Q_x(n−1) O_x Q_x(n) and likewise for O_x*. Gauss contraction and other links do not enlarge that link's step. Neither independence nor uniqueness of an occupied link is assumed.

## Match the two graph errors to each mark

At E_i=(i+1/2)b use the [exact dressed lift](2026-12-21-wilson-dressed-common-energy-schur-lift.md) separately with cut Q_x(n_i). Write C_ix=L_ix V_ix−F_i and h_i=F_i*(K−E_i)F_i. The reconstruction identity gives C_ix=C'_ix Q_x(n_i)F_i h_i², with range in Q_x(n_i) and ||C'_ix||≤(1+J²/d_i²)/d_i². Both QD⁻²Yh_i² and J₁R are in Q, and R factors through Yh_i². Here d_i=a_e n_i(n_i+2)−E_i−E₀ is a valid floor for Q_x(n_i)(K−E_i)Q_x(n_i) by V≥0. Only bounded magnetic plaquettes incident on l(x) contribute to J, the one-link off-diagonal bound, so J is uniform in spatial volume at fixed regulator. The full interacting spectator dynamics stay in the resolvent. Let r_i=(1+J²/d_i²)b²/d_i². Applying (1) to h_i² u and using ||h_i||≤b gives

    Σ_x ||C_ix u||² ≤ r_i² q_i(n_i)||u||².                         (2)

For an original band pair replace F_i* O F_j by the single signed sum α Σ_x (F_i+C_ix)* O_x (F_j+C_jx). Expand a matrix element against u and v. Each linear term pairs Q_x(n_j−1)F_i u with O_x C_jx v, or the corresponding reverse term; the quadratic term pairs C_ix u with O_x C_jx v. Cauchy–Schwarz over x and (1)–(2) bound the operator-norm difference by

    |α| m [r_j sqrt(q_i(n_j−1) q_j(n_j))
           + r_i sqrt(q_i(n_i) q_j(n_i−1))
           + r_i r_j sqrt(q_i(n_i) q_j(n_j))].                    (3)

It bounds the combined signed source before squaring. No factor Σ_x ||O_x||, assumed spatial clustering, or random replacement of the inserted marks is needed. Using a single common cut for every mark would not supply this incidence proof.

## Pay all original common energies

For 0<b≤1 choose n_i≥2 so that a_e(n_i−1)(n_i+1)≥E₀+(i+2)b and d_i≥max(J,b⁻¹), in the fixed energy unit. For 0<ω≤b, i=j or j+1; all four occupation factors in (3) are at most M, including at a neighboring midpoint. Since r_i≤2b⁴, the bound in (3) is ≤8 |α|mM b⁴. With the unchanged entrywise square-root frequency filter applied to the signed sum and exact original Gibbs weights, the [all-energy Hilbert–Schmidt ledger](2026-12-21-wilson-all-common-energy-dressed-debit.md) now gives

    |A_b − A_b^matched| ≤ 8 sqrt(2) |α| m M b⁴,

since each input has at most two outputs and the squared input weights sum to one. The inverse-fifth sum of squared transport errors costs at most 128 |α|²m²M² Σ_b b³ over dyadic b. This estimate adds no positive power of spatial volume under a bounded |α| at fixed regulator, including the usual N^(−1/2) normalization. It is not a physical scaling result for α or m.

The price is a volume- and energy-dependent link cutoff. Even at low relative energy, E₀ can be extensive in this convention, so n_i can grow as the square root of volume at fixed coupling and resolution. There is no fixed-size reduction, common compressed transfer, new partition function or unbounded electric comparison. The low-frequency matched source can still retain correlated exterior predictors and genuinely light neutral states. The proof is compatible with Maxwell and logarithmically soft spectra and with small positive thermal Bohr weight in genuinely gapped extensive models. It neither assumes incoherence nor invokes rarity relative to a raw loop perimeter or positivity of signed magnetic transitions. The unchanged stress inverse-5/2 mass-squared moment, dense threshold and full physical limits remain open.

[Exact fixture](verify-wilson-occupied-link-signed-source-transport-2026-12-21.mjs): 78,481 integer checks of one-hop support, signed rectangular expansion, incidence and neighboring-band cutoff floors, with coherent accumulation when no incidence cap is imposed. This verifies algebra, not a physical low-frequency bound.
