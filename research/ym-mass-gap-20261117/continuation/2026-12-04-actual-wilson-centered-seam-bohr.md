# Centered same-period Bohr stability under an actual magnetic seam change

December 4, 2026 UTC. Track A C/D1. The [zero-seam Wilson result](2026-12-03-wilson-interface-charged-period-tail-and-spectator-cancellation.md) cancels the spectator for bounded Bohr filters, but its nonzero-activation comparison was only for path observations. Here a continuous change of the genuine magnetic seam is controlled for **Bohr filters on all endpoint energies**, at the same original period. The quantitative budget is a centered single-cut (L^r) cost together with a signed path cost. No smallness of those costs at full seam strength is assumed or proved.

## Genuine transfer and centered normalization

Use the finite isotropic Wilson path at an original compatible period N divisible by four, changing only a bounded magnetic slice multiplier (V) on specified spatial seam plaquettes, with sign included in (V). The real parameter (	heta) gives (T_	heta=e^{	heta V/2}T_0e^{	heta V/2}) on the physical Gauss-invariant space. Its kinetic part is injective there and the positive path kernel is the original one with the chosen activated weights. At fixed regulator, all multipliers are bounded. Use (A_	heta=T_	heta/(operatorname{Tr}T_	heta^N)^{1/N}), so (operatorname{Tr}A_	heta^N=1), (|A_	heta|le1), and no period is changed. This scaling shifts each physical energy by the same constant and multiplies every half-period source kernel by the inverse square root of the original partition function, preserving its normalized Bohr weights.

Let (c_	heta=operatorname{Tr}(V A_	heta^N)), the ordinary one-slice expectation in this same period, and (W_	heta=V-c_	heta). Differentiating the period trace using cyclicity gives
```
dA/dθ = (WA+AW)/2 .
```
Use the complete original real signed path mark (F), with coefficients and normalization held fixed as the seam is varied. Its packet is (H=A^g B_	heta A^h), (g+h+d=N/2=L_0), (d) the number of marked steps. Assume (dle N/4); (g,h>0) and for uniform constants assume both are bounded below by fixed fractions of N. No derivative of a recalibrated source is implicitly included.

## Imaginary powers in a padded Schatten norm

Regularize only the imaginary powers (U_y=(A+zeta I)^{iy}), with (zeta>0). In the A eigenbasis put (alpha_i=lambda_i+zeta), (s=log(alpha_i/alpha_j)). The derivative's Schur symbol multiplying (W_{ij}), apart from the unitary column phase (alpha_j^{iy}), is
```
m_y(s)[1−2ζ/(α_i+α_j)],
m_y(s) = (1/2)(e^(iys)−1)coth(s/2),
m_y(0)=iy.
```
This is the divided-difference formula for the analytic function (x^{iy}) on the regularized positive spectral interval, with the relative perturbation ((WA+AW)/2). The factor in brackets has Schur norm at most two on every Schatten class: the subtracted term is the Laplace average (2zetaint_0^infty e^{−talpha_i}e^{−talpha_j}dt) of conjugations and has norm at most one. Put (w(s)=|s|/(e^{|s|}-1)), continuously extended at zero. Then
```
m_y(s) = (1/2) sign(s)(e^(iys)−1) + w(s)(e^(iys)−1)/s .
```
For (1<r<infty) the first term has uniformly bounded Schur (S_r) norm by [Kwapień–Pełczyński triangular projection](https://doi.org/10.4064/sm-34-1-43-67), subtracting the two triangular truncations (equal eigenvalue blocks have sign zero). Phases are isometric conjugations. The second term is a Fourier multiplier of total variation O(|y|): (win H^1(mathbb R)) gives integrable Fourier transform by Cauchy–Schwarz, and ((e^{iys}-1)/s=iint_0^y e^{ivs}dv). This is a weighted Schatten assertion, not a uniform unpadded operator-norm assertion for the logarithm. Finite-rank truncations and bounds uniform in size justify the Schatten identities in the compact Wilson space.

For (b>0) and (r=N/bge4), multiplication by (A^b) commutes with the column phases and the Schur operation. [Araki's trace inequality](https://doi.org/10.1007/BF01045887) then gives
```
||(∂θ U_y) A^b||_(S_r)
 ≤ C_r(1+|y|) ||W A^b||_(S_r)
 ≤ C_r(1+|y|) [Tr(|W|^r A^N)]^(1/r).
```
The final factor is the centered ordinary Wilson slice (L^r) norm; the adjoint handles the other ordering. No Gibbs ratio from a shorter period is used.

## Original signed source and numerical window bound

To differentiate the left endpoint phase, split (H=A^b C A^c) with (C=A^x B_	heta A^{N/4-d-x}) padded to length (N/4), (b+c=N/4), and use (b>0) as large as possible up to (min(g,N/4)). This is feasible because the two genuine outer pads sum to (N/2-d). Use the analogous split from the right for its phase derivative. Define (q_2=|H|_2) and (q_{4,pm}=|C_pm|_4). Schatten Hölder uses the exact same-period powers (1/r+1/4+c/N=1/2); the (A^c) norm is one in these units. Thus a derivative of either phase on the packet costs (C_r(1+|y|) q_{4,pm}|W|_{L^r(	ext{cut})}). This avoids a dependence on external common-energy level counting.

Differentiating the packet itself inserts the signed path mark (Fsum_j w_j W(X_j)), with endpoint weights (1/2) and interior weights one. By conditional Jensen for the positive half-path given its two endpoint fields,
```
||dH/dθ||_2² ≤ E_(original period,θ)[ |F|² |Σ_j w_j W(X_j)|² ] =: s_θ².
```
Indeed integrating the two equal half-kernels at those endpoints gives exactly the actual full-period cut marginal. This controls a path product, not a claim that the seam time correlations decay.

For a Bohr filter (f) with finite absolute Fourier moments (M_0=int|hat f(t)|dt), (M_1=int |t||hat f(t)|dt), use the original signed matrix-element-square representation with opposite imaginary powers and (y=t/a). Differentiate the regularized trace pairing, estimate each term as above, integrate on the real activation interval, then let (zetadownarrow0). The phases converge strongly on the injective physical support, and the uniform bound justifies the finite-difference comparison without unregularized norm differentiability. The change in the complete normalized Bohr weight is bounded by the integral over (	heta) of
```
2 M₀ q₂ s_θ
+ C (M₀+M₁/a) q₂ Σ_(±) q_(4,±) ||V−c_θ||_(L^(r_±)(cut)).
```
The constants depend only on the padding fractions and Fourier convention. The bounds use the *actual* positive kernels for derivative envelopes and never assume a positive signed source. In particular (q_2,q_{4,pm}le|F|_infty) from domination by the corresponding actual half- and quarter-path kernels and expansion of the two- and four-factor traces. Also (s_	hetale L_0|F|_infty|V-c_	heta|_{L^2(	ext{cut})}), or the actual centered time-covariance sum can be used instead. Shrinking a fixed smooth window to width ε incurs (M_1) of order ε^-1.

This proves a nonzero-seam **spectral** comparison on activations that pay the displayed budgets. Combined with the zero-seam result it gives a sufficient quantitative comparison with the internally interacting block, without a total high-common-energy cutoff or an exterior heat ratio. It does not show that the budgets remain small through the original full-strength seam at fixed physical scales, nor provide new control of the missing trace moment. A varying path mark would need its own derivative term. Independent internal review checked original-period scaling, regularization, operator exponents, and the centered budgets. [The fixture](verify-wilson-centered-seam-bohr.mjs) checks 450 exact centered path/trace identities or inequalities and 7,007 numerical symbol decompositions, not an actual Wilson low-frequency measurement.
