# A static Wilson magnetic response gains no small transition-frequency power

December 3, 2026. Test a concrete alternative to further kinetic cutoffs: can a coupling derivative, the bounded magnetic pressure response, or a bounded ground-state tangent provide the missing suppression for the surviving normalized scalar source? The exact finite-period magnetic response does not introduce that suppression. The obstruction applies to the proposed inference, not to a new interacting estimate of the true Wilson trace.

## Actual finite-period magnetic susceptibility

On a qualifying finite slice take the original spatial Wilson transfer, using the separation axis in the [actual bare-cut source test](2026-12-02-spatial-trace-transfer-commutator.md). Normalize T by its original top at g=0. Let M be multiplication by any finite real gauge-invariant spatial magnetic price (for example β times a fixed sum of Wilson plaquette prices). Change its Boltzmann factor at **every** spatial slice by exp(−agM). The exact deformed transfer on the original physical space is T_g=e^(−agM/2) T e^(−agM/2). This is an actual local magnetic Wilson coupling change whenever M is a marked sum of spatial prices; it is not a change of temporal couplings and is not asserted to be the complete native scalar insertion.

Let ρ_g=T_g^N/Tr T_g^N for the actual period L=Na. Write λ_i>0 for the transfer eigenvalues on its positive spectral space, p_i=λ_i^N/Z for the exact Gibbs weights, and d=|log λ_i−log λ_j|/a. Differentiate the product of N copies and evaluate at g=0. For unequal eigenvector indices i≠j,
```
(ρ′)_(ij) / [L √(p_i p_j)] = − G_N(a d/2) M_(ij),
G_N(x)=cosh(x) sinh(Nx)/(N sinh(x)),     G_N(0)=1.
```
Indeed (T′)_(ij)=−(a/2)(λ_i+λ_j) M_(ij), and the sum in the product derivative is Σ_(k=0)^(N−1) λ_i^k λ_j^(N−1−k). The derivative of Z contributes only to the diagonal in this basis. Applying limits to this finite identity is unnecessary: if Ld≤1 then
```
1 ≤ G_N(a d/2) ≤ cosh(1/2)^2.
```
The lower bound follows from sinh(Nx)≥N sinh x for x≥0, the upper from sinh(Nx)/(Nx)≤cosh(Nx) and sinh(x)/x≥1. Therefore on the **genuinely small transition-difference band**, controlling this normalized magnetic Gibbs tangent is comparable to controlling the already-present matrix elements, **not** to gaining a positive power of d. This includes pairs of high common physical energy; no stationary substitution has been made. Precisely equal energies can still enter the tangent but cancel in the distinct reflected double-difference source measurement. Opposite-sign time marking can force an extra d, but is then a different source and dividing it out near d=0 requires its own estimate.

## The stationary version loses at the same mechanism

The ground eigenvalue at this finite regulator is simple by the positivity-improving kernel on the invariant space. Let Ω_g be the differentiable unit ground vector chosen real with Ω′⊥Ω at g=0. Put E_j=−log λ_j/a for the genuine original physical energies. For j>0, differentiation gives
```
⟨j,Ω′⟩ = − (a/2) coth(a E_j/2) M_(j0).
d²[−a^(-1)log λ_top(T_g)]/dg² at g=0
       = −a Σ_(j>0) coth(a E_j/2)|M_(j0)|².
```
For the first line differentiate the eigenvector equation; for the second insert the first line into the second derivative of the eigenvalue, using T″=(a²/4)(M²T+2MTM+TM²). The j=0 terms cancel when taking log. On bounded low energies with aE≤1 the weights are comparable respectively to E^(-1) in the first line and E^(-1) in the second line's sum. Thus pressure curvature pays an inverse-first magnetic source moment; the **squared** ground tangent pays inverse-second. Neither statement supplies any higher weighted tangent bound. The two-powers ground-state fidelity principle is classical in the Hamiltonian setting: [You–Li–Gu, Phys. Rev. E 76, 022101, Eq. (7)](https://harvest.aps.org/v2/journals/articles/10.1103/PhysRevE.76.022101/fulltext#page=1). The equations above keep the exact finite Wilson step and its coth factor. The genuine reflected compact packet instead requires an inverse-seventh energy bound for its unfiltered separated positive energy measure (see the [calibration](2026-12-02-actual-trace-transition-bernstein-calibration.md)); no identification of an absolute E with a thermal difference d, or with invariant mass √s for a local smeared source, is implicit here.

## Exact positive transfer comparator with the right soft test

For a mesh a>0 and n sites choose energies E_i>0. At site i take the symmetric positive transfer T_i with entries (1, ε_i; ε_i, 1)/(1+ε_i), where ε_i=tanh(aE_i/2). Its eigenvalues are 1 and exp(−aE_i), with even/odd eigenvectors. Take their tensor product and the actual positive diagonal tilt M=n^(-1/2)Σ_i (I+Z_i), Z_i=diag(1,−1) on the factor i. The tilt is an honest positive symmetric sandwich with strictly positive kernels, not a manufactured transition matrix element. After centering the tilt, the vacuum source amplitudes are exactly n^(-1/2) on the single flips, zero elsewhere.

At any period L=Na and delay t=ka, the normalized two-point function of the centered source in this model is exactly
```
(1/n) Σ_i [e^(−tE_i)+e^(−(L−t)E_i)]/[1+e^(−L E_i)] .
```
Mixed sites vanish by independent parity, while every unchanged spectator partition cancels. This time normalization and wrap are exact; the centered source is complete in this example. Choose the E_i as the right quantiles i/n of the probability law dν=c E^6/log(e/E) dE on (0,1]. The empirical moments of E^(−k) for 1≤k≤6 are uniformly bounded by the integrals, since the quantile integrands are decreasing and right sums are lower bounds. For inverse seventh the integrals of bounded continuous regularizations approximate an infinite integral, and the empirical regularized moments converge to them. Thus the seventh moment diverges as n increases. Multiplying by a separated anchor exp(−t₀E) does not change the verdict. The pressure curvature and ground tangent remain bounded uniformly for a≤1, on the same tilted positive family. Every fixed finite family has real-analytic transfer and ground data; this does not give uniform complex analyticity through closing gaps. Taking n→∞ at fixed L then L→∞ gives the corresponding gapless positive packet with the weaker inverse-sixth budget and the failed inverse-seventh budget.

This deliberately decoupled model is not Wilson, not massless Yang–Mills, and its source is not a native trace. It shows that fixed-period positivity, exact static deformation identities, uniform ordinary pressure/tangent bounds and even the weaker packet budget are all insufficient. A log-soft spectrum and hidden weights survive even if the deformation applies to a real nonnegative multiplication operator. Physical coherent curvature, normalized source strength and the exterior neutral sector are additional Wilson issues, not controlled by this comparison.

**Decision on C/D1.** Use a magnetic derivative only if a Wilson-specific argument pays the *weighted* tangent or the small-d matrix elements directly and matches the complete normalized source, including temporal contributions. Do not infer that weight from contact subtraction, ordinary static curvature, the same-period trace normalization or the deletion bound. This rules out a concrete candidate route, not the dynamical program. [Finite checks (2,657 cases)](2026-12-03-verify-magnetic-tangent-infrared.mjs) cover the thermal coefficient, tensor source and soft moment budgets. Independent internal review checked the ground tangent and the positive comparator.
