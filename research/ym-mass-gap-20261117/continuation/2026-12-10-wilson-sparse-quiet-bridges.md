# Sparse quiet slices block the signed Wilson covariance even with almost all magnetic slices restored

December 10 UTC · Track A C/D1 · base `20ab218038ad6e89e6f96ed7fcbff007b3c72da9`. The [two-quiet-bridge bound](2026-12-10-wilson-quiet-gap-connected-wedge.md) used two completely magnetic-free collars. Here arbitrarily long intervening, fully interacting Wilson intervals and their exact thermal weights are allowed. In a switched action, the fraction of deleted magnetic slices can vanish while the bound becomes stretched exponential in the inverse mesh. In particular it is unsafe to argue that a vanishing deleted clock fraction has vanishing effect on the literal normalized stress. No estimate of the completely intact magnetic transfer is claimed.

## 1. Ordered compact kernels: arbitrary magnetic slabs between quiet windows

Use the same original finite gauge-projected Wilson cylinder, positive probability Haar kernels, two internally unmodified source slabs and full real signed marks. The two connecting arcs are now arbitrary products of the form
```
J = K_0 B_1 K_1 ... B_m K_m,  m >= 1 .
```
Here each positive kernel B_i is the complete Wilson transfer of any interval (any lengths, allowed internally isotropic magnetic strengths, full Gauss averaging). The nonnegative factors and the actual magnetic fields are never clipped, replaced by free fields, or assumed to be independent on either side. The K_i are actual quiet windows: all temporal factors retained, tangential magnetic factors zero in that specified window. Each equals the indicated integer power of the true quiet kinetic step. As before, with L the number of transverse links and k_1=I_2(beta)/I_1(beta),
```
1-delta_i <= K_i(x,y) <= 1+delta_i,    delta_i < 1,
delta_i = [(1+k_1^ell_i)/(1-k_1^ell_i)^3]^L-1 .
```
These are relative kernel bounds using probability Haar and the full gauge average, not extensive partition-function bounds. K_i preserves constants and also its adjoint does. Wilson spatial factors on each window's boundary are consistently assigned to the adjacent active block. Positive sources are not required; only the unmarked kernels are positive.

## 2. Multiplicative relative contraction across the entire magnetic product

For strictly positive compatible functions f,g set M=sup(f/g), b=inf(f/g)>0 and osc_rel(f,g)=M/b-1. Any positive integral factor sends the ratio to a weighted average of f/g and cannot increase this oscillation. Under one quiet kernel K_i the conditional weight on y for (K_i f)/(K_i g) dominates rho_i=(1-delta_i)/(1+delta_i) times the *same* probability density g/integral(g), uniformly in the output x. The difference between any two output ratios is therefore at most (1-rho_i)(M-b); the new infimum is at least b. Consequently the relative oscillation contracts by theta_i=1-rho_i=2 delta_i/(1+delta_i). This elementary minorization is in the classical projective-contraction setting of [Birkhoff's Theorem 1](https://www.ams.org/tran/1957-085-01/S0002-9947-1957-0087058-6/S0002-9947-1957-0087058-6.pdf#page=4) and [Gaubert–Qu's oscillation interpretation](https://arxiv.org/abs/1307.4649); no novelty claim for the contraction principle.

Take any two endpoint columns of K_m. Their input ratio lies between rho_m and its reciprocal. Apply the other factors in product order, from right to left. This proves the **uniform actual cross-ratio bound**
```
1/(1+e_J) <= J(x,y) J(x',y') / [J(x,y') J(x',y)] <= 1+e_J,
e_J = (rho_m^(-2)-1) * product_(i=0,...,m-1) theta_i .
```
It is independent of all strengths, durations, field configurations and partition-function sizes in the intervening active Wilson slabs. Order need not be reversible, magnetic spin-network matrix entries need not be positive, and no common Perron eigenbasis was used.

Define j=integral J>0 and its normalized left and right marginals l(x)=integral(J(x,y)/j,dy), r(y)=integral(J(x,y)/j,dx). Integrate the cross-ratio inequalities against x',y' with unnormalized factors intact. This gives the pointwise relative rank-one comparison for Q=J/j:
```
(1+e_J)^(-1) l(x) r(y) <= Q(x,y) <= (1+e_J) l(x) r(y).
```
Also the first and last quiet factors give a uniform positive lower B_J=(1-delta_0)(1-delta_m) and upper U_J=(1+delta_0)(1+delta_m) on Q. Indeed their integrals are one, so j is exactly the integral of the middle product; bounding only the end kernels in that positive integral gives both inequalities. Their individual marginal bounds are 1±delta_0 for l and 1±delta_m for r. Hence `||Q|| <= U_J` and `s_2(Q) <= ||Q-l tensor r||_2 <= e_J U_J`: use the rank-one approximation principle and the normalized product Haar Hilbert–Schmidt norm. Positivity is used at the position kernel level and not asserted for individual magnetic transitions. No global heat trace occurs.

## 3. Keep the complete signed exterior response and its original periodic denominator

Use Q_L,Q_R as just obtained independently for the **two** actual connecting arcs. Reserve w/2 quiet steps at each end of each arc, for any chosen positive even w; the remaining middle portions are exactly the products just bounded. This reserve is part of the specified switched action, not padding the measured period. Use the same Y_A=K^(w/2) A K^(w/2) for each unmarked and marked source kernel in the previous theorem. Define the two nonnegative shorter reflected source covariances C_B(w),C_C(w) exactly as there. The complete mark, including the actual running normalization of the literal scalar if selected, is never changed and may be signed. Each mark inside a slab must clear the boundary by a fixed positive physical distance if the shorter anchors are to be separated physical tests.

The original periodic trace with Q_L,Q_R is divided by Z=Tr(Q_L Y_B Q_R Y_C*); constants j_L,j_R cancel in all ratios. With `A(X)=Q_L X Q_R`, the signed connected numerator is the exterior pairing `< (wedge² A)(Y_D wedge Y_B), Y_E wedge Y_C >`. This is the full covariance, including the conditional mean contribution. The singular values of A on Hilbert–Schmidt are exactly products of those of Q_L,Q_R (use their singular bases for the two matrix indices, in the appropriate transposed order on the right). Thus
```
||wedge² A|| <= U_L^2 U_R^2 max(e_L,e_R).
```
For arbitrary nonnegative source-slab kernels B,C, their totally integrated weights b,c are unchanged by the reserved quiet steps. The true denominator obeys Z>=B_L B_R b c by the positive position integrals. And the shorter unmarked reflected weights obey `||Y_B||_2² <= (1+delta_w)^2 b²`, and similarly for C. Combining the exact Gram identities gives the new cutoff bound:
```
|Cov_switched(F,G)| <= ((U_L U_R)/(B_L B_R))^2 (1+delta_w)^4
                     * max(e_L,e_R) * sqrt(C_B(w) C_C(w)).
```
It pays both routes (a single unqualified arc is not enough) and does not invoke an unweighted coincident source norm or replace the original mixed covariance with a different-period correlation. The anchors are explicitly separate measurements. All unmarked slab factors, even huge extensive determinants, cancel from the bound. A fixed comparison source with an independent diverging normalization is never substituted for the literal one.

## 4. Physical scaling and the obstruction to a sparse-slice comparison

At logarithmic beta and L polynomial in a^(-1), choose each quiet window to have ell=O(beta log(L+2)) steps with a large enough constant that delta_ell<=1/8. Take w even of the same order. The uniform estimates follow directly from k_1=1-3/(2 beta)+O(beta^-2) and the above series. At these parameters each theta_i<=2/9 and all other prefactors are bounded by absolute constants. On each fixed positive physical arc, take m(a)=floor(a^(-eta)) and place m(a)+1 such windows, 0<eta<1, uniformly separated by intact full-strength Wilson slabs. There is ample room because their *total* physical duration, including the reserved endpoints, is O(a^(1-eta) log²(1/a)) -> 0. One can keep the actual isotropic magnetic factors on every other slice. The normalized covariance is bounded relative to its signed anchors by C exp(-c a^(-eta)). The anchors' clearances come from the strictly interior fixed smears, not the shrinking quiet widths. This is a new bound for the actual switched Wilson action, not a law comparison.

For a literal source and geometry on an ordered tail where the [native separated connected anchor is bounded below](2026-12-10-native-ultraviolet-forward-cost.md#2-two-disjoint-cavities-bound-the-raw-source-at-macroscopic-separation), use exactly the same mark and physical normalization in the switched geometry. If the switched correlation agreed within half that positive lower bound, its two genuine reflected-anchor estimates would have to satisfy
```
sqrt(C_B(w) C_C(w)) >= c' exp(c a^(-eta)).
```
Therefore a transfer by vanishing removed clock fraction alone is ruled out: **either** the switched normalized correlation is not close to that native signal **or** its reflected source anchors grow at least at this scale. In particular uniformly (or polynomially) bounded switched anchors and small continuum covariance bias cannot both hold. We have not proved which alternative occurs. This isolates the needed independent *source-weighted* comparison or failure of source normalization across sparse removals, without assuming a gap of the intact magnetic transfer.

The compact thermal normalization and the literal quiet windows are essential. In massless noncompact Maxwell the free kinetic kernel has no probability-Haar constant of the type used here; the bound does not sharpen its gapless intact law. Slowly decaying gapless traces and hidden states are not excluded. Coherent, rare and frustrated fields were not discarded inside the magnetic slabs; their potential transmission in **the removed windows** is exactly the remaining issue. No inverse-5/2 moment, common physical gap, or source-independent passage to the intact model follows.

[Exact rational controls](verify-wilson-sparse-quiet-bridges.mjs): 28,440 checks of the cross-ratio product, positive normalization and full signed covariance on 240 noncommuting bridge products, including strongly skewed active factors and both covariance signs. These check the algebra on finite comparators; the compact Wilson extension and sparse scaling follow from the estimates above. No independent referee acceptance or novelty claim.
