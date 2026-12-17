# A logarithmically divergent exterior three-harmonic response in physical Maxwell theory

December 17, 2026 UTC · Track A D1 · base `9fa72f45e97b65cbcbb01a97866290f4537fdd73`. Exact free massless comparator, not a result for the Wilson stress trace. This tests the proposal that controlling the original locally conditioned fluctuations would also pay the complete integrated frequency estimator.

**Result.** For the gauge-invariant local magnetic scalar defined below, in three spatial dimensions at the original Euclidean thermal period B, the volume-normalized zero-spatial-momentum three-harmonic estimator is
```
D_B = (1/(240 pi²)) log B + O(1)       (B→infinity, fixed smearing unit).
```
For every fixed spatial radius R larger than twice the source support radius, deleting every correlation at separation <=R leaves exactly the same coefficient, with O_R(1) remainder. Each surviving two-source correlation is **entirely** covariance of the actual exterior-conditioned means, using a genuine separating plane (with directions/locations depending on the pair). No conditional covariance survives across that separator. Thus estimates that only bound fluctuations around conditional means can miss the entire logarithm, even with a fixed microscopic ultraviolet regulator on the source and no rare-event amplification.

## 1. Definitions and exact exterior attribution

Work on the Gaussian thermal cylinder of circumference B and three-dimensional space, Euclidean coordinates (t,x). Normalize covariance of each Feynman-gauge potential component to (-Delta)^-1. The observable uses F_12=partial_1 A_2−partial_2 A_1, which is gauge-invariant; its covariance is that of the physical transverse Maxwell field. One may regard the independent scalar potentials purely as a convenient representation of these free field-strength expectations. Let phi be real smooth, compactly supported in a spatial ball of radius rho, with integral 1. Smear only space: U(t,x)=(phi*F_12)(t,x). Set S(t,x)=U(t,x)^2−E_B U(t,x)^2. This is one physically defined quadratic magnetic component, **not** the conserved conformal trace, which vanishes in four-dimensional free Maxwell theory. There is no beta-dependent multiplicative calibration.

For |x|>2 rho a static spatial plane separates the two support cylinders. Condition on the Gaussian field on the separating surface (rigorously the boundary Gaussian subspace, equivalently the energy-orthogonal complement of the two zero-boundary interior field spaces). Local Dirichlet energy gives the physical Gaussian orthogonal decomposition into the independent two Dirichlet fluctuation fields and a harmonic remainder. The boundary subspace formulation avoids treating GFF configurations as pointwise functions. This is the standard Gaussian Markov decomposition, as in [Sheffield, *Gaussian free fields*, §2.6](https://arxiv.org/pdf/math/0312099), applied to the thermal cylinder and both independent potential components used by F_12. For completeness the independence follows by using the closure of compactly supported smooth functions in either open half-cylinder under the Dirichlet energy scalar product; their supports have disjoint interiors, so all energy cross inner products are zero. Gaussian projections onto orthogonal closed subspaces are independent; the remaining projection is harmonic against both interiors. Smeared derivatives wholly in one interior do not see the other fluctuation field.

The exact law of total covariance therefore assigns every such two-point function to covariance of the conditioned means. More explicitly jointly Gaussian conditional U's have zero residual cross covariance; their means have cross covariance equal to the original G_B(t,x)=E[U(t,x)U(0,0)]. Conditional variance terms are deterministic (the chosen surface is deterministic), and Wick then gives
```
Cov(E[S(t,x)|surface], E[S(0,0)|surface]) = 2 G_B(t,x)^2 .
```
There is no replacement by independent exterior samples. This statement concerns pairwise separation with a surface for each pair, not one common surface for the entire integrated Fourier mark.

## 2. Fixed-radius removal leaves the logarithm

Write k=|p|. With Fourier measure dp/(2 pi)^3, at 0<=t<=B the spatial Fourier transform of G_B equals
```
[(p_1²+p_2²)/(2k)] |phi_hat(p)|²
     [exp(-t k)+exp(-(B−t) k)]/[1−exp(-B k)].
```
This follows by periodizing the one-dimensional Green function exp(-k|t|)/(2k) of (-partial_t²+k²) and applying the two spatial derivatives. Gaussian Wick and Parseval give the exact integrated connected function K_B(t)=2 integral |G_B_hat(t,p)|² dp/(2 pi)^3, equivalent to the zero-mode normalized by volume, not to the unnormalized square of the spatial integral.

For B>=2 and 0<=t<=B/2,
```
K_B(t) = K_infinity(t) + O(B^-5),
K_infinity(t) = (1/(10 pi²)) t^-5 + O(t^-7) for t>=1.
```
For the first estimate split k<=1/B, where both amplitudes are O(B^-1) and the momentum volume is O(B^-3), from k>=1/B, where the squared difference of the two expressions in the sense |G_B_hat|²−|G_infinity_hat|² is bounded by C k² exp(-B k/2). The latter follows by expanding the period numerator and bounding (1−e^-Bk)^-2−1 by C e^-Bk on that range. All constants are independent of t in the half-period. For the second estimate real phi with integral 1 gives |phi_hat|^4=1+O(k²), and the angular integral of (1−(p_3/k)^2)^2 is 32 pi/15; the radial integral of k^4 exp(-2tk) is 24/(2t)^5. Multiplying with Wick's 2 and the (2k)^-2 normalization gives the coefficient written above. Spatial smearing makes K_infinity bounded on [0,1].

In addition, the pointwise bound |G_B(t,x)|<=C(1+t)^-4 holds uniformly in x on that half-period. Integrate the absolute Fourier expression, using the same low-k split (that contribution is O(B^-4)), the two exponential terms for k>=1/B, and rapid decay of |phi_hat| for t<=1. Thus deletion of |x|<=R changes K_B by at most C_R(1+t)^-8. By symmetry replace t by min(t,B−t) on the full period.

## 3. Price the actual signed harmonic kernel

In [the three-nonzero-harmonic readout](2026-12-17-three-nonzero-harmonic-precision.md), put h=2 pi/B and f(x)=5 cos x−8 cos(2x)+3 cos(3x)=4(cos x−1)^2(3cos x+2). The estimator in these units is (240 h^4)^-1 integral_0^B f(ht) K_B(t)dt. On the half period f(ht)/h⁴=5t⁴+O(t⁶/B²) and |f(ht)/h⁴|<=C t⁴. These estimates use the **signed** combination, not three separate absolute covariance bounds. The finite-B error integrates to O(B^-5) integral_0^(B/2)t⁴dt=O(1); the Taylor remainder integrates to O(B^-2) integral_1^(B/2)t dt=O(1). Sources separated by <=R contribute only O_R(1) since integral_0^infinity t⁴(1+t)^-8 dt is finite. The main term is
```
(2*5/240)*(1/(10 pi²))*integral_1^(B/2) dt/t.
```
That proves the result with its coefficient and with the stated exterior attribution. Independently at zero temperature the vacuum spectrum comes from a pair with energies k,k; the exact leading small-w density of the integrated source is w^4/(240 pi²), w=2k. Hence its inverse fifth moment has the same logarithmic obstruction and every strictly lower inverse power is finite at zero. This is the appropriate log-soft diagnostic at the borderline, not an inference from a hidden spectral state.

## 4. Decision and reproduction

The obstruction survives compact source smearing, exact disjoint-interior conditioning, faithful normalization and the complete signed time test. Reflection-positive free field geometry does not turn single-site or conditional high-mode bounds into a uniform estimate. It neither gives a Wilson lower bound nor proves that the Wilson stress behaves like this magnetic scalar. The exact cutoff, common operator norm and high-common-energy limits of the physical Wilson model remain unpaid. This is the first direct exterior-stencil falsification on this route. The next decisive test should engage the **actual interacting, gauge-invariant retained field** (e.g. a source-sensitive bound cutting the long-wavelength covariance), not another generic inference from conditional variance or pressure.

The separate fixture checks 300 signed kernel identities and ten thermal-period slopes for an auxiliary exponentially radial-damped momentum fixture whose radial integrals are exact series; that fixture is not used for the theorem's spatially compact support or separator. It converges to the predicted coefficient, within 0.4 percent at the largest three tested periods. The proof above is analytic. No external review or priority claim.
