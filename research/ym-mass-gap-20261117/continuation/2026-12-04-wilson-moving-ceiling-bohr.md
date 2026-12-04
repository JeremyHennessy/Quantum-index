# Complete signed Wilson Bohr windows at a moving common-energy ceiling

December 4, 2026 UTC. Track A C/D1. The [quadratic leakage comparison](2026-12-04-wilson-quadratic-signed-source-leakage.md) can follow endpoint energies that grow with refinement. One can then enclose the full unrestricted bounded Bohr test at each finite page using a separately charged residual from the **same compressed packet**. The residual is not proved small. This is measurement control, not a stress-moment bound.

## Original period and dimensionless energy coordinate

Use the exact original positive vacuum-normalized Wilson transfer A, original signed half-packet H, Z=Tr A^N, compression P and T=PAP, λ=||T||, Z_T=Tr T^N, K=PHP, and the previous q,δ estimates on both endpoint leaks, ||QA||≤δ, and 0≤Z−Z_T≤Nδ² Z with Nδ²≤1/2. The complete signed source and its original clearances are unchanged. Set m=1 in the block comparison: PAP=T exactly, and ||T−T/λ||=1−λ≤δ²/(1−δ). The full off-block of A is O(δ). Dynamics use the compressed positive operator T/λ, and K is consistently paired with Z_T.

Fix 0<r<1/4. Choose real smooth 0≤g_r≤1 that equals zero on [0,r], equals one on [2r,1], and extends smoothly with a fixed upper compact cutoff. Choose real smooth h_r agreeing with the **dimensionless** −log x throughout the support of g_r on [r,1], flattening below r, with smooth compact extension. One explicit construction is to use derivative −b(x/r)/x below an upper fixed truncation with b vanishing for x/r≤1/2 and equal to one for x/r≥1, fix h_r(r)=−log r and multiply by a fixed cutoff outside the relevant x interval. If L_r=1+|log r|, the absolute Fourier moments for j=1,2 satisfy
```
K_j(g_r) ≤ C_j r^(-j),
K_j(h_r) ≤ C_j r^(-j) L_r .
```
For g_r its first derivative has L¹ norm O(1), and its k-th derivative has L¹ norm O(r^(1−k)). For h_r, the first derivative L¹ norm is O(L_r); higher derivatives cost O(r^(1−k)+L_r). Apply the first-derivative transform estimate for |t|≤1/r and the (j+2)-derivative estimate outside. Only the j≥1 moments are used in the block errors; smooth compact extensions give Fourier inversions as usual.

Apply the ordinary one-variable quadratic corner and linear off-block estimates to g_r(A),h_r(A), compared with g_r(T/λ),h_r(T/λ). The g_r off-block is O(δ/r), the difference of g_r corners O(δ²/r²); for h_r these estimates pick up L_r. In particular H_r=g_r(A)H g_r(A) has HS norm ≤q√Z and leak out of the PHP corner O(qδ√Z/r). Its P corner differs from K_r=g_r(T/λ)K g_r(T/λ) by O(qδ²√Z/r²), since every off-corner multiplication enters paired with a second leakage. These bounds require no positivity of H.

## Bounded Bohr filters with growing simultaneous endpoint energies

Let χ be a fixed real smooth compact window, 0≤χ≤1, and take a frequency center ω₀ and width ε>0. On the support of the weighted packet, use the HS self-adjoint generator h_r(A)_left−h_r(A)_right and test χ((generator−aω₀)/(aε)), so the argument is exactly (E_i−E_j−ω₀)/ε in physical units. The two endpoint multiplications commute irrespective of H. Off-block and corner generator costs are O(δ L_r/r) and O(δ² L_r/r²). Fourier moments of the window cost (aε)^−1 and (aε)^−2; translation of the center is only a unit-modulus phase. For the localized observations W_A^g and W_T^g at the original and compressed levels, the quadratic comparison then gives
```
|W_A^g−W_T^g| ≤
C q²δ² { r^(-2)[1+L_r/(aε)+L_r²/(aε)²] + N+1 } =: e_win .
```
The incident packet norm error, quadratic filtered corner, leak cross terms and partition deficit are all included. In particular the weights are unmodified for both absolute energies ≤log(1/(2r))/a. Taking r=a^κ with fixed κ>0 covers physical ceilings of order a^-1 log(1/a), not just bounded energies. On the qualifying logarithmic β pages, the already verified exponential electric leakage pays any fixed polynomial absolute resolution at ε=a^γ by increasing the coefficient in the logarithmic label cutoff, subject to the stated q. If r is smaller than every power of a, this claim about the cutoff is not made.

## Same-page tail certificate and its necessary limitation

Let τ_A=μ_A(1−g_r(E_i)^2 g_r(E_j)^2) with g_r(E) understood as g_r(exp(−aE)). This is precisely the mass discarded by the absolute-energy envelope from the full positive squared-source measure. Define τ_T in the same way on the finite compression. Compare total packet squared masses by HS orthogonality of PHP versus its leaked complement; compare the two g-weighted masses by the previous packet-corner estimates without a Bohr filter. This gives
```
|τ_A−τ_T| ≤ C q²δ²(r^(-2)+N+1) =: e_tail .
```
Thus the **unrestricted** bounded Bohr weight, at this exact original period, obeys
```
max(0, W_T^g−e_win) ≤ W_A ≤ W_T^g+e_win+τ_T+e_tail .
```
This is a finite-page enclosure from one compressed spectral calculation and known errors. It never substitutes small global Gibbs weight for the signed source tail, and does not assert that the compressed tail will be small. No numerical Wilson source evaluation is claimed here.

A small diagonal spectral value genuinely obstructs a theorem without a tail provision. In an elementary PSD comparator the P sector contains vacuum 1 and isolated vector v with transfer value 7s/8, while a P vector u and a Q vector w couple through the block s[[1,1/2],[1/2,1]]. Take H=|v><u|, s↓0, N fixed ≥2. There are no packet endpoint leaks, ||QA||²=5s²/4, and the trace deficit is O(s^N). The compression puts the whole transition at positive frequency −log(7/8)/a. The original pair instead gives two half-weight contributions with endpoint eigenvalue ratios 7/12 and 7/4, outside any smooth ratio window supported in (4/5,19/20) and equal to one at 7/8. Neither contribution is the exactly degenerate zero-frequency atom. Thus all-Bohr resolved weights can disagree by order one despite arbitrarily small compression bounds if near-zero transfer eigenvalues dominate H. It is an algebraic countercontrol, not a Wilson realization or a claim about a packet obeying any additional source-tail estimate.

No estimate of small true high-common-energy mass or low-frequency saturation follows. The next physical step must either evaluate/control the compressed residual on actual complete native-source pages or pay an original-law source-local bound, rather than discard the residual. This is consistent with the hidden-state and thermal Bohr controls. Independent internal review checked the Fourier envelope, endpoint costs, original-period normalization and necessity of a tail. [3,610 exact arithmetic checks](verify-wilson-moving-ceiling-bohr.mjs) test the positive-shell counterexample, trace scales, and tail bookkeeping.
