# What the unchanged scalar Wilson mark sees in the first plaquette band

December 20 UTC · Track A C/D1 · finite even cubic slice, fixed electric coupling and variable small magnetic coupling. The [actual magnetic hopping calculation](2026-12-20-wilson-magnetic-plaquette-band-hopping.md) split the first electric band at order s². Here the original scalar action derivative has strictly nonzero **vacuum-to-band** weight at order s², exclusively in its uniform cubic-singlet branch; but the same scalar derivative creates **no off-diagonal intra-band** transitions at that order, even though magnetic hopping is nonzero. On even sides the resulting amplitude upper bound is order s⁴. These are statements about the original transfer and scalar-coupling derivative, not projector insertions or controlled limits to isotropic coupling.

## 1. The same mark and an exact magnetic sign symmetry

Use T(s,β)=exp(sV/2) K_β exp(sV/2), V the sum of fundamental plaquette characters as before. Let `L=−β∂β−s∂s`, and D=L T, as both Wilson couplings are scaled together. Normalizing each electric convolution and omitting an overall magnetic factor only adds a scalar multiple of T to the derivative; this never changes off-diagonal elements in the physical energy basis. Divide physical source entries by the square root of the number of sites V_s. All calculations are at a fixed lattice and fixed β>0, in a sufficiently small magnetic neighborhood of zero. Let x=I₂(β)/I₁(β), λ=x⁴; the vacuum eigenvalue and first-band eigenvalue at s=0 are 1 and λ. The [same-period midpoint mark](2026-12-19-wilson-fixed-period-block-band.md) for oriented distinct energies uses `M_ab=(1+r)D_ab/(2r λ_a √V_s)`, with r=λ_b/λ_a.

For a positive link in direction i at site x multiply its group variable by the center sign ε_i(x)=(−1)^(Σ_(j<i) x_j). On an even torus this sign assignment is periodic and multiplies every elementary plaquette holonomy by −1. Its unitary involution C commutes with the kinetic convolution product and gauge projection, and C T(s,β) C=T(−s,β). It acts by +1 on the unperturbed vacuum and −I on the entire first plaquette band. The derivative D obeys the analogous conjugation because L commutes with s→−s. This is an exact group transformation used to compare opposite couplings analytically, not a change to the physical target action.

## 2. Vacuum overlap with the cubic scalar: a nonzero exact coefficient

Write u=(3V_s)^(-1/2) Σ_p f_p; there are 3V_s unoriented plaquettes. The unperturbed first band contains exactly one line invariant under translations and all cubic axis permutations, since these symmetries act transitively on the plaquettes. The analytic spectral projection commutes with these symmetries, so for small s the corresponding line is one genuine eigenmode u_s in the actual perturbed first band. The vacuum Ω_s remains simple and invariant. All other irreducible momentum/symmetry sectors of this band have exactly zero matrix elements with DΩ_s, regardless of s in that neighborhood. Choose real analytic unit vectors by transporting u and the constant Ω₀, respecting the C parity; the resulting vacuum coupling is odd in s.

At s=0, T₁=½(VK+KV), and the first vacuum correction is `Ω'_0=(1+λ)VΩ₀/[2(1−λ)]`, since VΩ₀ belongs wholly to the first band and has mean zero. Also D(0,β)=−βK'_β, which annihilates Ω₀ and is −βλ′ times the identity on the first band. Thus no first-order u_s correction survives against D(0,β)Ω₀. The direct derivative of T₁ supplies −[(1+λ)/2+βλ′/2] times the vacuum plaquette vector. The derivative acting on Ω'_0 supplies the rest. Adding them gives

    <u_s,D Ω_s>/√V_s = −√3 s · B + O(s³),
    B = (1+λ)/2 + βλ′/(1−λ) > 0.

Indeed x=E_β[cos θ] so x′=Var_β(cos θ)>0. Neither half-transfer factor nor the correction to the vacuum may be dropped. At zero magnetic coupling the midpoint ratio is λ and the vacuum step eigenvalue is one; both analytic branch eigenvalues are even in s. Hence the forward vacuum spectral weight in this one line before multiplicative physical calibration is

    |M_(Ω,u)|² = 3 s² [(1+λ)B/(2λ)]² + O(s⁴).

At fixed β, the line tends to the **finite nonzero** vacuum-relative energy −log(λ)/h, not to zero. This establishes source visibility of the actual weak-magnetic branch, not an assessment of soft-weight tails when β and the mesh vary.

## 3. Thermal near-degenerate intra-band entries vanish at the hopping order

Transport the full first band to its unperturbed orthonormal basis using the canonical analytic partial isometry U(s,β)=P_s P(P P_s P)^(-1/2) restricted to Ran P, where P_s is the isolated spectral projection, and P is independent of s and β. It intertwines the cubic and translation actions; U(−s)=−C U(s), so both transported operators are even in s. The second-order result gives

    H_eff := U* T U = λ I + s² A + O(s⁴),
    A=d I + J Adj,       J>0.

This H_eff denotes a transfer block, not a Hamiltonian. Let `B_conn=U* L U` be the anti-selfadjoint differentiation connection, so exactly

    U* D U = L H_eff − [H_eff,B_conn].

The identity follows by differentiating U* T U, using T U = U H_eff and (L U*) U = −U* L U. At fixed β the derivatives and Taylor series are analytic locally; C parity makes B_conn even, and B_conn(0)=0 because U(0) is constant in β and s∂_s vanishes at zero. Thus its commutator contributes O(s⁴), and

    U* D U = −βλ′I − s²[(2d+βd′)I+(2J+βJ′)Adj] + O(s⁴).

Adj is the fixed edge-sharing adjacency. Choose the scalar c=−(2J+βJ′)/J, and a scalar a_s=−βλ′−cλ−s²[(2d+βd′)+cd]. Then the transported D differs from a_s I+c H_eff by O(s⁴) in operator norm. This is a comparison **in the entire band**, and so bounds every actual nondegenerate intra-band off-diagonal entry by O(s⁴), even when exact eigenvectors rotate or levels of Adj coincide. It also bounds the off-block element between any two disjoint spectral subsets of the band as an operator, not just individual basis entries. Midpoint conversion with the fixed electric λ bounded away from zero at this regulator preserves the order after the stated volume normalization. Genuinely finite-temperature contributions are still present from other bands and from higher-order terms in this band; diagonal and exactly equal-energy terms are not counted as positive-frequency transitions.

The cancellation here is special: both the split transfer and radial source use the **same** single adjacency at this order. Electric labels alone would not imply it. A putative uniform inverse-fifth gain does not follow: for an order-s² splitting, an amplitude bound order s⁴ only gives a squared order s⁸ debit against a frequency weight of order s⁻¹⁰ before cooling and other factors. Nor is the positive vacuum-to-uniform line evidence of a common positive threshold. The next viable question is whether genuinely new independent fourth-order hopping matrices produce a marked intra-band signal, and whether any controlled estimate survives changes of β, volume and magnetic scale. Do not use this finite-slice Taylor result to assert continuum calibration or a narrower physical spectral cutoff.

The [exact replay](verify-wilson-plaquette-band-stress-selection-2026-12-20.mjs) checks 44,568 rational source-cancellation and even-torus sign assertions. The perturbation, symmetry and moving-band operator estimates are analytic; the replay does not solve or simulate the full spectrum.
