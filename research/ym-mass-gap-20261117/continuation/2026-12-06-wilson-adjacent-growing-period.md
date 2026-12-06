# Growing-period adjacent Wilson chain: the retained signal is not just a static plateau

December 6, 2026 UTC · Track A C/D1 · base `c3cda78d5c9724a828e205ae5a98598ab2bdfb7d`. The [fixed-period adjacent-path theorem](2026-12-06-wilson-adjacent-path-retained-twist.md) gives a far r⁻² covariance whose lag-dependent remainder is exponentially small. That conclusion **is not uniform in thermal period**. At a period proportional to the chain length, the true projected covariance has a strictly positive lag drop of order length⁻⁴. The correlated conditional means also contribute at order length⁻⁴. This is an ordered limit of a restricted actual compact Wilson model, not a bound on the native signed stress source.

## Model and order of limits

Use exactly that compact geometry, observable and common SO(3) gauge projection: r+1 equal paths between two vertices and r adjacent face marks f_i=exp(−ρ|y_i|²), ρ>0, after the compact Wilson diffusion step. Write L=r+1, D=tridiag(−1,2,−1) on 1,…,L−1, and ω_k=2sin(πk/(2L)); the kinetic covariance is D and harmonic potential is the identity in face coordinates. At each fixed L first take the compact limit with the finite original period τ_L. Then L→∞ with τ_L/L→T∈(0,∞), i/L→a, j/L→b, 0<a<b<1, and lag t=fτ_L for fixed f∈[0,1]. No estimate here bounds errors if the compact limit is taken simultaneously with L→∞. In particular this is not the required four-dimensional continuum and volume limit.

## The true projected angle does not concentrate

Given θ∈[0,π], put ell_{k,L}(θ)=sin²(θ/2)/sinh²(τ_Lω_k/2). The angle density is proportional to sin²(θ/2) times ∏_{k=1}^{L−1}(1+ell_{k,L})⁻¹, from the actual singlet-projected trace. Since Lω_k≥2k and τ_L/L is bounded above and below away from zero, ell_{k,L}≤C exp(−ck) uniformly. For fixed k, Lω_k→πk. The density hence converges uniformly after normalization to the probability measure μ_T with density proportional to
```
sin²(θ/2) ∏_{k≥1} [1+sin²(θ/2)/sinh²(πTk/2)]⁻¹.
```
The product is uniformly bounded below by a positive constant; μ_T has positive density in the interior. This denominator is not a separate, unprojected reference trace.

## Complete temporal sum at macroscopic separation

For m≥0 define R(a,b;m)=sinh(ma)sinh(m(1−b))/(m sinh m), set R(a,b;0)=a(1−b), and use symmetry to reverse a,b. For θ∈[0,π] set M_n=(2πn+θ)/T. The limit of L² times the complex transverse cross scalar (axial when θ=0) is
```
K_θ(f)=−(1/T) Σ_{n∈Z} e^{i(2πn+θ)f} M_n² R(a,b;|M_n|).
```
A reversed rotation convention conjugates the scalar, leaving all displayed observables unchanged. To see this, for ν=(2πn+θ)/τ_L the exact off-diagonal mode is −ν² (D+ν²I)⁻¹_ij/τ_L. The inverse entry for i≤j is sinh(iγ)sinh((L−j)γ)/(sinh γ sinh(Lγ)), γ=2asinh(|ν|/2), obtained by solving the second-order Dirichlet recurrence with its unit source. Continuity fills in ν=0, where the off-diagonal contribution is zero. Dividing the inverse entry by L gives R in the limit, including zero. The time phase is already exact.

Here the limit may be passed through the full frequency sum, uniformly in θ and f. For |n|≥1 with |n|≤L, ν is bounded, γ is comparable to |ν|, and Lγ≥c|n|. The hyperbolic formula therefore gives Lν²(D+ν²I)⁻¹_ij ≤ C|n|exp(−c|n|), since j−i≥c₀L. For |n|>L, ν²/sinh γ≤2 and γ≥c+c′log(|n|/L) by monotonicity and a positive lower derivative in log(|n|/L). The sum in this range is at most C L² exp(−c″L), by integration of (|n|/L)^(-c‴L) for large L. The n=0 term is bounded separately by Lν² times the zero-mass nonnegative Green entry, which is at most L; the hyperbolic formula also gives uniform convergence on this bounded scaled-frequency interval. Thus no nonzero temporal frequencies are dropped.

## Retained and conditional contributions on the same scale

Each axial variance, and each corresponding zero-angle transverse variance, tends at the interior sites to v=2/π: for the ground term this is the sine-weighted Riemann integral of ω/2, with oscillatory part O(1/L) by summation by parts. The ground and finite-period one-site variances differ by O(L⁻²) since φ_k(i)²≤2/L and ω_k/(exp(τ_Lω_k)−1)≤C k exp(−ck)/L. The scaled transverse variance shift *from zero twist at the same L* tends uniformly in θ to
```
d_a(θ)=− Σ_{k≥1} πk sin²(πka) coth(πTk/2)
               · ell_k(θ)/(1+ell_k(θ)),
ell_k(θ)=sin²(θ/2)/sinh²(πTk/2).
```
Indeed the per-mode transverse variance is (ω_k/2)coth(τ_Lω_k/2)/(1+ell_{k,L}); the axial variance does not change with θ. The tail of the scaled difference is uniformly bounded by C Σ k exp(−ck), since τ_Lω_k≥ck and Lω_k≤πk. The same formula holds at b.

Let A=1+2ρv, and let C_L(f) denote the complete connected two-face pairing in the singlet-projected oscillator trace. Then
```
lim L⁴ C_L(f) =
 (2ρ²/A⁵) E_{μ_T}[ |K_0(f)|²+2|K_θ(f)|² ]
 + (4ρ²/A⁵) Cov_{μ_T}(d_a,d_b).
```
For the conditional contribution, the six-dimensional Gaussian determinant factors over the three axial/transverse directions after undoing the rotation of the transverse cross block. A direction with cross singular value c, self factors A_i=1+2ρv_i and A_j similarly, contributes the excess determinant factor (1−4ρ²c²/(A_i A_j))⁻¹ᐟ². The common product of independent one-site means tends to A⁻³. Cross terms are O(L⁻²) uniformly in θ and the square-root expansion has uniform remainder O(L⁻⁸); this gives the first term. For the retained-mean contribution, the one-site mean is (1+2ρv_axial)⁻¹ᐟ²(1+2ρv_transverse)⁻¹. Subtract its same-L zero-twist value and multiply by L² to get −2ρ A⁻⁵ᐟ² d_a; covariance is unchanged by subtracting the θ-independent values. Dominated convergence with the actual projected measure yields the second term. Both d functions are strictly decreasing on (0,π), already by their k=1 terms, so the retained covariance is strictly positive by the two-independent-angle covariance identity.

All Green coefficients in K_θ are nonnegative before the overall minus sign. For every θ, at least n=1 and n=2 have strictly positive coefficients, and their phases differ at 0<f<1. The strict triangle inequality gives |K_θ(f)|<|K_θ(0)|; the same holds on the axis. It follows that L⁴[C_L(0)−C_L(f)] has a strictly positive limit for every fixed 0<f<1. The twist-mean term cancels in this difference, not in C_L(f) itself. In particular the previous fixed-period exponential lag estimate cannot be uniform when the period grows linearly. This statement is about Euclidean time at specified Fourier frequencies, not a lower bound on a resolved nonzero Bohr interval or a gap.

## Scope and decision

This is a negative control for a strategy that removes the static part and hopes for a width-independent exponential rate. Its surviving response already occurs in a harmonic limit, so a Maxwell-type gapless comparator is consistent with it. It carries no claim about coherent non-Abelian fields uniformly in L, rare normalization errors, a hidden low-energy state in full Wilson theory, or the physically normalized stress trace. The weighted stress-trace inverse moment is unpaid. Do not extend the adjacent-chain model merely to obtain another scale-dependent certificate: return to the native signed-source comparison, where one must show source-projection cancellation (or bound the retained magnetic contribution) on the original period without throwing out shared exterior information.

Run the companion fixture with Node.js for independent finite-matrix / closed-form checks and convergence smoke tests. Numerical agreement is not used in the limiting proof.
