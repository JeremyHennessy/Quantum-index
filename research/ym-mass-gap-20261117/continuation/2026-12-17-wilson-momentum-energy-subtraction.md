# Finite-momentum conserved-energy subtraction for the actual compact Wilson source

Track A D1 · December 17 UTC · finite periodic cubic spatial regulator, continuous time, physical Gauss sector. The exact magnetic replacement of the signed stress at zero spatial momentum uses the Hamiltonian, not a local conservation law at arbitrary momentum. This note controls its **nonzero-momentum error on the same spectrum**, without discarding exterior fields, common thermal energies, or the mixed term.

## 1. Same-state comparison

Use the SU(2) conventions of the [actual weak rest f-sum](2026-12-17-wilson-weak-rest-fsum.md): a=1/(2κ), T_e=−aΔ_e, V_p=κw_p, and H=Σ_e T_e+Σ_p V_p. Write N for the spatial site count. Side lengths are at least three. For allowed lattice momentum θ put f_u=exp(i θ·x_u) at the centers of links and plaquettes. Set Sθ=N^(-1/2)(Σ_p f_p V_p−Σ_e f_e T_e), Mθ=2N^(-1/2)Σ_p f_p V_p, and Eθ=Mθ−Sθ. These are literal signed and magnetic representatives for this Hamiltonian split; no claim is made here about finite temporal-mesh insertions or renormalized nonzero-momentum tensor improvement.

For a real mark F define its positive measure by summing (ρ_i−ρ_j)|F_ji|² at w=E_j−E_i>0, for the original Gibbs or vacuum state. For the complex θ mark use the same prescription, or the sum for its cosine and sine quadratures, which is equal because real eigenvectors may be used in this Gauss-invariant real Hamiltonian. All statements concern actual physical differences, including transitions with high common energies. On the finite compact elliptic core, equilibrium spectral pairing gives
```
2 ∫ w μ_F(dw) = ⟨[F,[H,F]]⟩.
```
The marks are finite-order differential operators with smooth coefficients on finitely many compact links. Elliptic Sobolev estimates on each eigenvector give some finite-box polynomial energy bounds for these forms; positive time heat traces justify all Gibbs sums before extracting uniform bounds. Each individual energy term and commutator preserves Gauss invariance.

**Claim.** In original lattice units the complete conservation error obeys
```
∫ w μ_Eθ(dw) ≤ C |θ|² ( ⟨H⟩/N + κ^(-1) ).
```
The constant is independent of κ≥1, period and box size. In particular it is bounded by C_b |θ|² on the established cold weak-Wilson path in lattice units and in the vacuum. This is a bound on matrix elements of the full energy component, not an assumption of decay or a bare operator-norm comparison.

## 2. Local Ward cancellation twice

First take real f (cosine or sine). Let U_u denote T_e or V_p according to u, and use the unnormalized F=Σ f_u U_u. The kinetic link terms commute with one another, as do all potentials. With C_ep=[T_e,V_p], only incident e,p contribute and
```
[H,F] = Σ_(e,p) (f_p−f_e) C_ep .
⟨[F,[H,F]]⟩ = Σ_(e,p),u (f_p−f_e)(f_u−f_e) ⟨[U_u,C_ep]⟩ .
```
The second equality subtracts exactly f_e⟨[H,C_ep]⟩=0 for *each* incidence, by equilibrium stationarity. The operator identity for the first commutator and the state identity for the second play different roles. Commutators [U_u,C_ep] vanish unless u is a link in p or a plaquette incident to e. The latter assertion follows because C_ep differentiates only e and all multiplication functions commute. Thus each surviving coefficient has two factors of order |θ|, even across a periodic seam (the mode is an allowed Fourier character). A bare operator estimate on [H,F] alone would only exhibit one such factor and an extensive norm.

For a kinetic u=k in p, [T_k,C_ep] is real formally symmetric and of order at most two, with coefficients and the fixed derivative bounds needed for divergence form bounded by C a² κ. Indeed C_ep is first order on e with smooth coefficients supported on p; the order-three terms of its commutator with Δ_k cancel. The symmetric principal tensor is supported on the four incident links. Subtracting its symmetric divergence form leaves a real symmetric operator of order at most one, hence multiplication; its value on 1 has the same bound by bounded derivatives of a single compact plaquette. On any normalized vector its expectation is bounded absolutely by
```
C a² κ (1+ Σ_(j in p) ⟨−Δ_j⟩).
```
For a potential u=q incident to e the exact product rule gives [V_q,C_ep]=2a ∇_e V_q·∇_e V_p. Since |∇_e w_q|²=2w_q−w_q²≤2w_q, this absolute expectation is at most C a κ² ⟨w_p+w_q⟩. This uses the exact compact group gradient even in exceptional or coherently nonflat fields. Taking the sum costs at most a fixed multiplicity per link or plaquette. Dividing by N and using aκ=1/2 bounds the kinetic part by C |θ|²(κ^(-1)+⟨ΣT_e⟩/N) and the potential part by C |θ|²⟨ΣV_p⟩/N. This proves the estimate for both real quadratures, hence for Eθ.

The same proof gives a spatially varying version: retain |f_p−f_e||f_u−f_e| **inside** the incidence sum with the respective local kinetic or magnetic cost. No clustering of the energy density or of the conditional means enters the estimate. It is a source comparison on one interacting Gibbs state, not pressure differentiation between two states.

## 3. Complete filtered signed source, with cross term intact

For nonnegative h(w) with h(w)≤A_h w, the square root of ∫h μ_F is the Euclidean norm of the actual array of transitions weighted by sqrt(h(w)(ρ_i−ρ_j)). The reverse triangle inequality for Sθ=Mθ−Eθ yields
```
| (∫h μ_Sθ)^(1/2) − (∫h μ_Mθ)^(1/2) |
 ≤ C sqrt(A_h) |θ| (⟨H⟩/N+κ^(-1))^(1/2).
```
This bound accounts for the entire mixed term rather than assuming its sign or treating filtered kinetic and magnetic responses as independent. For the positive separated-three-harmonic kernel at fixed resolution r, A_h=(36 r^6)^(-1); for w^(-5)1_{w≥r}, A_h=r^(-6). At each fixed r, subtracting the conserved energy Fourier mode becomes uniformly harmless as θ→0 in the stated lattice units, on the **unchanged** spectrum. This neither proves continuity of the magnetic readout itself nor controls θ bounded away from zero and r→0. To use fixed physical momentum p and frequency r under θ=a_s p, w_phys=c w and F_phys=ZF, the right side in the inverse-fifth comparison is multiplied by |Z|sqrt(c)a_s relative to the same expression in p,r; that factor and the actual tensor matching must be paid separately.

## 4. What this excludes and what is still open

The O(|θ|²) first-moment error does not give an inverse moment down to zero. In an acoustic harmonic lattice, the Fourier mode of a nearest-neighbor field difference has frequency ωθ=2|sin(θ/2)| and vacuum mass ωθ/2 (use a fixed zero-mode convention, away from θ=0). It vanishes identically at θ=0; its first moment is ωθ²/2, but inverse fifth is 1/(2ωθ⁴). This is an explicit gapless comparator for the inference from the positive moment, not an identification with the Wilson conserved energy. Maxwell, hidden low-energy weight and logarithmically soft neutral spectra remain controls. No estimate here pays the absolute normalized magnetic/stress signal or the covariance of ordinary retained exterior means. The next decisive step is an absolute interacting low-band upper bound for the surviving magnetic component, not further optimization of this conserved subtraction.

[Independent exact-arithmetic fixture](verify-wilson-momentum-energy-subtraction-2026-12-17.mjs): 62,296 checks, with commuting local kinetic factors, nontrivial positive exact vacuum, direct double commutators, both stationarity subtractions and gapless acoustic scaling. The fixture checks the cancellations independently; the SU(2) form and uniform bounds follow from the proof, not the finite matrix fixture.
