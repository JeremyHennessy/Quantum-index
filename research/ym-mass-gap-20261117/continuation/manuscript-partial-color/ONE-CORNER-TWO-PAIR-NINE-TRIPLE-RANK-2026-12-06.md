# One corner added to the two-pair triple-cut rank

December 6, 2026 UTC · Track B · base 253e366d64332adbc1ac887709ce3e1f8cb88203.

The [two-pair eight-triple theorem](EXACT-TWO-PAIR-EIGHT-TRIPLE-JET-BOOTSTRAP-2026-12-06.md) left open the two triple nodes common to both pair planes. One corner can be added at the growing quarter cutoff: use its own anchor to improve jet orders while holding the initial estimates fixed at the other, contaminated anchor. With both corners present, we obtain a bound on the possible defect and an exact n=16 case, not a general rank equality.

## Statement

In the equal-label invariant space for six SU(2) highest-weight n carriers, keep pair cuts 01 and 45 with inclusive cutoff K₂<n. Set q=floor(K₂/2). Let k be the largest nonnegative integer at most K₃<n of parity n; the parity-empty case has zero triple ranges. Put A=n−q, b=(n−k)/2 and m₀=min(floor(b/2),A−b). For nonempty triple parity assume
\[
b\ge k+2,\quad A-b\ge k+1,\quad b+m_0\ge 2k+2,\quad K_2+k<n.
\]
Of the ten unordered triple cuts, either common corner p=012 or p′=013 may be omitted. The remaining nine triple ranges sum directly and their sum is disjoint from the sum of the two pair ranges. Their combined removal rank is
\[
2R_2-J_2+9R_3,\qquad R_2=(n+1)(q+1)^2-\tfrac12 q(q+1)(q+2),\quad
J_2=(q+1)^2+\tfrac13 q(q+1)(2q+1),\quad R_3=\binom{k+3}{3}.
\]
All stated conditions hold at K₂=K₃=floor(n/4) for n≥32: in this range k≥q, so A−b≥b, m₀=floor(b/2), and the integer b+m₀−2k is at least n/16−1/2≥3/2. The additional hypotheses follow from b≥3n/8 and k≤n/4. They also hold at all n=16,…,31 except 16 and 24 by the parity check. The n=16 lower certificate below supplies that case. At n=24 the existing [complete-family certificate](COMPLETE-N24-CUT-RANK-CERTIFICATE-2026-12-04.md) gives the same nine-triple result conditional on that certificate: modulo pair-only relations, the only mixed relation is a single nonzero alternating line. Its nonzero triple projection has all ten slots nonzero, since S₆ acts transitively and equivariantly on them. Omitting even one slot therefore excludes it. No new full-family n=24 rank proof is claimed here.

## Asymmetric two-anchor proof

Include p and omit p′ without loss of generality by swapping carriers 2 and 3. In the [common Segre presentation](COMMON-QUADRATIC-NODE-PRESENTATION-2026-12-03.md), write an alleged relation as a two-pair sum plus Q_p^b g_p and the eight terms Q_s^b g_s. The coefficients g_s are homogeneous degree k on the projective 3-space projected from s. At both anchors the pair sum has order at least A. At p the owning term Q_p^b g_p has order at least 2b and is invisible at every grade b+ℓ with ℓ<b. At p′ the additional term is the ninth grid point. Ordinary Hermite independence for a full 3×3 grid at all ℓ<m₀ gives vanishing order at least m₀ for each of the eight g_s at the projections of **both** anchors. This uses the same initial-order comparison as the eight-triple result, not a claim that triple complements are distinct cuts.

At p keep improving a common order m≥m₀ for the eight g_s; hold the already proved order m₀ at p′ fixed. For a rim s on one shared pair plane, the projected anchors are distinct points on the line L obtained by projecting that plane away from s. In transverse degree j to L, a degree-(k−j) binary coefficient would need vanishing orders at least (m−j)_+ and (m₀−j)_+ on that line. If j<m+m₀−k their sum exceeds k−j, since m,m₀≤k whenever a bootstrap step is needed. Therefore g_s belongs to I(L)^d, d=max(0,m+m₀−k), and by exact pullback this is a d-th power of its distinguished ruling divisor at p. This is the same exact local plane-coordinate identification as for eight nodes, not a claim about approximate tangents.

At p the nine-grid missing corner is now the absent p′ node; the owning p term remains invisible below 2b. The distinguished row and column have shorter dual binary jets, as in the eight-triple theorem. At every ℓ below
\[
m_{\rm next}=\min(A-b,b,\lfloor(b+d)/2\rfloor)
\]
they are independent, with dual lengths ℓ+1, ℓ+1, max(0,ℓ−d+1). The least visible order therefore rises to m_next. Initially m₀≥(k+1)/2, and for m≤k the uncapped update is at least m+1 because b+m₀≥2k+2. Both caps are at least k+1. All eight coefficients vanish after finitely many iterations. On the remaining corner range, each pair 01 and 45 lies within a side of the triple split. A triple output weight at most k requires the internal pair highest weight at least n−k by Clebsch–Gordan; it is outside either cutoff K₂. Thus the owning range is orthogonal to both pair ranges and cannot finish a mixed relation. The pair intersection J₂ is retained.

## Including both corners: bounded relation dimension

Work in the direct external sum of the *pair sum as a single space* and the ten triple ranges. This removes the already counted internal pair relation. The kernel of its sum map injects into the coordinate for either corner, since a kernel vector with either corner absent is zero by the nine-triple result. Moreover at the opposite anchor the corresponding degree-k coefficient has ordinary order at least m₀: all nine nonowner grid positions remain independent in initial degrees below m₀, while the owner's term is deferred and the pair sum starts at A. Ordinary vanishing to order m₀ at a point of projective 3-space imposes \(\binom{\min(m_0,k+1)+2}{3}\) independent linear conditions on a degree-k polynomial. This is the count of all three-variable monomials of total degree less than min(m₀,k+1) in the affine chart. Hence the all-ten mixed rank lies between
\[
2R_2-J_2+9R_3+\binom{\min(m_0,k+1)+2}{3}
\quad\text{and}\quad
2R_2-J_2+10R_3.
\]
This is an explicit gap on the two-pair family, not on the full 25 cuts. No iteration at a clean anchor is available when both corners are present. At quarter scaling the survivor fraction for this selected family is bounded asymptotically below by 685/768 and above by 10997/12288; no limit or improvement to the stronger full-family bounds is asserted.

## Verification and attribution

Separate internal referee checked the asymmetric line jets, arithmetic threshold, invisibility of the owning term and the Clebsch–Gordan separation. The [modular and recurrence fixture](verify-one-corner-two-pair-nine-triple-rank.mjs) checks 24,169 eligible asymmetric cutoff cases with 9,773 strict update steps, including every quarter-cutoff n=32,…,2048. At n=16, K₂=K₃=4, 1,442 exact bracket witnesses attain rank 578 after adding the first corner and 613 after adding the second, modulo 65519. The dimension-sum upper bound is exactly 613, certifying 1,852 survivors at this n for these twelve cuts; a finite lower minor is not extrapolated.

The local invariant model and node/ruling geometry remain classical as cited in the eight-triple proof; the specialized quantitative asymmetric argument is an internally verified extension, not a resolved priority claim. No physical energy or mass-gap inference, external review, public release, or readiness upgrade. The frozen manuscript remains unchanged.
