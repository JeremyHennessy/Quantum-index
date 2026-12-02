# Thin thermal representation shells cannot carry the actual low Wilson transfer band

2026-12-02 UTC. This resolves whether the [coherent cube spin packets](2026-12-02-actual-cube-magnetic-angle-harmonic-obstruction.md), whose unscaled bare magnetic prices vanish despite nontrivial cancellations, are candidates for light states of the **actual** compact transfer. They are not: an electric packet confined to a relative thin shell has vanishing overlap with genuine low transfer states, even with its center in the correct thermal range. The proof also excludes narrow representation profiles in the complete signed stress source under the existing same-period midpoint comparison. Broad thermal spin distributions are not excluded.

## Site projection: a thermal center does not repair a too-narrow width

Select one edge e of an actual spatial plaquette p. For a deterministic finite set I of doubled spins let P_I be its link Peter–Weyl projector; this is gauge compatible. Its reproducing diagonal on that link is constant d_I=Σ_(n∈I)(n+1)^2 by the Haar orthonormal representation basis. Let ρ=d_I/β^(3/2) and E={βh_p≤K}, with 1≤K≤β. Under product Haar, when all other edges are fixed, E is a translated or inverted group cap on this link, of volume at most C (K/β)^(3/2). This is a **deterministic Haar fiber** fact, not a model for the Wilson probability. Reproducing and adjointness give

    ||P_I 1_E|| = ||1_E P_I|| ≤ C K^(3/4) √ρ.

Let Π_u be the spectral projection of the actual Wilson K=T/||T|| onto [e^(−u),1]. The [true localized low-band action bound](2026-12-02-actual-low-transfer-band-local-action-tails.md) gives ||1_(Eᶜ) Π_u||≤C exp((u−δK)/2) for fixed δ>0 on its compatible periodic geometries. This is uniform in transverse volume and includes arbitrary coherent superpositions. Therefore

    ||P_I Π_u|| ≤ C K^(3/4) √ρ + C exp((u−δK)/2).

An interval centered at q≈c√β with width R=o(√β) satisfies ρ=O((R+1)/√β)→0. The statement also holds for other bounded deterministic degree sets of the same dimension. If ρ is small choose K=(2/δ) log(1/ρ); because d_I≥1 and β→∞ this stays below β. For u≤log(1/ρ), both terms tend to zero, with bound C √ρ [1+log^(3/4)(1/ρ)]. In particular the band being excluded can extend to order log β in lattice units for the packet with width ≍β^1/4. No auxiliary stochastic generator enters Π_u.

On the fixed open 3D unit cube the same site statement follows without a periodic chessboard page. Lower just βh_p by fixed fraction δ<1 on each slice, so T_−δ=exp(δβh_p/2) T exp(δβh_p/2). All its remaining spatial weights are ≤1. A row/column integral of its positive gauge-averaged kernel is at most Z_link(β)^k≲β^(−3k/2) by product Haar over k spatial links. For the unaltered operator, use a gauge-invariant bump of cotree angles O(β^−1/2) after tree gauge: it has Haar mass ≍β^(−3(k−v+1)/2) for v vertices. Between two fields in those caps restrict relative vertex gauges to caps of the same scale about a common root rotation (mass ≍β^(−3(v−1)/2)); every temporal and spatial price is O(β^−1) because the graph is fixed. The positive Rayleigh lower is c β^(−3k/2). Constants depend on the fixed cube only. Hence the tilted-to-original top ratio is bounded. Combining T≥||T||e^(−u)Π_u with the tilted norm by congruence gives the same marked exponential moment on Π_u. This proof retains the actual isotropic transfer; the deformation is only a comparison.

For a unit ψ with P_Iψ=ψ one now has, on both admitted geometries,

    ⟨ψ,Kψ⟩ ≤ ||Π_u P_I||² + e^(−u)
             ≤ C ρ [1+log^(3/2)(1/ρ)]       (u=log(1/ρ)).

Consequently the proposed narrow spin-coherent packet has actual vacuum-normalized transfer Rayleigh value tending to zero, not to one. Its spectral measure puts vanishing mass in every bounded lattice-energy band, even though magnetic action without its β coefficient gets small. The result applies also to any slowly varying quadratic-test packet with relative width tending to zero. It is an exclusion for a specific family of states, not a lower bound on the first true excited energy.

## Multiple shells and the actual signed midpoint source

For m edge-disjoint marked spatial plaquettes choose one private edge from each and a deterministic degree set I_i. Their multipliers P_i commute and P=∏P_i has fiber diagonal ∏ d_(I_i) when the complement is fixed. Put ρ=max_i d_(I_i)/β^(3/2). On E={βΣ h_p≤Km}, the ordinary Haar cap integral local to these separate pivots gives conditional Haar volume ≤[C(K/β)^(3/2)]^m: use 1_E≤exp(m−(β/K)Σh_p) and factor the actual Haar integrals. Hence ||P1_E||≤[C K^(3/4) √ρ]^m. The previously verified marked site action moment gives

    ||P Π_u|| ≤ [C K^(3/4) √ρ]^m + exp((u+(C−δK)m)/2).

For the original **periodic kinetic midpoint** geometry use the same deterministic Haar estimate on that slice, and use the [true marked midpoint action moment](2026-12-02-actual-midpoint-subthermal-electric-occupation.md), which was proved for all common thermal energies with the original partition. Its good-set estimate used subthermal cutoff spaces, but the deterministic proof only needs the reproducing diagonal; any I_i with this d_I bound works. For a signed half kernel N of the actual complete normalized F at positive clearance, balanced reflection gives

    ||P N||_HS / √Z
      ≤ [C K^(3/4) √ρ]^m ||N||_HS/√Z
         + ||F||∞ exp((C−δK)m/2).

Here the complement estimate uses |N| against the positive ordinary midpoint weight and the **same** thermal partition; there is no assumption of a vacuum replacement, of positivity for the signed source, or of independent Wilson plaquettes. The same applies on the other kernel side by adjoint. The midpoint and site coordinate projectors are distinct. Where needed the [previous polar transport on actual separated anchors](2026-12-02-actual-site-to-kinetic-midpoint-trace-transport.md) compares the original trace with its midpoint result; it does not identify the projected coordinates literally.

For sufficiently small ρ and K∼log(1/ρ), the new errors are e^(−c m log(1/ρ)) up to the source envelope and allowed u. On admitted physical pages, m of order log(1/a)/log(1/ρ) with a sufficiently large constant pays arbitrary specified powers against the polynomial envelope. The same estimate excludes a deterministic library of exp(o(m log(1/ρ))) such shell profiles or a fixed positive fraction of marked edges in predeclared thin shells: union bound the **squared** norm using commuting projection indicators and absorb the number of subsets. This does not cover unconstrained self-chosen shells, arbitrary gauge-dependent profile labels, or a broad ordinary thermal interval.

## Effect and controls

This uses fixed-isotropic Wilson dynamics in the genuine site low band and original periodic signed midpoint trace, not a stand-alone basis truncation. It identifies a reason the compact-cube harmonic null and its very narrow magnetic witnesses cannot themselves close or disprove a physical gap: the retained light neutral states, if any, must have a substantially broader representation spread. It does **not** bound those broad states, the unresolved low-difference source contribution, or any first missing inverse moment. A massless Gaussian can have broad thermal momenta too, so the result is not a gap diagnostic. It needs no quiet-field clipping, does not replace an absolute probability by a normalized source estimate, and leaves coherent curvature, perimeter and hidden states as live controls.

[Fixture](2026-12-02-verify-thin-thermal-shell-low-band-exclusion.mjs) checks 804 shell ranks and Haar-cap scalings and 64 endpoint algebra controls. Independent internal review checked the open compact ratio, the true low-band form, and the separate same-period midpoint argument. Not an external or priority claim.
