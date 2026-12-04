# The exact exterior Wilson loop probe carries a collapsing Bohr transition

December 4, 2026 UTC • Track A C/D1 • base `602e6480288f32fd310f01165fbced25e2255f17`. We test the *same nonlinear observable* used for the explicit halo construction, not the earlier user-chosen local cubic plaquette sum. On a fixed compact anisotropic Wilson regulator it carries nonzero weight in a shrinking positive-frequency band for all but a discrete set of probe parameters. This falsifies any attempt to pay an extra frequency power uniformly in this broader family using gauge invariance and algebra of the probes alone. It is **not** a counterexample to the isotropic weak-coupling continuum target, nor a lower bound for the complete signed physical trace.

## Exact compact geometry and first-order noncommutation

Use a nonaliasing spatial cubic torus of side at least six, physical gauge-invariant Hilbert space and actual temporal Wilson convolution K_b, with b>0 sufficiently small and fixed. Its fundamental eigenvalue is r=I₂(b)/I₁(b) and the trivial one is normalized to one on each link. Let P be the full spectral projection at λ=r⁶. By the same strong-coupling grade isolation as in the [cubic marker benchmark](2026-12-04-wilson-local-cubic-magnetic-bohr-obstruction.md), every link-type list in this block has exactly six fundamental links and all other labels trivial. Indeed the Bessel expansion gives leading coefficient ∏_e 2^(n_e)/(n_e+1)! in `k_n/(b/2)^n` on grade lists (product over links); at total grade six only the fundamental-only lists attain one. The uniform tail k_n≤(b/2)^n/(n+1)! deals with all higher grades, and the finitely many smaller grades have a distinct leading power. Keep all spin-network intertwiners in this finite eigenspace. The underlying transfer construction is [Lüscher's positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349).

Take the four genuine spatial staples about the central x link 000→100, with directional order +y,−y,+z,−z. Write q for the relative six-link loop of the +y and +z staples and W_j=½Tr(U_j) for each such real loop, counted once. With the original source convention,

    x=|Σ A_i|²/16 = 1/4+(1/8)Σ_(six relative loops j) W_j.

Using three-digit coordinates, choose A the simple loop
`000,100,110,010,011,001,000`
and p the elementary square
`010,110,111,011,010`.
Set B=A△p and C=A△q (symmetric difference of edge sets), both simple six-link loops. Use |A⟩, |B⟩, |C⟩ for the unit fundamental loop characters, so parity makes them mutually orthogonal and Haar convolution gives unit norm.

On switching B by p, the two removed edges are a contiguous path; grade six requires them to be projected to the trivial label. The surviving support is the single simple loop A. Similarly switching A by q removes a contiguous three-edge path and leaves C. In each case integrate over the shared path once using its Haar holonomy, and the remaining simple-loop label is unique. The coefficient is 1/4: in terms of the old route, new route and common return independent Haar words U,V,R, the integral `E_R χ(UR)χ(VR)=χ(UV⁻¹)/2` times the marker `W=χ(UV⁻¹)/2` integrates to 1/4. In the other order B intersects q in only two edges: its center parity after toggling q is supported on eight links, so P W_q |B⟩=0 exactly.

Let F be the sum of half-traces over **all** ordinary spatial plaquettes at that slice and G=PFP. In a two-multiplier transition B→C a possible combined parity toggle is p△q. The four staples are edge disjoint and p meets the union in one edge. For a different relative loop q′, q△q′ has either six or twelve edges, hence |p△q△q′|≥8. It cannot be the parity of any single face. Thus exactly p+q contributes to the commutator, with the preceding sequence in one order only:

    ⟨C|[P x P,G]|B⟩ = (1/8)(1/4)(1/4) = 1/128.

This witness uses complete P, not a restricted three-state transfer model.

## The nonlinear probe, not just its linear shadow

Take the normalized original probe h_u=H_u/(4β_*)=(1−x)u/(u+x) for u>0. Here β_* can be kept as any fixed positive normalization in this anisotropic comparison; if one chooses β_* equal to the vanishing spatial coupling, the raw unnormalized H_u inherits that factor and this conclusion is about the normalized mark. On [0,1],

    sup |h_u−(1−x)|≤1/(4u).

Set m(u)=⟨C|[P h_u P,G]|B⟩. The commutator difference satisfies |m(u)+1/128|≤||F||/(2u). Thus |m(u)|≥1/256 for u≥128 times the number of spatial plaquettes on this fixed regulator (strict inequality not needed). More importantly, m is real analytic on the entire interval (0,∞): the resolvent is locally norm-analytic in u uniformly over the spectrum x∈[0,1]. Since it is not identically zero, its zeros there are discrete. The statement is for each fixed u outside this exceptional set, and is uniform on any fixed compact subset avoiding it. No statement about u varying toward 0 or ∞ with the coupling is required. Noncommutation of almost every probe does not establish noncommutation of their signed or positive linear combination; matrix elements can cancel.

## Actual collapsing physical frequencies

Turn on homogeneous spatial coupling s>0 with every plaquette present:

    T_s=exp(sF/2) K_b exp(sF/2).

In the actual isolated cluster, pull back by a Kato unitary; T_s=λ(I+sG+O(s²)) in the fixed P coordinates. For any distinct slope blocks of G, the corresponding cluster spectral projections converge. The slice multiplier h_u restricted to this moving cluster converges to P h_u P. Since its commutator with G is nonzero, at least one ordered pair of distinct slope blocks carries a nonzero limiting matrix block. The positive vacuum-relative Bohr differences of that pair are s|g−g′|/a+O(s²/a) at the fixed lattice spacing a, and centering h_u only affects a diagonal term. On the original finite time period N the same balanced transfer packet used for the [halo comparison](2026-12-04-actual-wilson-halo-original-period-spectral-error.md) has weight on these blocks tending to

    λ^N ||O_g h_u O_g′||²_HS / Tr K_b^N > 0

in the positive frequency orientation. The genuine compact K_b is trace class by the character coefficient tail on the finite spatial page; multiplication by exp(sF/2) converges in norm so Tr(T_s^N)→Tr(K_b^N). No weight is inferred from the exact diagonal. For u in a fixed compact subset disjoint from the zero set of m, one can sum over all distinct slope pairs: the commutator lower bound and finite slope diameter give a uniform positive sum. Scale averaging of the **individual squared weights** of such probes therefore cannot establish a uniform extra frequency factor along this anisotropic path.

## Decision and checks

The actual normalized nonlinear loop probe itself, not just an auxiliary magnetic mark, can carry excited common-energy transitions of vanishing positive Bohr frequency. This rules out transferring a near-zero bound from gauge symmetry or the probe form alone across such regulators. It does not say that these transitions survive the targeted isotropic weak-coupling/refinement limit; it does not prove the same for L_ext, infer a vacuum threshold, or estimate the inverse-5/2 stress moment. A next decisive step must use actual isotropic coupling, physical volume/period, and the complete signed normalization, rather than repeating this local collapse in another shape.

[Exact fixture](verify-actual-exterior-loop-resolvent-bohr-obstruction.mjs) verifies 2,690 geometry and quaternion second-moment assertions, including the real Haar coefficient via cubature exact for the degree-two factors. An independent internal referee checked isolated-grade use, geometry and exact commutator. No manuscript, deployment, or originality claim.
