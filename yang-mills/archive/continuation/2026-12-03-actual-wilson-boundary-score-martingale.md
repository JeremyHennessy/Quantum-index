# The full interacting boundary response has a martingale derivative paid by magnetic susceptibility

December 3, 2026. About an arbitrary **actual interacting** side Wilson transfer at the zero crossing interface, the magnetic derivative of the centered-return predictor has a genuine martingale score. Its integrated error costs the square root of k times the single-face static susceptibility, not k times a ground-vector derivative. An exact reversible split further isolates the low-energy endpoint term from the connected interior response. Neither the needed physical susceptibility bound nor long-distance stress decay is assumed.

## Actual normalized kernel and exact score

Use the positive partially Gauss-projected transfer B of one interacting block, normalized by its unique positive top; retain all of its actual intra-block Wilson magnetic action. Let Ω be its invariant L²-normalized vacuum, μ=Ω² dHaar and K(U,dV)=B(U,V)Ω(V)dV/Ω(U) the reversible Doob kernel. On invariant functions write D for this neutral Markov operator. Let W be any bounded real gauge-invariant spatial magnetic multiplication (in particular Re U_p for a genuine face). Activate a dimensionless coupling g via T_g=exp(g W/2) B exp(g W/2); if choosing an additive Wilson-coupling variation use the corresponding β scale in g. A scalar part of W cancels in normalization. Write A_g=T_g/Λ_g, K_g its normalized vacuum Doob transform, W_c=W−E_μ W, and φ=Ω'_0/Ω.

All statements here are at finite regulator with simple isolated top. Bounded kernel derivatives and the positive continuous vacuum give legitimate differentiation of the conditional kernel; on each fixed compact finite chart Ω has a positive minimum. Differentiating the eigenstate equation gives on zero-mean invariant functions
```
φ = (1/2)(I+D)(I−D)^(-1) W_c .
```
This is the exact finite-step susceptibility normalization, not a Hamiltonian approximation. The actual transition score (kernel derivative density relative to K) is
```
S(U,V)= (W_c(U)+W_c(V))/2 + φ(V)−φ(U).
```
The first term differentiates the two magnetic half-factors after subtracting the derivative of Λ; the second differentiates the ground-state transform. For each U, E_K[S(U,V)|U]=0 by the Poisson equation (I−D)φ=(I+D)W_c/2, equivalently by stochastic normalization of K_g. Thus the path score S_k=Σ_(j=0)^(k−1) S(U_j,U_(j+1)) is an actual square-integrable martingale sum under the original stationary path law. Its increments are orthogonal even though the Wilson configurations are not independent.

## Susceptibility price and reversible split

Under stationarity the endpoint interchange sends the symmetric part of S to itself and its antisymmetric part to minus itself. Their L² cross term is zero. Exact calculation yields
```
χ = E S(U_0,U_1)²
  = (1/2)<W_c,(I+D)W_c> + 2<φ,(I−D)φ>
  = <W_c,(I+D)(I−D)^(-1) W_c> .
```
The finite-state information identity has a direct precedent in [Nagaoka, §4 Theorem 3, Eq. (11)](https://arxiv.org/pdf/1701.06119#page=3). Here the exact susceptibility equals d²_g log Λ_g|_0 by simple vacuum differentiation of the symmetric tilt; it is the exact **inverse-first** static susceptibility, not ||φ||² (inverse second). Thus E S_k²=kχ without a cross-time factor. It is a finite-regulator identity, not a bound on χ in the physical limit.

For the actual open-link cosine w(U,V)=Re[u(U)^*u(V)], let m_(g,k)(U)=E_(K_g)[w(U,U_k)|U]. The original marked link does not depend on g and |w|<=1. Differentiating at **fixed starting U** yields
```
m'_k(U)=E[(w(U,U_k)−m_(0,k)(U)) S_k | U].
```
Consequently ||m'_k||²_(L² μ)<=kχ, by conditional Cauchy–Schwarz using conditional variance of w bounded by one. More explicitly for any real H∈L²(μ),
```
|E[H(U_0) m'_k(U_0)]|
 <= sqrt(kχ) · [E H(U_0)² (w−m_(0,k)(U_0))²]^(1/2).
```
This is the conditional-field derivative in the **original stationary reference law**. If taking a derivative of a μ_g-centered expectation or covariance also include its marginal derivative dμ_g/dg=2φ μ; the formula does not hide that difference.

Split S_k=L_k+φ(U_k)−φ(U_0), where L_k is the trapezoid-weighted sum of W_c along the k-step path. The entire path law reverses under stationarity, L_k is symmetric under reversal, and the φ difference is antisymmetric. Thus E L_k²<=kχ. Keeping the exact symmetric w and any real H, the endpoint term in E[H m'_k] has the precise reversible form
```
(1/2) E[w (H(U_0)−H(U_k))(φ(U_k)−φ(U_0))] .
```
Its absolute value is at most
```
[<H,(I−D^k)H> <φ,(I−D^k)φ>]^(1/2)
 <= [<H,(I−D^k)H> · kχ/2]^(1/2).
```
The last step follows from 1−D^k<=k(1−D) and 2<φ,(I−D)φ><=χ. If H is in a bounded physical neutral band E<=E_*, this endpoint term costs at most k sqrt(a E_* χ/2)||H||. The interior term is the actual E[(H(U_0)+H(U_k))w L_k/2]; it is not zero by reversibility. Two-sided invariance or separate endpoint control cannot bound its relative physical size.

## Status

The fixed-regulator derivative gain is a real interacting result with the side magnetic bulk already in place. For returns k of order beta it requires a physical susceptibility bound and the appropriate signed normalized test, and does not by itself control the remaining centered predictor, especially after the dense interface sum and physical rescaling. No stationary substitution into the complete pinned finite-period stress trace has been made. The [known static magnetic obstruction](2026-12-03-actual-magnetic-tangent-infrared-obstruction.md) still applies: an inverse-first pressure bound alone cannot pay the missing inverse spectral moment. The next useful route must bound the connected interior term or a separately qualified physical spectral weight, not differentiate unweighted pressure again. Independent internal review checked the martingale, exact curvature, endpoint symmetry and finite-regulator scope. [600 finite checks](verify-wilson-boundary-score-martingale.mjs) exercise finite reversible models only.
