# The signed adjacent-chain action does not erase macroscopic magnetic transmission

2026-12-06 UTC · Track A C/D1 · base `d6cd9a1087800526ccdb35e707d83c3e3cf5659c`. This tests a cancellation suggested by the [bounded-mark growing-period result](2026-12-06-wilson-adjacent-growing-period.md). In its singlet-projected oscillator, a genuinely signed **quadratic Gaussian action derivative** still has a positive connected two-point coefficient of order L⁻⁴, at a pair of reflected macroscopic faces and separated times. In particular, the opposite-sign combination is not reduced to contact or to a static angle term. We establish the Gaussian action-score limit, **not** convergence of the differentiated compact Wilson insertion or of the native four-dimensional stress source.

## Action and exact normalization

Use the actual adjacent Wilson model's fixed-L oscillator limit. Let x_p∈R³, p=0,…,L−1, with Σx_p=0, y_i=x_i−x_(i−1), and B the difference matrix. The Euclidean action is one half the integral of Σ_p |dot x_p|²+Σ_i |y_i|² on this hyperplane, with a common gauge rotation at the boundary of the time interval. This choice is not independent projection by face. Its kinetic frequencies in x are the nonzero eigenvalues of BᵀB, identical to those of BBᵀ in y.

At face i set V_i=|y_i|²/2 and let W_i be the arithmetic mean of the kinetic quadratics |dot x_(i−1)|²/2 and |dot x_i|²/2, defined by a time difference before taking the time mesh to zero. Consider S_i^±=V_i±W_i. These are the scores, up to overall sign and an irrelevant scalar, of independent logarithmic variations of the local coefficients of the Gaussian action (kinetic split equally between the incident paths). They are **not** assumed to equal any complete stress tensor. A one-step quadratic coefficient is divided by the time mesh to define an action density. Mark sites i and j=L−i, i/L→a∈(0,1/2), b=1−a; take τ_L/L→T>0 and a lag fτ_L, with 0<f<1. Reflection of the x chain takes y_i to −y_j, swaps the neighboring paths, and preserves the conditional law even with the fixed gauge angle.

For an explicit Gaussian regulator let h=τ_L/N, use the usual nearest-time quadratic kinetic action and the spatial term at each time, and take opposite time steps tending to the stated times. At fixed L its twisted Fourier multiplier is the continuum multiplier with ν replaced in the denominator by 2sin(νh/2)/h; a kinetic difference contributes the same multiplier in the numerator and a bounded midpoint phase. In a principal block of N twisted modes the multiplier is bounded below by c|ν| for sufficiently large N, using the sine bound (including a half-mode change at the ends). Removing the constant multiplier in a derivative-derivative pairing is exactly subtraction of the discrete temporal delta; its self value is a scalar independent of angle. The remaining self and separated derivative-derivative series are absolutely summable by the bound ω²/(ν²+ω²); mixed series between the distant sites are absolutely summable after the nearest-path support terms vanish, by the resolvent expansion in (BᵀB+ν²I)⁻¹. Fixed-L convergence of self terms after the constant subtraction, separated terms, and the twisted oscillator partition thus gives the stated quadratic action insertion. The twist partition follows mode by mode from the Gaussian determinant, or from the transfer oscillator at fixed L. Relative angle means are unaffected by the constant subtraction.

## Off-contact Matsubara kernels

Write R_D(a,b;m)=sinh(ma)sinh(m(1−b))/(m sinh m) and R_N(a,b;m)=cosh(ma)cosh(m(1−b))/(m sinh m) for a<b. Strip the common complex phase convention. In the transverse plane, the four scaled cross scalars, multiplied by L², are described by Fourier sums with coefficient functions
```
 YY: −m² R_D,
 DD:  m² R_N,
 YD: −i M ∂a R_N,
 DY:  i M ∂b R_N,
 M=(2π n+θ)/T, m=|M|.
```
Each sum includes the factor T⁻¹ exp(i(2πn+θ)f); switching the direction convention may conjugate or sign-change the mixed formulas, with no effect on squared norms. The axial scalar is given by θ=0. At m=0, the DD entry is 1 and the others are zero.

To verify the DD contact issue, at finite L start with the **full** Neumann discrete operator BᵀB and remove its constant vector. For ν≠0 the derivative multiplier is ν² R_N^L−1/L at each pair of paths. At ν=0 its continuous value is zero, since ν²R_N^L→1/L. Thus replacing the projected multiplier by ν²R_N^L adds precisely the twisted delta in time with coefficient 1/L, and contributes nothing for 0<f<1; the regularized lattice makes this identity exact off contact. The same-time common-mode subtraction must not be taken as zero before testing time contact. In the mixed entries the spatial difference already kills the constant path vector; no delta has been removed there. The YY formula uses BBᵀ(D+ν²I)⁻¹ and no unit term between separated faces.

For p≤q the full discrete Neumann Green kernel is
```
 cosh((p+1/2)γ) cosh((L−q−1/2)γ)/(sinh γ sinh(Lγ)),
 γ=2 asinh(|ν|/2).
```
The zero mode is included, and multiplying by ν² gives continuous value 1/L at ν=0. It follows from the reflected two-term recurrence at the endpoints. The one-step difference of cosh is 2sinh(γ/2) times a sinh at the center, and 2sinh(γ/2)=|ν|. Therefore all four coefficients in the far pairing obey the same type of bounds as the preceding Dirichlet calculation. For 1≤|n|≤L they are ≤C_T|n|e^(−c_T|n|) after scaling and before the fixed T factor; for |n|>L use ν²/sinh γ≤2, a spatial exponential e^(−cLγ), and γ≥c+c′log(|n|/L) for a negligible sum. This also applies to either neighboring path in W and their average. The n=0 limits, including the DD constant, follow by the continuous hyperbolic ratios uniformly on bounded scaled frequencies. Thus the four limiting sums are uniform in the true angle at each fixed T.

## Connected contribution and opposite-sign noncancellation

For centered Gaussian 3-vectors A,B the covariance of |A|²/2 and |B|²/2 is half the squared Frobenius norm of the cross matrix. Write ||H||²=|H_0|²+2|H_θ|² for the resulting axial and transverse pair, including all frequencies. The L⁴-scaled conditional covariance for S^± tends uniformly in θ to
```
 ( ||YY||² + ||DD||² ± ||YD||² ± ||DY||² )/2.
```
The retained-angle mean covariance for the reflected pair is exactly the variance of a single conditional mean, hence nonnegative for both signs. It has a finite L⁴-scaled limit: for V the variation is the preceding order L⁻² twist shift; for W the regularized thermal mode variance is a constant minus ω_k² times the x positional covariance. Since the latter is (2ω_k)⁻¹ coth(τ_Lω_k/2)/(1+ell_{k,L}) transversely, the variation of the regular part is bounded by (ω_k/2)coth(τ_Lω_k/2)ell_{k,L}. The cosine eigenfunction square is at most 2/L, and the scaled tail is dominated by C Σ k e^(−ck); each fixed k converges to its cosine value. For the sign test it suffices that the variance cannot negate the conditional term.

Now take T↓0 in the limiting formula, after L→∞. This is a diagnostic of the constant for sufficiently small **fixed** T, not a joint compact/chain/period claim. For θ∈[0,π] all n≠0 have m≥π|n|/T, so they vanish uniformly in T times each kernel, by the continuum Green exponential at a<b. For θ/T=z, the normalized angle law tends to density proportional to z³/sinh z: the factors limit to (1+z²/(π²k²))⁻¹, the tail in k is bounded for fixed z by C z²Σk⁻², and arbitrarily many fixed factors give domination against every fixed polynomial, including the Haar z² factor. This uses the hyperbolic sine product as in the preceding angle calculation. The n=0 terms in T times the kernels are bounded uniformly in z; along the axis the sole surviving entry is DD=1. The transverse phase is common to the sole n=0 term, so disappears when squaring. For z>0 let u=za and v=z(1−b). For the opposite sign the sum of squares with signs is
```
 [z/sinh z]² [sinh²u sinh²v + cosh²u cosh²v
                     − sinh²u cosh²v − cosh²u sinh²v]
 = [z/sinh z]²,
```
using cosh²−sinh²=1 twice. This is strictly positive, not a canceled term. The continuous value at z=0 is 1. Consequently the averaged conditional coefficient times T² tends to
```
 1/2 + E[z²/sinh² z] > 1/2
```
for the opposite sign. In fact the constant is 21/2−π²: expand 1/sinh z as twice the sum of exp(−jz) over positive odd j, and 1/sinh³ z as the sum of (j²−1)exp(−jz) over the same j. Integration gives denominator 12 Σodd j⁻⁴ and numerator 120(Σodd j⁻⁴−Σodd j⁻⁶); their ratio is 10−π². For the common sign each squared term is nonnegative and the axial term alone gives liminf at least 1/2. For either choice the full two-point coefficient is positive for sufficiently small fixed T at fixed interior f, because the retained term is nonnegative. This is a claim about separated time, not a claim that the coefficient varies with f in this small-T test or that an isolated positive Bohr packet has been identified.

## Consequence and limitation

The matched sign alone is insufficient to cancel separated projected response even in this Gaussian benchmark originating from the compact chain. The axial Neumann zero-frequency contribution cannot be dropped together with the projected temporal contact; doing so changes the test. The result is compatible with massless Gaussian gauge controls and is not a proof about non-Abelian coherent fields, exceptional source normalization, or the missing inverse moment. To move further on the original question, justify the actual compact temporal derivative with explicit source-dependent remainder **or** go back directly to the full native signed trace and prove a localization/comparison at the physical scale. Do not extrapolate an isolated oscillator stress score to that observable.
