# Same-period Wilson deletion of soft colors across a physical slab at all thermal energies

2026-12-02 UTC. The [earlier comparison](2026-12-02-actual-soft-color-deletion-preserves-physical-band.md) preserved an **already absolute-low** physical band over repeated midpoint cuts. This result pays repeated prescribed removals directly in a true normalized Wilson trace, with **all** common thermal energies and without shortening its thermal period. The cost is a denser set of exposed faces at short intervals. This is a controlled simplification, not a long-distance upper on what survives.

## Positive midpoint blocks and the exact denominator

Use the genuine positive midpoint transfer A=RR*/Λ on the physical slice (equivalently the nonzero part of its gauge-invariant kernel), Λ the original transfer top. At an original periodic length of N lattice steps write Z_N=Tr A^N. Any number of split kinetic steps is an exact factorization with the same partition and original Wilson site marginal. Set successive integer segment lengths ℓ_j≥1 summing to N and assume ℓ_j≤N/2. Put p_j=N/ℓ_j≥2, so the Schatten exponents are exactly balanced, Σ 1/p_j=1.

A blank segment has kernel A^ℓ_j. A source segment holds one bounded signed insertion F_j supported within that interval, with its entire raw dependency and required clearance. Its actual signed kernel K_j is pointwise dominated by ||F_j||∞ A^ℓ_j. For source segments require p_j to be an **even integer**; other exponents may be real. In fact the kernel integral for Tr (K_j K_j*)^(p_j/2) is absolutely bounded by ||F_j||∞^p_j Tr A^(p_j ℓ_j) because A is symmetric and nonnegative. Hence

    ||K_j||_(S_p_j) ≤ ||F_j||∞ Z_N^(1/p_j).

No assertion for general non-even Schatten domination of signed kernels is needed. On a compatible fixed page the prescribed source windows can, for example, be disjoint intervals of sizes dividing the period with even quotient, and all blank steps can have arbitrary intervening lengths. If a requested packet cannot be put inside the assigned source windows, this comparison is not licensed just by fixed-test convergence.

## One projected blank block, measured in the true period

At the first end of a blank segment choose P from the [actual proper-subset constraint](2026-12-02-actual-proper-subset-color-constrained-transfer.md) on m well-separated vertices. For the previously chosen constants of its proof let E={βΣ_exposed faces h≤K m}. Simultaneously,

    ||P 1_E|| ≤ exp(−c₁ m),       Pr_mid(Eᶜ) ≤ exp(−c₂ m).

The first is the deterministic Haar uncertainty with J+1≤γ√β. The second is the true marked midpoint field marginal, in this **same** N-step period with bounded log(2+β)/N. They do not rely on a low physical transfer band or on conditioning on an unobserved ambient field.

Let ℓ be this blank length and p=N/ℓ. With D=1_Eᶜ the identity for singular values gives

    ||D A^ℓ||_(S_p)^p = Tr[(D A^(2ℓ) D)^(p/2)]
                     ≤ Tr[D A^(pℓ)] = Z_N Pr_mid(Eᶜ).

The inequality is scalar Jensen in an eigenbasis of the positive compression on Ran D: each eigenvalue is the expectation of A^(2ℓ) in a unit vector and x↦x^(p/2) is convex. Summing and using positivity gives the trace upper even with fractional p≥2. On the good part multiply ||P1_E|| by ||A^ℓ||_(S_p). Therefore

    ||P A^ℓ||_(S_p) / Z_N^(1/p)
      ≤ exp(−c₁ m) + exp(−c₂ m ℓ/N).

The exponent ℓ/N in the bad-event term matters for a one-step blank. Using the original thermal probability with exponent one would be incorrect in this norm.

## Repetition over physical lengths, including the source normalization

At any chosen set of blank-segment starts replace A^ℓ_j by (1−P_j)A^ℓ_j, with arbitrary deterministic admissible vertex/subset marks. Compare the two complete ordered periodic traces by telescoping one replacement at a time. Every already-replaced blank factor has Schatten norm at most ||A^ℓ_j||_(S_p_j); the one difference costs the preceding bound, and the signed source factors use their even exponents. Schatten Hölder around the entire trace, using Σ 1/p_j=1, gives the exact denominator comparison

    |new trace−original trace| / Z_N
      ≤ (∏_source ||F_j||∞) Σ_deleted [e^(−c₁ m_j) + e^(−c₂ m_j ℓ_j/N)].

All Λ factors cancel with those of the original partition. Repeat cuts need not have independent fields; projectors need not commute across intervals. This is a direct same-period comparison of the genuine signed source pairing with its filtered quantum insertion. The filtered expression need not be a positive classical measure.

On a fixed aligned physical page N=O(a^−1), one can keep the source blocks at fixed physical widths with even period quotient, and make the blank corridor cuts as frequent as every lattice step. Choose m_j≥C (N/ℓ_j) log(1/a) with sufficiently large C for any prescribed power in the mesh error. Even at ℓ_j=1 this is O(a^−1 log(1/a)), below the O(a^−3) widely separated transverse marks available on a fixed positive three-dimensional cross-section. The at-most-O(a^−1) summation and the polynomial envelope of the actual normalized trace pair are paid before the volume limit, provided their two full source supports fit the selected qualified windows. No same-period thermal-to-vacuum approximation, changed clock, or uniform bound on coincident source variance was invoked.

## What it accomplishes

This removal is now justified across a whole fixed physical slab for dense prescribed mark sets, not just once or inside an a priori low absolute energy band. It does not make the remaining trace small: it compares it to a representation that excludes the soft partial-sector tests, and the full honest Gauss singlets can survive those tests. Increasing the number of filtered cuts on its own cannot bound the remaining typical neutral dynamics. No unmeasured joint-event conclusion, new Ward power, infrared moment or mass-gap result is implied.

Independent internal review verified the fractional blank exponent, the even signed exponent, period balance and source timing. [228 finite checks](2026-12-02-verify-all-energy-slab-deletion.mjs) cover Jensen and signed-cycle domination, not interacting decay.
