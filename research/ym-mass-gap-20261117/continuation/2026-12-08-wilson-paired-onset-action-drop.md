# The first Wilson unstable wave pays only a quadratic detuning in action drop

December 8 UTC · Track A C/D1. This tests the [rough action-drop certificate](2026-12-08-wilson-rough-collective-descent-budget.md) against the [exact horizontal negative wave](2026-12-02-coherent-good-field-nonzero-wave-neutral-hessian.md). It distinguishes the size of the *actual finite action descent* from the sign of the Hessian, and replaces a volume-growing search penalty by a fixed two-sign test for this mode. The probability estimate is under the full compact Wilson conditional law, but the calibration of its scale is on the named coherent background.

## Exact finite-mesh near-onset price

Use S=Σ_p(1−Re U_p) on the unit periodic box with N≥5 and link mesh 1/N. At the constant background V=(exp(κ I/N),exp(κ J/N),1,1) take f(x)=cos(2πx₃/N). Tilt the first two fixed orthogonal color amplitudes by ±z f/N, so the two angles at a given x are (κ+zf)/N and (κ−zf)/N. The move is a product Haar left shift on links in directions 1,2, with no change to directions 3,4. Define d_N=4N²[sin²(κ/N)−sin²(π/N)], the exact first-wave detuning. For bounded κ,z, in the original full Wilson action the difference is **exactly**
```
A_V(z)=N⁴ ⟨ 2 y²−4 sin²(κ/N)y + 4 sin²(z ∇f/(2N)) ⟩,
y=sin²(z f/N),
```
where brackets average over x₃ and ∇ is its unit lattice difference. The 12 term follows from sin(κ/N+zf/N)sin(κ/N−zf/N)=sin²(κ/N)−y. Two transverse plaquettes contribute the last term, and every other plane is unchanged. This also confirms A_V is even.

The exact discrete Fourier moments are ⟨f²⟩=1/2, ⟨f⁴⟩=3/8 and ⟨(∇f)²⟩=2 sin²(π/N); the N≥5 condition removes the fourth-harmonic alias. Taylor expansion **preserving the exact quadratic coefficient** gives
```
A_V(z) = −d_N z²/2 + 3 z⁴/4 + O(z⁴/N²),
```
uniform for bounded κ,z. The Taylor correction from replacing y by z² f²/N² in the cross term is O(κ² z⁴/N²); the 12 fourth-power remainder is O(z⁶/N²); the gradient Taylor remainder is O(z⁴/N⁴). Because there is no detuning-independent quadratic error, this estimate remains meaningful as d_N tends to zero at any rate. At d_N>0 take z_N=√(d_N/3); the actual drop is d_N²/12+O(d_N²/N²). Conversely within any fixed bounded amplitude window containing z_N, replacing the quartic coefficient by 3/4−C/N² and completing the square proves the maximum drop is at most d_N²/[16(3/4−C/N²)]. Thus the order d_N² cannot be improved by optimizing this first-wave amplitude. This is a finite-volume constant-background calibration related to classical small-volume analysis ([van Baal](https://arxiv.org/abs/hep-ph/0008206)), not a new physical threshold.

## The actual Gaussian-free two-sign probability test

For the **same prescribed** two shifts T_z,T_−z and a completely general Wilson field U, let B_z(U)=(A_U(z)+A_U(−z))/2. Condition on any exterior consisting only of untouched links, possibly using it to preselect the shift. Each likelihood exp(−β A_U(±z)) has conditional mean one by the exact Haar formula. Cauchy–Schwarz gives
```
Eβ[exp(−β B_z)|exterior] ≤ 1,
Pβ(B_z≤−h | exterior) ≤ exp(−β h).
```
This counts paired descent rather than the linear score from one sign. It does not require a smooth interior, a Hessian comparison, or a search over rough fitted amplitudes. For the coherent calibration z=z_N, on any actual field with symmetric deficit within ε d_N² of that computed at V, the event bound is exp[−β d_N²(1/12−ε−O(N⁻²))], provided the coefficient is positive. The identical factor applies relatively to any positive weight measurable in the unedited exterior; for general signed normalized factors the valid absolute bound is their L⁴ product times the square root of this probability. Sources supported on plane-34 plaquettes are among the unchanged examples; the complete signed trace is not assumed unchanged.

A predetermined test of this wave therefore avoids the earlier m log N search price. But **when β d_N² stays bounded, even this expense-free paired estimate provides no vanishing bound** from the calibrated drop. At β proportional to log N, detuning must at least beat the log^(-1/2) scale for plain probability suppression; absorbing arbitrary physical source rescalings requires still more. This is a limitation of the action-drop inference, not a lower bound on the probability of rough near-critical modes. The exact exponential estimate also holds for quadratic comparators and cannot establish a mass gap. The signed stress overlap and missing inverse moment remain unknown.

Decision: do not spend the next batch refining the search over weak action drops. The calibrated energetic gain itself vanishes too quickly. Pivot to a conditional estimate on the signed source that keeps the nearly critical component, rather than declaring it negligible by a finite-amplitude drop.

Verification: elementary compact identities and exact discrete moments; 400 direct compact finite-drop evaluations and 4,096 arithmetic checks of the paired decomposition. These fixtures are not Wilson sampling or external review.
