# Original Wilson neutral return: exact rest coefficient and spatial incidence error

December 18 UTC · Track A C/D1. Continuous Hamiltonian time, finite periodic cubic SU(2), original compact vacuum, no perturbative restriction on configurations. The leading same-tail vacuum return is quantitatively tied to the *unchanged* scalar stress at zero momentum. A centered-link spatial mode pays an explicit weighted incidence error with one power of spatial momentum and a vacuum inverse-first bound; no inverse fifth or physical mass gap follows.

## 1. Actual Wilson return rather than an auxiliary charge probe

Let N be the number of sites; H=−aΔ+κW, a=1/(2κ), W=Σ_p w_p, w_p=1−Re(U_p). Use cubic side ≥3, round unit S³ on each link, the strictly positive normalized Gauss vacuum Ω, and u=log Ω. Put π=Ω² Haar and L=Ω⁻¹(H−E₀)Ω=Σ_e L_e, L_e=−a(Δ_e+2∇_e u·∇_e). We use the [standard ground-state transform](https://ems.press/journals/dm/articles/8965200), with the same fixed compact conventions as the [charged floor](2026-12-18-wilson-charged-intermediate-floor.md). All multiplication observables below are smooth; integrations and integration by parts are on the full compact link manifold, with gauge invariance preserved. In particular Eπ L_e f=0 separately for each e.

At zero momentum use C=Σ_e ∇_e u·∇_e W. This is the ground-drift term that remains in the actual charged return: for a physical ψ=fΩ, differentiating gives Dψ=Ω(Df+fDu), and the exact charged propagation G DΩ=[H,D]Ω=−κ(DW)Ω, for each invariant derivative D. Consequently the term from Df has matrix element proportional to transition energy, because a∫∇bar f·∇W dπ=⟨f,L W⟩π. It is not safe to control only that differentiated term and discard the ground-drift term. Since ΔW=12(3N−W), writing a tilde for π-centering gives
```
2κ C̃/√N = (6−L/(2a)) (2κ W̃/√N).
```
Thus for the actual neutral rest spectral measures, ν_return(dω)=|6−ω/(2a)|² ν_stress(dω). The sign convention of the signed rest source is immaterial: its difference from 2κW/√N is a multiple of H up to sign, as in the [rest first moment](2026-12-17-wilson-rest-dynamic-lower.md). This equality is for positive vacuum frequencies (not thermal Bohr weights). On 0<ω≤6a, the amplitude multiplier is between 3 and 6. Even if the true charged Casimir floor becomes arbitrarily large in physical units, no extra small-ω power can come from simply replacing the ground-drift term by the differentiated term. No lower bound on ν_stress itself is asserted.

## 2. Actual weighted nonuniform-spatial estimate

For deterministic, possibly complex link coefficients t_e, put
```
b_p = (1/4) Σ_(e∈p) t_e,           W_b = Σ_p b_p w_p,
C_t = Σ_e t_e ∇_e u·∇_e W,       δ_e = Σ_(p∋e) (t_e−b_p) w_p,
V(t) = Σ_p Σ_(e∈p) |t_e−b_p|²,   R_t = Σ_e L_e δ_e.
```
The use of the face mean is exact, not a quadrature for the vacuum. On one link Δ_e W=3Σ_(p∋e)(1−w_p). Thus the centered local identity, summed with t, is
```
2κ C̃_t = (6−L/(2a)) 2κ W̃_b − (κ/a) R_t.
```
Indeed Σ_e t_e L_e W=L W_b+R_t (every L_e kills w_p when e∉p); EπR_t=0. At moving momentum W_b is the face-weighted magnetic mark, **not** asserted to be the full moving signed stress.

Here there is a direct uniform-in-volume inequality for the additional term:
```
||L^(−1/2) (κ/a)R_t||²_π ≤ C (κ/a) V(t).
||P_(0,η] (κ/a)R_t||²_π ≤ C η (κ/a) V(t).
```
The first follows from the quadratic-form dual variational characterization, with the inverse restricted to the vacuum orthogonal space: ⟨f,R_t⟩π=a∫Σ_e ∇_e bar f·∇_e δ_e, so its squared dual norm is at most a∑_e Eπ|∇_e δ_e|². Each e touches four plaquettes; ∑_e E|∇_eδ_e|²≤4∑_(e,p)|t_e−b_p|² E|∇_e w_p|². For any configuration |∇_e w_p|²=1−(Re U_p)²≤2w_p by orthonormality of the round quaternion frame. Cubic symmetry and the [volume-uniform vacuum energy bound](2026-12-17-wilson-rest-dynamic-lower.md) give Eπw_p≤C/κ at large κ, since T≥0 and all face expectations coincide. Combining yields the claimed normalized bound, with no assumed mixing of the gradients, no clipping, and no decorrelation of exterior means. For bounded other positive κ the raw 0≤w≤2 inequality also gives a bound with its explicit coupling coefficient. The shell estimate is spectral projection of the inverse-first inequality. The incidence formula V(t)=(1/8)∑_p∑_(e,f∈p)|t_e−t_f|² uses ordered pairs.

For centered-link Fourier coefficients t_e=N^(−1/2) exp(i k·mid(e)), at a reciprocal torus momentum and consistently unwrapped face:
```
V(t) = Σ_(i<j) [4−(cos(k_i/2)+cos(k_j/2))²]
     = |k|² + O(|k|⁴).
```
Indeed the four midpoint phases relative to the face center are exp(±ik_i/2), exp(±ik_j/2). Rest is exactly zero incidence. This pays an actual normalized spatial residual of order √(ηκ/a)|k| in lattice variables. It does not supply enough powers for D1: at fixed coupling, even on k proportional to η, its squared upper bound is O(η³), whereas the critical vacuum Maxwell rest has η⁵, and the required dyadic inverse fifth needs a summable improvement. At κ growing with refinement there is also explicit κ/a; no physical-unit improvement is asserted.

## 3. What advances and what remains

The unchanged native Hamiltonian rest source has now been traced through the actual ground-drift return, with a rigorous relative comparison uniformly in the deep low band and with an explicit nonzero-momentum residual bound. This is not the old [Maxwell charged proxy](2026-12-18-wilson-charged-return-neutral-shell.md): the spectral multiplier at rest is derived from the original compact Wilson ground state and exact plaquette Laplacian. It is compatible with logarithmic gaplessness, hidden singlets and genuinely gapped extensive systems. No bounds on complete interacting infrared response, the fixed-period high-common-energy thermal terms, or the continuum are obtained. Neither a signed subtraction at ω=0 nor the intermediate floor rules out neutral transmission.

The next decisive test is a source-weighted bound on the **ordinary true-vacuum ground drift** correlated with the Wilson force (or an identity that cancels its actual leading neutral overlap in the complete source without losing the compensator). Local charge removal and generic derivative/relative-return bounds no longer address that term. The [exact combinatorial fixture](verify-wilson-same-tail-neutral-return-2026-12-18.mjs) checks incidence assembly and signs independently, not the Wilson spectrum. Mathematical provenance: [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) for the Hamiltonian; this is an internal result and not a priority claim.
