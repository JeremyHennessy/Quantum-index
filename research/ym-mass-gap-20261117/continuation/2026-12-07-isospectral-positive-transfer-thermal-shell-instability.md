# Isospectral positive-transfer obstruction to an unweighted thermal shell comparison

Track A C/D1 · December 7 UTC. The [signed open-cube estimate](2026-12-07-wilson-open-cube-signed-action-soft-shell.md) pays O(h⁻⁸) mass on an original-period shell. Ordinary operator closeness, even with exact agreement of spectra and an unchanged O(h⁻⁸) vacuum source norm, cannot alone lift that bound. This four-state positive comparator is **not** a Wilson gauge model.

For integer h≥8 set ε=h⁻⁴ and take orthonormal
```
u=(sqrt(1−3ε²), ε, ε, ε),
v=(0,1,−1,0)/sqrt(2),  w=(0,1,1,−2)/sqrt(6).
```
Set λ_b=1−1/(4h), λ_v=1−1/h, λ_w=1−2/h. Let
```
T_0=λ_b I + (1−λ_b) uuᵗ + (λ_v−λ_b) vvᵗ + (λ_w−λ_b) wwᵗ.
```
For T_θ replace v,w by v_θ=cosθ v+sinθ w and w_θ=−sinθ v+cosθ w. The normalized vacuum u and exact spectrum are unchanged, as are all original-period partition functions. Use the same signed local multiplication F=diag(0,1,1,−2). It does not rotate with the eigenvectors. Directly ||Fu||²=6h⁻⁸ and <u,Fu>=0, so total vacuum source weight is only 6h⁻⁸ for either operator.

Both matrices are positive definite in operator order. They are also strictly entrywise positive when |sinθ|≤1/24: first-to-last off-diagonal entries equal (1−λ_b)u₁ε>0 independent of θ. Among the last three, the unrotated off-diagonal entries in units 1/h are ≥1/12: the (2,3) v,w contribution is 3/8−7/24=1/12; the (2,4),(3,4) contributions are 7/12. All also receive ε²/4. In the v,w plane the difference of two rank-one projections has operator norm |sinθ|, so
```
 ||T_θ−T_0||=|λ_v−λ_w| |sinθ|=|sinθ|/h≤1/(24h).
```
Thus this perturbation cannot reverse the sign of any such off-diagonal entry; diagonal entries are strictly positive by positive definiteness. The usual symmetric transfer therefore defines positive periodic weights, with the same prescribed original period for all θ.

Let N/h→T>0 and use the lower-endpoint Gibbs convention. Exactly the unordered pairs (u,v_θ) and (v_θ,w_θ) fall in [0.9/h,1.1/h] at large h: the six scaled gaps tend to 1/4, 1, 2, 3/4, 7/4 and 1. In particular neither selected transition relies on cutoff instability at a band edge. At θ=0 both soft matrix elements vanish. The compression of F to span(v,w) is diag(1,−1), and uᵗFw=√6 ε. Therefore the two squared matrix elements are 6ε² sin²θ and 4 sin²θ cos²θ, respectively. The latter receives the lower-endpoint Gibbs factor λ_v^N/(1+λ_b^N+λ_v^N+λ_w^N), bounded strictly below for fixed T. The full band mass is Θ_T(sin²θ), zero at θ=0. In terms of δ=||T_θ−T_0|| it is Θ_T(h²δ²). For instance a rotation with sinθ=h⁻² has δ=h⁻³ but creates a shell of order h⁻⁴, not h⁻⁸. This family requires δ=O(h⁻⁵) to preserve h⁻⁸ using unweighted error alone; it does not show that this accuracy would suffice for arbitrary transfers. The same shell's inverse-fifth cost is Θ_T(h⁷δ²).

A smooth nonnegative window that remains positive at the center cannot remove this example. The missing information is control on excited-band off-diagonal source matrix elements, not merely eigenvalues, vacuum overlap or unweighted norm. This complements the [actual Wilson vacuum-dark example](2026-12-03-actual-wilson-vacuum-dark-thermal-transition.md) by fixing both the multiplication mark and the entire spectrum and quantifying error sensitivity. It leaves open whether the genuine compact law has cancellations or a small enough source-weighted comparison at physical logarithmic coupling. It supplies no result about a mass gap, physically normalized stress, or manuscript originality. Numerical checks corroborate arithmetic; the positivity and rotation arguments above are analytic and not externally reviewed.
