# The native fresh noise can preserve all paired fundamental-cycle motions at once

2026-12-02 UTC. This handles **different actual predictable centers**, not the last-layer [same-center cap replacement](2026-12-02-matched-native-noise-loop-pair-and-nonlocal-coupling.md). It is an exact forward coupling in a prescribed rooted gauge through one genuine fresh stage. Conditional source weights measurable before that stage retain it exactly. It does not prove stability of successive nonlinear predictors.

## An actual paired coupling, not a modified noise law

Condition on both actual predicted configurations Q,Q' and the joint record used to choose them, including their frame and bond tags. Take any common spanning tree on the finite output graph, with the same root identification. Fix each center field to identity on its tree by its own root-to-vertex parallel transports. This is an allowed **predictable** output gauge as in the [actual forward gauge budget](2026-12-02-predictable-gauge-quotient-wilson-source-action.md); conditional on the fixed centers no output noise has been observed. Denote the resulting centers by q,q'. In these representatives draw the **same** independent actual central W_e in both arms, each at the original rate. Each arm by itself has precisely the native conditional law: moving it back to its raw center gauge only conjugates each independent W_e at its tail. No rate, normalization or one-arm tag distribution has been changed.

After adding the common noise in these gauges, all sampled tree links coincide. Let P_x(W) be their actual root-to-x transport. For a non-tree edge b=(x,y), the two noisy fundamental rooted loop words are

    H_b=P_x(W) W_b q_b P_y(W)⁻¹,
    H'_b=P_x(W) W_b q'_b P_y(W)⁻¹.

Hence, pointwise in the full noise,

    |H_b−H'_b|=|q_b−q'_b|,
    H_b (H'_b)⁻¹=(P_x(W) W_b) (q_b (q'_b)⁻¹) (P_x(W) W_b)⁻¹.

This is simultaneous for every fundamental cycle, including cycles sharing tree edges. It exactly preserves the relative conjugacy class per cycle, not the joint relative orientation of several cycles at the root. The deterministic q_b,q'_b themselves are the original rooted holonomies of the predicted fields. No quiet chart or small displacement is assumed. Multiplying the squared identity by any fixed integrable **earlier-history** source weight and averaging retains it exactly, including a true normalized positive bare source tilt or fixed signed bare source product. This is not a factorization under a tilt that also depends on the fresh W.

For a loop with several non-tree links, compact telescoping bounds the relative chord by the sum of their predicted chord differences over occurrences (including repeated edges). A geometry-dependent coherent term can therefore still build up. A tree covering all relevant edges must be used; dropping physically affected crossing edges is not allowed. No claim that an optimizing tree is a local gauge is made.

## Exact raw trace contrasts, with their unavoidable perimeter price

The root paths to x,y share a stem that cancels inside the scalar trace. Denote by ℓ the simple cycle length after removing this common stem, including b. By cyclicity the raw scalar **paired** difference has the law of Re(ZD), with D=q_b−q'_b and Z a product of the ℓ directed independent original central noises on that simple cycle. This follows by moving the common right factor cyclically before the common left factor after canceling the stem. The law of Z is central; W and W⁻¹ have the same original law. For one-link fundamental and adjoint means r,s respectively, the exact conditional moments are

    E[Re H_b−Re H'_b] = r^ℓ Re D,
    E[(Re H_b−Re H'_b)²]
        = |D|²/4 + s^ℓ[(Re D)²−|D|²/4].

Indeed the Haar-normalized class character gives E(Re Z)²=(1+3s^ℓ)/4, the three imaginary coordinate variances are each (1−s^ℓ)/4, and angular cross terms vanish. If rates vary across the cycle, use their products of r and s instead. At fixed physical perimeter on the actual clock, s^ℓ→0, so the raw paired variance costs only the squared physical predictor difference, with coefficient approaching 1/4. This is sharply different from independent matched-cap draws whose trace mismatch remains of order one even for equal predictors. The per-cycle conditional means still attenuate, and deattenuating the paired difference leaves a factor r^(-2ℓ) in its variance. No miracle for very small signed mean differences follows from the pathwise chord identity.

## Consequence and limit

This is a genuine one-stage physical transport for arbitrary nonflat differences of predicted fields: the fresh noise itself need not destroy the pairwise fundamental-cycle discrepancy, even on overlapping cycles. It leaves the changed predicted centers and conditional tag law at the next nonlinear stage unestimated. It cannot be used after conditioning on a single shared raw output in both arms, and it does not remove coherent accumulation in words with many non-tree chords, relative perimeter effects, or the logarithmically improved gapless/Maxwell/neutral controls. No central full arbitrary-depth nonlinear estimate, no stronger Ward moment, no mass gap. Independent mathematical check and [36384 finite compact checks](verify-native-common-noise-tree-cycles.mjs), not external or formal verification.
