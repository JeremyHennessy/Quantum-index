# Translation-charge normalization excludes a single-vacuum free-species repair

December 6, 2026 UTC · Track A D1 · base `6524e7743c4486382ee7b6f5fa6850cba979f3b9`. The [mixed free-phase falsifier](2026-12-03-translation-generating-ward-phase-mixture-falsifier.md) has genuine translation charges in its individual phases but is not a single vacuum theory. Test a natural repair: replace the direct integral by one countable free Fock theory and retain a charge-normalized full stress tensor. A scalar improvement reproduces the missing-moment failure in this one vacuum, but it cannot be completed to a tempered translation-generating stress within the polynomial same-species form-factor class. This is a restriction on the counterexample mechanism, not a new upper bound for the Wilson trace.

## 1. A local scalar with the exact infrared obstruction in one Fock vacuum

Use four-dimensional Minkowski signature (+---). Let `m_j=2^-j`, `j≥1`, with independent canonically normalized real Klein–Gordon species in the symmetric Fock space of the one-particle direct sum. Each has its own normalized CCR. This is not the direct integral with a random central mass parameter: on the vacuum representation of the free field family there is a unique translationally invariant vector, because every nonvacuum momentum sector has positive total energy. Set
```
B = Σ_j sqrt(m_j/j) φ_j,
I_ab = (∂a∂b − ηab □) B .
```
The sum defines the ordinary linear Segal field: for a Schwartz test, the squared one-particle norms are bounded uniformly in m∈(0,1] by the integrable three-dimensional shell envelope 1/(2|k|), with arbitrarily fast large-momentum decay. The coefficient squares are summable. Relative locality follows first for partial sums from the Klein–Gordon commutator support and then in the smeared limit; the finite-particle domain supplies the convergence of the linear operators. The improvement is conserved and its time-row is a spatial divergence. Its cutoff charge changes no local translation commutator: integrate by parts where the spatial cutoff is constant on the causal neighborhood of the observable throughout the compact time smearing. In particular no translation-generating tensor is supplied by I alone.

With the invariant shell convention used in the [Ward budget](2026-12-04-full-stress-ward-inverse-three-budget.md), its trace equals −3□B and has measure
```
σ_I(ds) = 9 Σ_j (m_j^5/j) δ_(m_j²)(ds).
```
There is no atom at zero. The inverse-second moment is 9 Σ m_j/j<∞, whereas the inverse-five-halves moment is 9 Σ 1/j=∞. For comparison, the individual conformal quadratic trace densities of the diagonal canonical species sum to a finite inverse-five-halves integral on (0,1]: their contributions are bounded by C m_j⁴∫_(4m_j²)^1 s^-5/2 ds≤C' m_j, with empty integrals omitted. Thus looking at the trace alone would miss the full tensor obstruction below.

## 2. Charge fixes the crossed spin-2 coefficient

Suppose a candidate symmetric Lorentz-covariant conserved tensor has a positive tempered vacuum two-point matrix, generates the actual translations on every species, and its vacuum-to-two identical particle spin-2 coefficients are polynomials on the mass shell. This last condition is explicit; it covers finite-derivative Wick form factors, even with a derivative order initially allowed to vary by species. For the charge comparison use polynomial crossing (automatic for the local Wick quadratic form factor by changing an annihilation wave to a creation wave); equivalently impose its crossed forward normalization below. No form-factor analyticity theorem for arbitrary interacting or infinite-order fields is assumed.

Let Q=p1+p2, r=p1−p2 and s=Q². Bose symmetry removes the mixed Qr term. The species-diagonal polynomial tensor has form
```
F_j(p1,p2) = (1/2) A_j(s) r⊗r + C_j(s) (Q⊗Q − sη).
```
This follows by Lorentz covariance, equal masses (Q·r=0) and conservation: the pure η term is minus s times the Q⊗Q coefficient. At the crossed forward value p2=−p1 the second structure vanishes and r=2p1. The spatial integral of the time row, compared on a one-particle state to the canonical translation generator, fixes A_j(0)=1. See [Karateev, Appendix G, Eqs. (G.5)–(G.12)](https://arxiv.org/pdf/2012.08538#page=59) for the same forward charge normalization; here the normalization divides the spin-2 coefficient by 1/2. No mixing or off-diagonal species term can replace that requirement on the diagonal one-particle state. In particular, ordinary scalar improvements change only the C structure.

## 3. Temperedness itself forces a common polynomial degree

In the pair rest frame the traceless spatial part is 2|q|² A_j(s)(n⊗n−I/3), where |q|²=s/4−m_j². Its Euclidean Frobenius norm squared is (8/3)|q|⁴|A_j(s)|². The two-body invariant phase-space factor is a positive universal constant times sqrt(1−4m_j²/s). Different same-species pair sectors are mutually orthogonal. The sum of Cartesian component diagonal spectral measures of the **full** tensor dominates each contribution and all their partial sums. In the timelike regions used below with bounded boosts, the rest-frame traceless projection has uniformly bounded operator norm in Cartesian components. This projection therefore gives a genuine lower bound for that summed positive spectral measure, regardless of signs or other tensor components.

A positive tempered measure has cumulative mass O(R^M) on Euclidean momentum balls of radius R for some finite M. If A_j has degree d_j, integrate on s∈[R²,2R²], |k|≤1 for large R, contained in a ball of radius 2R, with shell factor ds d³k/(2sqrt(s+|k|²)). The angular/Frobenius square and the phase-space factor give ≥ c_j R^(4d_j+5), since the polynomial's leading coefficient is nonzero and the shell thickness provides R²/R. Positivity means c_j need not be uniform: fixing j then taking R→∞ forces 4d_j+5≤M for every j. Thus some finite common D bounds the degrees, even if a priori none was assumed.

## 4. One fixed physical band contradicts that common bound

For s∈[9,16], |k|≤1, the boost norms, shell factor, two-particle speed and |q| are bounded favorably uniformly in all j. Put x=(2s−25)/7 and let P_l be the usual Legendre polynomial. Expanding a degree ≤D A_j in the shifted Legendre basis and applying Cauchy–Schwarz to evaluation at s=0 gives
```
∫_9^16 |A_j(s)|² ds ≥ [Σ_(l=0)^D (2l+1)/7 · |P_l(−25/7)|²]^-1 > 0.
```
Already this fixed compact timelike band contributes at least a uniform positive constant times the number of species to the full tensor norm. This contradicts local finiteness of the positive tempered measure. Equivalently one can use a smooth Fourier test equal to one on the selected band and sum over fixed Cartesian components. The norm lower bound is not an ultraviolet subtraction or a contact-term artifact. Rescaling each species stress to make the sum converge would instead rescale its translation generator, violating A_j(0)=1.

## Scope and decision

This falsifies the particular replacement of the mixed-phase Ward counterexample by a countable independent Klein–Gordon realization **with polynomial, crossed, charge-normalized diagonal spin-2 form factors**. The local improvement alone is not a genuine translation-generator counterexample; nor is the polynomial assumption proved for arbitrary candidate local operators. No claim is made about interacting theories, a continuum of arbitrarily light composite states, or the Wilson measure. A valid single-phase Ward-only counterexample would need a different mechanism; further kinematic improvements of this comparator are not the primary D1 path. Return to the actual magnetic interaction in the original-period neutral sector. The physical missing moment and gap remain unproved.

[Exact fixture](verify-single-vacuum-spin-two-multiplicity-obstruction.mjs): 312 arithmetic checks of the shifted basis inputs, counting powers and dyadic mass factors. These checks do not replace the operator argument.

Independent internal referee verified the scoped forward charge, spin-2 compact-band bound and temperedness arguments; no external review.
