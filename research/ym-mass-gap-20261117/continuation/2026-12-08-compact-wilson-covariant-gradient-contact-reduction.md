# A compact Wilson contact reduction for the full covariant gradient square

December 8 UTC · C/D1. The [folded harmonic estimate](2026-12-08-linearized-wilson-hard-folded-thermal-window.md) does not extend by identifying interacting curvature with free constituents. Instead apply a lattice differential identity directly to the original compact SU(2) law. For the *full* covariant plaquette-gradient square there is an exact contact replacement of its leading force term, leaving explicit nonlinear and test-gradient costs. A generic pinned high-pass defect is not known to be this full square.

## Exact operators and cube closure

For adjoint fields at site x let T_i f(x)=Ad(U_i(x)) f(x+e_i), D_i=T_i−1, on the original compatible periodic lattice. These shifts are unitary. Use real cochain components over ordered increasing directions, d_U=Σ_i e_i∧D_i and δ_U=d_U*; this is a covariant differential, not a cochain complex assumed flat. Put F_ij(x)=Im P_ij(x) for the forward plaquette and extend anti-symmetrically. Since P_ji(x)=P_ij(x)^(-1), this is consistent. The gradient of the unscaled Wilson action S=Σ_p(1−Re P_p) at an i-link is exactly
```
(∇S)_i(x)=Σ_j [F_ij(x)−T_j^(-1)F_ij(x)]=(δ_U F)_i(x).
```
The forward incident plaquette contributes its tangent imaginary part; for the backward one cycle the trace to the link and get the negative transported imaginary part. Tangent metric is the unit S³ metric, with Δ Re P_p=−3 Re P_p when the lone varied link occurs once.

For i,j,k distinct, form the six minimal three-step transports M along the paths ijk,jik,jki,kji,kij,ikj from the same cube corner, then back to ijk in that list. Consecutive ratios M_l M_(l+1)^(-1) are precisely six oriented, rooted cube plaquettes; their product is 1 by telescoping. Their imaginary-part sum is −(D_iF_jk−D_jF_ik+D_kF_ij). Expand the product around 1 with chords bounded by two. Subtracting the linear sum shows pointwise |(d_U F)_ijk|²≤CΣ_(p in cube)|P_p−1|⁴. No gauge or global near-flat chart is assumed. This uses classical lattice cube closure (compare [Borisenko et al.](https://arxiv.org/abs/hep-lat/0508003)).

## Weighted identity and original-law remote pairing

Exterior multiplication and contraction give the literal algebraic identity
```
d_Uδ_U+δ_U d_U = Σ_i D_i*D_i + R_U,
R_U = Σ_(i,j) (e_i∧) ι_j [D_i,D_j*].
```
The commutator is a difference of transports along two elementary paths. Its pointwise norm is bounded by an incident plaquette chord times the norm of the input at the endpoint. Thus |⟨wF,R_U F⟩| is bounded by local sums of |w| times triple products of plaquette chords, even on large-field configurations. Let w be any deterministic real site weight, w(x) multiplying every component at x, and set  A_w=Σ_x w(x)Σ_i |D_iF(x)|². Pair the identity with wF and move d_U,δ_U,D_i by adjunction. Each commutator with w is a local first difference of w times a transported F. Consequently
```
A_w = Σ_links w(x)|∇_e S|² + B_w,
||B_w||_p ≤ C_p {||w||_1 (β^(-3/2)+β^(-2))
                         + Σ_i ||w(·+e_i)−w||_1 β^(-1)}.
```
Here the cubic term is R_U, the quartic term is |d_U F|², and the last comes from the three weighted adjoint moves; bound D_iF, d_UF and δ_UF in those last errors by finite local sums of |F|. Use only the actual [marked Wilson action moments](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md) on compatible pages: ||P−1||_r=O_r(β^(-1/2)); Hölder and bounded stencil incidence suffice without independence. All w norms are counting norms. The statement holds for each fixed finite p≥1.

For G remote from the raw links with nonzero weight, Gibbs integration by parts in those links gives exactly  Cov(G,|∇_eS|²)=β^(-1)Cov(G,Δ_e S). This follows by differentiating the one-link Gibbs density, with no derivative of G; see [Abdelghani and Nissim](https://arxiv.org/abs/2309.07399) for the broader loop-equation method. Thus with w_e equal to w at e's tail:
```
Cov(G,A_w) = −(3/β) Cov(G, Σ_e w_e Σ_(p incident e)(1−Re P_p))
             + Cov(G,B_w).
```
Cauchy–Schwarz bounds the last term by ||G−EG||₂ ||B_w||₂. On a smooth physical test the first-difference counting norm costs a relative a for typical fixed compact test choices. In particular the full derivative-square contact contribution is replaced by the bare action with an explicit β^(-1) factor, not set to zero. For uniform unweighted local thermal averages the remainder displays a cubic thermal power, not a mesh-polynomial precision. This is a genuine original-law relation retaining the remote mark and both nonlinear costs.

## Limits

The earlier Maxwell example uses only **selected directional gradient squares**, not the full covariant Weitzenböck sum. The two differ; neither that example nor this contact identity equates the selected native source to a force square. The cubic compact commutator, possibly uncompensated finite-stencil components, physical amplification and long-distance exterior covariance remain unpaid. Maxwell is consistent with the contact mechanism and still gapless. Next identify whether the admissible signed scalar derivative terms decompose into this paid full square and a trace-free remainder, then test the remaining compact cubic term using the actual source rather than an absolute bare bound.

Verification: exact shift, cube and force algebra; a seeded compact quaternion fixture checks 864 cubes, 32 global adjoint identities and 96 numerical force derivatives. These are algebraic checks, not a typical-field ensemble or independent review.
