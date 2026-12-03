# The actual compact predictor-shift budget enters positive source transport quadratically

2026-12-02 UTC. Companion to the [arbitrary-depth heat floor](2026-12-02-native-heat-floor-relative-arbitrary-depth.md). The new comparison controls adaptively shifted actual SU(2) noise means through the complete nonlinear composition **if** their predictable physical cost is paid. It replaces maximum source amplitude by its logarithm in this bounded-budget comparison. It does not establish the budget for two independently evolving physical Wilson predictors.

## Exact conditional likelihood on common histories

Start with the same actual bare Wilson input, all native unmodified transition and tag laws, and record common history coordinates. At a chosen link step and a given history, let q be the actual original predicted unit quaternion, q' another predictable unit quaternion in the same coordinate frame, and λ the actual unchanged native shooting-band noise parameter. The alternative uses q' at this step but retains all other kernels as functions of the **same** history coordinates. For instance one may expose supplemental independent tag uniforms before forming the centers. This is not a statement about two histories for which the tag likelihoods themselves differ without accounting for their density change. Simultaneous conditionally independent link draws can be exposed in any order after forming their joint set of predictions.

Under P the actual draw v has Haar density e^(λ v·q)/Z(λ). Relative to this draw the alternative Q has ratio L=e^(λ v·(q'−q)). Write d=|q−q'| and Z(x)=∫ exp(x Re w)dH(w). Haar invariance and the unit constraints give for real u

    E_P[L^u | past] = Z(λ |q+u(q'−q)|)/Z(λ),
    |q+u(q'−q)|² = 1+u(u−1)d².

The derivative of log Z(x) is an expectation of Re w≤1. For u≤0 or u≥1, integrate this derivative and use sqrt(1+x)−1≤x/2. This bounds the log moment by u(u−1)λd²/2, exactly quadratic in the **chord displacement**, regardless of the angle and without a chart expansion. The single-step KL in either orientation is exactly λ d² r_λ/2, where r_λ=(log Z)'(λ); this follows by rotating the true angular mean to r_λ q or r_λ q'.

For the canonical joint seed/history record let R be the total likelihood ratio and K=Σ λd², summed on the actually encountered common-history coordinates. The product R^u exp(−u(u−1)K/2) is a nonnegative supermartingale, by conditional iteration. If K≤k deterministically, this gives

    E_P R^u ≤ exp(u(u−1)k/2),          u≤0 or u≥1.

A predictable cutoff can enforce the budget by rejecting a would-be overshooting edit **before** its noise draw and leaving all subsequently selected centers unchanged. No bound for the resulting discarded paths of the unstopped alternative follows from the supermartingale alone. No accumulation by number of layers beyond the actual additive budget occurs. One may push forward to any nonlinear downstream observable with the same path likelihood and unchanged physical maps.

## A logarithmic source cost

For a fixed nonnegative physical source H on the common record, let w=H/E_P H, where 0<E_P H<∞, and suppose w≤B with B≥1. For p≥1, Hölder and the moment bound give E_P[wR]≤exp(log B/p+(p−1)k/2) and E_P[w/R]≤exp(log B/p+(p+1)k/2). At p=1 the Hölder endpoint is the allowed L∞ bound. Since the w-weighted law is a probability, Jensen for the reciprocal gives

    |log(E_Q H / E_P H)| ≤ log B/p+(p+1)k/2.

There is also weighted absolute likelihood control of the same square-root order, not a weaker fourth root. Set J=1+log B, a*=sqrt(kJ), and assume 0<a*≤1/2. For real v≥1 and p≥1, applying the moment bound at ±vp first, and Hölder at p next, yields

    E_P[w exp(v|log R|)] ≤ 2 exp(log B/p + k(v²p+v)/2).

Choose p=J and v=1/a*. The right side is at most 2e². Since |e^x−1|≤|x|e^|x|≤2 exp(v|x|)/(ev) for v≥2, it follows that E_P[w|R−1|]≤4e sqrt(kJ). The case k=0 is exact equality. This pays change under the actual same positive normalized source, not only unweighted TV. Signed quantities can use H=|S| to bound |E_Q S−E_P S| against E_P|S|. Dividing by |E_P S| still needs a genuine noncancellation estimate.

## Physical interpretation and limitations

The unit-noise cost to sum is λ times **squared** movement of predictable centers, not the sum of pointwise log oscillations λd or the sum of how many coordinates changed. On a fixed bounded physical halo with O(a_i⁻⁴) links at level i, if actual center moves obeyed d≤C a_i^(2+ρ), uniformly in the counted physical gauge, the verified clock with λ_i=O(log(1/a_i)) and a_(i+1)≤a_i/3 would give k≤C a_j^(2ρ)log(1/a_j) for edits starting at a sufficiently deep stage j. This is a **sufficient budget benchmark**, not a proof of that motion for the real paired full nonlinear predictor. A fixed physically normalized output source with polynomial output-scale envelope can afford such a small budget. A source envelope measured at the moving terminal mesh a_N may have diverging log B even at fixed start cutoff, and must be treated separately. Neither the actual branch movement bound on typical nonflat fields nor the source-weighted budget of stopped paths has been shown.

This reduction holds for any predictable centers, even on different chart branches, provided the rest of the conditional kernels on common records are retained. Rare positive source amplification is explicitly paid through 1+log B; all-sign cancellation, perimeter-washed observables, and the amplitudes of coherent noncommuting curvature are not obtained. The conditional shift calculation has commuting/Maxwell analogues and cannot establish the disappearance of neutral or hidden soft channels or rule out logarithmically improved gapless spectra. No new trace inverse moment or mass-gap claim. Independent internal check and [560 arithmetic tests](verify-source-weighted-predictable-wilson-shifts.mjs); the discrete adaptive likelihood fixtures are controls, not simulated Wilson dynamics.
