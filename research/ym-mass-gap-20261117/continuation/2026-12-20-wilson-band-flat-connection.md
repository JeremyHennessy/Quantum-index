# Fourth-order signed Wilson plaquette-band coefficient loses its connection term

Track A C/D1 · December 20 UTC · exact original compact transfer at a fixed even periodic spatial regulator, fixed electric β, fixed native time step h and period N, and magnetic s→0. This advances the [actual first-band stress selection](2026-12-20-wilson-plaquette-band-stress-selection.md): the moving-band connection cannot supply its order-s⁴ source. Moreover, the true dissipative inverse fifth, restricted to pairs with **distinct second-order branches** in that one band, has a finite coefficient formula, despite the order-s² transition gaps. This is not a bound for the entire physical stress or for the vacuum continuum.

## Canonical connection cancels two orders further

Retain T(s,β)=exp(sV/2)K_β exp(sV/2), the actual radial derivative D=L T, L=−s∂_s−β∂_β, and the previously defined canonical band isometry U=P_s P(P P_s P)^(-1/2) from the fixed s=0 plaquette band P. Set Q=I−P and identify the zeroth-order inclusion with P. The real transfer eigenvalue on P at s=0 is λ=(I₂/I₁)^4. At first order U=P+sX+O(s²),
    X=Q(λ−K_β)^(-1)Q T_1 P
      = f_β(K_β) Q V P,     f_β(k)=(λ+k)/(2(λ−k)) on Q.
This uses the **genuine** dressed half factors T_1=(VK+KV)/2 and the gap to the complement at this finite regulator. On Q, K_β and all its β derivatives are scalar on the same β-independent full Peter–Weyl decomposition restricted to the physical space. Hence f_β(K_β) and its total β derivative are commuting self-adjoint operators there. In particular X*∂_β X=(∂_β X)* X, exactly, including all complement labels.

Write U=P+sX+s²Y+O(s³). The top block P U=(P P_s P)^(1/2) is self-adjoint; U*U=I gives P Y=−X*X/2. Direct differentiation gives that the s² coefficient of B_conn=U* L U is
    (β/2)[(∂_β X)* X − X*∂_β X]=0.
There is no s term because P X=0; the even-torus sign transformation makes B_conn even. Thus B_conn=O(s⁴) and [U*T U,B_conn]=O(s⁶), since the zeroth-order transfer on the entire band is scalar. The two-derivative statement is analytic locally in (s,β) at fixed regulator and uses no uniform-volume claim. It would fail for an arbitrary family with rotating kinetic eigenspaces; this is the point of using the Wilson kinetic structure.

## Exact dissipative limit across distinct second-order branches

Write H_eff=U*T U=λI+s²(dI+J A)+s⁴C+O(s⁶), A the fixed edge-sharing adjacency and J(β)>0 from the [Wilson hopping theorem](2026-12-20-wilson-magnetic-plaquette-band-hopping.md). A is not a physical energy. Subtract c H_eff and a scalar from the transported mark, with c=−2−βJ′/J. Neither subtraction changes any nonzero-frequency entry. From the exact identity U* D U=L H_eff−[H_eff,B_conn] and the cancellation above, the off-diagonal first possible coefficient is the compression of
    R=−J(2+β∂_β)(C/J),
whose identity part can be ignored. This isolates the sought fourth-order magnetic contribution from any moving-frame term; it does not evaluate whether R actually has a nonzero off-block part. Let P_i be the full spectral projector of A at α_i, and take α_i>α_j. The true H_eff cluster projections converge to P_i,P_j at order s² by analytic spectral projection after factoring out s². Thus the cross-cluster squared source norm, after native midpoint conversion and per-site normalization, is
    Σ_(a∈i,b∈j)|M_ab|² = s⁸ ||P_i R P_j||_HS²/(λ² V_s)+O(s¹⁰)
without choosing a basis or splitting any degeneracies inside a P_i. Its actual positive Bohr difference for each pair is
    ω_ab = s² J(α_i−α_j)/(hλ)+O(s⁴).
Using normalized native Gibbs weights w_a=λ_a^N/Z(s) on the **full** physical spectrum, w_a−w_b=(N h) λ^N ω_ab/Z(0)·(1+O(s²)) for these pairs, since w_b/w_a=exp(−N h ω_ab). Consequently
    lim_(s→0) Σ_(a∈i,b∈j) (w_a−w_b)|M_ab|²/ω_ab⁵
      = [N h λ^N/(Z(0)λ² V_s)] [hλ/(J(α_i−α_j))]^4 ||P_i R P_j||_HS².
All terms here involve actual fixed-step energies and the original normalized mark. The inverse fifth is **dissipative**: with forward w_a alone, a nonzero off-block coefficient instead gives a leading s⁻² term. The order-one limit is not obtained by assuming the full partition is its vacuum value, or by replacing the signed source with a positive magnetic portion.

## Exact limit of this advance

Pairs with identical second-order adjacency eigenvalue may split at s⁴ or later; denominators for them are not covered. Constants depend on lattice, β, N and the nonzero adjacency separations. No fixed physical regime or vacuum inference, no closure of the original inverse-5/2, and no asserted value or sign for an unevaluated R. The next constructive question is to find a genuinely independent fourth-order Wilson transition coefficient or a uniform physical control, especially for equal-rate blocks; do not squeeze further formal identities without paying one of these. Maxwell, near-degenerate common energies, log-soft and hidden neutral controls remain relevant.

[Replay](verify-wilson-band-flat-connection-2026-12-20.mjs) checks exact complement-weight connection identities and the distinct-branch Gibbs coefficient in rational arithmetic. The actual Wilson and continuum scope follows from the analytic argument, not the fixture.
