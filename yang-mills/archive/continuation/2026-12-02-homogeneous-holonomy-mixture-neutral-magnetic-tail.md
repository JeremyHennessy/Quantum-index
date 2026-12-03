# Homogeneous winding-holonomy averaging leaves a sharp neutral magnetic tail

2026-12-02 UTC. Research only. This tests whether mixing homogeneous thermal winding holonomies, after controlling their charged modes, could by itself extinguish collective neutral information. It cannot in the conditional weak-limit benchmark. This is not a bound on the interacting physical trace.

## Actual Wilson starting point and change of limits

Use the compact SU(2) spatially open, temporally periodic, homogeneous noncentral winding-angle conditional density of [the fixed-geometry determinant](2026-12-02-compact-constrained-holonomy-fluctuation-determinant.md). At each fixed lattice geometry and fixed class angle θ in (0,π), the actual compact Laplace limit in its reduced gauge has independent Cartan and charged Gaussian blocks. The color decomposition at that point is a coordinate calculation; the full energy observable is color invariant. The charged block has shifted temporal phases ±2θ; the neutral block has the ordinary periodic difference. This is the usual charged/neutral winding mechanism (cf. [Weiss's primary thermal calculation](https://doi.org/10.1103/PhysRevD.24.475)). In the neutral block the pointwise prescribed winding removes the static temporal potential, **not** the static spatial curls.

Below we analyze the associated continuum Gaussian model on R³ × S¹_P, at fixed finite circumference P, obtained by using the continuum Gaussian Hessian of these blocks. The result is stated directly for that model. It uses neither uniform compact Laplace remainders with growing geometry, nor any exchange of the logarithmic Wilson continuum limit with fixed-geometry β→∞, nor the true interacting marginal on nonhomogeneous holonomy profiles. Even agreement of actual compact finite-dimensional Gaussian marginals does not justify those exchanges.

## Quantitative bound for the complete squared-curvature scalar in this model

Let Q(x) = (1/2)∑_{a,i<j} :Fᵃ_ij(x)²: with all six coordinate planes and conditional Gaussian centering. The notation denotes separated Wick covariance, equivalently the limit of regularized insertions off the diagonal; no finite pointwise self-variance is asserted. For equal time points separated by r e₁, real Wick contraction gives C_θ(r)=Cov_θ(Q(0),Q(r e₁))=(1/2)∑_{A,B}K_AB(r)², where K is the real cross-covariance of curvature components. Thus no charged term can cancel Cartan transmission in this observable. In particular Cartan F₂₃ sees

    K₂₃,₂₃(r) = −(∂₂²+∂₃²) G_P(r e₁,0)
               = π⁻² ∑_{n∈Z}(r²+n²P²)⁻²,

where G_P is the periodic image sum of 1/(4π²|x|²) for the spatial curl. The constrained static temporal potential is not used. The n=0 term gives C_θ(r)≥1/(2π⁴r⁸), independent of θ and P. For r≥P, keep |n|≤floor(r/P); there are at least r/P such terms and each is ≥1/(4r⁴). Hence C_θ(r)≥1/(32π⁴P²r⁶). Both inequalities also hold under any averaging of these conditionally centered homogeneous Gaussian laws, even when the mixing law varies with r.

## The exact large-distance asymptotic for any fixed homogeneous mixture

In ordinary spatial Fourier variables the corresponding scalar Green function of a temporal mode of frequency ω is e^{−|ω|r}/(4πPr). In temporal axial coordinates the spatial inverse decomposes into transverse (|k|²+ω²)⁻¹ and longitudinal ω⁻² for ω≠0. Spatial curls kill the longitudinal part. For two electric factors it combines with the transverse part into (ω²δ_ij+k_i k_j)/(|k|²+ω²); mixed factors have one temporal and one spatial derivative of the same resolvent. Consequently at separated points all nonzero-frequency curvature entries are bounded by C(1+u+u²)e^{−u}/(Pr³), u=|ω|r. There is no power-law contribution from the axial longitudinal projector by itself.

For each fixed noncentral θ, absolute nonzero frequencies leave the bound exponentially small after multiplication by Pr³ as r/P→∞. For a fixed distribution on θ∈(0,π), bounded convergence applies: for r/P≥1 the shifted frequencies in u, before taking absolute values, are spaced by at least 2π, and the sum of the displayed exponential weights is bounded uniformly in the shift. The statement is not a uniform asymptotic at θ→0 or π.

Only the neutral static magnetic covariance survives. At r e₁ its three plane diagonal entries (12,13,23) are (−1,−1,2)/(4πPr³), with off-diagonal entries zero, by differentiating 1/(4πPr). Therefore every fixed noncentral mixture has

    lim_(r/P→∞) P²r⁶ E_θ C_θ(r) = 3/(16π²).

For the centered dilation subtraction C(r)−C(2r) the coefficient is multiplied by 1−2⁻⁶, so removing a constant plateau does not suppress this channel. If one instead averages uncentered regularized homogeneous Gaussian energies, the identical conditional means at the two positions contribute a nonnegative distance-independent covariance; the subtraction removes it. Neither use requires that the actual compact holonomy distribution is supported on homogeneous profiles.

## Consequence and limits

Charged frequency shifting, its fluctuation determinant, and even averaging an arbitrary homogeneous holonomy law cannot remove the neutral collective term in this thermal limit of the quadratic mechanism. The Gaussian vacuum Cartan sector has the distinct r⁻⁸ behavior (3/(π⁴r⁸) for this six-plane scalar), which can have a finite r⁶-weighted large-distance moment while still being gapless. The thermal r⁻⁶ obstruction must not be converted into a divergence of the physical vacuum moment. This rules out a specific mechanism, not an interacting Wilson estimate: a proof needs an estimate acting on the neutral sector itself, not more charged-mode deletion or twist averaging. In particular no overlap with the pinned physically normalized stress trace or transfer to its spectral measure has been proved here. 

Independent internal review verified the constrained electric zero mode, the uniform majorant for angular mixing, and the Wick coefficients. [374 arithmetic checks](2026-12-02-holonomy-mixture-neutral-magnetic-tail-fixture.mjs) cover the periodic images, static coefficient and Matsubara bounds. These checks are not simulations of the interacting law.
