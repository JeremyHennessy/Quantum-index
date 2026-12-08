# A soft staggered band evades smooth-stencil high-pass suppression

December 8 UTC · C/D1. The [three-ray certificate](2026-12-08-native-three-ray-star-certificate.md) leaves the actual native coefficients unavailable. Test whether one can still bound a matched high-pass defect at physical separation using smooth cancellation, time reflection positivity, spatial locality and uniformly small bare thermal moments alone. The answer is no in a local positive-transfer Gaussian comparator. Unlike the [ordinary Maxwell high-pass example](2026-12-04-maxwell-ward-high-pass-contact-falsifier.md), the normalized defect here does not acquire a vanishing power of a at fixed physical separation: a low-energy branch lives at staggered spatial momentum.

## A local positive time transfer and an exact high-pass square

On the infinite spatial lattice aZ³ with continuous Euclidean time, use the real free Gaussian oscillator field φ_a with dispersion
```
λ_a(k)=4a^(-2)Σ_j sin²(ak_j/2),  ω_a(k)=sqrt(λ_a(k)+λ_a(k)^6),
C_φ(t,k)=exp(−|t|ω_a(k))/(2ω_a(k)).
```
The exponent six is only an ultraviolet stabilizer, in fixed physical units, giving a positive finite-range spatial quadratic operator on each lattice. The Gaussian time covariance is reflection positive since for positive t_i its reflected matrix at each k is the outer product of exp(−t_i ω_a(k)), with positive coefficient. The mode at k=0 is handled by the integrable infinite-volume Fourier law (no claim about a finite massless zero-mode measure). Let Y_a be the centered spatial derivative in direction 2 of φ_a. In the *actual comparator law* define
```
F_a(n,t)=a²(−1)^(n₁)Y_a(n,t),
D_a(n,t)=a^(-4) :[F_a(n+e₁,t)−F_a(n,t)]²: .
```
Colons subtract the law's coincident expectation. For a smooth deterministic input F_a=a²f this same quadratic stencil, before subtracting the scalar constant, is O(a²). Thus it has exactly the high-pass matched-symbol property of the tested smooth argument. The scalar subtraction has no effect on connected pairings. Staggering is in space only; it preserves time reflection positivity and gives a stationary spatial law, because the centered Gaussian covariance changes by the product of its two parity signs. Equivalently it is a local change of variables in the spatial oscillator model.

With the actual staggered band the alternation converts that difference into the **sum** Y_a(n+e₁)+Y_a(n), up to a sign whose square disappears. Its time-separated Wick covariance is twice the square of the covariance of this sum. The bare variance of F_a and of its adjacent difference is O(a⁴): on the Brillouin cube λ_a(k) is bounded above and below by constant multiples of |k|², and |sin(ak₂)|/a≤|k₂|. The derivative covariance at coincidence is therefore integrable uniformly, with radial high-frequency integrand O(r^(-2)). All fixed Gaussian moments of β times the corresponding centered squared difference are O((βa⁴)^p), including logarithmic β. No rare configurations are needed.

## A nonvanishing separated physical response with soft spectrum

For any t>0, Parseval gives the zero spatial momentum separated covariance
```
a³ Σ_n Cov(D_a(n,t),D_a(0,0))
 = 2 ∫_[−π/a,π/a]³ |1+exp(iak₁)|⁴
         [ (sin(ak₂)/a)² exp(−tω_a(k))/(2ω_a(k)) ]² dk/(2π)³.
```
Dominated convergence at fixed physical t follows from the lattice norm comparison and exponential factor; the low-momentum numerator and integrand are locally integrable. In the limit Ω(r)=sqrt(r²+r^12) and this is exactly
```
8 ∫ k₂⁴ Ω(|k|)^(-2) exp(−2tΩ(|k|)) dk/(2π)³ > 0.
```
At large t, rescale r by 1/t, use Ω(r)/r→1 as r→0 and Ω(r)≥r for domination. The angular moment is 4π/5 and the radial integral ∫₀∞ r⁴ exp(−2tr)dr=24/(2t)^5. Hence the limiting response is asymptotic to 3/(5π² t⁵), and the positive spectral measure obtained by pushforward 2Ω(r) has weight arbitrarily close to zero. In the unstaggered comparison replace the plus factor by |1−exp(iak₁)|; dominated convergence then gives zero at fixed t. Time positivity alone does not link the auxiliary spatial Fourier label of a raw field to its physical transfer energy. One can average direction choices across independent rotated or reflected spatial copies without canceling the displayed positive response; this does not restore full Euclidean signed-permutation symmetry mixing time and space.

## Scope and implication

This is a neutral Gaussian control with a local spatial Hamiltonian, not compact Wilson, not a gauge-theoretic construction, and not a comparator satisfying a genuine Wilson Ward identity or specifying its stress spectral measure. It cannot falsify a Wilson-specific estimate. It falsifies the route that uses only bare moment control, time transfer positivity and a local smooth high-pass Taylor cancellation to replace the physical native defect by zero. The needed next estimate must rule out an analogous low-energy source projection of microscopic curl-difference fluctuations by using the actual compact dynamics. This is distinct from large local frame discrepancy and from the conventional smooth massless Maxwell power suppression. See [Lüscher and Weisz](https://arxiv.org/abs/hep-lat/9502017) for lattice propagator background; the explicit staggered construction and the ultraviolet modification above define the tested model.

Verification: exact sign/normalization derivation, Fourier and Laplace limit proof, and 186,624 finite numerical mode checks across four grids, comparing staggered and unstaggered signs. These checks are not a Wilson simulation. Separate review pending.
