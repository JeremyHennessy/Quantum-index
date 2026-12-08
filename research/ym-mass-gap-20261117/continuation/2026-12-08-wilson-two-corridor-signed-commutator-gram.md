# A signed overlap survives two independently washed-out Wilson corridors

December 8 UTC · Track A, C/D1. The [one-corridor relative Haar theorem](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md) does not imply that repeatedly used corridors can be sampled independently in a product of signed sources. In the actual four-dimensional Wilson law we give a two-corridor construction with **zero Haar mean for every odd orientation contrast, but a uniformly controlled nonzero connected Gram**. A dressed pair can reproduce the original, physically normalized native pairing without knowing the selected stencil coefficients. This is a diagnostic showing why an overlap mechanism must be paid, not a factorization or lower bound claimed for the undressed native source.

## Joint reference law with original correlated exterior

Choose two simple based loops A and B of fixed positive physical size. Each contains a fixed positive-length portion used only by it; select k_A,k_B≳a⁻¹ free links in these portions, such that no Wilson plaquette contains two selected links in their union. This is possible on compatible nonaliasing four-dimensional pages, for instance for two rectangular loops with separate straight segments in different directions, omitting the junction and the full local marker stencils. They may share other, retained links. Each holonomy reads its own free links once, but a **word in A,B** may use them many times. Let H be all original links except the union of the selected sets. The exact conditional Wilson law factors on the union; given H the two complete loop holonomies are independent. Applying the one-corridor theorem twice, μ (the original law on H,A,B) and μ° (the same exterior with independent Haar A,B) have
```
|dμ/dμ°−1|≤ε := δ_A+δ_B+δ_Aδ_B.
```
The error is O(a^M) for every fixed M when β=O(log(1/a)), uniformly in exterior fields and original spacetime volume. It is a pointwise density comparison and therefore retains signs and bounds rare-field relative normalization. The reference samples one A and one B, **not separate copies for different occurrences** of the same loop in a word.

## All signed classes: exact angular formula and nonzero Gram bound

Write a real class function as f(g)=p(Re g). For a finite character span with highest weight at most J, p is a real polynomial of degree at most J; normalized character of degree n is U_n/(n+1) with U_n the second-kind Chebyshev polynomial, by the elementary SU(2) eigenangle character formula. Put
```
W_f^− = f(A B A⁻¹ B⁻¹),
W_f^+ = f(A B A⁻¹ B),
S_f   = (W_f^− − W_f^+)/2.
```
These are genuine gauge-invariant, repeatedly traversed compact Wilson words. With Haar A,B write B=r+v. At a fixed B with v≠0, t=(Ad(A)v)·v/|v|² is exactly uniform on [−1,1], by rotational invariance in three dimensions. The two scalar quaternion parts are r²±(1−r²)t, respectively. Hence S_f is an **odd** polynomial in t and E_A S_f=0 for every B, including the central limiting cases. For f(g)=Re g the odd contrast is (1−r²)t. The Haar identities E r²=1/4, E r⁴=1/8 yield
```
v(f) := E_(A,B) S_f² = 5/24,
Var W_f^− = Var W_f^+ = 13/48,
Cov(W_f^−,W_f^+) = −7/48.
```
The even and odd parts are orthogonal; the even part is r² and its variance is 1/16. In particular cancellation of exact conditional means does not imply cancellation of the two-marker response. Neither orientation word by itself is Haar: each has mean 1/4. An independent draw per traversal changes both the means and the connected Gram. Killing just the odd mean is insufficient.

There is also a uniform bound against **all signed changes of character weights**, not just a nonzero fundamental example. For odd polynomials q(t) of degree at most J, the [Legendre normalization](https://dlmf.nist.gov/18.3) under dt/2 gives
```
|q(1)|² ≤ D_J ||q||²_(L²(dt/2)), 
D_J=Σ_(1≤l≤J, l odd)(2l+1)=2m²+m,   m=floor((J+1)/2).
```
This is Cauchy–Schwarz in the odd Legendre basis with P_l(1)=1. For S_f, the endpoint gives q(1)=(p(1)−p(2r²−1))/2. Under Haar B, with principal angle θ, the angle density is (2/π)sin²θ on [0,π]. The two inverse branches of the squaring map give principal angle φ of B² with density (2/π)sin²(φ/2). For class functions this is at least one quarter the Haar angle density, since sin²φ≤4sin²(φ/2). Therefore, for J≥1,
```
v(f) ≥ (4 D_J)⁻¹ E_B |f(1)−f(B²)|² 
      ≥ (16 D_J)⁻¹ ||f−f(1)||²_(L²(Haar))
      ≥ (16 D_J)⁻¹ Var_Haar(f).
```
Only constant polynomial classes have zero Gram. This statement is pointwise in the coefficients, including real signed coefficients chosen measurably from H. It is not a lower bound on a sum of interfering **different** loop geometries.

## Actual pairing with normalized literal exterior sources

Let F and G be any real, centered square-integrable functions of H, for example the exact admitted native signed source smears at two separated supports, using their original scale and with no assumption identifying the selected stencil with a plaquette proxy. Keep the loops' **free** links off both full source stencils. Under μ° their dependence remains precisely their joint original exterior law. For a fixed nonconstant f, the reference means of F S_f and G S_f vanish and the shared-corridor reference covariance is v(f)E_H FG. The relative density comparison gives
```
|Cov_μ(F S_f,G S_f) − v(f) Cov_μ(F,G)|
  ≤ (ε+ε²) v(f) ||F||_(2,μ) ||G||_(2,μ).
```
Subtracting the actual means costs the ε² term, not a discarded plateau. This is true for either sign of the base two-point response. One can divide by v(f)>0 without reducing physical source normalization. For a fixed native smearing with bounded test L¹ and the [known finite stencil envelope](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md), the product of the original source norms grows at most polynomially in a⁻¹, so the error after division tends to zero faster than every mesh power. A qualified nonzero native anchor is thus retained by this specific, nonlocal, orientation-odd dressing. The proof does not use equal-time variance convergence or interchange continuum/volume limits.

For an exterior-dependent nonconstant class f_H almost surely, replace the shared contrast by S_(f_H)/sqrt(v(f_H)). The reference conditional mean is still zero and the conditional second moment is exactly one. The same bound then holds with v replaced by one, without a uniform lower bound on v(f_H); the reference L² norm of each entire amplitude is what controls rare fields. If constants occur on a set of exteriors, the normalized contrast is not defined there. Setting it to zero instead leaves the restricted source term E_H[FG 1_(v>0)], not the full pairing. No projection may silently omit that correction.

## Limit and research decision

This disproves a projection shortcut for a genuine overlapping signed Wilson packet at fixed physical length: even exact independent Haar replacement at the **holonomy level** can leave negative cross-orientation covariance and a sizeable singlet after two copies. It also holds in a Haar reference and does not signal mass generation. The dressed packet is not automatically present in the original unmodified stress insertion; the [selected native coefficients](2026-12-08-native-three-ray-star-certificate.md) are not identified by this calculation. The remaining task is to prove a cancellation or a bound of the actual summed overlap Gram in a qualified representation of the undressed normalized source. Do not seek a better rate for the already-paid colored part. No physical energy comparison, inverse-5/2 moment, novelty claim, or mass-gap implication.

[Exact fixture](verify-wilson-two-corridor-signed-commutator-gram.mjs): 496 independent Beta/Catalan moment comparisons, 576 noncommuting quaternion word checks, 540 signed polynomial comparisons for each of three inequalities, and five additional fundamental assertions (2,697 total). The all-degree estimate is proved analytically by odd Legendre evaluation and the Haar square law; fixtures use rational arithmetic and the binary tetrahedral group only as an independent finite check of the required low-order fundamental moments. Separate mathematical review pending.
