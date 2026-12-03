# Joint tails for propagated defect masks through a growing number of scales

Application of Bhattacharjee, Bhattacharya, Lockwood and Romanov, [One Cube Estimate Implies the Yang–Mills Mass Gap, v7, Theorem 383 and Theorem 388](https://hexagonmath.org/pdf/2610.00341v7#page=214). The random configurations are pushforwards of **one original periodic SU(2) Wilson sample** under their cutoff average. No assumption that the pushed-forward laws are themselves Wilson is used. These are tails for the *propagated masks* (defined below), not for a new arbitrary choice of blocking map.

## Statement

On the fine torus of side L=2^m in lattice units let β≥B log L, B>0 fixed. Fix 0<θ<1 and let k=floor(θ log_16(log L)), for sufficiently large L. For the j-th blocked lattice (0≤j≤k), call a closed unit coarse cube masked if it contains a plaquette of the propagated bad-plaquette set B_j of Theorem 388. Then simultaneously at all those levels, with probability tending to one, every ℓ∞-connected component of masked cubes contains at most C(B,θ)(log L)^θ cubes. The expected masked fraction at every such level is bounded by exp(−c(B,θ)(log L)^(1−θ)) for sufficiently large L. On the complement of the masks the cited deterministic small-field conclusions hold with the prescribed thresholds. Below, all logarithms other than log_16 are natural.

## Pullback, finite overlap and chessboard

Set the initial logarithmic curvature tolerance η0=c0 4^(−k) with c0=10^(−5), and let ρ=η0/2. Theorem 388's required 4^k η0 ≤ 10^(−4)ρ_G holds with ρ_G=1 for SU(2). For an SU(2) angle φ, the Hilbert–Schmidt chordal distance is 2√2 sin(φ/2) and the logarithm has Hilbert–Schmidt norm √2 φ when φ<π. For chordal distance ≤ρ≤1/2, the logarithm norm is at most twice the chordal distance. Hence every seed plaquette of B_0 from Theorem 388 (violation of the chordal or log-norm threshold) lies in a fine bad unit cube at threshold ρ.

Write d=2^j. The propagation distance in Theorem 388(ii) is at most 3(d−1) in fine coordinates from any point of a masked plaquette to some fine seed plaquette. Therefore a masked coarse cube implies a fine bad cube anchored within periodic ℓ∞ distance 5d of its coarse anchor (take a point in the masked plaquette, at most d from the coarse anchor, and a fine cube anchor at most one from the fine seed). This generous neighbourhood contains at most H_j=(11d)^4 candidate fine anchors. Theorem 383 bounds a particular bad fine cube by q=q_ρ(β); it also bounds an intersection of n distinct such cubes by q^n without assuming independence.

Take any r distinct coarse cubes. Their anchor-conflict graph, joining pairs at coarse ℓ∞ distance at most 10, has degree plus one at most D=21^4, including for a periodic coarse lattice of small side. A greedy independent set contains n≥ceil(r/D) cubes and has pairwise disjoint fine witness neighbourhoods. If all r cubes are masked, each of the n chosen cubes has a fine bad witness. Summing over at most H_j^n choices of distinct witnesses proves
```
P(all r specified coarse cubes masked) ≤ (H_j q)^ceil(r/D),  if H_j q ≤ 1.
```
For one cube the sharper direct bound is H_j q. A connected set of r cubes admits a length 2(r−1) walk from a root on the coarse graph of degree at most 80. Thus existence of any such set has probability at most (L/d)^4 6400^r (H_j q)^(r/D). The integer ceil can be replaced as shown only because H_j q≤1. Any component of size at least r has a connected r-subset, including if it winds periodically.

## Quantitative depth and interpretation

Put x=log L. Since 16^k≤x^θ and ρ²=c0²/(4·16^k), βρ²/16≥(Bc0²/64)x^(1−θ). At fixed L, β⁶ exp(−βρ²/16) decreases for β≥B x once (B x)ρ²/16>6. Consequently the full expression for q in Theorem 383 is bounded uniformly by
```
q ≤ exp(6 log x + O_B(1) − (B c0²/64) x^(1−θ)).
```
The factor H_j≤11^4 x^θ and the degree factor 6400 are absorbed: there is c_*>0 such that, for large L, H_j q≤exp(−c_* x^(1−θ)) for every j≤k, and 6400(H_j q)^(1/D)≤exp(−c_* x^(1−θ)/(2D)). The single-cube bound yields the expected fraction. With r=ceil((12D/c_*)x^θ) the union of the connected-set bounds over all k+1 levels is at most (k+1) L^(−2). This proves the statement.

A near-endpoint variant follows from the same bound. Fix A>0 and choose a constant 0<c≤Bc0²/[64(A+8)]. Let k=floor(log_16(c x/log x)), for large x. Then βρ²/16≥(A+8)log x at β=B x, and monotonicity for larger β is unchanged. Therefore H_j q=O(x^(−A−1)) uniformly over j≤k. For sufficiently large x it gives 6400(H_j q)^(1/D)≤exp(−[A/(2D)]log x). A choice r=ceil((12D/A)x/log x) again yields an all-scale failure probability at most (k+1)L^(−2). This permits scale gain of order (log L/log log L)^(1/4) at any fixed prescribed polynomial decay of the expected masked fraction in log L, with a depth offset depending on that decay and B.

The spatial scale gain 2^k is only of order (log L)^(θ/4); at fixed physical side La the coarsest spacing still tends to zero. At the physically relevant β=Θ(log L), this proof's chessboard input stops giving a small bound once β16^(−k) is too small to dominate log β. Its failure there is not proof that the actual defects percolate. It isolates the need for a stronger bound that prevents deterministic threshold inflation or renews large-field control in the effective coarse law. This is not a continuum construction or a mass-gap proof.
