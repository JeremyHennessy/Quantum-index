# Physical-guard bound for actual rare Wilson wire tags in the full native Bohr window

December 9 UTC · Track A C/D1 · original periodic compact regulator. The [three-step signed representation](2026-12-09-wilson-three-step-wire-insertions.md) divided by potentially tiny path coefficients. Instead lift the exact physically normalized signed source into the **isometric endpoint wire frame**, without solving for any individual path weight. This gives a quantitative bound for eliminating a genuinely rare set of wire tags on either side of the physical hard-frequency source matrix. For high temporal wire-count tails the cost is explicit in the actual interacting Wilson law. It does not pay the common, retained neutral sector or the continuum stress moment.

## 1. True wire probability and heat-normalized endpoint lift

Use the compact physical A=exp(−aH) normalized at the original positive support, N original periodic steps, Z=Tr(A^N), and the [actual single-seam frame](2026-12-09-positive-ambient-wilson-wires.md), A=sum B_i with B_i=|v_i><v_i| and v_i=sqrt(b_i) F_i carrying all original weights. Let V:dense tag coordinates→physical space have columns v_i; it extends boundedly with VV*=A. Polar factorization gives an isometry W:physical→tag Hilbert space with V*=W A^(1/2); this definition needs no unbounded inverse on an input vector. For any set E of tags let R_E be the diagonal orthogonal projection on its tag coordinates, and Q_E=W*R_E W (a positive contraction, not generally a projection). Then A_E=sum_(i∈E) B_i=A^(1/2)Q_E A^(1/2) and the **actual one-seam probability** is

    π(E) = Tr(A_E A^(N−1))/Z = Tr(Q_E A^N)/Z.

This is the original single-seam law, not a uniformly sampled connector or a probability for arbitrary signed multi-step words. For 0<α≤N/4 put s=N/α. The compressed heat charge is

    ||R_E W A^α||_s^s ≤ Z π(E).                              (1)

To prove it, the Schatten power is the trace of (Q_E^(1/2) A^(2α) Q_E^(1/2))^(s/2), by equality of the nonzero squared singular spectra. For a unit eigenvector u of the positive compact interior, set y=Q_E^(1/2)u; ||y||≤1. The spectral measure of A^(2α) in y, completed to a probability by adding weight at zero, gives by convexity λ^(s/2)≤<y,A^N y>. Sum over positive eigenvectors and use the total trace. This also proves (1) in infinite dimension at the finite regulator; no rank bound or inverse eigenvalue estimate is needed.

## 2. The full physical band, not an auxiliary wire frequency

Use the exact [native signed packet and its original clock](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md#1-native-source-and-original-clock), P=P*, h steps, and a positive integer blank guard g on each side, small enough that the physical supports of adjacent stripped marks remain disjoint. Set b=h−2g and P=A^g M A^g. Here M is the literal inner b-step signed insertion (still with any needed small blank clearance), not a normalized replacement observable. Take even N>4h and any positive Bohr band I=(u,v], no restriction on vL. As in the [original hard-band calculation](2026-12-09-native-hard-bohr-lower-cut.md), let the mask ℜ_I select E_j−E_i∈I in the **physical** energy basis, with the lower energy on the left. The original positive weight is exactly

    S_I = Z^(−1/2) ℜ_I(A^(N/2−h) P),    W(I)=||S_I||₂².

Set Y_I=W S_I W*. Its squared HS norm is exactly W(I); this **does not assign frequencies to individual tag indices**, nor commute a tag cut through the physical mask. For any E, removing its rows and columns costs at most ||R_E Y_I||₂² + ||Y_I R_E||₂² by orthogonality of the four endpoint rectangles. The retained rectangle, not a lower-cut or low-energy surrogate, contains the remaining signal.

For any self-adjoint packet X of d true steps define original-clock charges

    C₂(X,d)=Z^(−1) Tr(A^(N−2d) X²),
    C₄(X,d)=Z^(−1) Tr(A^(N/2−2d) X² A^(N/2−2d) X²).

These are precisely two adjacent separated marks and two pairs of adjacent separated marks, in this same original Wilson period. Positivity of the Schatten forms, not pointwise positivity of X or altered data, gives nonnegative charges. N even makes both effective blank clocks integer; intermediate fractional operator powers are harmless. Only use them when the packet stencil fits between adjacent marks. The familiar [Schatten 4 hard-band bound](2026-12-09-native-hard-bohr-lower-cut.md#2-dimension-free-band-selection-and-excluded-lower-endpoint) has norm 2√2, while the HS mask is contractive.

**Lower-energy tag:** factor left A^(N/4), apply (1) with α=N/4, and use the four-source bound for the other factor Z^(−1/4) ℜ_I(A^(N/4−h)P). This yields

    ||R_E Y_I||₂² ≤ 8 π(E)^(1/2) C₄(P,h)^(1/2).               (2)

**Higher-energy tag:** extract the *entire existing right blank guard* A^g after the physical mask. Put 1/t=1/2−g/N and λ=4g/N. After extracting Z^(−g/N) A^g there remains the S_t operator Z^(−1/t) ℜ_I(A^(N/t−b) M) exactly, since N/t−b=N/2−h+g. Interpolate in the strip with exponent 1/t(z)=(1−z)/2+z/4 between the two physical original-clock charges C₂(M,b), C₄(M,b); imaginary heat factors on the left commute through the mask and do not change the ideal norms. This is the same classical Schatten/three-lines argument as in the [both-endpoint comparison](2026-12-09-native-bohr-both-endpoints.md), with a longer *actual* guard at the right and a genuine wire effect at its end. Apply (1) with α=g to the adjoint of the excluded higher tag factor. The result is

    ||Y_I R_E||₂² ≤ 8^λ π(E)^(2g/N) C₂(M,b)^(1−λ) C₄(M,b)^(λ/2).    (3)

Both estimates keep the original period and positive orientation. They include all common thermal energies, require no small full heat trace or vacuum fraction, and have no exp(L v) penalty. The different powers of π(E) matter. In physical units the higher exponent is 2(g a)/L, so at fixed physical L it does **not** collapse like a one-mesh-step allocation as a→0. It still weakens as L→∞; no contrary claim is made. One unmarked source-probability power at both endpoints is not justified.

## 3. An explicit actual rare set: high Taylor wire counts

For a finite collection F of distinct temporal plaquettes on the one expanded seam, let n_F be the sum of their Taylor wire multiplicities. The [exact original-law marked identity](2026-12-09-positive-ambient-wilson-wires.md#2-integrating-the-exact-exterior-and-the-antipodal-second-mark) for their nonnegative bare prices Q_j=β(1−Re P_j) gives for z≥1,

    E_π z^(n_F) = exp(β|F|(z−1)) E_Wilson exp(−(z−1) sum_(j∈F) Q_j)
                ≤ exp(β|F|(z−1)).

This uses the real original law and the positivity of actual plaquette prices; neither independent counts nor a Poisson process was assumed. For κ>1 choose z=κ. The true event E={n_F≥κ β|F|} has

    π(E) ≤ exp(−β |F| (κ log κ−κ+1)).

A union of chosen individual high-count tails obeys the corresponding union bound. Hence (2)–(3) explicitly pay these tail tags in the **full signed native** hard band, at finite coupling and period, in terms of original separated source charges. This establishes a concrete exclusion, not the shrinkage of the common tag rectangle. A Taylor count is not a spin, energy level, or mass. At fixed physical period and refinement the two-/four-mark charges still require the existing separated-test premise for precisely these packets (or a fresh proof); one cannot use a uniform coincident norm. Increasing volume/period, fixed frequency versus soft limit, and center-sector mean covariance remain distinct questions. No claim that rare tails alone produce physical decay, a stress moment, or the mass gap.

The [exact-clock numerical fixture](verify-native-wire-tag-guard-charge.mjs) checks 2,880 physical-orientation lift cases, 20,160 cut comparisons, 960 elementary compressed Gibbs inequalities, 160 integer-clock identities, and 375 nonnegative-mark Chernoff controls. Floating comparisons use explicit tolerance and do not substitute for the operator proof. The right-side two-state counterexample in the earlier work is consistent with a physical-duration exponent 2ga/L, not with replacing it by 1/2. Maxwell, log-soft spectra and hidden neutral channels all remain allowed by a bound on rare tags. Next bound the source in the **retained typical rectangle**, including class means, rather than adding another filter or improving extreme-tail constants. No independent referee, manuscript/readiness change, Phase 15, application change or mass-gap claim.
