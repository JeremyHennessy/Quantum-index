# Exterior conditioning can create an inverse-fifth logarithm absent from the complete source

December 17 UTC · Track A D1 · a translation-invariant, finite-range Gaussian **quantum Hamiltonian** control. This tests whether the [actual Wilson single-link innovation estimate](2026-12-17-wilson-vacuum-link-innovation-band.md) permits trying to bound the exterior predictor's inverse fifth in isolation. The answer is no without an additional source-specific cancellation theorem: both the predictor and innovation can have a logarithmically divergent inverse fifth, although the unchanged bounded source has a fixed positive threshold and bounded inverse fifth. This is not a Wilson realization or a claim that this cancellation occurs in Wilson.

## 1. One genuinely local Hamiltonian and one bounded fixed source

On the periodic cubic spatial lattice with N sites use two real fields Z,V. Let A_m=(m²−Delta_lat)^(1/2), with symbol `lambda_m(k)=(m²+4 sum_a sin²(k_a/2))^(1/2)`, for 0<m<=1. Define the vacuum-relative physical Hamiltonian (coordinate derivatives act on the two fields)
```
H = −Delta_(Z,V) + (Z^T A_m² Z + V^T V)/4 − (Tr A_m + N)/2.
```
The operator is nearest-neighbor because its potential uses A_m², not A_m. The normalized vacuum probability is a centered Gaussian of precisions A_m and I on independent fields, since its wavefunction is proportional to exp[−(Z^T A_m Z+V^T V)/4]. The exact vacuum transform is the positive Ornstein–Uhlenbeck generator with one-particle frequencies lambda_m(k) and 1, respectively (ordinary Hermite spectrum; see [Kemppainen, spectral conventions](https://arxiv.org/pdf/1508.06102), or verify directly on Hermite polynomials). Both fields retain unit diffusion and neither is a resampled surrogate. Keep m>0 through finite-volume constructions and take thermodynamic limit first.

Choose one fixed nonzero real t and the local source `F_i=cos(t V_i)−exp(−t²/2)`; put F=N^(-1/2)sum_i F_i. No mass-dependent calibration and |F_i|<=2. Every excited contribution is from the even fast field of frequency 1, so the original positive spectral measure is supported in [2,infinity) for all N,m. Its norm squared is `Var(F_i)=(1−exp(−t²))²/2` and its inverse fifth is at most Var(F_i)/32. The complete source is exactly blind to the light continuum; this is a source-specific threshold, not a dense physical mass gap.

## 2. Condition one real coordinate, as in the link-innovation scheme

Fix c=cos(theta), s=sin(theta) both strictly positive. Use local coordinates X=cZ+sV, Y=−sZ+cV. These are fixed sitewise linear rotations, preserving physical locality and diffusion. Update a source at i by conditioning on everything except X_i. The true Gaussian precision in these coordinates has entry `d_X=c² a_0+s²` on X_i, where `a_0=(A_m)_(ii)`. The residual of X_i under conditioning is the corresponding precision score divided by d_X and is independent of the retained data. Thus all single-coordinate conditional variances are 1/d and the conditional generator rates are bounded below by min(s²,c²)>0 independently of N,m, also if Y_i is omitted instead.

For X_i omission the exact conditional mean of V_i is
```
b_i = V_i − (s/d_X)[c (A_m Z)_i+s V_i].
```
The conditional variance of V_i is s²/d_X. Hence the predictor is
```
R_i = E[F_i | all except X_i]
    = exp[−t² s²/(2 d_X)] cos(t b_i) − exp(−t²/2).
```
The soft linear part of b_i is −cs (A_m Z)_i/d_X. Its order-two purely soft Hermite component in R_i is exactly
```
− (t²/2) exp(−t²/2) K_X :[(A_m Z)_i]²: ,
K_X=(cs/d_X)².
```
One can obtain the coefficient by the ordinary Wick exponential of a Gaussian linear combination: the conditional variance plus the variance of b_i is exactly one. Omitting Y_i yields K_Y=(cs/d_Y)² with d_Y=s² a_0+c² and the same sign even though the soft linear coefficient changes sign. Any fixed convex mixing at every site has K=alpha K_X+(1−alpha) K_Y>0. This is not removable by choosing which single coordinate to omit, or by symmetrizing the assignment. Define R=N^(-1/2)sum_i R_i (or its stated convex variant), G=F−R. Every term uses the actual vacuum conditional law with all other coordinates retained. No exterior distributions are replaced by independent samples.

## 3. Exact false logarithm and its cancellation

The second purely soft component has rest spectral measure
```
(t^4 exp(−t²)/2) K² (1/N) sum_k lambda_m(k)² delta_(2 lambda_m(k)).
```
Indeed the covariance of (A_m Z) is A_m and the time-evolved covariance multiplies each Fourier mode by exp(−lambda_m(k) times time). Wick contraction of two centered squares and the spatial rest sum give exactly 2/N times the sum of the squared time-mode covariances. Thus the inverse fifth of this component in infinite spatial volume is
```
(t^4 exp(−t²) K² / 64) integral_(Brillouin zone) lambda_m(k)^(-3) dk/(2 pi)^3
= (t^4 exp(−t²) K_0² / (128 pi²)) log(1/m) + O(1).
```
Near k=0 replace the lattice energy by sqrt(m²+|k|²) with a uniformly integrable error (the squared-symbol difference is O(|k|⁴)); the radial integral of k²/(m²+k²)^(3/2) is log(1/m)+O(1). The angular factor is 1/(2 pi²). K−K_0=O(m) from the Lipschitz estimate on the square root.

No higher sector changes the coefficient. For the sectors containing a fast excitation, energy is at least 1; their inverse fifth is bounded by the full variance. That variance is uniformly bounded: writing C_ij=Cov(b_i,b_j), Gaussian averaging gives `Cov(R_i,R_j)=exp(−t²)(cosh(t² C_ij)−1)`, bounded in absolute value by C_t |C_ij|² because Var(b_i)<=1. Fourier Parseval and the bounded covariance symbol of b give a uniform rest variance; the same follows for convex mixtures by the triangle inequality. Pure soft even Wick orders n>=4 have a momentum-conserving integral of `prod_{j<=n} lambda_j / (sum_{j<=n} lambda_j)^5` times the Wick factorial coefficient exp(−t²)t^(2n)K^n/n!. For n=4, the integrand is at most a fixed multiple of 1/(sum lambda_j), bounded upon integral by 1/lambda_1 with k_1 one of the three freely integrated momenta. For n>=6 bound the first five factors by (sum lambda_j)^5/5^5 and all others by the uniform maximum energy. The factorial majorizes the resulting exponential powers, also for convex mixes with bounded K_X,K_Y. This proves the bounded remainder in the prescribed thermodynamic-first limit. There are no stationary terms; all observables are centered.

On the actual spectral interval (0,2), F has exactly zero vector. Therefore the projected innovation satisfies **G=−R on that interval**, not merely a correlation bound. R and G separately have the same positive logarithm, and the real mixed term in the full squared norm is exactly minus twice it. Above frequency 2 all three inverse-fifth terms are bounded by the original and retained variances. Hence their sum is finite uniformly even though individual inverse-fifth upper bounds are false in this fixed-source comparator. Conditioning creates soft overlap out of an exactly hard source.

## 4. Consequence for the real Wilson inequality

The Wilson conditional form bound remains valid: for any nonnegative spectral multiplier W supported on w>=eta, the triangle error from dropping G is bounded in amplitude by `sqrt(J sup_(w>=eta) w W(w))`, from the true pointwise inverse-first budget. For W(w)=w^(-5) this bound costs sqrt(J) eta^(-2); it is not a uniform inverse-fifth comparison. Even a uniform conditional gap, a bounded fixed source and exact one-coordinate conditionals do not justify separately bounding the two pieces at the required inverse order. The earlier [Maxwell exterior example](2026-12-17-maxwell-exterior-three-harmonic-log.md) captured a *real* logarithm of the unchanged mark; this control also permits a *spurious* logarithm with the whole mark uniformly hard.

What changes: retain G and R with their signed cross response in the same frequency test unless an original-Wilson reason controls G to inverse-fifth precision. A standalone R bound is not a necessary physical proof obligation; even in a finite-range theory it could be an impossible surrogate. Pivot from separate component estimates to a joint current or unchanged-source inequality. This is an exact Gaussian falsification of the inference, not a theorem about the slow Wilson stress weight, common energy, physical scaling, or a positive mass threshold.

[Independent fixture](verify-wilson-conditioned-source-false-log-2026-12-17.mjs): 4,650 assertions, conditional Hermite coefficient by Gaussian quadrature, explicit finite-torus Parseval checks and Brillouin-zone slopes approaching 1/(2 pi²) for the unscaled cubic resolvent. The exact coefficient comes from the integral, not fitted data.
