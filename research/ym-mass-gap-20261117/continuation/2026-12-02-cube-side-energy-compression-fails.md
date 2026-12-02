# Individual side energies fail to retain the weak compact cube's neutral response

2026-12-02 UTC. A diagnostic for compressing the continuous part of a separator after the [native raw quotient-shell result](2026-12-02-native-quotient-shell-decouples-raw-exterior.md). This is an actual six-face open SU(2) Wilson cube, not a macroscopic physically separated shell, nor an infrared estimate.

Use the [exact cube face chart](2026-12-02-wilson-cube-neutral-sheet.md): W is the oriented bottom, V₁,...,V₄ the sides, independent Haar coordinates in the reference, and the remaining face has real trace Re(WP) with P=V₄...V₁. At common coupling β, condition on these four side coordinates. The conditional W tilt is exp(β Re[W(1+P)]). Its exact conditional mean is

    E[Re W | V] = (|1+P|/2) r₁(β|1+P|),

where r₁ is the normalized radial SU(2) mean and the formula is read as zero if 1+P=0. The scalar projection of the tilt direction is (1+Re P)/|1+P|=|1+P|/2. The observable depends jointly on the transported directions of the sides, not individually on their conjugacy classes.

Set x_i=√β log V_i with the principal imaginary quaternion log. On any fixed compact set of these x, log P=β^(-1/2)Σx_i+O(β^(-1)). Since |1+P|=2 cos(|log P|/2), the compact Haar radial Laplace limit κ(1−r₁(κ))→3/2 gives the uniform limit

    H_β(V) := β E[1−Re W | V]
               → 3/4 + |Σ_i x_i|²/8.

Let R denote the four individual scaled side radii |x_i|. These are equivalent to the four measured scalar energies β(1−Re V_i). At radii in [1,2]^4 the conditional angular law has density bounded below uniformly relative to four independent uniform sphere directions. To see it, integrate out W: at fixed side radii the only angular factor is Z(β|1+P|); the radial side terms do not depend on directions. Here |1+P| differs from 2 by O(β^(-1)) uniformly over all angles, while |(log Z)'|≤1, so the density and its normalizer are comparable to Z(2β). On one fixed open angular event all four directions are near the same axis and the sum has norm at least 4−o(1) as the fixed cone aperture shrinks. On another put two near that axis and two near its opposite; then its norm is at most 2+o(1), uniformly over the same radii. The cone apertures can be fixed to separate these values, and both sets have probability uniformly bounded below given these radii. The actual six-face weak-coupling Laplace limit in the linked cube calculation gives positive limiting probability to radii in [1,2]^4. Thus

    liminf_(β→∞) E Var(H_β(V) | R) > 0.

Equivalently every predictor using the four scalar side energies leaves a nonvanishing ordinary L² error in this normalized local response, even though all four sides have microscopic small angles on the events used. This information is continuous: the sides are in their positive lift near the identity and |Σx_i|² is invariant under their common root conjugation. It does not require that the directions fail to commute. These face-chart conditional coordinates are not asserted to constitute the actual macroscopic shell outside the observed source, nor to provide a null test for every possible compression. This bounded-cell calculation explains why a per-face energy registry alone is not a defensible surrogate for the remaining continuous orientation data. No stress inverse moment, large-volume limit, novelty or gap claim.

Internal independent proof check and [four compact radial fixtures](2026-12-02-cube-side-orientation-fixture.mjs) confirm the conditional formula and the aligned versus cancelling limits 11/4 and 3/4.
