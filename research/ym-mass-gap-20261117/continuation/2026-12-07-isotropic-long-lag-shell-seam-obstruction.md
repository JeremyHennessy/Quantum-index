# A long-lag isotropic Wilson seam error outlives the inverse-fifth shell budget

December 7, 2026 UTC · C/D1 · base `ad94823d1e1651376187f5fb5194e9f810d27129`.

The [fixed-lag test](2026-12-07-isotropic-local-thermal-seam-lag-obstruction.md) left open whether measuring only at reciprocal-frequency lags makes a period proportional to that lag sufficient for an absolute-error transfer. For the same actual compact, fully magnetized SU(2) strip family and same local spatial action mark, the positive nonstatic thermal–vacuum correction is now of order width⁻⁴ at lags proportional to width. This is too large for an inverse-fifth shell estimate by direct absolute long-lag transfer.

## Why long lags are an attractive test

For a positive initial-Boltzmann frequency measure, write the original-period connected covariance with its zero-frequency plateau removed using the forward plus backward images. The kernel of C_N(t)−C_N(2t) is
```
(e^(−tω)−e^(−2tω))(1−e^(−(N−3t)ω)).
```
It is nonnegative when N≥3t and, for N≥4t, bounded below by a universal positive constant on [1/t,2/t]. This pays the backward image without inversion. The vacuum has the first factor alone. This positive band majorant is not a method to isolate exactly one band. Nor is lattice frequency itself the invariant mass variable of the native source.

## The strip theorem

Use the same equal-coupling compact strip, original common Gauss projection and F_β=β times the deficit of one fixed face i, as in the fixed-lag test. Take β→∞ at each fixed h,N,t; subsequently N/h→T>0, i/h→a∈(0,1), and t/h→f with 0<2f<T. The large-width limit below is for each fixed f; take f↓0 only afterwards. Write c=π√g for path length g, E_j=cj, W_j=cj sin²(πja), b_j=e^(−TE_j), and let μ be the angle law with Haar density proportional to ∏_j (1−b_j)²/(1−2b_j cosθ+b_j²). Put
```
A(x) = Σ_{j≥1} W_j e^(−x E_j).
D_θ(x) = Σ_{j≥1} W_j [ e^(−xE_j) b_j R(I−b_j R)^(−1)
                      + e^(xE_j) b_j R^(−1)(I−b_j R^(−1))^(−1) ],
```
where R is the SO(3) rotation at angle θ. Conjugacy changes neither the trace nor the Frobenius norm. The previously derived winding formula gives h²G_h(t)→A(f) and h²Δ_{h,θ}(t)→D_θ(f). Indeed hε_j→E_j and h²w_j→W_j for each j; uniformly hε_j≥c₁ j and h²w_j≤Cj. The vacuum sums are dominated by Cj e^(−c₂fj); the winding sums have uniform summable bounds Cj exp(−c₃(T−2f)j) for both lags and all angles. The angle product converges uniformly and stays bounded above and away from zero because the b_j have uniform geometric decay. Thus all subsequent averages and squared norms converge.

The conditional mean term cancels exactly from the lag difference, since the observed norm square is invariant under the time twist. Subtract the same-width vacuum lag difference. With d(x)=E_μ tr D_θ(x) and R₂(x)=E_μ ||D_θ(x)||_F²/2, Wick gives
```
lim h⁴{ [C_N(t)−C_N(2t)] − [C_vac,h(t)−C_vac,h(2t)] }
  = L(f) = A(f)d(f)−A(2f)d(2f) + R₂(f)−R₂(2f).
```
The trace is even because the trace of every power of the rotation equals that of its inverse. Its second derivative is angle-uniformly bounded for |x|≤T/2 by summing Cj³e^(−TE_j/2). Thus d(x)=d(0)+O(x²), and R₂(x)=O(1). Moreover d(0)≥2W₁ b₁²/(1−b₁)>0: the tilt is nondecreasing in cosθ, each transverse real winding sum is likewise nondecreasing, and the Haar average uses E cosθ=−1/2 and E cos(kθ)=0 for k≥2. This is the same monotone one-angle argument, now on a uniformly convergent infinite product.

The geometric identity Σ j z^j=z/(1−z)² and sin²(πja)=(1−cos(2πja))/2 yield
```
A(x) = (2c x²)^(−1)+O(1)   as x↓0.
```
The oscillatory part remains bounded since a is strictly interior. Therefore L(f)=3d(0)/(8c f²)+O(1)>0 for all sufficiently small fixed f, chosen also with 4f<T. The θ-dependent squared-matrix term cannot cancel it in this regime; this is why treating the projected thermal covariance as an unprojected scalar would be unnecessary and incorrect.

For each fixed h,N,t the previously verified marked compact Hilbert–Schmidt comparison and simple vacuum projection apply to both arcs (all lengths positive). A diagonal compact β(h) can therefore make the errors o(h⁻⁴). This asserts no joint uniformity in β,h. The fixture tests the three rotation components, finite-mode limits, small-f coefficient and band kernel; these are numerical diagnostics, not the compact proof.

## Decision

For this family an absolute thermal–vacuum lag-error budget times t⁵ grows linearly in h when f is fixed. That **rules out the needed o(t⁻⁵) error for this proportional-period comparison**, not a different volume/period order, a signed cancellation for the complete native stress, or a bound using extra interacting input. The strip does not model four-dimensional infrared dynamics; the result supplies neither a native trace inverse moment nor a gap. Having hit the same mechanism at fixed and proportional lags, pivot away from merely changing observation time at fixed period/width. Next test a genuinely source-weighted comparison or a separately justified longer-period regime with quantitative uniform errors.
