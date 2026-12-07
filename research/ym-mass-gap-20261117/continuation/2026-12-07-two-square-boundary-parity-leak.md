# Two shared-edge Wilson squares: weak end asymmetry restores a slower neutral channel

December 7 UTC · Track A C/D1. The previous [compact two-square parity exclusion](2026-12-06-isotropic-two-square-soft-cluster-parity.md) is exact with symmetric preparations. The present result demonstrates its limitation using the original compact Wilson law, the same literal plaquette contrast, both magnetic faces at all interior slices, and only a small change to the two physical end weights. Equal end asymmetries restore a slower singlet channel; opposite end asymmetries can reverse the sign of the connected response. This is a prescribed-preparation result, not an ambient exterior estimate.

## Actual observable and transfer

Use the open spatial graph of two squares sharing one edge, with common-left root holonomies U,V as in the [exact compact reduction](2026-12-06-isotropic-two-square-soft-cluster-parity.md). All temporal and interior spatial couplings equal β. The physical transfer T_β=M K M has positive spectrum, commutes with S: (U,V)↦(V,U), and acts on simultaneous-conjugation invariants. M=exp[−β(2−Re U−Re V)/2]. With L steps the endpoint vectors are
```
a_ε=M exp(ε F),    F=β[(1−Re U)−(1−Re V)] .
```
Because T already contributes a half-factor at each end, these vectors give genuine total spatial Wilson prices β(1−ε), β(1+ε) there. All plaquette prices remain positive when |ε|<1. Inserting the same F at both ends defines C_(εδ)(L) as a covariance with the exact joint normalization and means. Write W_ε=a_ε∧F a_ε. Its centered numerator is exactly ⟨W_ε,(∧²T_β)^L W_δ⟩, and denominator ⟨a_ε,T_β^L a_δ⟩². This follows by expanding the two-by-two pairing determinant. The reflection relation is W_(-ε)=−(∧²S) W_ε. Thus with δ=−ε the odd paired channel contributes positively and the even paired channel negatively; for δ=ε both contribute positively.

## The first two true compact channels and their endpoint amplitudes

Under the already proved weighted compact-to-Gaussian norm comparison on this fixed graph, normal-mode increments have variances 3 and 5 for X=(log U−log V)√β/√2 and Y=(log U+log V)√β/√2. The Gaussian limit is the product of two three-dimensional Mehler operators. Let ρ_ℓ=1+ℓ/2−√[ℓ(ℓ+4)]/2 for ℓ=3,5 be the one-coordinate ratios. They follow by completing the square in the explicit kernel (or the [Hermite generating identity](https://dlmf.nist.gov/18.18)). Simultaneous color rotations exclude degree one. The slowest nonconstant even state is a centered |X|² times the ground state; the top odd state is X·Y times the ground state. The even and odd vacuum-relative ratios tend respectively to
```
r_e=ρ_3²≈0.04356076,   r_o=ρ_3 ρ_5≈0.03045069.
```
Both are simple in the physical space: degree two has the three invariant contractions |X|², X·Y, |Y|², and higher-degree ratios are at most ρ_3³<ρ_3ρ_5. Thus the actual compact even and odd eigenvectors ψ_e,ψ_o and vacuum ψ_0 exist and converge in the scaled L² space with uniformly isolated eigenvalues within their sectors. Denote the exact compact ratios by r_(e,β),r_(o,β), and the paired leading vectors by ψ_0∧ψ_e and ψ_0∧ψ_o. Non-vacuum paired products lie strictly below the respective first weights. For the odd pair one factor must be odd, so the bound follows directly; the even pair is dominated by the simple largest nonvacuum against the vacuum. Each sector has a uniform relative spectral margin to the rest.

Let A_i(ε)=⟨ψ_i,a_ε⟩. The leading paired component is a determinant
```
g_i(ε)=A_0 A_i'−A_0' A_i .
```
Coordinate isometries include the fixed Haar Jacobian and β³/² scalar factor for six-dimensional boundary vectors; the latter cancels from covariance ratios. The scaled endpoint vectors and their first three ε derivatives converge uniformly on small compact ε intervals, since |F| is quadratically bounded in the log chart and the positive end rates dominate these polynomial weights. This convergence is about full actual boundary vectors, not just a formal perturbation of their normalization.

At ε=0 the even g_e vanishes by literal reflection. Its derivative divided by A_0(0)² tends to Cov_ν(ψ_e/ψ_0,F²), with ν the Gaussian product density proportional to a_0 ψ_0; the quotient here denotes the limiting eigenfunctions. The quotient is a positive multiple of |X|² minus a constant. Since F→X·Y, conditioning on X gives E[(X·Y)²|X]=Var(Y_1)|X|². The resulting covariance is strictly positive. The odd g_o(0)/A_0(0)² tends to a positive multiple of Var_ν(X·Y). Uniform convergence and smoothness therefore give g_e(ε) comparable to ε in magnitude and g_o(ε) comparable to one, for all β≥β_0 and all small ε of either sign. Moreover the full even paired endpoint norm is O(|ε|), because W_0 is exactly odd and its derivative is uniformly bounded. This last bound prevents unrelated even excited states from hiding under an O(1) error as ε→0.

## Crossover and possible sign reversal

Let c_i(β,ε)=g_i(ε)²/A_0(ε)^4, so c_e is comparable to ε² and c_o to one (vacuum overlap bounded away from zero after the common chart normalization). For both choices δ=±ε there is a common θ<1 such that, uniformly for large L, large β and small ε,
```
C_(ε,±ε)(L)
  = c_o r_(o,β)^L ± c_e r_(e,β)^L
    + O[θ^L (r_(o,β)^L + ε² r_(e,β)^L)] .
```
The sign is plus for equal asymmetries. This follows from the separated paired eigenvalues and the even-norm estimate, then the ordinary denominator: its leading contribution is λ_0^L A_0(ε)^2 for either choice, with geometric relative error even when the actual covariance is extremely small. The plus case has two positive orders; for the minus case the sign is positive well before and negative well after the crossover
```
L = [2 log(1/|ε|)] / log(r_(e,β)/r_(o,β)) + O(1).
```
The bounded-width qualification is for small ε, once L also exceeds the uniform lower bound for the spectral estimate. It does not promise a unique sign change inside the bounded window. A zero perturbation excludes the entire even paired sector exactly. Arbitrarily small nonzero prepared changes restore it at large distance; the normalization does not erase this effect. This is not a counterexample to reflection positivity, which applies to mirrored preparations, not arbitrary opposite end weights.

## Scientific boundary

This is a strict, source-relative obstruction to transferring an odd-probe advantage from symmetric preparations to uncontrolled boundaries. It uses actual magnetic coupling of neighboring faces with no time gaps and all compact sectors; the two calculated rates are exact compact eigenvalue ratios tending to stated Gaussian constants, not replacements at growing L. The perturbations are chosen deterministic boundary changes, not typical exterior fields. Fixed two-square spectral separation does not cover a growing four-dimensional box, hidden neutral states, the full stress trace or its inverse moment. The same algebra can occur in suitable Gaussian models and does not establish mass generation. The next distinct step is to decide whether actual retained exterior measures suppress the odd component strongly enough, not to extrapolate the benchmark based on its rate.

[Verification fixture](verify-two-square-boundary-parity-leak.mjs): 5,985 checks. A direct four-variable Gaussian precision inversion verifies the two signs and crossover expansion independently of the paired spectral derivation; exact integer Wick checks verify the leading leakage coefficient. The norm comparison and exact compact reflection identity, not numerical rates, establish the compact conclusion.
