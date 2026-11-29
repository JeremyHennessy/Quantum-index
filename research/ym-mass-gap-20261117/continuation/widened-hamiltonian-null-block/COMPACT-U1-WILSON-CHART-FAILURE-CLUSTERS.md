# Spatial clusters of failures of the actual compact U(1) chart comparison

The [local cutoff result](COMPACT-U1-WILSON-LOCAL-CUTOFF-DEPTH.md) can hold at most prescribed anchors together even when one cannot require it everywhere. Here the failures of an explicit sufficient condition have joint tails, and connected components of those failures are small in coarse lattice units. This concerns the actual cosine Wilson law and the actual cutoff map on the certified patches, not an iterated law assumed to be Wilson.

Let the periodic side L be dyadic, b=2^k with 4b≤L. Put an aligned fine box [by,by+(4b−1)1] at every periodic coarse anchor y∈(Z/(L/b))^4. This notation includes boxes crossing a periodic seam: lift that individual box for the deterministic construction. Every box is aligned with the one globally chosen dyadic blocking grid. A certified box identifies actual blocked plaquette principal angles with the smeared initial principal-angle tests throughout the retained nested boxes, as in the local result. In particular it certifies all six coordinate plaquettes at level k whose lower corner is its anchor, with either orientation. It says nothing about the complement except the frequency bound below.

## Joint test of the failure set

Set u₀=1/24. Take a=c₀ b^(−2/3) with 0<c₀<π/3 and c₀³/6≤u₀/2. Certify the box when:
* all its fine plaquette angles have magnitude at most a;
* all its nested linear tests applied to the initial sine angles have magnitude at most u₀/2.

The deterministic proof of the local result now applies with these thresholds: b² a³/6≤u₀/2, the fine real lift exists by exact Bianchi cancellation, and every retained link satisfies χ=1. Call the complement a marked anchor, conservatively; an actual cutoff could still be inactive at a marked anchor. Each marked anchor has at least one fine angle witness or one sine witness, with at most C b⁴ choices for either kind.

For a specified family of s anchors with disjoint fine tested regions, fix one witness at each anchor. Suppose n_A are fine angles and n_S=s−n_A are sine tests. By [joint angle domination](COMPACT-U1-WILSON-JOINT-ANGLE-TAIL.md) and [the sine bound for disjoint supports](COMPACT-U1-WILSON-SMEARED-SINE-TAIL.md), their respective intersections are bounded by
```
P(A) ≤ (C_A exp(−βa²/π²))^n_A,
P(S) ≤ (2 exp(−βu₀²/8))^n_S.
```
Use P(A∩S)≤sqrt(P(A)P(S)), not independence. Summing over all witness choices gives, for β≥1,
```
P(all s disjoint anchors marked) ≤ Q^s,   Q=C₁ b⁴ exp(−c₁ β/b^(4/3)).
```
Here c₁>0 can be taken no larger than min(c₀²/(2π²),u₀²/16). If one class of witnesses is empty, use probability one for its intersection. Any two coarse anchors at periodic ℓ∞ distance greater than four have disjoint fine boxes. Among r distinct coarse anchors a greedy selection therefore keeps at least ceil(r/9⁴) with pairwise disjoint fine regions. When Q≤1 this proves a bound Q^ceil(r/9⁴) for all r being marked. The expected marked fraction is at most Q by the one-anchor case.

## Connected marked clusters

Count ℓ∞-connected sets of r coarse anchors by a rooted doubled spanning-tree walk, at most (L/b)^4·6400^r choices. A connected cluster of size at least r contains one such r-set, so the probability of any such cluster is at most
```
(L/b)^4 · [6400 Q^(1/9⁴)]^r.
```
At β≥B log L with fixed B>0, fix 0<θ<1 and suppose b≤(log L)^(3θ/4). Then Q≤exp(−c₂(log L)^(1−θ)) for sufficiently large L, and the above bound tends to zero with r=ceil(C₂(log L)^θ) for a sufficiently large constant C₂. A near-endpoint version picks b≤c (log L/log log L)^(3/4), where c>0 is small enough depending on B and any prescribed A>0; then Q≤(log L)^−A and one may take r=ceil(C₃ log L/log log L). These statements require no simultaneous good-chart event on the full fine torus.

The bound is only at a growing **polylogarithmic** block length, not at fixed physical scale with β comparable to log L. It neither controls the effect of interactions with these marked clusters beyond the tested depth nor establishes an SU(2) or continuum result. The quantitative advance is a joint, spatial error description for the actual Abelian map on the complement, using one periodic input law throughout.
