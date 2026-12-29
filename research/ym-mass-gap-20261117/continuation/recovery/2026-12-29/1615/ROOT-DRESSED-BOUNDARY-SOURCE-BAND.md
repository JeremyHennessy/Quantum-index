# Exact source-relative obstruction to bounded-charge local replica dressing, including true vacuum spectral windows

December 29 16:15 UTC, local additive research, canonical e1aa187dfcd62bcb9afccd1e9831029cf89776a6. Actual finite compact SU(2) native Wilson H=(2κ)^−1K+κW, unique physical vacuum ψ, ordinary nonaliasing periodic spatial lattice. Prior 16:00 bound sup_n p_n≤Cκ^-1/7 for a nonempty proper subset S of link ends at a boundary vertex, P_n the partial vertex isotypic projector, p_n=||P_n ψ||². Keep true original state and full source; no new independence of spatial fields. This addresses a specific remaining route: can one dress an exact matched-side exchange by a bounded number/charge of fundamental boundary operations and retain the **complete physically normalized vacuum source**? No mass-gap claim.

## 1. Genuine thermal-width atom estimate in the previously justified moment regime

Use the exact earlier results [fixed-time magnetic exponential moment](https://github.com/JeremyHennessy/Quantum-index/blob/e1aa187dfcd62bcb9afccd1e9831029cf89776a6/research/ym-mass-gap-20261117/continuation/2026-12-21-wilson-fixed-time-magnetic-increment.md) at sufficiently cold native period and then vacuum (ordinary dyadic periodic sizes and logκ/L bounded), and [joint electric-label exponential](https://github.com/JeremyHennessy/Quantum-index/blob/e1aa187dfcd62bcb9afccd1e9831029cf89776a6/research/ym-mass-gap-20261117/continuation/2026-12-18-wilson-thermal-electric-label-exponential.md) in original ordered-time vacuum. In this intersection E_ψ exp(η κ h_p)≤C, and E_ψ exp(c Σ_(e∈S)N_e/√κ)≤C since |S|≤6 (or singleton plus union). This uses previous actual exponential estimates without assuming new thermal or continuum results.

Fix the exposed crossing plaquette p and its common-left partial-vertex Haar fiber as in 16:00. Instead of hard event cap use multiplier W=exp(−ηκ h_p/2); on each actual conditional Haar fiber, ||P_n W||²≤Tr(W P_n W)=(n+1)² ∫ exp(−ηκ h) dg≤C(n+1)² κ^-3/2 by Haar deficit density proportional sqrt(h(2−h)). The direct integral bound holds independent of outside variables; ψ=W exp(ηκ h/2)ψ, so true vacuum
    p_n ≤ C (n+1)² κ^-3/2.
A partial color n is an irrep of the diagonal SU2 tensor product of its constituent link irreps in oriented frames, and n≤Σ_(e∈S)N_e on every joint link-label sector. P_n commutes the link Casimirs. Therefore p_n≤C exp(−c n/√κ) from the same-law electric moment. Splitting at L0=C0√κ log(2+κ) (constant chosen for high exponential tail ≤κ^-1) proves
    p_*:=sup_n p_n ≤ C log²(2+κ)/√κ.
This is not pursued as a microscopic exponent optimization: it explicitly sets a growing thermal boundary charge scale for a source-relative dressed exchange. If fixed-time exponential hypotheses are unavailable, the previous actual cap/energy atom bound Cκ^-1/7 remains valid and everything below uses p_* with that value. No uniform continuum or physical source-energy inference from representation labels.

## 2. Full-source relative mismatch: no local source-moment proviso

Let R be the exact centered homogeneous rest magnetic representative of the unchanged signed source, R=2bκW−<2bκW>_vac. At fixed regulator it is a bounded multiplier; b is the genuine physical calibration. The same argument below applies to complete original signed source vacuum vector and to ANY spectral window or bounded spectral filter of it. Specifically take any v orthogonal to ψ, such as 1_A(D) Rψ with D=H−E0 and A⊂(0,∞), or g(D)Rψ with g bounded. If v=0 the statement is trivial; otherwise define the normalized odd doubled physical excitation
    Ξ_v=(v⊗ψ−ψ⊗v)/(√2||v||).
This is precisely the global replica-exchange-odd image of the original one-copy vacuum spectral vector, including the physical normalization and all its coherent spatial terms. Global exchange U_ex Ξ_v=−Ξ_v. This is only an embedding, not a claim any particular spectral weight is nonzero.

At the fixed mixed boundary star on each replica let
    Q_K=Σ_(|n−m|≤K) P_n⊗P_m
for nonnegative integer tolerance K. Exact orthogonality gives for any v whatsoever
    ||Q_K(v⊗ψ)||²
      =Σ_n ||P_n v||² Σ_(|m−n|≤K) p_m
      ≤ min{1,(2K+1)p_*}||v||².
The other tensor term satisfies the identical bound. Thus triangle and ψ⊥v imply
    ||Q_K Ξ_v||² ≤ min{1,2(2K+1)p_*}.
This is much stronger in scope than the earlier local fourth-moment comparison: NO independence of link labels, NO source fourth moment, NO lower bound on whole-source variance, and NO local source support/commutation with boundary projector required. One tensor factor in each term is always the unmarked true vacuum, which pays exact anti-concentration; the other may have arbitrary label distribution and complete physical-energy projection. The denominator is exactly ||v|| and is untouched: the inequality remains valid for arbitrarily small actual nonzero low-frequency excitations and arbitrary b. It says such a source vector cannot be approximated by the low-mismatch boundary sector; it does not show that v itself is small.

For two independent vacuum copies, the full joint boundary-label matching tolerance at every vertex is no larger than the constraint at this one mixed vertex. The source inequality likewise holds for any narrower projector dominated by Q_K. Thus no assertion of independence across boundary, no artificial boundary rank factor.

## 3. Exact class of bounded-charge local dressing and necessary growth of cost

Use ordinary compact boundary representation decomposition of the Gauss physical Hilbert across cut F/F^c (see 16:00), matching each boundary representation to its exterior partner. An undressed exchange of interior multiplicity spaces leaving both exterior labels fixed exists canonically only on exact matching tuples; it vanishes outside that sector (or if extended by identity, is not odd there).

(a) At a boundary, an intertwining bridge of spin highest weight j between incoming internal label n and desired m has necessary SU2 triangle inequality |n−m|≤j: a nonzero intertwiner V_n⊗V_j→V_m requires m in |n−j|,|n−j|+2,...,n+j. If several ancillary charge factors are used their maximum total highest weight is the sum of their labels. Hence any exact source-local boundary exchange which retains both exterior labels, swaps the two incoming interior representation carriers and restores their pairings by tensor insertions of total boundary highest weight ≤K at this vertex, has right support in Q_K. This only characterizes the bounded-charge bridge class. Arbitrary maps on multiplicities which do not actually exchange representation carriers need not satisfy it; no claim all local operators have this support.

(b) Concrete Wilson realization: a plaquette multiplication is invariant under the chosen partial-S star if both its two incident ends or neither are in S. If exactly one is selected it transforms as a linear combination of fundamental matrix elements of the common rotation g (or its inverse, equivalent SU2 rep). Hence, by Peter–Weyl tensor product, any such crossing plaquette multiplication changes the partial vertex color by ±1; the constant part of h changes it by 0. Kinetic electric semigroups and multipliers invariant under the partial action commute P_n. A finite product of these operations in both copies can change n−m by at most its total count K of crossing fundamental insertions. Any product with an exact matched local exchange in the middle therefore vanishes on initial |n−m|>K. Same applies to any finite sum or norm-convergent bounded operator with uniformly at most K such insertions (allow arbitrary noncrossing operators commuting those projectors). Full interacting semigroup has infinite expansion and is not claimed to have finite support.

For any bounded T in this right-support class T=TQ_K, on Ξ_v,
    ||T Ξ_v||² ≤ ||T||² min{1,2(2K+1)p_*}.
Consequently approximation of the global exchange on a true source Ξ_v to relative error ε<1 (on this unit vector) would require
    ||T||² 2(2K+1)p_* ≥ (1−ε)².
Uniformly bounded T, or a unitary/isometry, needs K+1 ≥ c_ε/p_*, hence ≥c_ε√κ/log²(2+κ) in the exponential-moment regime. Even without those moments it needs ≥c_εκ^(1/7). Fixed or o(√κ/log²κ) boundary capacity cannot suffice for bounded T. If one insists on fixed K, its norm must diverge at least as (p_*(K+1))^-1/2. This is an actual *relative source* obstruction across arbitrarily low physical spectral windows, and not a count of realized dynamics, tradeoff of artificial labels, nor an inferred physical energy lower bound. At long physical times the full interaction may provide many charge-changing insertions; no control of that is paid.

## 4. Limits and next investigation

This quantitatively explains why replacing exact matching by a fixed number of local fundamental dressings does not restore physical neutral source control, even when a full homogeneous or arbitrarily filtered original source is considered rather than one local plaquette. The needed dressed comparison must carry a genuinely broad boundary charge range with source-relative norm control, or use a different interacting covariance mechanism. It does not rule out a coherent non-polynomial dressed unitary, non-local exterior changes, or full Wilson dynamics. The global center-neutral source weight remains open. In particular no lower bound on actual spectral weight, source fluctuation growth, continuum, or mass gap follows. Maxwell and collective hidden neutral controls remain pertinent: electric bookkeeping does not assign physical excitation energies. No remote writes, no source data replaced, no priority claim.
