# Actual matched Wilson kinetic–magnetic derivative cancels at first order in the two-low band

December 4, 2026 UTC · Track A / D1 · base `7b17a05172f8eadffb2bdd1c299a6a2fc49567d9`. The [local even plaquette control](2026-12-04-wilson-even-plaquette-soft-vacuum-control.md) ruled out parity-only suppression. Here a *specific combined derivative* on a different genuine compact Wilson family has a quadratic low-band amplitude bound. The cancellation pays high electric-label leakage before restricting the transfer. This is not the isotropic continuum or the native stress trace.

## 1. Matched original Wilson family

Fix a finite spatial graph with the usual finite Wilson spatial plaquette set, physical gauge projection, SU(2), and positive fixed lattice spacing a. Use t=1/β_temporal→0 and spatial coupling ε=κt for nonnegative fixed κ (positive for an interacting test). On the physical space set
```
V=κ Σ_p half-trace(U_p),     M_t=exp(tV/2),
T_t=M_t K_t M_t,             A_t=T_t/Λ_t,  Λ_t=||T_t||.
```
K_t is the normalized product Wilson temporal link convolution restricted to physical singlets. The signed one-step mark t∂_t T_t differentiates this **same** family: temporal β decreases with t and spatial coupling proportional to t increases. Both halves of the spatial mark are included. Differentiating the scalar kinetic normalization is part of the normalized action; changing it or differentiating Λ_t only adds a multiple of T_t to the same-page insertion and hence has no off-diagonal effect. No linearization of the Wilson measure is used.

## 2. Uniform single-link and product defect bounds

The link eigenvalue r_j is I_(j+1)(1/t)/I_1(1/t) at highest weight j and equals the expectation of the normalized character f_j. It lies in (0,1], with r_0=1. With θ∈[0,π] the radial law is proportional to sin²θ exp(cosθ/t). Its fixed moments obey Eθ^(2q)=O(t^q) by Gaussian localization. More precisely Eθ²=3t+O(t²), Eθ⁴=15t²+O(t³) by Laplace expansion at zero, yielding Cov(θ²,cosθ)=−3t²+O(t³). These follow with the Gaussian sin²θ volume factor after θ=√t x; the θ≥t^(2/5) contribution is exponentially small up to polynomial factors. This calculation uses t→0 at fixed group, not a harmonic identification of physical modes.

The identity f_j=(j+1)^−1 Σ_(m=−j,−j+2,…,j) cos(mθ) gives the uniform Taylor bound f_j=1−c_j θ²+O(c_j² θ⁴), c_j=j(j+2)/6, for j≥1, by the cosine remainder and |m|≤j. Also t∂_t r_j=−Cov(f_j,cosθ)/t. Writing the covariance of the remainder with cosθ as a covariance with −(1−cosθ) adds a power t, because Eθ⁴(1−cosθ) and Eθ⁴ E(1−cosθ) are O(t³). Therefore
```
1−r_j = 3c_j t + O((c_j+c_j²)t²),
t∂_t r_j = −3c_j t + O((c_j+c_j²)t²).
```
For c_j t below a small fixed threshold, 1−r_j≥c c_j t, so the defect t∂r_j−(r_j−1) is bounded by C(1−r_j)². For higher j, use I_n−I_(n+2)=2(n+1)t I_(n+1)>0 and choose a lower same-parity j₀ of order t^(−1/2) in the small-threshold range. Then 1−r_j≥1−r_(j₀)≥c>0. Meanwhile |f_j|≤1 and E(1−cosθ)=O(t) give |t∂r_j|≤C uniformly. The j=0 case is exact. Together these prove for all j
```
1−r_j ≥ c min(t j(j+2),1),    |t∂_t r_j−(r_j−1)|≤C(1−r_j)².
```
For a fixed number m of links let k=∏r_j and d_j=1−r_j. Then d_j≤1−k and the telescoping difference between the product derivative's linear part and k−1 is at most (Σd_j)². The sum of link remainder bounds is also at most C_m(1−k)². This supplies an operator factorization on the physical product representation basis:
```
R_K=t∂_t K_t−(K_t−I)=(I−K_t) D_t (I−K_t),  ||D_t||≤C_m.
```
No cutoff or uniform link representation assumption is made.

## 3. Physical low-band cancellation, with leakage paid

Fix a dimensionless bounded window e; let P be the spectral projection of the actual normalized physical transfer onto E≤e t/a, where E=−log(A_t)/a. Since Λ_t=1+O(t), ||(T_t−I)P||≤C_e t. The key product identity is
```
(I−K_t) M_t P = M_t^(−1) (M_t²−T_t) P .
```
This bounds the left by C_e t even though M_t can move vectors into unbounded link labels. Consequently ||P M_t R_K M_t P||≤C_e t². The actual derivative is exactly
```
t∂T_t−(T_t−I)=M_t R_K M_t+I−M_t²+(t/2)(V T_t+T_t V).
```
On P, I−M_t²=−tV+O(t²) and the two anticommutator terms yield +tV+O(t²), with P inserted on both sides. Thus
```
||P[t∂T_t−(T_t−I)]P|| ≤ C_e t² .
```
The subtracted T_t−I has only equal-energy blocks, so the **whole selected nonzero-Bohr part** can be bounded by the remainder. Indeed ||T_t−K_t||=O(t) and min–max show the number of selected eigenvalues is at most the number of product-convolution eigenvalues ≥1−C_e' t. The link lower bound forces each such j to remain bounded for this fixed graph and e. Hence rank(P)≤C_(e,V,graph) uniformly, and the squared Hilbert–Schmidt norm of the selected nonzero-Bohr matrix entries is O(t⁴), including both orientations. Multiplication by genuine blank powers of A_t at either end does not increase that bound. In every compatible original periodic page whose separated spectral formula has nonnegative powers, vacuum-relative heat weights are ≤1 and the original partition trace is ≥1. Thus the selected physical same-period two-low mass of the matched derivative insertion is **O(t⁴)** without a vacuum substitution. This is an upper bound on the stated window, not a pointwise frequency power as two energies coalesce inside it.

## 4. Scope and controls

For κ>0 the kinetic and magnetic infinitesimals compete at order t, and the cancellation uses their actual matched coefficients. It does not contradict the unscaled local plaquette countercontrol or the prior fixed-strong-coupling isotropic bare-source result. This family has spatial β shrinking to zero, whereas the sought fixed-physical-scale Wilson pages run isotropically to logarithmic weak coupling. Constants depend on fixed volume and window; there is no assertion for large common energies or the complete normalized signed stress source. Even t⁴ mass in this window need not pay a kernel of size t⁻⁷, and coalescing much smaller frequencies require additional control. Maxwell and hidden-state controls therefore remain live. Next test whether the literal native combined marker has a commutable leading term on the actual physical pages, rather than treating this anisotropic matching as the answer.

[Fixture](verify-wilson-matched-weak-temporal-derivative-cancellation.mjs) passed 840 exact rational noncommuting-matrix identities and 3,536 numerical normalized SU(2) character and product checks. The operator estimate is proved above; the numerical finite tests are not Wilson sampling. Separate internal referee verified the derivative sign, thermal covariance remainder, same-parity tail, compressed leakage, and finite-rank physical use. No external review, deployment, or frozen manuscript change.
