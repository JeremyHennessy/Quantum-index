# A positive finite latent midpoint for the genuine periodic Wilson transfer

December 3, 2026. A fully discrete **nonnegative latent kernel** can replace each genuine blank Wilson kinetic step with an arbitrarily high mesh-power price at logarithmic running. The integrated finite-rank kernel remains exactly gauge invariant; the latent space is finite in both radius and angle. This retains the complete signed source in untouched windows and preserves any genuinely light physical band. It is a representation in which to pursue neutral dynamics, not a mixing estimate.

## Positive feature cubature with relative error in every configuration

For one true SU(2) link use unit quaternions u,v and the exact [Gaussian auxiliary split](https://arxiv.org/pdf/1409.8442#page=2). For b=√β, Z=r w standard in R⁴ with radial law χ₄ and Haar angle w on S³, the half-feature is
```
q_r(w,u)=exp(−β−br) exp[br(1+w·u)] .
```
Its Gram is C(u,v)=exp[−β(1−u·v)]. Fix L>0. Keep r≤R_L b and truncate the exponential of the nonnegative variable br(1+w·u) to its k-th Taylor partial sum, k=ceil(A_L β). Call the resulting positive function q_{r,k}. On this radial interval uniformly, q_{r,k}≤q_r and q_{r,k}/q_r≥1−e^(−L'β), with L' as large as wanted by taking A_L large: the relative remainder is a Poisson upper tail with parameter at most 2 R_L β; Chernoff gives an exponential rate proportional to β. The discarded radial Gram mass is bounded by
```
exp(−2β) E[1_(r>R_L b) exp(2br)]
```
since |u+v|≤2. Completing the square in the χ₄ radial integral makes this term at most exp(−L'β) C(u,v) uniformly for R_L large, using C(u,v)≥exp(−2β). Increasing the fixed constants to absorb factors gives
```
0 ≤ C(u,v) − C_k(u,v) ≤ e^(−Lβ) C(u,v),
C_k = ∫_(r≤R_L b) q_{r,k}(w,u) q_{r,k}(w,v) ρ(dr) dw .
```
The difference is also PSD. For each r the zonal kernels q_{r,k} and q_r, regarded as operators on S³, are positive and commute: each term (1+w·u)^j is a tensor-power Gram, and zonal operators on the sphere are scalar on the harmonics. Their difference is PSD by the positive tail series. Therefore q_r²−q_{r,k}² is PSD in operator composition. Integrating in r, including the omitted positive Gram, gives PSD of the one-link difference. Kernel order and operator order are distinct claims here.

Apply [positive moment cubature, Bayer–Teichmann Theorem 2](https://people.math.ethz.ch/~jteichma/tchakaloff120405.pdf) to angular polynomials of degree ≤2k on S³ and to radial polynomials of degree ≤2k against 1_(r≤R_L b) exp(−2β−2br)ρ(dr). These degree limits suffice for the product of the two truncated features. The angular moment space has dimension O(k³) by spherical harmonics (or reduction modulo |w|²−1); the radial space has dimension 2k+1. Product quadrature has at most O_L(β⁴) nodes, weights strictly positive, and represents C_k **exactly**. Thus C_k is a finite sum of products of two identical nonnegative feature functions of the endpoints, not just a finite-rank PSD kernel whose arbitrary factors may change sign. It remains exactly invariant under simultaneous left and right link rotations because the quadrature reproduces the invariant integral; no representation of the full continuous gauge group on the finite node labels is asserted.

## Genuine Wilson steps, full signed windows, and the retained finite operator

Tensor the approximation over the chosen links, with r/w finite on all links when compressing a full step. Multiplying by the unchanged positive spatial half-action and projecting both endpoint variables by the full Gauss projector yields T_k=B*B on a fully compressed step, with nonnegative features of B (gauge average each feature after the spatial multiplier). For m replaced links the error D=T−T_k is PSD by tensor comparison and gauge conjugation and satisfies pointwise
```
0≤D≤δ T,   δ=1−(1−e^(−Lβ))^m≤m e^(−Lβ).
```
Thus its operator norm is ≤δΛ, and its normalized S_N norm on the original even period is at most δ by positive kernel domination of the even trace. T_k similarly costs at most one in original normalized S_N. Min–max pairs any bounded true vacuum-relative physical energies with error O(δ/a) on the same finite regulator (for δ sufficiently small, bounded physical energies). The PSD comparison does not require a separation inside the low band.

For each eligible original blank step spend its original S_N ratio and telescope, keeping each complete signed window and its paid pads untouched. The relative-to-original-partition numerator change is at most the product of original paid source budgets times the sum of δ over steps. The partition version with identity windows has the same comparison; division is allowed once the relative error is small. This applies for each fixed compatible physical transverse size and period in the ordered mesh limit, where the total number of replaced links and steps is O(a^(-4)); choose L for any required mesh power when β/log(1/a) tends to a positive constant. No simultaneous infinite-volume estimate follows.

On a block of fully compressed blank steps the same dynamics is described by the finite positive matrix BB*: T_k^ℓ=B*(BB*)^(ℓ−1)B for ℓ≥1. Its nonzero spectra agree; it is strictly entrywise positive on nonzero features, so a Perron/ground normalization makes it a genuine reversible finite Markov matrix at each fixed regulator. Signed original source windows remain signed connecting operators on such a representation. Applying the same proof to products of partitions with signed windows does not replace the native signed observable by a nonnegative one. A growing finite positive latent description supplies neither a uniform transition contraction nor a uniform bound on overlaps in the retained neutral sector.

This uses classical Gaussian auxiliary fields, positive Taylor features and Tchakaloff cubature; [previous dense radial-only reduction](2026-12-03-actual-dense-positive-radial-compression.md) retains the full continuous angles. The new scoped comparison is a discrete finite **nonnegative** hidden step with invariant integrated kernel, actual same-period signed comparison, and polynomial per-link node count, not novelty for cubature or finite rank alone. It is compatible with massless limits. Internal independent review verified all positivity, both orders, and exact equivariance of the integrated kernel. [Exact small-angle cubature fixture](verify-wilson-positive-angular-cubature.mjs) checks 70 spherical monomials on a 24-node rule for Taylor degree two, not general existence or a Wilson simulation.
