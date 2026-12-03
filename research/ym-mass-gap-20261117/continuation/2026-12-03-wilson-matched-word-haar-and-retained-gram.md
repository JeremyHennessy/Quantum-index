# Matched Wilson words: the common Haar signal cancels, but the relative Gram remains

December 3, 2026 UTC. Track A / C. This joins [the genuine one-layer conditional integration](2026-12-03-uniform-wilson-polynomial-multihit-block.md) to [the actual paired detour bound and identical singlet](2026-12-03-wilson-singlet-triplet-detour-damping.md). The original homogeneous isotropic compact SU(2) action and period are unchanged. Ordinarily Wilson multihit and central-character convolution are classical; see [Stephenson's multihit example](https://arxiv.org/pdf/hep-lat/9902002#page=6). We do not claim a new general Haar smoothing method or ambient decay theorem.

## Conditional Haar density of a common transport

Take an open ordered word C; every selected link in it appears once. Select n such links with no pair sharing an original plaquette and condition on the complete exterior, including the other links of C. The actual selected link conditionals are independent, with unit-direction staple U_i=q_i X_i, where q_i is fixed by the exterior and X_i has central normalized density f_(beta s_i) (s_i∈[0,6]). If s_i=0 the direction is immaterial and X_i is Haar. Inverses replace X_i by X_i^-1 and reverse the fixed direction in the same factor, retaining its law by inversion symmetry. Moving retained unit factors to one end of C conjugates the independent increments by fixed quaternion products; conjugation leaves the central laws unchanged. Consequently C has a fixed translate of a central convolution as conditional law, for arbitrary surrounding fields.

For the character indexed by highest weight k let κ_k(b) be its normalized convolution eigenvalue. The same Wilson Bessel ratio estimate as in the [charged period-tail argument](2026-12-03-wilson-interface-charged-period-tail-and-spectator-cancellation.md) gives κ_k(b)≤r^k for b≤6 beta, with r=(1+3/(12 beta))^-1 when beta>0. The k=0 coefficient is one. Since |χ_k|≤k+1, the conditional translated density of C relative to probability Haar differs from one pointwise by at most
```
epsilon_n = sum_(k≥1) (k+1)² r^(nk)
          = (1+r^n)/(1−r^n)³ − 1.
```
For logarithmic beta and n proportional to 1/a this is O(exp[−c/(a beta)]); the bound is uniform in actual retained links and includes arbitrary rough/zero staples. For disjoint common blocks whose selected links belong to the same plaquette-independent layer, their conditional transports are independent and the respective density comparisons multiply (lower factors used only when epsilon_i<1). This does not authorize independent draws of copies of the *same* transport C.

## Every same-word Haar expectation cancels against a centered separated source

For one closed raw trace L=Re(V C), with V retained, Haar averaging over C gives exactly the same scalar law for every V. For any fixed real test φ(L) integrable against the Haar trace law, write mu_φ=E_Haar φ(Re U) and A_φ=E_Haar|φ(Re U)|. Then on the actual exterior
```
|E[φ(L)|exterior]−mu_φ| ≤ epsilon_n A_φ .
```
For any nonnegative φ (including a rare event indicator) this is relative to its Haar mean, not just an absolute uniform-test error. For real centered F on the opposite open reflection half, require C, V and all affected staple dependencies wholly inside the original test half. The constant mu_φ cancels exactly against F. Reflection-positive Cauchy–Schwarz on the unchanged law gives |E[F φ(L)]|≤epsilon_n A_φ sqrt(E[F theta F]). No coincident variance is used. For φ(x)=x² the self-pair has Haar expectation 1/4, recovering the earlier neutral singlet and showing precisely why it does not contribute to **this** connected remote square pairing. Same-word covariance as a variance is not the same quantity; a long loop can still have variance near 1/4.

## A mismatched relative transport is not such a constant

Let several loop traces be L_j=Re(V_j C), with V_j the retained return paths, sharing the same C. For any measurable test H of their joint traces the exact comparison is to the integral H((Re(V_j U))_j) over ONE Haar U, with error epsilon_n times the corresponding integral of |H|. In quaternion coordinates this benchmark is a joint projection of the isotropic Haar S³ vector, determined by the gauge-invariant Gram matrix
```
G_ij=Re(V_i V_j^-1),   rank(G)≤4.
```
Any two lists of axes with the same Gram differ by an orthogonal transformation on their span, extendible in R⁴, and Haar on S³ is invariant. For the mixed product L_1 L_2 the benchmark is exactly Re(V_1 V_2^-1)/4 by the isotropic second moment. This is an actual exterior relative loop, not an unweighted scalar background, and it may still correlate with the complete signed mark. In particular one cannot get the same-loop cancellation by independently Haar-averaging copies. The long common path can be eliminated with relative control, but the benchmark itself remains. Reflection gives the same error with the L² norm of the exterior-dependent Haar absolute integral, when all dependencies have requisite clearance.

This covers raw words with once-hit selected links, not arbitrary functions of the elementary gauge fields or the complete stress packet. Perimeter renormalization or cancellation in a prescribed native source requires a separate demonstration of its expansion and budget. The conditional reduction supplies no suppression of coherent exterior relative transports. It does not imply a mass gap and does not exclude Maxwell-type coherence.

A separate internal referee checked the conditional measure, Fourier density bound, connected subtraction, common-transport Gram and independent-block scope. [Fixtures](verify-wilson-matched-word-haar.mjs) verify 64 exact finite-group mixed Haar integrals and 84 exact noncommuting central-convolution identities; they do not simulate the full Wilson law or certify the continuum. The next decisive test is a source-specific bound on a retained Gram/relative-loop term, not a better estimate of the constant same-word contribution.
