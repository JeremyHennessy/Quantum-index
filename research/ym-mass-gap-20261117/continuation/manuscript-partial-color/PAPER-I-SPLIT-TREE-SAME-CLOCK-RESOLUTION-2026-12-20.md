# A fixed electric register cannot implement every soft color cut, even on its exact Wilson clock

Track B · additive priority audit · base `910ebb4d73c4f009deead2c684ca5ecf43fef514`. This sharpens the [December 18 two-plaquette profile example](PAPER-I-PLAQUETTE-PROFILE-PRIORITY-2026-12-18.md) from **one** incompatible basis vector to an error bound for **every** matching-rank register projection (and every diagonal multiplier), at a finite Wilson period. It does not replace the earlier [all-tree crossed-triple result](PAPER-I-SPLIT-TREE-CROSSED-TRIPLE-PRIORITY-2026-12-18.md), establish a new simultaneous-kernel dimension, or prove a bound in the full interacting physical transfer.

## Prior work and mathematical distinction

- [Mathur, §2, Eqs. (33)–(36)](https://arxiv.org/pdf/hep-lat/0702007#page=13) already constructs the orthonormal all-valence graded basis with intermediate color eigenvalues; (36) explicitly gives the two four-valent spin-half singlets. [Raychowdhury–Stryker, Fig. 6, §VI, Eq. (90)](https://arxiv.org/pdf/1912.06133#page=18) already makes split-edge flux a matched internal register on the cubic vertex. Credit both the diagonal split-charge observable and the recoupling description.
- [Burbano–Bauer, §§III.2–III.3 and App. C.4.1, Eqs. (293)–(296)](https://arxiv.org/html/2409.13812v2) establishes how to change the point-split graph without altering the theory when the electric operators are transported too. Our test compares a projector with **functions of the unchanged register**, not with its conjugate under the correct change of coordinates. It does not challenge point splitting, F-moves, or nondiagonal simulation. 
- [Ciavarella–Burbano–Bauer, Eq. (21) and §§II.2–III](https://arxiv.org/html/2503.11888v5#S3) gives prior plaquette-generated truncation. Their mechanism and the present register obstruction answer different questions. Neither the split-variable geometry nor the plaquette profile gives the low-color interacting isotropic Wilson theorem. Conversely the present arithmetic gives no accuracy or resource guarantee for those simulators.

## Finite Wilson electric block and a soft window

Use exactly the original two touching plaquettes of the December 18 profile audit, eight occupied links of highest weight n, all other links trivial. Peter–Weyl and the unique bivalent singlets away from the intersection identify this block with Inv(V_n^⊗4), dimension d=n+1. Incoming carrier duals are converted by the SU(2) unitary self-duality. In a fixed tree diagonalizing (12)|(34), write e_j for its normalized single intertwiner of pair highest weight 2j, j=0,…,n. Choose the crossed rank-r projection P_r onto weights 0,2,…,2(r−1) for (13)|(24). The crossed double cup f belongs to its range for every r≥1. The density of f on (12) is I/d²: its two individual singlet cups connect (13) and (24) across that partition. Hence the exact probability weights in the **original** register are
```
p_j = |<e_j,f>|² = (2j+1)/d²,    Σ p_j = 1.
```
This follows equally from tracing the dimension of the pair irrep after reducing f to the pair's reduced density. Changing recoupling phases does not affect the conclusion.

**Hard surrogate.** Let Q be any orthogonal projection diagonal in the fixed register. If rank(Q)≠r then ||P_r−Q||=1: a nonzero vector belongs to the larger range and the smaller kernel, and the difference of two positive contractions has norm at most one. If ranks match, then ||P_r−Q||≥||(I−Q)f||. The sum of any r of the p_j is bounded by their top-r sum r(2d−r)/d². Therefore every diagonal orthogonal Q satisfies ||P_r−Q||≥1−r/d. At r=1 the bound n/(n+1) is sharp: choose the single e_n. For unit vectors f and e, the difference of their line projectors has norm sqrt(1−|<e,f>|²), from the two-dimensional block trace and determinant.

**Arbitrary diagonal surrogate.** Let ρ=diag(p_j). It has the same register expectations as |f><f| for every diagonal multiplier D, even nonreal D. Since Tr(P_rρ) is bounded by the top-r sum (the diagonal entries of P_r are in [0,1] and sum to r), comparing the expectations of P_r−D in these two density operators gives
```
||P_r−D|| ≥ (1−r/d)²/2.
```
At r=1 and n≥3 the exact infimum is 1/2. Since max p_j≤1/2, one can arrange phases z_j with Σ p_j z_j=0 (a closed polygon with these side lengths; attainable lengths for a sum of free vectors fill the interval from the excess of the largest over the rest, or zero, to their sum). Give f those component phases to obtain a unit g orthogonal to f and with the same register probabilities. The two expectations of P_1 differ by exactly one; D cancels. The upper bound is the scalar I/2. This is a pair of actual gauge singlets, not absence of information in one assumed classical distribution. For n=1,2 the heaviest component has p>1/2: its coupling to the normalized residual has absolute value sqrt(p(1−p)), unchanged by subtracting any diagonal. Assign D=p on that component and D=1−p on its complement. The remaining block is the off-diagonal 2×2 block plus an orthogonal complement of norm 1−p≤sqrt(p(1−p)), attaining the bound. The n=0 case is trivial.

In highest-weight notation J=floor(n/4) gives r=1+floor(J/2), so r/d→1/8. The matched-rank register approximation error is at least 7/8 asymptotically; arbitrary diagonal coefficients still incur at least 49/128. This is an actual soft window, not solely a singleton or a hard high-flux truncation.

## Exact period and limitations

For the original single-link electric convolution x_n=I_(n+1)(β)/I_1(β), K is exactly λI on this block, λ=x_n^8>0. For any finite native blank period N and insertion time 0≤m≤N,
```
λ^(−N) K^m (P_r−D) K^(N−m) = P_r−D  on this fixed block.
```
Thus widening the electric-only period does not make the register equivalent **relative to this block's true weight**. The two density states witness a signed marked difference at exactly the same electric clock. This gives no lower bound relative to the full Wilson partition function, no statement that block states are low *interacting* physical energies, and no identified overlap with the native normalized stress. It does not upper- or lower-bound the quartic plaquette response at finite magnetic strength. An interacting comparison must pay the original source and physical low-band normalization independently; retaining a Markovized register alone is not a substitute.

[Independent exact verification](verify-paper-i-split-tree-same-clock-2026-12-20.mjs) used the general factorial Racah sum with a zero crossed pair plus exhaustive top-r weights for n≤96; **147,725** arithmetic assertions. The proof uses Schur reduction, Clebsch–Gordan, and operator elementary bounds, with no reliance on a fixture for the all-n conclusion. Classification: **nontrivial quantitative consequence of established recoupling**, internal only. This precise added restriction on diagonal register surrogates helps delimit the manuscript claim; it does not establish priority of the actual Wilson interacting theorem. Readiness B and frozen manuscript unchanged.
