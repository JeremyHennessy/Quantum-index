# Constant commuting flux fixes the one-step factor four

This is an exact deterministic test of the [cutoff average in equation (35) of Bhattacharjee, Bhattacharya, Lockwood and Romanov v7](https://hexagonmath.org/pdf/2610.00341v7#page=193), not a probabilistic assertion about the Wilson measure.

Write D(t)=diag(exp(it),exp(−it)). On the fine periodic torus of even side L≥4 set
```
U_1(x)=D(a_1),  U_2(x)=D(a_2+ϑ x_1),  U_3(x)=D(a_3),  U_4(x)=D(a_4).
```
Take ϑ L∈2πZ; thus these formulas respect periodic seams. The (1,2) plaquettes all equal D(ϑ), and all other orientations are flat. For blocking of side two, choose parallel transports along the specified within-block tree from a root z=2y to z+o, with o∈{0,1}^4, in increasing coordinate order (the tree attachment flips the highest nonzero offset on the way back to the root). Its phase is
```
T(z,o)=∑_ν a_ν o_ν + ϑ(z_1+o_1)o_2.
```
The based path P_o from root z to root z+2e_μ follows this tree path, then two straight steps, then the reverse terminal tree. This is the raw-gauge form of the definition in tree gauge. Its phase relative to the straight based path P_0 is independent of z:
```
arg(P_0^* P_o) = −2ϑ o_2 (μ=1),  2ϑ o_1 (μ=2),  0 (otherwise),  modulo 2π.
```
For μ=1 the straight two-step phase does not depend on o and the terminal tree's z_1 is two greater. For μ=2 the two-step phase gains 2ϑ o_1, and both trees have the same phase. The other directions change neither. The shift by L on a seam makes no difference to D. It follows that the cutoff and the exponential correction in (35) depend on direction only. If the cutoff vanishes, the correction is identity as prescribed by (35); if it does not vanish, the principal logarithms are in the same maximal-torus Lie algebra and exponentiate within it.

Hence the output in the root gauge is the same ansatz on the coarse torus, with parameters a'_μ=2a_μ+c_μ (constant phases c_μ from the cutoff average) and ϑ'=4ϑ mod 2π. The direction constants do not affect any plaquette. Its periodicity follows from 4ϑ(L/2)=2ϑ L. Regauging to the next tree gives the same coarse plaquette eigenvalues by covariance. Consequently, after j steps with 2^j dividing L and every input side at least four, this family gives (1,2) plaquettes with eigenvalues exp(±i4^jϑ), independently of whether the cutoff is active. While 0<4^j|ϑ|<π their principal logarithm norms are exactly √2·4^j|ϑ|. On larger power-of-two tori even the quantized choice ϑ=2π/L permits arbitrarily many nonwrapping steps in the small-angle regime. Thus no uniform deterministic estimate can replace the factor four by a factor strictly smaller than four on all sufficiently small fields. In dimensionful curvature the area grows by four too: this is preservation of a constant physical flux, not instability of that physical flux.

For the [propagated-mask depth estimate](WILSON-PROPAGATED-DEFECT-MASKS.md), the important consequence is limited: exceeding that depth cannot be accomplished by improving the worst-case step multiplier below four in a raw plaquette-angle estimate for this map. The route would have to separate smooth flux from fluctuations, prove a distributional cancellation or improved coarse-law tail, or change the observable/scale being controlled. A deterministic example says nothing about the Wilson probability of the ansatz or about the continuum mass gap.
