# Explicit finite-regulator vacuum-first cooling of the original Wilson rest response

December 29, 2026 Atlantic · manual continuation · Track A1/A2/C/D1 · base `2ade14a364ae1f134177195e6af6e4598701f0db`. This is not an autonomous Calvin cycle. It answers a narrower part of the current cooling obligation: an explicit, admittedly very expensive, **vacuum-first** cooling schedule on the actual full finite spatial Wilson system, with no assumed unknown physical mass gap or isolated-block Gibbs model. It does not justify cooling at fixed physical temperature, a volume-first limit, or a uniform vacuum low-frequency estimate.

## 1. Full Wilson generator and an elementary strictly positive kernel

Take the same ordered-time Hamiltonian as the [December 29 one-copy report](2026-12-29-manual-wilson-one-copy-shell-envelope.md): H = a K + κ W, a = (2κ)^(-1), K = sum over links of -Δ_e in the unit-S³/label n(n+2) normalization, W = sum over elementary plaquettes of (1 - tr U_q/2). Let N be the number of links and P the number of plaquettes in the finite spatial regulator, M = 2κP and t_* = 1/a. Thus 0 ≤ κW ≤ M. Use normalized Haar on the entire compact product SU(2)^N, then restrict to the full Gauss-invariant Hilbert space. No electric-label or representation truncation is made.

The free single-link heat kernel at a t_* = 1 has character expansion with constant term 1 and absolute remainder at most

    sum_(n≥1) (n+1)^2 exp(-n(n+2)) ≤ sum_(n≥1) (1/4)^n = 1/3.

Indeed (n+1)^2 ≤ 4^n, n(n+2) ≥ 3n and exp(3)>16 (already the Taylor sum to degree four exceeds 16). The character absolute value is bounded by its dimension n+1; the other n+1 factor is the usual multiplicity. Consequently the free product kernel at t_* is between (2/3)^N and (4/3)^N everywhere. Feynman–Kac (equivalently the bounded nonnegative potential kernel sandwich from the positive heat-semigroup product formula) gives for the interacting full kernel k at t_*,

    l := exp(-M t_*) (2/3)^N ≤ k(x,y) ≤ (4/3)^N =: u.

The potential is smooth, real and bounded on the compact product, so the generator is self-adjoint on the free Laplacian domain with compact resolvent and its positive-time kernel is smooth and symmetric. Positivity improving implies that the lowest full-space eigenvalue E_0 is simple with normalized strictly positive continuous eigenfunction ψ. Its symmetry under every gauge action follows from uniqueness and positivity, so ψ is the true physical vacuum, not just an upstairs variational state. The constant test gives 0 ≤ E_0 ≤ M.

## 2. An explicit finite-box lower bound, not a physical gap

For every x, applying Cauchy–Schwarz to the half-time eigenfunction equation and the kernel semigroup identity gives

    ψ(x)^2 ≤ exp(t_* E_0) k(x,x) ≤ exp(t_* E_0) u.

The ground-state-transformed Markov operator T on L²(ν), ν(dx)=ψ(x)^2 dx, is unitarily equivalent to exp[-t_*(H-E_0)]. Its transition kernel relative to ν is

    T(x,y) = exp(t_* E_0) k(x,y)/(ψ(x)ψ(y)) ≥ l/u =: r.

Here 0 < r < 1 on every nonempty regulator. T is reversible and preserves ν. Subtract the constant averaging operator Π: T = r Π + (1-r)Q, where Q is again a Markov operator preserving ν and is an L²(ν) contraction by Jensen. On the orthogonal complement of constants its norm is at most 1-r; in particular every nonzero excitation ε_i=E_i-E_0 obeys

    ε_i ≥ -log(1-r)/t_* ≥ γ := a 2^(-N) exp(-M/a).

The Gauss restriction has the same vacuum and can only discard excited states, hence respects this lower bound. This is a regulator-dependent positivity/compactness estimate. For a=(2κ)^(-1), γ=(2κ)^(-1) 2^(-N) exp(-4κ²P). It deteriorates drastically with volume and coupling: no positive physical lower bound follows from it. No assumption that an excited-to-excited Bohr frequency is at least γ has been made.

## 3. Explicit ordinary reduced-state cooling everywhere, including growing blocks

Let Z_rel(B)=Tr_Gauss exp[-B(H-E_0)] and take B≥t_*. By min–max for H≥aK, the full kinetic heat trace at t_* is at most (4/3)^N (product diagonal bound); the Gauss trace is no larger than the full trace. Thus

    Z_rel(t_*) ≤ A := exp(M/a) (4/3)^N,

    Z_rel(B)-1 ≤ (Z_rel(t_*)-1) exp[-(B-t_*)γ] ≤ A exp[-(B-t_*)γ].

The original normalized Gibbs density commutes with the vacuum projection. Exactly,

    ||ρ_B-ρ_vac||_1 = 2(1 - 1/Z_rel(B)) ≤ 2A exp[-(B-t_*)γ] =: d(B).

Extending densities into the ambient tensor product retains this norm; for every block F including physical blocks that grow with mesh refinement, its ordinary reduced discrepancy δ_F is at most min(2,d(B)) by partial trace contractivity. This directly supplies the formerly unspecified δ_F in the December 27/29 one-copy route under a very cold, full-box schedule. The calculation is not a volume-uniform local cooling rate. The exponential-in-volume debit is precisely why one must not use this schedule to assert a fixed-period or volume-first result.

## 4. Stronger direct bounded rest-source control: no weighted block penalty

For the homogeneous signed total stress and any real source-calibration factor b (including inverse square root of spatial volume and any further physical normalization), keep

    S=b(κW-aK)=b(2κW-H),

with a possible common sign as in [original rest f-sum](2026-12-17-wilson-weak-rest-fsum.md). At strictly positive physical differences, the original signed source matrix entries equal those of the bounded, gauge-invariant operator R=2bκW. This is exact on every excited-to-excited and vacuum-to-excited pair; no stationary line is included in the dissipative measure. It is not a replacement for the local or moving stress. Here ||R||≤J:=2|b|M.

In the original physical eigenbasis write p_i(B), p_i(vac) for the actual probabilities. For either state define the positive-frequency rest measure

    μ_ρ = sum_(E_j>E_i) (p_i-p_j)|R_ij|² δ_(E_j-E_i).

Use the same basis even in excited degenerate sectors (both states are constant on each such sector); all genuinely distinct energy lines remain. For q_i=p_i(B)-p_i(vac), the total variation of the signed measure difference obeys

    ||μ_B-μ_vac||_TV
      ≤ sum_(E_j>E_i) (|q_i|+|q_j|)|R_ij|²
      ≤ sum_i |q_i| ||R ψ_i||²
      ≤ J² ||ρ_B-ρ_vac||_1
      ≤ J² d(B).

The second inequality uses Hermiticity and counts each distinct-energy partner at most once per row, not twice. The row sums are bounded and probability differences absolutely summable even on the infinite link Hilbert space, so the exact measure and comparisons are justified. This pays the entire signed rest sum and avoids multiplying by a causal ball or a block graph norm. The price is the explicit extensive norm J and extremely cold global rate.

If physical energy is ω_phys=c ω with c>0, use the pushforward measure under this map (any actual source calibration already belongs in b). The same total variation bound holds after pushforward. For every fixed positive physical resolution e, it follows that

    |∫_[e,∞) ω_phys^(-5) (μ_B,phys-μ_vac,phys)(dω_phys)|
       ≤ e^(-5) J² d(B).

Likewise this covers every bounded rest-frequency test, including the regularized inverse-fifth kernel at any positive resolution after using its actual supremum norm. It does not apply to the unbounded test ω_phys^-5 on (0,∞) without a cutoff.

## 5. A fully explicit admissible diagonal **if vacuum-first is allowed**

For any prescribed regulator, real b, c>0, positive physical e, and desired error τ in (0,1), select

    B ≥ t_* + γ^(-1) log( 2 A max{1, J² e^(-5)} / τ ).

Then both the ordinary block discrepancy and the entire cutoff inverse-fifth error in physical units are at most τ. All factors are in the original model and calculable from the specified finite regulator and calibration, not a conjectural physical gap. One may take any sequences of finite regulators, positive cutoffs e_k and errors τ_k→0 (even e_k→0) and impose this B_k separately at each step, subject to the required ordered-time model and a vacuum-first limit being legitimate for the scientific objective. This is a sufficient diagonal for the **difference of truncated responses**, not convergence or uniform boundedness of the vacuum responses themselves, and not permission to silently change a required native-isotropic, fixed-period, volume-first or continuum limit order. The same construction directly supplies a block δ target small enough to beat polynomial graph debits by requesting a smaller τ; it does not establish their physical calibration.

Adverse control: despite a fixed vacuum gap of 1, a three-level thermal system with energies 0, 1, 1+1/d and a bounded source connecting only the two excited states has a positive low line of frequency 1/d. At a fixed positive period its weight is asymptotically C/d, and its inverse fifth grows as d^4. Hence total variation convergence alone cannot control the uncut inverse moment. The existing [exact finite-box massive near-ties](2026-12-22-finite-box-rest-thermal-near-ties.md) are a more substantive thermodynamic version with the same issue. This proof explicitly excludes all such below-resolution lines from the comparison, not from the original measure.

## Decision

There is now a constructive, same-law finite-regulator procedure for arbitrarily accurate cooling of the truncated homogeneous rest observable and ordinary local states, in a deliberately conservative vacuum-first order. It uses standard compact heat-kernel positivity and Gibbs spectral estimates, not a new mass-generation mechanism; no priority/novelty or independent proof review is claimed. The most meaningful remaining target is the **actual vacuum normalized infrared weight** as e decreases and the physical regulator is removed, and separately whether the required existence construction permits this vacuum-first diagonal. If it does not, native source-local cooling uniform on the required physical path remains necessary. D1, D2 and E remain open; there is no continuum mass-gap proof.

[Exact structural replay](verify-manual-wilson-vacuum-first-cooling-2026-12-29.mjs) checks the rational heat-tail certificate, the ground-state Markov minorization decomposition on finite reversible kernels, the signed-rest spectral comparison with thermal weights/degeneracy/cutoffs, and the below-resolution near-tie control. It passed 12,181 exact integer/rational structural assertions locally (Node v24.24.0). It is not a numerical Wilson spectrum or external referee.
