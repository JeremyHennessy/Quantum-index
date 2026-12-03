# Localized large fields for typical Wilson boundary data

This is an application of the [periodic SU(2) chessboard bound of Bhattacharjee, Bhattacharya, Lockwood and Romanov, v7, Theorem 383 and Corollary 384](https://hexagonmath.org/pdf/2610.00341v7#page=212) and the [open-cell one-link lower bound](LOCAL-OPEN-CELL-MAX-CURVATURE-OBSTRUCTION.md). The preprint also has periodic persistence (Proposition 386). The result below concerns conditional open-cell laws under the **periodic Wilson distribution of boundary values**, not uniform cluster sparsity over arbitrary fixed data.

## 1. Exact transfer to conditional cells

On the periodic four-dimensional torus of side L=2^m, take a finite deterministic family of nonwrapping axis-aligned boxes, each a closed union of elementary cubes and with side less than L−1. A box with b vertices in each direction has (b−1)^4 cube anchors. In each box, freeze the links in its boundary faces and integrate the other links of the box. Every plaquette containing an unfrozen link lies wholly in that box: a plaquette crossing out through a face can meet the box only in that face, where every link is frozen. Conversely pure-boundary and exterior plaquettes are constant under this conditioning. Integrating exterior links gives a factor independent of the free links. Thus the conditional law given the boundary traces alone is precisely the open-cell Wilson kernel. No independence between the different boxes, or their boundaries, is required.

Fix 0<ρ≤1 and integer r≥1. In a box D let E_D be the event that its interior cube-anchor graph (using the closed cubes supported in D, and ℓ∞ adjacency) has a connected set of r cubes each containing an **included** plaquette with Hilbert–Schmidt chordal distance >ρ. Omitting fixed plaquettes can only reduce these bad events; every local connected set lifts to a connected set on the periodic torus. Write ε_D(h)=μ_D^h(E_D), q=q_ρ(β) from Theorem 383. Counting connected sets by depth-first walks of length 2(r−1) on a graph of maximum degree 80, then using the periodic joint bound, gives
```
E_boundary ε_D ≤ (b_D−1)^4 (6400 q)^r.
P_boundary{some D has ε_D > t} ≤ [sum_D (b_D−1)^4] (6400 q)^r / t,  for 0<t<1.
```
The first line uses the tower property and the second is a union bound and Markov. The second probability is under the joint periodic law of all boundary traces. It is not a conditional probability given their joint values. For a disjoint packing of elementary cube anchors, the sum is at most L^4; for a family with bounded multiplicity M it is at most M L^4.

For any bounded test F of the free links (including a different such function for each h), at every boundary with ε_D≤t the box law conditioned on E_D^c differs from the original box law by at most t in total variation (supremum over events), hence its integral of F differs by at most 2t||F||∞. Indeed the original law is a mixture of the restricted laws on E_D and E_D^c with weight ε_D on E_D. This is an operator bound for bounded observables, not a derivative bound or a renormalization estimate; F may depend on h but the law itself is held fixed. If the **joint boundary law** is instead tilted by a density ≤K_L relative to the periodic law, the exceptional-boundary probability above is multiplied by at most K_L. The conditional kernels on unchanged boundaries are not modified by this statement.

At β≥B_- log L with B_->0 and fixed ρ, put λ=B_-ρ²/16. For sufficiently large L the function β⁶ exp(−βρ²/16) is decreasing in β, hence q≤C(log L)^6 L^{−λ}. For bounded overlap, rλ>4+s ensures that at all boxes the conditional truncation error is at most t=L^{−s}, except on a joint set of boundary traces of probability O((log L)^{6r} L^{4+s−rλ}), for s>0. If the boundary law has density ≤L^κ, replace 4+s with 4+s+κ. This does not prove a uniform estimate in h, control singular conditioning or apply to a blocked-field boundary law without a separate comparison.

## 2. Simultaneous lower bound on separated defects

On an open box with b≥4 vertices per direction, choose the separated link family in the open-cell lower bound. For every boundary and every complement of those links, the M≥b⁴/1296 distinct tagged plaquettes have independent threshold indicators, each with probability at least (8/(3π³))u³ exp(−48βu²), for 0<u≤1/2 at Wilson cost threshold 2u²/π².

For any B>0 and 0<δ<4, choose u=min(1/2,sqrt(δ/(48B))). If β≤B log b, the conditional mean count is at least m_b = [8u³/(3π³·1296)] b^{4−δ}. The nonidentically distributed multiplicative Chernoff bound gives probability ≤exp(−m_b/8) of a count <m_b/2. For example take the generating function at −log 2; its log is at most −mean/2 and log(2)/2−1/2<−1/8. Removing the complement conditioning gives the same bound for every fixed boundary. It therefore also survives averaging under any boundary law.

For boxes with b≥L^α for fixed α>0 and β≤B_+log L, use B=B_+/α. To use a common threshold with part 1, set ρ=min(1,2u/π), so counted plaquettes have cost ≥2u²/π²>ρ²/4. On polynomially many such boxes the lower-count conclusions hold simultaneously by a union bound. For a bounded-overlap family, at the same threshold and with β≥B_-log L, the conditional small-cluster conclusion of part 1 applies. In each typical boundary cell one can thus truncate rare **large connected clusters** without demanding that the numerous **isolated or small-cluster** exceptions disappear. This does not say an arbitrary defect is isolated.

## Remaining obstruction

The cutoff estimate gives error control when replacing a single conditional cell integral of a bounded observable by a restricted one, with an explicit exceptional-boundary set. It does not justify differentiating in boundary data, multiplying many conditional replacements after coarse graining, or comparing an iterated blocked law to the periodic boundary distribution. Those are distinct estimates; no continuum limit or mass gap is established.
