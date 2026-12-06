# Actual Wilson coupling scores suppress the selected fusion signal

2026-12-06 UTC · Track A C/D1 · base `e9a0f675e02dbb770b9875fccfdfaef56b7848e5`. The bare uniform even mark has a positive selected [two-loop packet](2026-12-06-wilson-strip-resonant-two-loop-bohr-band.md) and [spectator sum rule](2026-12-06-wilson-strip-spectator-fusion-sum-rule.md). Neither transfers to the genuine uniform differentiation of this same anisotropic Wilson action. For every bounded pair of independent logarithmic coupling rates, both complete selected clusters have vanishing order-1/m off-plateau response after dividing the coupling score by the magnetic scale ε. This is a statement about the transfer derivative, not identification of the complete physically normalized stress trace.

## The normalized derivative and band clock

Use the same straight open compact SU(2) ladder: m→∞, m=o(β^(1/3)), ε=cβ⁻², T=BKB, B=exp(εV/4), V=Σ X_i. Vary β and ε independently at the chosen point, keeping the Haar space and size fixed. For bounded real rates s,t let dot T=(s ε∂_ε+t β∂_β)T. Normalize the single inserted derivative by the two square roots of the actual positive transfer on its finite-dimensional selected cluster: `M = T_c^(-1/2) (P_c dot T P_c)|_c T_c^(-1/2)`. A vacuum derivative adds a scalar only and is immaterial off plateau. Likewise, the derivative of any scalar removed to define normalized K is immaterial.

Use K-cluster P defined by total Casimir 12k, k=2 or 3, center l=κ₁^(4k), and write U for the direct near-identity unitary transport from P to P_c as in the previous calculations. All expressions below for T_c and M are in the transported space. Let L=(log T_c−log l)/ε. The previous selected cluster results give ||L−PVP/2||=O(β⁻¹+εβm²), ||PVP||=O(1), and the exterior K-gap c'/β. The fixed Casimir dimension is O(m^k): an occupied component has at least four edges and Casimir at least 12, with no leaves; the total fixed number of edges, bounded degrees and one intertwiner per trivalent label set give O(m^k) placements and bounded remaining combinatorics.

## A global temporal derivative bound

On a link the normalized multiplier κ_n=I_(n+1)(β)/I_1(β) is the expectation of χ_n/(n+1) under tilted Haar. Put Y=β(1−cosθ). Its density, up to normalization, is e^(−y)y^(1/2)(2−y/β)^(1/2) on [0,2β], so its first and second moments are uniformly bounded for β≥1. Since χ_n/(n+1) is the average over the weights n,n−2,...,−n, the cosine inequality and θ²≤(π²/2)(1−cosθ) yield
```
0 ≤ 1−χ_n/(n+1) ≤ C min(1,c_n Y/β),   c_n=n(n+2).
```
Differentiation of normalized Haar expectation yields minus the covariance with Y for β∂_β. Use the uniformly bounded moments for the two bounds (with and without c_n/β) to obtain |βκ'_n|≤C min(1,c_n/β).

To compare this to 1−κ_n itself, let r_ν=I_(ν+1)/I_ν, ν≥1. Its Riccati equation is r'_ν=1−r_ν²−(2ν+1)r_ν/β. The small-β series gives r'_ν>0 initially. At any point where r'_ν=0, r''_ν=(2ν+1)r_ν/β²>0, ruling out a first zero approached from above. Thus r_ν≤exp(−asinh((ν+1/2)/β)), the positive quadratic root. Taking the product for ν=1,...,n bounds 1−κ_n below by c min(1,c_n/β). When n≤√β, use the linear lower bound on asinh in the bounded interval and sum; when n>√β, use just the first floor(√β) terms (enlarging constants for small β). For a product of arbitrary link multipliers in [0,1], the sum of (1−κ_e) times the product over all other links is the probability of exactly one failure. It is at most 1−∏κ_e. Hence on the full diagonal invariant kinetic space
```
|βK'| ≤ C (I−K),
```
uniformly in m, with no cutoff on high labels. Absolute value here is the spectral absolute value of the diagonal bounded derivative, not an entrywise claim in a magnetic basis.

## Pay the transported temporal contribution

Write Q=I−P and W=BUP. The derivative insertion pulled back to P is W* (βK') W. Its P/Q cross terms vanish by diagonality. Direct transport gives ||QUP||=O(εβm), and the spectral equation gives ||(K_Q−l)QUP||=O(εm) from ||T−K||=O(εm) and ||T_c−l||=O(ε). Adding Q(B−I)UP costs at most O(εm) in this last bound, so S=QW obeys both same estimates. On Q, the exterior gap implies 1−K_Q≤C|K_Q−l| because 1−l=O(β⁻¹). Thus
```
||S* βK'_Q S|| ≤ C ||S|| ||(K_Q−l)S|| = O(ε²βm²).
```
This replaces a bare bound by the actual weighted leakage; using only the projection angle need not pay the growing number of faces.

On P the fixed-order differentiated Bessel expansion gives βK'=d₀I+O(β⁻³), where d₀=β∂_β l=O(β⁻¹). Indeed log κ_n has its first two coefficients linear in the Casimir, and the derivative expansion follows by the same fixed-order Laplace integral with the additional bounded-moment Y factor or the Bessel recurrences. Uniformity holds because there are only finitely many possible occupied label multisets at fixed Casimir. For the direct rotation, PUP−I=O((εβm)²). The first-order term of P(B−I)UP is εPVP/4 plus an error O(ε²βm²), and ||PVP||=O(1). Consequently PW−I=O(ε+ε²β²m²), and multiplying by d₀ gives only O(ε/β+ε²βm²). Normalizing by T_c^(-1/2) on both sides costs another O(ε/β) after subtracting d₀/l: ||T_c−l||=O(ε) and l stays away from zero. After removing that scalar and dividing by ε=cβ⁻² the temporal remainder is O(β⁻¹+εβm²).

The magnetic derivative is exactly ε(VT+TV)/4. Its normalized compressed score divided by ε differs from PVP/2 by O(εβm²+ε), from the transport bound on V and ||T_c−l||=O(ε). Hence
```
||(M−t(d₀/l)I)/ε − s L|| ≤ C(β⁻¹+εβm²).
```
The subtraction on the left commutes with T_c, as does sL. Thus it is the **off-diagonal error**, not the full score or its eigenvalues, that enters all tests vanishing on the plateau.

## Actual-period estimate and limits

Use the full original period and partition in the previous results, with mκ₁^(4N)→λ>0. Pair factors in the fixed-k band are O(m^-k), uniformly. For every bounded nonnegative test φ of the rescaled Bohr difference that vanishes at zero, the within-cluster weight of M/ε satisfies
```
m S_(M/ε)(φ) ≤ C_φ m (β⁻¹+εβm²)² → 0 .
```
Indeed the squared Hilbert–Schmidt residual is bounded by rank times the squared norm; the full-period factors pay rank O(m^k). In the stated range the right side is O((m+m⁵)/β²). This rules out transferring the positive ε-rescaled bare quadratic mark packet to the uniform action derivatives even when both rates are nonzero. The result neither controls multipliers localized in space, longer-range clusters or all common energies, nor proves continuum scale control, the missing stress inverse moment or a gap. An exact commuting toy would give a vanishing weight too; the physical content here is the uniform error estimate for these noncommuting Wilson transfers. Maxwell, soft gapless and hidden-state controls are not evaded.

[Exact arithmetic fixture](verify-wilson-strip-actual-coupling-score-fusion-cancellation.mjs): 32,724 checks of dimer commutators, link character weight moments and the product derivative bound's one-failure numerator.

A separate internal referee independently checked the link estimate, weighted leakage, score normalization and off-plateau sum. Not external peer review.
