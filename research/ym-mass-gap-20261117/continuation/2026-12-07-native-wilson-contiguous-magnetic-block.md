# A contiguous Wilson magnetic block preserves a calibrated connected channel

December 7 UTC · Track A C/D1. The [buffered result](2026-12-07-native-wilson-buffered-magnetic-pulses.md) pays full-strength plaquettes only when kinetic gaps separate them. On the **same one-square spatial graph**, the actual compact law instead permits consecutive isotropic-strength magnetic steps, with time-varying spatial and temporal prices near a common large price. No nonmagnetic spacer is used. The improvement over the [homogeneous vacuum benchmark](2026-12-01-isotropic-wilson-single-plaquette-spectrum.md) is an open, nonstationary product comparison with its exact endpoint normalization and a second-order accumulated error after the one-step changes are charged.

## Dense product under test

A time block of L native steps has spatial prices s_i and a vector of four temporal prices b_(i,e) at each step. All are in β[1−ε,1+ε] with a common β→∞ and small fixed or decreasing ε. The one-step operator from slice i to i+1 is A_i=M_(s_i) K_(b_i) M_(s_(i+1)), where M_s=exp[−s(1−x)/2], x=Tr(U)/2, and K is the actual fourfold normalized compact Wilson convolution restricted to class functions. With external vectors a=M_(s_0) and b=M_(s_L), their product carries one full spatial Wilson weight at every slice including the ends. The two fixed marks are F=β(1−x) at the ends. No couplings are set to zero and the A_i need not commute or be self-adjoint individually.

Use the radial unitary chart g=exp(X/√β) and zero extension as in the homogeneous benchmark. There is a uniform δ→0 as ε→0 and β→∞ with
```
sup_i ||A_i−A_*|| + sup_i ||∧²A_i−∧²A_*|| ≤ δ ,
A_*(X,Y) = (8π)^(-3/2) exp[−(3/8)(|X|²+|Y|²)+(1/4)X·Y].
```
Indeed all four local Wilson density factors have uniformly rescaled Gaussian bounds at ratios bounded above and below. The same chart proof applies with four differing variances β/b_(i,e): the three integrated increments are Gaussian-dominated and the fourth is bounded uniformly, and the two half-potentials bound the resulting transfer kernel by C exp[−c(|X|²+|Y|²)]. Subsequences of the six price ratios have convergent subsubsequences, giving uniform Hilbert–Schmidt convergence to the continuous Gaussian-parameter family on any such compact ratio box. That family is norm-continuous at the all-one point by the same majorant. Exterior powers follow by tensor expansion in norm. This supplies uniform smallness over any number of steps, not a global relative Taylor expansion of the full law.

Write e for the normalized radial ground state of A_* and e_1 for its first radial excited state, with positive leading |X|² coefficient relative to e. The normalized Gaussian transfer has radial eigenvalue ratios 1, R, R², … with R=(3−2√2)². Put w=e∧e_1. The reference exterior-square operator has simple dominant eigenvalue λ_0 λ_1 and next ratio R, by its explicit spectrum. For each actual step define the positive projected factors
```
α_i = ⟨e,A_i e⟩,    γ_i = ⟨w,(∧² A_i)w⟩ .
```
They stay near λ_0 and λ_0 λ_1 respectively for sufficiently small δ. They are not physical eigenvalues; they are retained local factors with explicit error.

## Pay the normalized source, uniformly over the length

Define a_2=a∧Fa, b_2=b∧Fb after unitary chart transport, and
```
G = ⟨w,a_2⟩ ⟨w,b_2⟩ / [⟨e,a⟩⟨e,b⟩]² .
```
Common per-end normalization constants cancel; rescale each endpoint chart vector by β^(3/4) so its L² norm stays bounded. The scaled end vectors and marked vectors converge uniformly along ratios tending to one, by Gaussian domination and F≤|X|²/2. In the Gaussian limit each end overlap with e is positive. Since e_1/e is a positive multiple of |X|² minus a constant, the wedge overlap divided by the square of the ground overlap is a positive multiple of Var_{a e normalized}(|X|²)/2. It is strictly positive and uniform under the allowed small variations. Thus G stays bounded above and below by positive constants with the original `β(1−x)` normalization.

For all L≥L_0, with absolute θ∈(0,1) and constants uniform in these prices and L, the exact connected covariance C obeys
```
C = G (∏_i γ_i/α_i²) exp[ O(δ + L δ² + θ^L) ].
```
In particular C is bounded above and below by exponentials with step rate arbitrarily close to the fixed-square benchmark rate, uniformly in noncommuting time inhomogeneity. This is relative, even when C is exponentially small. Avoid replacing the product by R^L with a uniform relative claim: its log can differ at order Lδ.

**Product proof.** Consider any of the two reference operators above, call its ground mode v, top eigenvalue λ, and complementary norm at most Rλ. Write a real propagated vector as u(v+z), z⊥v, and divide each step by its resulting v coefficient. Start from a positive overlap and bounded ||z||≤K, as verified for both the single and wedge endpoint vectors. For A_i close to the reference,
```
||z_next|| ≤ [δ + (Rλ+δ)||z||] / [α_i − δ||z||] .
```
Choose δ small against λ, 1−R and K. On the ball of radius max(K,1) the update maps the ball into itself, and can be bounded by θ||z||+Cδ with R<θ<1. Therefore ||z_j||≤Kθ^j+Cδ uniformly. The step log correction relative to log α_i is at most C δ||z|| since the factor is α_i+⟨v,(A_i−A_*)z⟩ and α_i is bounded below. Summing gives C(δ+Lδ²); the terminal scalar product changes by a relative O(δ+θ^L) since its reference overlap is bounded below. Repeat in the wedge space with γ_i. Finally the connected numerator is exactly ⟨a_2,(∧²∏A_i)b_2⟩ and the denominator ⟨a,(∏A_i)b⟩², by the two-by-two determinant. No mean, neutral channel or amplitude is deleted. A constant two-by-two block with an off-diagonal δ has a positive order-δ² dominant eigenvalue shift after factoring its unperturbed diagonal. This is why the remaining term Lδ² cannot be generally replaced by a fixed O(δ) on the basis of the same one-step proximity.

## Boundary and next test

This is genuinely a contiguous near-isotropic compact Wilson block, with all magnetic factors present. It is only a fixed spatial **one-square** problem. A uniform spectral separation in the reference operator and its wedge is used explicitly. A growing transverse system need not have that reference separation, and the same proof is compatible with gapless limits elsewhere. It does not pay the periodic common-energy trace, stopped exterior means, or the native signed physical stress source. Next compare the analogous ground/excited paired projection for genuine adjacent spatial plaquettes, without asserting that norm proximity alone transfers to growing supports.

[Verification fixture](verify-native-wilson-contiguous-magnetic-block.mjs): 944 checks, including time-inhomogeneous products up to 512 steps and independent direct covariance versus the wedge calculation on short strings; exact characteristic-polynomial checks isolate a second-order drift. These supplement rather than replace the operator proof.
