# Deleting tested soft partial colors preserves the true low physical Wilson band

2026-12-02 UTC. This connects the [actual proper-subset midpoint estimate](2026-12-02-actual-proper-subset-color-constrained-transfer.md) to physical transfer energies, without equating the electric labels to them. Any genuinely light transfer state, if present, survives the tested deletions with quantitative control. The proof does not establish that the original scalar source overlaps such a state.

## Repeated deletions during actual physical propagation

Use the normalized midpoint transfer A=RR*/Λ on the original invariant slice, unitarily equivalent to T/Λ at each cutoff. Let Π_u be its actual transfer spectral projection onto eigenvalues at least e^(−u), for example u=a Ephys with specified finite physical Ephys. At each selected cut j take one of the genuine specified proper-subset projections P_j for M_j exposed marks. The prior site-independent cap estimate gives

    ||P_j Π_u|| ≤ ε_j = e^(−A₀ M_j)(1+e^(u/2)),

at J+1≤γ√β with the chosen A₀-dependent γ. The complements Q_j=1−P_j can be different at different cuts and need not preserve the energy band. For positive integer step counts l_j let
```
W=(Q_k A^(l_k))···(Q_1 A^(l_1)),       L=Σ l_j.
```
Telescoping relative to all unprojected steps gives the exact norm bound

    ||(W−A^L) Π_u|| ≤ Σ_j ε_j.

In each summand the factors to the right are all unprojected, so commute with Π_u, and all factors on the left contract. No gauge label reidentification, assumed mixing, or positivity of arbitrary projected kernels is needed. For the actual signed source matrix N at the same period this implies

    ||(W−A^L) Π_u N||_HS/sqrt Z ≤ (Σ ε_j) ||Π_u N||_HS/sqrt Z.

The right side is paid by the genuine separated trace norm. The estimate makes no assertion that Π_u N carries a positive fraction of N. At fixed physical propagation length with O(a^−1) cuts, choosing M_j a sufficiently large multiple of log(1/a) gives arbitrarily small mesh powers even when the removed constraints vary. The estimate is simultaneously uniform over every vector of the original band. For diagonal comparison on the band, the unmarked expectation is at least e^(−u L) times squared norm; at u=a Ephys this is a fixed physical factor.

## Fixed deletions also preserve low energies to o(1)

For one fixed test P and Q=1−P let ε=||PΠ_u||<1. Denote the ordered eigenvalues of A (with multiplicity) by λ_i and of the compression QAQ on Q-space by μ_i. For λ_i≥e^(−u), use the span of the first i+1 eigenvectors. Its Q image has the same dimension. For any ψ in that span,

    <Qψ,A Qψ> = <ψ,Aψ>−2 Re<Pψ,P Aψ>+<Pψ,A Pψ>
                 ≥ (λ_i−2ε²)||ψ||².

This uses A≥0 and invariance of Π_u under A; the crucial loss is quadratic in ε. When λ_i−2ε²>0, divide by ||Qψ||²≤||ψ||² and apply minimax. Compression interlacing supplies the corresponding upper, so

    λ_i−2ε²≤ μ_i≤λ_i.

In particular μ_0≥1−2ε². Provided ε²≪e^(−u), the physical energy difference after each spectrum is normalized by its own top is at most C e^u ε²/a:
```
|−a^(-1) log(μ_i/μ_0) + a^(-1) log λ_i| ≤ C e^u ε²/a.
```
The low eigenvalue multiplicities are retained in this quantitative ordering sense, not by literal equality of eigenvectors. The earlier many-mark bound makes ε²/a vanish at a chosen fixed physical energy ceiling. No volume-uniform vacuum gap was assumed.

## Consequence for the proof

This is a justified way to simplify the **actual band**, not a means of producing a gap. These local electric exclusions alone cannot kill genuine near-vacuum physical modes, if such modes exist, or create a physical gap where the original band has none. The needed next dynamical estimate is on the survivors (including the [full Gauss alternative](2026-12-02-cubic-gauss-singlets-avoid-soft-subsets.md)) or on their actual scalar-source weights. The same-period source inequality estimates only a pre-existing absolute-energy sector; the complementary thermal transition pairs still need separate control. No missing inverse moment, connected long-distance decay or mass-gap claim follows.

Independent internal review verified the ordered telescoping and positive compression, with [18,000 finite checks](2026-12-02-verify-physical-band-retention.mjs) supporting the exact band algebra.
