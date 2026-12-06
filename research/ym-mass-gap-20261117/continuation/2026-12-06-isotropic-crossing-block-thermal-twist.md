# A nonzero shared thermal contribution survives the weak Wilson crossing block

Dec 6, 2026 UTC · Track A C/D1 · base 6917eaa18e1401219cfc37458dc67c58ce018031. In the actual compact edge-sharing row of the [weak crossing block](2026-12-06-isotropic-weak-crossing-block.md), keep the one common physical Gauss projection and the finite thermal period during the weak-block limit. At each fixed number m≥2 of interior faces and fixed λ>0, take β→∞ at fixed integer period N≥2 and lag n. After this compact limit take λ↓0 with N√λ→T>0, n√λ→u∈[0,T]. The connected end-energy covariance is λ³ times a finite coefficient, with a **strictly positive lag-independent contribution** from the retained common rotation. It is not given by squaring a vacuum propagator.

## Original trace before limits

The original rooted tree gauge has residual simultaneous conjugation. Let Q be its Haar-averaged projector. The unprojected compact transfer with spatial multipliers at weights 1, λ,…,λ,1 commutes with Q. Use the fixed-size scaled-kernel argument of the [actual compact interaction calculation](2026-12-05-wilson-interacting-open-strip-neutral-covariance.md): at each fixed λ>0 its two-end polynomially weighted kernels converge in Hilbert–Schmidt norm. At N≥2 split the trace between two Hilbert–Schmidt factors; distribute the endpoint polynomial factors to those kernels (combine marks at coincident slices), and use trace-norm product convergence, bounded remaining powers, and ||Q||≤1. The projection on the scaled chart is again simultaneous rotation, since the chart, Haar Jacobian and supporting ball are equivariant. This proves convergence of both marked and unmarked original periodic traces, with denominator positive. No uniformity as λ shrinks or the row grows is asserted for this first limit. At finite β and N the conditional covariance across the complete intervening cylinder is exactly zero, as in the earlier crossing result. The twist split below is a different conditioning of the limiting formula and does not replace that original-law identity.

## Finite-temperature twisted limit

Let Dλ be the (m+2)-site symmetric Jacobi matrix with end diagonal 4, interior block λB, B=tridiag(−1,4,−1), and the two joining entries −√λ. Put L=B−E/4, where E projects to the first and last interior sites. Write Ly_k=ω_k²y_k, with y_k real unit eigenvectors. Let l=1 and r=m denote the two boundary coordinates of the soft block, and set b_(ab,k)=ω_k y_k(a)y_k(b)/32. For each eigenvalue z of Dλ use v(z)=√(z/(z+4)), e(z)=2 asinh(√z/2), and q=exp(−Ne(z)). The positive oscillator trace rotated by a common color rotation R, with angle θ∈[0,π], changes its normal-mode partition by det(I−qR)⁻¹ apart from the ground scalar. This follows by summing traces of the rotation in all symmetric powers of the 3-dimensional one-quantum space. Relative to θ=0 the angular law is thus exactly proportional to

    sin²(θ/2) ∏_k [1+sin²(θ/2)/sinh²(Ne(z_k)/2)]⁻¹.

The twisted one-mode covariance is the absolutely convergent image sum v(z) Σ_(j∈Z) exp(−|n+jN|e(z)) R^j (the opposite rotation convention transposes the block). It follows either by summing the Green kernel on the infinite lattice with the prescribed closure, or subtracting the two geometric image tails. Conditional radial marks are real positive Gaussian expectations: the twisted positive path density is proportional to the product of the oscillator kernels with the final endpoint rotated.

The [soft-clock proof](2026-12-06-isotropic-crossing-block-clock.md) gives the soft component coefficients b_(ab,k) at order λ³ᐟ² and scaled energies ω_k. The high-mode angular weights converge to one. High-mode twist-dependent one-end differences are exponentially small in N, since q decays geometrically uniformly for the two high modes. The high cross entry from each unwrapped image summed over the **whole high band** is O_m(λ^m q₀^|n+jN|); use the same high resolvent contour as the vacuum calculation and note that rotations do not depend on z. Summing this bound is o(λ³ᐟ²) for m≥2 even at both endpoints u=0,T. These bounds and the positive finite T control of q on the soft band justify uniform angle convergence; there is no accumulation from arbitrarily many images.

Define the limiting positive angle law P_T by the previous product with Ne replaced by Tω_k. Let

    K_T(R,u) = Σ_k b_(lr,k) Σ_(j∈Z) exp(−|u+jT|ω_k) R^j;
    d_a(θ)   = − Σ_k b_(aa,k) coth(Tω_k/2) s/(s+sinh²(Tω_k/2)),
    s = sin²(θ/2).

The axial equal-time covariance does not vary with θ. Each of the two transverse variances shifts by λ³ᐟ² d_a, so the conditional mean of the end mark |x_a|²/2 shifts by exactly that coefficient in the limit. Wick's identity for the fixed twist and total covariance give

    λ⁻³ Cov(outer energies at lag n) →
       (1/2) E_(P_T) ||K_T(R,u)||_F² + Cov_(P_T)(d_l,d_r).

Both pieces are nonnegative. Each d_a is strictly decreasing in s because some b_(aa,k)>0; P_T has positive density in the interior. The independent-copy covariance formula makes the second term strictly positive for every finite T>0. The conditional Gaussian signal integrates over the full normalized twist, not an unprojected thermal trace.

## Quantitative price for the retained component

At T→∞, P_T tends to SO(3) Haar, and exp(Tω_min) d_a tends to −4 b_(aa,min) s uniformly. The lowest Jacobi eigenvector has nonzero ends and Haar Var(s)=1/16. Hence the retained term is asymptotic to b_(ll,min)b_(rr,min) exp(−2Tω_min). This statement concerns the covariance of conditional means, not the full diagonal Bohr plateau.

At T↓0, z=θ/T has limiting probability density proportional to z²∏(1+z²/ω_k²)⁻¹. Rescale by T³; sin(θ/2) bounded above and below by positive multiples of θ on the original angular interval and sinh(Tω_k/2) comparable to Tω_k yield the integrable majorant C_m z²(1+c_m z²)⁻ᵐ (m≥2). The bounded functions T d_a converge to −(1/16) Σ_k y_k(a)² z²/(z²+ω_k²). The same independent-copy test gives strictly positive limiting T² times the retained covariance. For m=2 the two frequencies are a=√11/2 and b=√19/2 and squared end components are 1/2. Normalizing z²/[(z²+a²)(z²+b²)] uses ∫ =π/[2(a+b)]. With A=a²/(z²+a²), B=b²/(z²+b²), differentiating this integral gives E(A+B)=1/2 and Var(A+B)=(1+4ab/(a+b)²)/8. The exact limiting coefficient of T⁻² is therefore (1+4ab/(a+b)²)/8192.

## Verification and limits

The [fixture](verify-isotropic-crossing-block-thermal-twist.mjs) compares the closed image kernel against 4,950 direct real/imaginary image calculations, checks both covariance parts at 60 two-face parameter/lag comparisons, and tests the small- and large-T coefficients against independent quadrature. At m=2, T=1, u=1/2, the two limiting pieces are approximately 0.00000372064 (conditional covariance) and 0.0000802830 (covariance of retained means). Neither can be dropped in a general finite-period estimate.

The static term is independent of lag, but subtracting it is not equivalent to subtracting the **complete** diagonal plateau. This is a fixed-width, ordered compact limit with a softening spatial coefficient, not the native four-dimensional stress mark. A free model can have analogous retained contributions. The result neither supplies the missing inverse stress moment nor identifies any nonzero physical threshold. Next: extract the actual plateau-subtracted, small positive exchange-frequency weight in the projected oscillator limit, before looking for a compact, physically normalized inequality. Do not use separate colored one-quantum weights as physical singlet transitions.
