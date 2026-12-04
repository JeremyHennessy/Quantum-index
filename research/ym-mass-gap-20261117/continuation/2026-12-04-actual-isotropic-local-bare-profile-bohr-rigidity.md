# When a bare coupling derivative loses its relative Bohr cancellation

December 4, 2026 UTC • Track A D1 • base `a33be20c6eae186433377d91725eb074d1d4861c`. The [equal-coupling loop test](2026-12-04-actual-isotropic-loop-resolvent-relative-bohr-obstruction.md) showed that identical spatial and temporal couplings do not give a general local scalar probe the cancellation of the full bare derivative. Here we test the *actual marked Wilson transfer derivative* with finite spatially varying temporal and magnetic rates. At the strong lattice coupling endpoint, its first two orders separate. A nonconstant temporal profile survives at the stronger order; with constant temporal rate, a nonconstant magnetic profile still survives at the next order. This is a diagnostic for localizing the bare derivative and does not identify the complete normalized stress trace.

## 1. Actual equal-coupling marked strip and projection

Use the genuine [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) `T_b=M_b K_b M_b`, with the same spatial and temporal coupling b>0, `M_b=e^{bF/2}`, on a fixed nonaliasing finite cubic page as in the [combined profile rigidity theorem](2026-12-04-wilson-combined-bare-magnetic-electric-rigidity.md). Let `F_f=Σ_p f_p W_p` with real magnetic face profile f, and `K'_c` be the derivative of the product normalized temporal factors with real link rates c on this one strip. Then

    B_(f,c)=M_b K'_c M_b+(F_f T_b+T_b F_f)/2

is the exact first derivative of a strip under the specified spatially localized variation, including its two spatial half factors. All other strips retain their original weights. Differentiating the common normalizing scalars would add a multiple of T_b and affects no off-diagonal term. The mark is unscaled; multiplying it by b multiplies any squared weight by b².

Use the grade-q fundamental-only kinetic block P with q=12, r=I₂(b)/I₁(b)∼b/4. Its isolated cluster, multiplicative comparison and first slopes follow by the generalized pencil of the equal-coupling loop report, now with r^q instead of r⁶. The first splitting is G=PFP. For eigenvectors ψ_i in the cluster write `x_i=M_b ψ_i`, `l_i=λ_i/r^q`, and Q=1−P. Then `l_i=1+O(b)`, `Px_i` tends, in grouped projections, to G eigenspaces, and exactly

    Q x_i = l_i (K_b|Q/r^q−l_i)^(-1) Q (e^(−bF)−I)x_i.

The uniform Q-resolvent exists after scaling and spatial volume is held fixed. Unlike using an unweighted O(b) leakage bound alone, this identity controls the kinetic insertion between two leaked components.

## 2. Two weighted leakage factors and exact constant-rate subtraction

On a link of highest weight n, `k_n(b)=I_(n+1)(b)/I_1(b)`. Factoring the leading powers in the Bessel series gives uniformly in n

    b k'_n/k_n = n+O(b²).

For the numerator after factoring, the remaining series is `S_n=Σ_(k≥0)(b²/4)^k/[k!(n+2)_k]`. It is at least 1 and the termwise bound `b S'_n≤[b²/(2(n+2))] exp[b²/(4(n+2))]` gives the claim for both numerator and denominator. Thus (b K'_c) on a plateau of grade g and kinetic eigenvalue κ is bounded by C(g+1)κ, and its restriction to P is

    b K'_c|P = r^q (D_c+O(b²)),   D_c=Σ_(occupied links e) c_e.

All these operators are diagonal in the actual separate Peter–Weyl link labels. There is no P–Q cross term. Put z=κ/r^q on the complement. In the Q–Q matrix element of `b K'_c/r^q` between x_i and x_j, insert the exact leakage equation on **both** sides. The remaining factor is bounded by a constant times the supremum of

    (g+1)z / (|z−l_i| |z−l_j|).

For grades g<q this is bounded because there are only finitely many labels and z→∞. For g=q it is bounded by the nonfundamental relative kinetic separation. For g>q use the earlier character tail: z≤C_q (b/2)^(g−q), uniformly in the link list, and the denominator is bounded away from zero there. The two exterior residual factors each cost O(b). This proves a Q–Q contribution O(b²) in the normalized matrix element, not merely an operator bound on unweighted leakage.

If c is nonconstant, b times the bare strip divided by r^q tends in the cluster to D_c; the spatial term is O(b) on that scale. By the prior exact profile rigidity, [D_c,G]≠0. Some pair of distinct G slope blocks thus has a nonzero normalized limit. No magnetic profile with fixed b-independent coefficients can cancel it at that leading temporal order.

If c is constant, the exact eigenbasis identity `⟨x_i,K_b x_j⟩=λ_j δ_ij` follows directly from the pencil and the original inner product. In any off-diagonal matrix element one may therefore subtract `q c K_b/b` from K'_c. The residual kinetic P block is O(b r^q) by the uniform Bessel bound. The complement is also O(b r^q) by the same two weighted leakage factors, which apply to the subtracted term. Thus the magnetic block (P F_f P) is the limit on the r^q scale for distinct slope groups. The prior rigidity gives `[P F_f P,G]≠0` when f is nonconstant. If f is also constant, both tests vanish at their respective leading orders. For the combined **homogeneous isotropic derivative**, see the [separate positive-Bohr estimate](2026-12-03-actual-isotropic-strong-coupling-bohr-source.md); no statement about arbitrary higher-order cancellation follows from the leading tests alone.

## 3. Exact scale of the selected same-period contribution

The tested ordered pair of distinct limiting slopes has genuine positive frequency between positive constants times b/a. Choose the original period N with noncoincident strips and positive blank gaps summing to N−2. The cluster padding contributes order `r^(q(N−2))`; the strip marks and original partition normalization yield for the selected block:

| Fixed rates in the exact bare strip | Leading order of selected weighted pair |
|---|---|
| Nonconstant temporal profile c, any f | Θ(r^(qN)/b²) |
| Constant c, nonconstant magnetic profile f | Θ(r^(qN)) |

Here Θ refers only to a selected inter-slope contribution, not the whole shell over other grades. The original partition function tends to one as in the equal-coupling loop test. These are finite-regulator relative powers; both absolute weights vanish. In particular spatially localizing the homogeneous bare derivative cannot be justified by simply applying its homogeneous Bohr estimate pointwise to each component. This does not show that a correctly normalized combination with b-dependent weights, temporal contact terms, boundary flux terms, or the exact pinned scalar fails or succeeds. It does not touch the physical weak-coupling limit or the native inverse moment.

[Exact fixture](verify-actual-isotropic-local-bare-profile-bohr-rigidity.mjs) checks 3,608 rational weighted-leakage identities/inequalities and finite Bessel-series diagnostics. The infinite series bound, exact off-diagonal subtraction and original-period comparison are analytic. Independently verified internally, not peer reviewed. Do not repeat the small-b test with a nearby local mark: next identify the matched physical source and whether the requisite corrections contribute in the surviving ambient sector.
