# A positive h⁻³ thermal detuning in the growing Wilson cube

December 7 UTC · Track A D1/C. This is an original-period countercheck on promoting [the local h⁻¹ band estimate](2026-12-07-wilson-open-cube-signed-action-soft-shell.md) to a full thermal inverse moment. Keep the *same* centered corner score (half the adjacent spatial endpoint actions minus the intervening temporal actions), gauge projection, and N/h→T>0 as in [the matched local/global comparison](2026-12-07-wilson-cube-global-local-signed-cancellation.md). No retuning the source or period. The comparator differs from [the compact unit-cube first-cluster splitting](2026-12-06-isotropic-cube-first-cluster-marked-detunings.md): the small splitting here is an explicit width-dependent free lattice dispersion detuning, not a claimed nonlinear coefficient. See the [finite-period scalar scattering control](2026-12-07-scalar-thermal-scattering-gapped-control.md) for the corresponding caution at fixed nonzero continuum momentum; the present calculation identifies an actual pair, scale, and source overlap in the ordered cube.

## Pair and detuning

Set m=h+1, with h odd so the center cell is literal. Choose the two transverse plane modes a=(1,7,0), b=(5,5,0); in that plane the unit polarization is perpendicular to the lattice derivative vector (δ₁,δ₂). Write δ_j=2sin(πj/(2m)), d=Σδ_j², ε=2 asinh(√d/2), and r=exp(−ε). Both squared integer lengths are S=50, but their sums of fourth powers are 2402 and 1250 respectively. With indices fixed,
```
ε_k = π√S/m − π³(Σ k_i⁴+S²)/(24√S m³) + O(m⁻⁵).
Δ = ε_b−ε_a = (48π³/√50) m⁻³ + O(m⁻⁵) > 0.
```
These are distinct positive transfer energies at large finite h even though the physical one-particle energies have the same leading limit. Extra states degenerate with either endpoint will not invalidate a lower bound on the Hilbert–Schmidt block.

## The signed local insertion sees the pair

Use the normalized color singlets
```
|aa⟩ = (1/√3) Σ_c |2_{a,c}⟩,
|ab⟩ = (1/√3) Σ_c |1_{a,c} 1_{b,c}⟩ .
```
Their energies are E_i=2ε_a and E_j=ε_a+ε_b. Gauge projection does not remove this pair. The only spatial curl for each mode is on face 12; choose polarization orientations so the two central face coefficients c_a,c_b are positive. On this face, the edge sines for the odd indices have magnitude one before normalization, so
```
c_k = 2√d_k/m^(3/2),
temporal edge spatial evaluation vector u_k = O(m^(-5/2)).
```
The second claim uses the half-integer vertex cosines at the based vertex, O(m⁻¹) before normalization, plus the two spatial normalization factors and the constant third axis. It is not an assertion that the entire local temporal source disappears. The integrated gradient mean is constant on this single step and cannot connect these endpoints. Let v_k=(2sinh ε_k)^−1. From x_a x_b, the same-color annihilation/creation matrix element is √(2v_av_b); color summation between the singlets leaves this factor. For the spatial endpoint half-sum the transfer factor divided by exp(−E_i) is (1+exp(−Δ))/2. The temporal part expands into the two endpoint terms and the two mixed terms, passing through intermediate energies E_i+ε_b and E_i−ε_a. Dividing by the same transfer factor gives
```
D_ab = 1 + r_b/r_a − r_b − 1/r_a = (1−r_b)(1−1/r_a).
⟨ab|K|aa⟩ = exp(−E_i) √(2v_av_b)
 [c_a c_b(1+exp(−Δ))/2 − (u_a·u_b)D_ab].
```
Each 1/2 in the quadratic price is cancelled by the two distinct-mode cross terms; the spatial endpoint average is retained. The temporal correction in brackets is O(m⁻⁷), versus a positive spatial term Θ(m⁻⁵). Hence the absolute signed matrix element is Θ(h⁻⁴), not zero. The same-mode pair-creation cancellation for the spatially averaged score does not apply. The calculation uses kinetic differences on the actual step, not electric occupation as an energy surrogate.

## Positive thermal weight and scope

In the earlier original-period convention, just this pair supplies
```
  w = exp[−(N−2)E_i] |⟨ab|K|aa⟩|² / Z = Θ_T(h⁻⁸).
```
The numerator's Boltzmann factor tends to exp(−2π√50 T)>0, and 1≤Z≤C_T by the bounded-multiplicity unprojected oscillator product (each mode ε≳|k|/h). This is a positive-gap contribution: exact plateau subtraction leaves it alone. Its contribution to the thermal inverse-fifth *lattice gap* integral is Θ_T(h⁷). Even if one first rescales the gap by h, it contributes Θ_T(h²) before any extra observable normalization. It does not contradict the positive lag estimate: at t of order h, the quadratic kernel at this pair supplies an extra O((hΔ)²)=O(h⁻⁴). Nor does it contradict the previous [a₀/h,b₀/h] shell bound; the pair lies below every fixed a₀>0 in that comparison.

For actual compact Wilson at fixed h,N, place two disjoint open spectral intervals around E_i,E_j, both away from vacuum, of radius less than Δ/4 with endpoints outside the discrete Gaussian spectrum. The weighted fixed-h compact convergence and marked Hilbert–Schmidt convergence from the cube benchmark imply convergence of the corresponding whole projected blocks, regardless of eigenspace basis. Thus the lower bound persists for sufficiently large β(h), with gaps comparable to Δ. This is a diagonal choice, **not** the prescribed logarithmic refinement, **not** a fixed-model asymptotic, and **not** a claim that the measured Gauss-singlet weights describe the complete physically normalized trace. In particular this excited-to-excited thermal pair is absent if the zero-temperature limit is taken first. This does not show that the physical invariant spectral measure σ has a divergent inverse moment; no comparison from this lattice gap to invariant s was established.

## Verification and decision

Verified by explicit sine and cosine mode evaluations, the four Mehler paths for annihilation/creation, and a separately normalized projected pair. The companion executes 147622 exact arithmetic and 22 floating diagnostics; the asymptotics above are analytic. Free transverse (Maxwell-type) dynamics already suffice, so no interacting mass generation is inferred. This escapes neither hidden states nor coherent-curvature/rare-field controls. Pivot from trying to pay the entire unregularized original-period thermal inverse-fifth budget by absolute local comparison: isolate the invariant target with a proved and quantitative state/period reduction, or pay the projected excited-to-excited contribution with an interacting source-specific bound. Do not remove this pair by smoothing and count the resulting bound as a result for the original source.
