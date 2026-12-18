# Paired vacuum Hessian and log-generator source with a paid physical inverse-fifth residual

December 18 UTC · Track A C/D1. Original continuous-time compact spatial SU(2) Hamiltonian, true finite-volume vacuum. We keep both terms of the nonlinear neutral return with their relative sign. There is a volume-uniform quantitative bound on the complete remainder in the **target inverse-fifth norm**; under a stated physical normalization this error vanishes under refinement. No bound is proved on the surviving signed pair.

## 1. Derive the actual joint source, not a dropped-generator approximation

Use H=−aΔ+κW, a=(2κ)^−1, N sites, Ω its positive physical vacuum, u=log Ω, π=Ω² Haar, and L=Ω⁻¹(H−E₀)Ω. The [ground-state transform](https://ems.press/journals/dm/articles/8965200) is the ordinary compact form transform here. Center all multiplication marks under π, denoting centering by tilde. Put F=|∇u|², K=‖Hess u‖², C=∇u·∇W (K here denotes the Hessian square, not electric kinetic energy). The original stress is S=2κ W̃/√N up to a total-energy term and sign on the positive vacuum spectrum. The following identities have been checked on the original action:
```
κ W̃ = −L u − a F̃,
C̃ = (6−L/(2a)) W̃,
κ C̃ = −a K̃ − (2a+L/2) F̃ .
```
The first is the true ground-state equation, the second comes from the exact plaquette link Laplacian, and the last is the [product Bochner identity](2026-12-18-wilson-neighbour-gauss-hessian.md) with the round-link Ricci term. Their algebra removes F, rather than dropping it or applying separate bounds to C and its derivative:
```
(4−L/a) S = −B + (4+L/a) L U,
B = 2a K̃/√N,       U=ũ/√N .
```
All identities are on smooth vectors at finite regulator. No division at the frequency 4a is used; thus that spectral value, if present, does not create a fake singularity. A direct independent sign check substitutes κW̃+Lu=−aF̃ into the right side and recovers κ C̃=(6−L/(2a))κ W̃.

## 2. An actual controlled residual in the desired weighted spectral norm

Put X=L/(4a), V=−B/4+(1+X)L U. For any integer k≥1 retain both physical source terms in
```
J_k = (1+X+...+X^(k−1)) V,          S−J_k = X^k S.
```
The remaining vector on the right is **not** a new statistical error from ignoring the cross term. This identity is exact on the full finite-regulator vacuum. From the [original unchanged stress first moment](2026-12-17-wilson-rest-dynamic-lower.md), m₁(S)=‖L^(1/2)S‖²≤C at sufficiently large κ uniformly in volume. For fixed frequency cutoff b>0 and k≥3 this proves
```
‖L^(−5/2) P_(0,b] (S−J_k)‖² ≤ (4a)^(−2k) b^(2k−6) m₁(S).
```
No weaker unknown bound on the Hessian or generator was substituted. This pays the residual in the original target norm. Taking the weighted Hilbert norm before any projection onto separate sources gives the triangle bound on |√I(S)−√I(J_k)|, first with an infrared cutoff then by monotone convergence whenever either is finite. Cross cancellation inside J_k remains available.

Consider a spatial refinement mesh ℓ, along a path with κ≤C log(1/ℓ), and *conditionally* a Hamiltonian-time calibration G_phys=L/ℓ and a scalar source rescaling Z_ℓ with |Z_ℓ|²≤C ℓ⁻⁵ log(1/ℓ)^q for fixed q. On any fixed positive physical frequency interval (0,b_phys], choose b=ℓ b_phys and k=4. Then the same norm in physical units, squared, is at most
```
C |Z_ℓ|² ℓ^7 b_phys² (4a)^−8
  ≤ C' b_phys² ℓ² log(1/ℓ)^(8+q) → 0 .
```
This is uniform in volume as long as the original vacuum m₁ bound applies. With k=3 the displayed first-moment method does not supply vanishing at this normalization. This is a controlled **mesh residual** for the paired magnetic rest observable, not evidence for the isotropic finite-step calibration, for the source rescaling just assumed, for all physical frequencies, or for the mass gap. It does not interchange a thermodynamic/continuum limit with an uncompensated low-frequency moment. The mass-squared convention s=ω² corresponds to the same power for the existing vacuum rest target once calibrated.

## 3. The resulting obstruction survives the most tempting simplification

In the independent massless transverse Maxwell comparator the ground logarithm is a quadratic form and K is constant in the field, so its centered Hessian-square contribution vanishes exactly. Yet the generator term is not small in the weighted norm. For a real transverse oscillator of frequency ε>0, H=−a∂²+ε²q²/(4a), u=−εq²/(4a)+const. The centered u creates two quanta at ω=2ε; its coefficient in a normalized two-quantum state is −√2/4, using q²Ω with off-diagonal amplitude a√2/ε. Thus the regularized magnetic stress 2 times the potential equals −L U on the vacuum nonzero-frequency sector in that comparator. Both transverse polarizations and opposite momenta in the rest sum give the already verified Θ(η⁵) shell of the original [Maxwell control](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md); inverse fifth diverges logarithmically. This checks the **attempt to bound by dropping the seemingly differentiated generator**. The flat comparator has no sphere Ricci term and is not asserted to satisfy the displayed compact Bochner multiplier; the precise common lesson is that a power of L alone need not make the generator piece harmless. Conversely, the earlier nonvanishing *mean* compact Hessian size does not pay its centered correlations.

The [exact fixture](verify-wilson-joint-hessian-generator-residual-2026-12-18.mjs) covers 162,889 integer checks of the algebra, polynomial remainder, and window monotonicity. The proof uses the unchanged actual first moment; it does not simulate the Wilson spectrum or independently establish continuum normalization. No new physics is claimed for ordinary operator polynomials.

**Next test:** Estimate the complete signed J₄ itself with the exact Hessian and generator cross-correlation under the interacting Wilson law, or obtain a Wilson-specific obstruction to that proposed mechanism. Do not calculate further polynomial correction orders from the already paid residual. Hot common-energy and dense-family thresholds remain separate.
