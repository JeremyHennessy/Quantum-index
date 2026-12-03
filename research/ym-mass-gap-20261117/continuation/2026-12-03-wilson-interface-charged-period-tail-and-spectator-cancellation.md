# Original-period charged thermal weight at a zero magnetic Wilson seam

December 3, 2026 • Track A / C,D1. Quantitative source-local result on the [actual Wilson interface interpolation](2026-12-03-actual-wilson-interface-activation-parity.md): all spatial plaquettes that meet the chosen seam are omitted at its start. Keep the original temporal Wilson terms, actual Gauss law and full spatial Wilson interactions inside both blocks. We pay the summed charged seam trace, not only the lowest charged eigenvalue; we keep the true period and do not bound the exterior block's global heat. Nothing assumes a gap in either neutral bulk.

## Conditional crossing heat factors and true partition

Let C be the M crossing spatial edges, N the complete temporal period. Condition on all internal spatial and time-like fields on both sides; each crossing spatial edge now has a trajectory with central Wilson convolution K normalized by its constant eigenvalue. Successive time-dependent Haar rotations remove the left/right endpoint temporal parallel transports at each step except for the two final temporal holonomies g_L,g_R. Thus its integrated factor, after dividing out the constant step factor, is the twisted trace Tr(K^N U_(g_L,g_R)). On Peter–Weyl type n, K has eigenvalue κ_n=I_(n+1)(β)/I_1(β), and the left/right twist has trace χ_n(g_L) times the conjugate or inverse right character (orientation immaterial for real SU(2) characters). Hence
```
W_e(g_L,g_R) = 1 + Σ_(n≥1) κ_n^N χ_n(g_L) conjugate(χ_n(g_R)),
|W_e−1|≤epsilon=(1+x)/(1−x)^3−1,   x=r^N,  r=(1+3/(2β))^−1 .
```
This uses |χ_n|≤n+1 and the [Bessel ratio product](2026-12-03-actual-angular-spin-network-transmission-price.md), κ_n≤r^n. The product of W_e is a density factor of the genuine independent block **path** laws, and each W_e is strictly positive from the original compact integral, not termwise positivity of twisted characters. In transfer units normalized by the exact product top, the all-trivial crossing block has partition Z_0=Z_L Z_R. The full original-period zero-activation partition Z satisfies
```
1 ≤ Z/Z_0 ≤ (1+epsilon)^M,      π_ch :=1−Z_0/Z ≤ 1−exp(−M epsilon).
```
The lower inequality follows from positivity of the full Gauss-invariant transfer and the retained trivial crossing sector, not from pointwise W_e≥1. For ε≤1/2 the full normalized internal path density relative to the independent block laws lies in exp(±3M epsilon). At fixed physical period, O(a^−2) crossing edges and β=O(log(1/a)), M epsilon goes to zero faster than any power. Exterior block volume does not enter except through the number of directly cut edges. Its heat trace can be arbitrarily large.

## Preserve the complete signed source, including the Bohr test

Use a complete left packet B depending only on internal left fields and with the actual time extent d; no cutoff inside its stencil or substitution of the physical normalization. At zero interface activation, integrating only the genuine crossing kinetic links and their endpoint gauge twists preserves the Peter–Weyl label on each edge through every insertion. In the all-trivial sector the insertion is exactly B_L tensor A_R^d. This is also the sector of the exact original vacuum at the fixed regulator. For separated reflected tests at N=2d+g+h and any bounded 0≤f≤1 of the **difference** E_i−E_j, the right eigenvector index must be identical across B_L tensor A_R^d. The same right energy cancels from the difference and all right powers sum to Z_R, since the two source factors supply 2d right steps. Thus the all-trivial contribution to the full normalized test is (1−π_ch) times the unchanged left-only normalized test at the same period. This does not apply to filters on the two absolute total energies separately.

Under the previously qualified [padded signed-source Schatten budget](2026-12-03-native-higher-schatten-arcs.md), denote by q a bound usable for the unfiltered q² test and its both-endpoint projection estimate (fixed p≥2). Charged excursions are either charged at both endpoints or absent; positive squared weights give charged contribution ≤q² π_ch^(1−1/p). The left-only test is at most q²/(1−π_ch) by positivity of the decomposition. Therefore the absolute difference between the original full and the left-only tests is at most
```
q² [π_ch/(1−π_ch) + π_ch^(1−1/p)] .
```
This bound has no rank factor, no dependence on the right thermal occupation, and is uniform for bounded frequency filters, not inverse powers. The zero-activation full vacuum source is precisely the left vacuum source as well. Thus the comparison isolates the remaining thermal-to-vacuum problem inside the actual left block; it does not solve it there. No contact subtraction or μ_∞ near-zero identification is assumed.

## Quantitative weak activation for path observations only

Let omitted crossing faces have real activation t_p and a bipartite graph of crossing-edge slots with degree at most D (count multiplicity). At zero activation, even after conditioning on internal histories and the crossing trajectories modulo signs, the independent entire-trajectory center flips remain exactly uniform. Their exponent is Σ_p J_p σ_(e_p) σ_(f_p), with J_p=β t_p Σ_time W_(p,time) and |J_p|≤Nβ|t_p|. Integrate one color conditional on the other. The result is a product of cosh terms, between 1 and exp[(D/2)Σ J_p²] by Cauchy and cosh y≤exp(y²/2). Therefore for any signed **internal path** test F,
```
|E_t F−E_(L⊗R) F| ≤ [ exp(3M epsilon + (D/2) N²β² Σ t_p²)−1 ] E_(L⊗R)|F|.
```
The normalization is included because the conditional tilt lies in [1,exp((D/2)N²β² Σt²)]. This is quadratic in small activation and keeps actual interactions in each block; it is useless at full activation on a physical surface. The cross-label decomposition and bounded frequency filter comparison were proved only at zero activation, since a nonzero tilt regenerates charges. The raw path ratio does not give the corresponding general frequency filter estimate.

A narrower activation range also improves the power of N. Assume distinct pair masks and let η=β Σ|t_p|≤min(γ,−log r)/8 with γ=1−κ_1 for the product crossing kinetic operator K. After removing temporal transports, the slice potential V_j on crossing variables has sup norm at most η, Haar mean zero, and Haar variance v²=β²Σ t_p²/4, since a different pair mask has an unpaired center sign and each individual face is Haar. The positive step S_j=K^(1/2)e^(V_j)K^(1/2) in the constant/complement splitting has diagonal constant at most 1+Cv² (Taylor), off-diagonal norm at most C v (L² bounds on e^(V_j)−1), and complementary norm at most e^η(1−γ)≤1−γ/2. Completing the Rayleigh quotient square gives ||S_j||≤1+C v²/γ. Minimax from S_j≤e^η K bounds each nonleading eigenvalue by e^η times K's corresponding eigenvalue. The actual trace is Tr(U S_1···S_N), with U the original endpoint twist commuting with K; equal-exponent Schatten Hölder yields the pointwise upper bound
```
W_active ≤ exp(C N v²/γ) + e^(Nη) [ (1+epsilon)^M−1 ] .
```
Center averaging gives W_active≥W_zero. At fixed physical period the last term is O(M exp(−cN/β)) for β≥1, since x=r^N and η≤−log(r)/8. The leading exponent is O(N β³ Σ t_p²) (using γ≥1−r). The density comparison to independent paths is then bounded above using this numerator and below using (1−epsilon)^M, with normalization between the same bounds. This is a genuine weak-path estimate, still not the full-activation or frequency-filter estimate.

The independent internal review checked kinetic twists, character factors, separated signs, Bohr cancellation and the activation domain. [Fixture](verify-wilson-interface-charged-period-tail.mjs) has 361 exact signed spectator checks and 200 sign averages. This pays an entire charged interface thermal tail and isolates the unremoved neutral contribution in a real interacting Wilson regulator. Next target: use locally centered neutral returns to bound a source-weighted interface response at an activation beyond this small range. No claim about suppressed full-strength neutral propagation, a weighted infrared moment, or the 4D mass gap.

At the [concurrent positive three-time certificate](2026-12-03-native-positive-three-time-bohr-shell-certificate.md), applying the unfiltered seam bound at each of its three compatible placements costs at most four times the maximum error, with the corresponding qualified q at each placement. No bound on the three-time combination inside the left block follows, and no exchange of infinite shells with this finite-interface comparison is licensed.
