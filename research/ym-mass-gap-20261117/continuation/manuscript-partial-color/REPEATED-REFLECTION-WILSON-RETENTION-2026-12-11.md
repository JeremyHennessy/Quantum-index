# Sharp repeated reflected proper-color retention at the original Wilson period

December 11, 2026 UTC · Track B4, with a Track A scope check · based on a6ecdc5096ab458e668753163e070ad9dc89a61e. Frozen manuscript unchanged.

**Result.** The exact two-seam compact-group lower bound extends to any number of identical reflected motifs at the original period. The two alternating cut lists may differ, including their cutoffs, and the motif may carry a nonnegative reflected site source. For the unweighted original SU(2) transfer in the qualified separated geometry, the matching upper bound costs exactly one cutoff factor per hit. A general sequence of nonreflected positive hard projections does not even have a nonnegative cyclic trace.

## 1. Form of the comparison

Keep the connected compact group G, faithful unitary Wilson action, true physical midpoint, cutoff frequencies, and local geometry of [the compact reflected floor](COMPACT-GROUP-REFLECTED-WILSON-DELETION-FLOOR-2026-12-11.md). Write d=dim G and D(R)=sum of squared irrep dimensions in the window sqrt(Casimir) <= R. Fix r,k >= 1 and take the actual Wilson page at original period N=2rk, without changing any native kinetic step. Put the same nonnegative bounded gauge-invariant cylinder function F of r sites in each forward block, and its mirror in each reverse block. It cannot depend on either bounding temporal seam, so the inserted source factors remain unchanged upon twisting. Denote the exact half-kernel by L=L_F; the reverse kernel is its adjoint. For F=1 it is A^r on the midpoint, with A the original normalized transfer. In each motif put P_1 at the first boundary and P_2 at the second. Within each list the proper partial rotations are at distinct stars and commute. Different lists need not be identical or commute with one another.

Define for 1<=a<=2 and every mark i at seam a the geometric factor w_ai=min(1,D(R_ai) beta^(-d/2)), and m=m_1+m_2. For a zero denominator there is no normalized assertion. Otherwise, with the Schatten norm at its actual exponent,
```
 Z       = ||L||_(2k)^(2k)        = Tr[(L L*)^k],
 Z_hard  = ||P_1 L P_2||_(2k)^(2k) = Tr[(P_1 L P_2 L*)^k],

 c^(km) prod_(a,i) w_ai^k <= Z_hard / Z <= 1.               (1)
```
The common normalization cancels; in particular, Z is **not** (Tr(L L*))^k. When F=1 and the two lists independently satisfy the exact separated pivot geometries and original-period conditions of the [SU(2) rank-sensitive midpoint bound](RANK-SENSITIVE-WILSON-MIDPOINT-2026-12-11.md), the upper bound improves to
```
 Z_hard / Z <= C^(km) prod_(a,i) w_ai^k.                      (2)
```
Constants depend on the group/Wilson data and for (2) on the existing uniform geometric and period budgets, not on r,k, volume, windows or beta within those budgets. The lower is uniform in the source F just described; the matched upper does not assert that uniformity in F.

## 2. Lower: one exact positive path comparison at all hits

Use separately at each star hit the probability density phi=|sum_(sqrt(c_pi)<=R/2) dim(pi) chi_pi|^2 / D(R/2). Its convolution action S_i has scalars in [0,1], is supported in the hard window by the Casimir triangle, and commutes with the original kinetic factor and Gauss projection. Combine them within each list into S_a with 0<=S_a<=P_a. In the k-repeat trace, cyclicity gives the smoothed amplitude
```
 Z_smooth = Tr[(S_1 L S_2 L*)^k]
          = ||S_1^(1/2) L S_2^(1/2)||_(2k)^(2k).
```
These identities follow by multiplying the same adjoint half factors cyclically; they do not assume operator powers preserve order or that the hard kernels are pointwise positive. Since S_a^(1/2)P_a=S_a^(1/2) and both square roots are contractions, the Schatten ideal property gives Z_smooth <= Z_hard. The same contraction argument gives Z_hard <= Z.

To bound Z_smooth below, join the commuting kinetic square roots at every boundary before taking any path comparison. This is exactly the original period with k copies of each specified seam, and the regularized integral averages an independent group element per star per hit against phi. Average each independent inverse sign while holding the original entire path fixed. Every rotated temporal plaquette contains at most one occurrence of each specific inserted matrix; two opposite actions on its shared spatial link are allowed. Replace each inserted unitary by its inverse mean (rho(g)+rho(g)*)/2 in that fixed ordered product. Its change from identity is quadratic in dist(e,g), so bounded degree and Jensen on the full action retain the unmodified integrand times prod_(hits) exp(-C beta dist(e,g)^2). Every original site-source factor stays in that same integrand. Do not multiply conditional thermal probabilities. Now integrate the independent compact caps as in the single-motif proof: volume and squared reproducing kernel give at least c min(1,D(R) beta^(-d/2)) per hit. This yields (1) for the actual interacting law, including arbitrary dependence among original slices, not a replication-of-independent-samples assumption.

## 3. Upper: each alternating list charged at its own threshold

For F=1, use P_1 A^r P_2 = (P_1 A^(r/2))(A^(r/2) P_2). The true period is N=2rk; hence r/2 is matched to Schatten 4k, with the two reciprocal exponents adding to 1/(2k). The rank-sensitive upper bound (4) gives
```
 ||P_a A^(r/2)||_(4k) / Z_N^(1/(4k))
      <= C_0^(m_a) prod_i w_ai^(1/2).
```
Use the explicitly paid half-step endpoint when r=1. Cap each saturated mark by first omitting that mark in the corresponding upper estimate and then using contraction by the commuting projector. Hölder then bounds ||P_1 A^r P_2||_(2k), and raising to 2k gives (2), with an adjusted constant. In particular the 1/k power of the ratio has matching one-motif scale, even for k growing. None of these upper bounds comes from iterating the one-seam marginal: it uses the original-period weighted Schatten control. Extending the upper to other groups still requires their native kinetic-midpoint tail estimate; compact-group positivity by itself does not supply it.

## 4. Failed extension, attribution, and review status

The repeated reflection is consequential. For the three real lines spanned by (1,0),(1,2),(1,-2), the trace of the product of their orthogonal projections is -3/25, already with identity between seams. Thus replacing arbitrary hard cyclic moments by positive events and applying smoothed-order comparisons is invalid, even though each projector is individually positive and the time step positive. This finite example is not a Wilson counterexample, and continuation from identity to any sufficiently close strictly positive real symmetric transfer also leaves the sign negative. For the genuine Wilson setup the existing center-odd signed source remains a separate obstruction to a positive source comparison.

- [Draper–Gupta, §3.2 (42)–(48), §3.3 (50)–(54), §4.1 (62)–(63)](https://arxiv.org/html/2610.23681v1#S3.SS2): the genuine single-link and site-singlet seam ratios, and vacuum limit, are prior. These formulas allow measuring individual seam windows; they do not themselves estimate a repeated reflected original-period ratio uniformly over growing windows and volume. Neither our bounds nor their ratios imply the other's broader anisotropic numerical claims.
- [Burbano–Bauer, App. C.3.1](https://arxiv.org/html/2409.13812v2#A3.SS3.SSS1): point splitting identifies the partial rotation action; that is prior. It does not supply a Wilson original-period moment upper or quadratic cap lower.
- [Biskup–Chayes–Starr, §2.3, Thm. 2.4 (2.23)–(2.24)](https://arxiv.org/pdf/math-ph/0509017#page=9): reflection-positive dissemination bounds a spatially localized product by disseminated quantities. It is not a lower evaluation of the actual disseminated Wilson partial-color amplitude. Reflection factorization, the Schatten ideal and Hölder are standard. The new combination is the uniform evaluation up to per-hit constants in this actual compact Wilson geometry, not a new abstract inequality or established global priority.

The [exact-integer fixture](verify-repeated-reflection-wilson-retention.mjs) checks 62,500 alternating cyclic identities, 62,500 hard-to-unmarked contractions, 2,500 non-proportional smoothing controls, a negative three-projector cycle, and a denominator/clock guard. These corroborate the operator algebra, not the analytic Wilson estimates or continuum theory. Classification: nontrivial extension of the proven two-seam lower and original-period upper; classical algebraic ingredients, wider priority and separate referee unresolved. Readiness B. This supports a compact manuscript theorem by showing exactly what two-window repetition does and does not cost. It does not control the **surviving** gapless or interacting neutral modes, the signed physical stress-trace, or its inverse 5/2 moment; it also applies on the compact circle on the lower side. Return Track A to the original interacting retained-source estimate rather than reading a physical gap from a small discarded trace.
