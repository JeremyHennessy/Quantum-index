# The common singlet projection gives a logarithmic-period threshold for the local strip seam

December 7 UTC · Track A C/D1 · base `bb167e08a8d7525c6cdfe6ab85a911c7ddf01453`.

The local spatial mark in the [fully magnetized compact SU(2) strip](2026-12-07-isotropic-long-lag-shell-seam-obstruction.md) had too large an error for a fifth-inverse shell at fixed thermal aspect ratio. The [signed dipole](2026-12-07-isotropic-spatial-dipole-seam-normalization.md) lost the same two width-powers from the source. Here the unchanged original mark can meet the seam error budget on the same benchmark by extending the period, and one can calculate the threshold and both sides of it.

Use the same exact compact law and ordered fixed-width weak-coupling limit. Let i/h→a interior, t/h→f>0, with f sufficiently small below, N/h=α log h+O(1/h), α>0, c=π√g. Write ε_j,w_j,b_j=e^(−N ε_j) as in the earlier report, q=b₁ and E=h ε₁→c. Then q²=h^(−2αc)(1+o(1)). At both lags ℓ=t,2t,
```
h⁴ q⁻² { C_N(ℓ)−C_vac,h(ℓ)−V_angle }
  → K(x) = 4W A(x) cosh(cx) + W²[3cosh(2cx)+1],
x=ℓ/h→f,2f, W=c sin²(πa),
A(x)=Σ_{j≥1} cj sin²(πja)e^(−cjx).
```
Here V_angle is the time-constant variance of the twist-conditioned mean. Therefore the lag difference has coefficient K(f)−K(2f)>0 for small fixed f, because A(x)∼1/(2cx²) and the other factors are bounded near zero. In particular the unmodified-source fifth-inverse shell comparison error scales as h^(1−2αc): tends to zero for α>1/(2c), stays nonzero at equality, and grows below it. This is a seam error, not a bound on the vacuum shell itself.

## Why the first thermal power cancels

The positive Gauss twist density is W_θ/Z relative to class Haar with W_θ=∏ (1−b_j)²/(1−2b_j cosθ+b_j²). For j≥2, ε_j−ε₁≥κ(j−1)/h uniformly at large h: use a global linear lower bound ε_j≥a₀j/h for large j and finite-mode convergence for the remaining indices. Consequently weighted sums of higher b_j/q tend to zero even with fixed polynomial j factors and e^(2t ε_j) (use t/h bounded and ε_j≤cj/h). Also h² w_j≤Cj. Thus uniformly W_θ=1+2q(cosθ−1)+o(q). The winding matrix Δ has linear part Σ_j w_j b_j [e^(−ℓε_j)R+e^(ℓε_j)R⁻¹]. Its trace has exact zero **Haar** average, since E tr R=1+2 E cosθ=0. In the projected trace the product with the first-order density gives q² from j=1 only; the single-mode second winding at j=1 also contributes q². Explicitly E cosθ=−1/2, E cos²θ=1/2, E cos(2θ)=0; thus E[(1+2cosθ)2(cosθ−1)]=1, and E tr R²=1. Including the factor 2cosh(ℓε₁) yields 4W cosh(cx) for the scaled trace. The second-order exponential remainder and all higher-mode cross terms are o(1) after the scaling, by the same tail bounds. For the squared matrix Wick term, h²Δ/q tends uniformly to W[e^(−cx)R+e^(cx)R⁻¹]. Its mean half squared norm is W²[3cosh(2cx)+1]. The remaining Wick term is the product of the mean trace and h²G→A. This computes the coefficient without discarding the twist or borrowing a vacuum gap. Removing the common projection would generally retain a first-order thermal term.

For each fixed h,N,t the original compact marked Hilbert–Schmidt and simple vacuum comparison still apply. A diagonal choice of β(h) can make the compact approximation o(h⁻⁴ q²). No joint bound for logarithmic β(h), no native trace identification, no four-dimensional mixing claim, and no uniform full continuum or volume limit is proved. This longer-period benchmark only removes one thermal comparison obstruction. The fixture separates the exactly vanishing linear Haar part to avoid loss of numerical precision; 54 checks.
