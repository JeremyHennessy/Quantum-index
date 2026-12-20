# A frozen magnetic Wilson reference is source-bright at its zero-energy edge

Track A · native C/D1 · December 20, 2026 UTC. This tests a specific choice in the [native coherent residual comparison](2026-12-20-native-coherent-residual.md): retaining only the spatial magnetic multiplication in its natural electric Wilson framing. It fails the required hard-reference support on an actual compact one-plaquette system, even though that system's full transfer has a gap. The failure is not a statement about the actual infrared spectrum of four-dimensional Yang–Mills.

## 1. Native transfer, source and magnetic reference in one frame

Take the open square with four oriented links, imposing gauge invariance at the four vertices. Fix β>0 and h=1/β. The remaining variable is the SU(2) plaquette holonomy modulo conjugation; Haar pushforward for x=tr(U_p)/2 is (2/π)√(1−x²) dx on [−1,1]. The character basis χ_n (spin n/2) is orthonormal, χ_0=1, χ_1=2x, sup|χ_n|≤n+1 and xχ_n=(χ_(n−1)+χ_(n+1))/2 with χ_(-1)=0. Each of the four distinct link factors contributes the same normalized convolution eigenvalue, so Kχ_n=q_nχ_n with q_n=(I_(n+1)(β)/I_1(β))^4. These coefficients follow by character integration of exp(βx), using the [Bessel integral and integer cosine representation](https://dlmf.nist.gov/10.32#E2). Equivalently, integration by parts of the Haar character integral gives the same ratio. K has a strictly positive smooth kernel before Gauss projection; after gauge fixing or restriction it remains positivity improving and compact. In particular q_0=1, that eigenvalue is simple, and 0<q=q_1<1. The first link ratio is the expectation of x under density proportional to exp(βx), so q'>0 by strict variance.

Use magnetic coupling s>0, W=exp(sx/2), T=WKW, unit positive vacuum Ω at largest eigenvalue Λ, and J=−β∂_β T−s∂_s T, with partial derivatives at fixed other coefficient. The scalar normalization of the kinetic kernel only adds a multiple of T and is removed by vacuum centering. Let Π=I−|Ω⟩⟨Ω|. Up to the fixed scaling β/√(vΛ), the complete signed midpoint vacuum vector is T^−1/2 ΠJΩ, as in the [exact native midpoint normalization](2026-12-20-wilson-native-full-midpoint-time-limit.md). There is no high- or low-label truncation.

The unitary U=T^−1/2 W K^1/2 is the polar factor of W K^1/2, whose kernel and adjoint kernel are zero. The same physical transfer in electric coordinates is U* T U/Λ=K^1/2 exp(sx) K^1/2/Λ. The frozen magnetic reference drops both electric factors and normalizes by its actual upper edge Q=exp(s(x−1)), not by an invented vacuum eigenvalue. Compare in these very same coordinates with the unchanged physical vector ŵ=U* T^−1/2 ΠJΩ; no independent projected or reference score replaces it. The reference generator A=(1−Q)/h is multiplication by a nonnegative function reaching zero at x=1.

## 2. Exact signed source is nonzero at the reference edge

On the character core, with ψ=WΩ, the exact expressions are
```
U* T^−1/2 JΩ
 = −β K^−1/2 K' ψ − (s/2)[K^−1/2 x K ψ + K^1/2 x ψ],
U*Ω = Λ^−1/2 K^1/2 ψ.
```
The first follows by applying U* T^−1/2 W=K^−1/2 on the pertinent ranges to the exact WKW derivative, then using xW=Wx. The T^−1/2 domain in this calculation is justified by the displayed bounded outputs and (W^{-1}JΩ) belonging to the range of (K^{1/2}). Indeed, at fixed β, the positive Bessel series ([DLMF 10.25.2](https://dlmf.nist.gov/10.25#E2)) bounds the character ratios above and below by fixed multiples of (β/2)^n/(n+1)!. Its differentiated series similarly gives |q_n'|≤C_β(n+1)q_n. As x shifts one label, q_n/√q_(n±1) and q_n'/√q_n decay faster than any exponential. The three indicated maps from L² land continuously in C([-1,1]) by the uniform character bound and Cauchy–Schwarz. In fact their outputs are real analytic in x: on every bounded complex x-disk the recurrence bounds |χ_n(x)| by an exponential in n, still dominated by the coefficients. The centering term is the scalar Λ^−1/2⟨Ω,JΩ⟩ times U*Ω; it has the same property. Compact positivity-improving T has a simple isolated Perron eigenvalue for every real s. Local Riesz contour perturbation of its exact operator gives analyticity in s of Ω and Λ, and the smoothing calculation gives analyticity of the vector at x=1. These are fixed-regulator statements.

At s=0, Ω=1 and Λ=1. First-order perturbation of the simple eigen-equation gives
```
T'_s(0)1=(1+q)x/2, Λ'_s(0)=0,
Ω'_s(0)=(1+q)x/[2(1−q)],
ψ'_s(0)=x/(1−q).
```
The scalar centering term has zero first derivative because both first-order terms are orthogonal to the constant. Substitution into the exact midpoint expression therefore yields, in C([-1,1]),
```
ŵ_s(x)= − s/√q · [(1+q)/2 + β q'/(1−q)] x + O_β(s²).
```
The coefficient cannot vanish, since q'>0. Thus ŵ_s(1)≠0 for all sufficiently small positive s, and for each fixed β has at most isolated zeros as s varies over the connected positive half-line by analyticity. Even at a zero of the endpoint value, a nonzero analytic ŵ_s cannot vanish on a whole interval of soft reference coordinates. No argument here decides if the source can be identically zero at isolated couplings.

## 3. Consequence for the proposed comparison and decision

For a fixed s with ŵ_s(1)≠0, A is comparable to (s/h)(1−x) at x=1; precisely dA/d(1−x)=(s/h) exp(−s(1−x)). Thus the unchanged source has reference low-window mass
```
||1_(b/2,b](A) ŵ_s||² ≍_{β,s} b^(3/2)   as b→0.
```
The density bounds follow from Haar √((1−x)(1+x)) and a function bounded above and away from zero on the cap. The reference vacuum inverse fifth diverges and the exact distance from the source to any fixed reference hard subspace is nonzero. In particular, the hard-support hypothesis of the three-residual certificate fails before comparing the dynamics. Clipping the cap and putting the remaining source into that test would introduce a new source discrepancy; this reference estimate does not control its transport into the actual long-time stress. The actual compact positive T has an isolated vacuum and a nonzero native gap on this finite square. This is a false-negative reference test even for a genuinely gapped interacting source, not a Wilson gap counterexample. Maxwell, relative rare amplification and hidden neutral states are not excluded.

Stop pursuing frozen magnetic multiplication (or changing only its scalar edge normalization) as this hard reference. A useful comparison must retain electric propagation or use a quantitatively justified nonzero reference-soft correction. This does not establish any physical-scale long-time Wilson upper bound, same-period finite-temperature bound, or dense physical threshold. Fixed β and small s cannot stand in for the isotropic running path.

[Exact replay](verify-wilson-frozen-magnetic-reference-2026-12-20.mjs) makes 2,481 exact rational checks of the first-order identities (465 independently parameterized character-space fixtures) and Haar cap inequalities. It is an algebraic regression fixture, not an exact solution of the interacting spectrum.
