# The original signed Wilson rest source has a true first inverse moment after a fixed-period log-coupling average

December 17, 2026 UTC · Track A A1/D1 · exact parent 5c95f29588e277c06a965948ce33d5d0ac646553. Continuous-time compact spatial SU(2) Wilson Hamiltonian, on the original physical Gauss sector. This gives a uniform low-band upper bound for the complete source after a specified coupling integral; it does not give that estimate at a specified coupling or prove an inverse fifth moment.

## 1. Keep the signed source and original Gibbs period

Set x=log κ, H(x)=e^(−x) T₀/2+e^x W with T₀=−Σ_e Δ_e and W=Σ_p (1−ReTr U_p/2). These are the usual [Hamiltonian Wilson variables](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). Both T and V are nonnegative. With N spatial sites, define S=(V−T)/√N, exactly the signed source considered previously. No field or observable is replaced in the following equality:

    H_x = √N S,       H_xx = H.

Fix a **single** inverse temperature β across the whole x interval; do not differentiate a rescaled Gibbs period. For ℓ>0 let I=[log K,log K+ℓ], K≥1. Take the vacuum, or one β≥b log(2+e^ℓ K) so the [existing uniform weak energy bound](2026-12-17-wilson-weak-rest-fsum.md) gives e(x)=⟨H⟩/N≤C_b uniformly throughout I. All quantities are in the same lattice units. Let f(x)=−(βN)^−1 log Tr_phys exp(−βH); for the vacuum f=E₀/N. Define μ_x by weight (p_i−p_j)|S_ji|² at every w=E_j−E_i>0 in the original physical spectrum. The spectral moment is q(x)=∫_(0,∞) μ_x(dw)/w. Let z(x) be the variance of the energy-block diagonal part of S in the original Gibbs state, including all exact degeneracies and subtracting ⟨S⟩². At zero temperature z is absent.

The exact identity is

    f'(x) = ⟨V−T⟩/N,
    f''(x) = e(x) − 2 q(x) − β z(x).

Consequently

    ∫_I [2 q(x)+β z(x)] dx
       = ∫_I e(x) dx − f'(sup I)+f'(inf I)
       ≤ C_b(ℓ+2),                                                   (1)

with the analogous vacuum formula omitting z. In particular, for any ω₀>0, ∫_I μ_x((0,ω₀]) dx ≤ ω₀ C_b(ℓ+2)/2. On a dyadic interval [K,2K] the bound on the log-coupling average is uniform in K and N. Outside a subset of I of length ≤ C_b(ℓ+2)/(2A), every frequency window obeys μ_x((0,ω₀])≤Aω₀ simultaneously. This is one application of Markov to the first inverse moment, not a separate exceptional set at each resolution and not a statement about a predetermined renormalization trajectory. It also controls the coupling-averaged static variance by C_b(ℓ+2)/β; this does not identify static covariance with positive-frequency data.

## 2. The spectral and operator justification

At finite volume the full compact product-link kinetic operator is elliptic, with common domain across the x interval. The bounded magnetic potential is smooth, and the gauge-invariant space is a reducing subspace. On each compact x interval H(x) is an analytic family on the common elliptic domain. One can differentiate the heat trace in first and second order Duhamel forms, first in the elliptic core spectral resolution. Uniform elliptic graph bounds at fixed finite box and compact interval give H_x relative H-bounded and polynomial moments finite in any heat trace of positive period. A direct domination uses the divided exponentials for the offdiagonal second derivative: for a pair with w≤1 the quotient is bounded by β times the larger Gibbs weight; for w>1 it is bounded by that larger weight. The sum is then bounded by a constant times the thermal expectation of S² at that box. No uniform finite-box differentiability estimate is being inferred from that domination; the uniform bound comes after integration.

For weights p_i=e^(−βE_i)/Z the derivative of the Gibbs expectation gives the Duhamel covariance integrated from s=0 to β. Integrating (p_i exp(−s w)) over s for E_j>E_i gives (p_i−p_j)/w. The reverse ordering contributes the same value. Terms with exact equal energies give β times the block variance, and normalization of the state subtracts β⟨S⟩². This proves the formula, keeps high common thermal energies and small positive differences, and gives z≥0 by orthogonal spectral block projection. Free energy provides only an **upper** bound on q because the exact zero-frequency part consumes a separate nonnegative term. No global heat-trace comparison, phase exclusion, joint independence, or small-field hypothesis enters (1). In the vacuum the finite-box heat kernel of the compact product-link Laplacian plus bounded potential is positivity improving; its unique positive ground state is invariant under the gauge group by uniqueness. Simple-eigenvalue perturbation yields f''=e−2q. The observation |f'|≤e follows from T,V≥0 in each original state. This completes the physical-sector calculation.

The [previous spatial tilt estimate](2026-12-12-wilson-spatial-susceptibility-shell.md) averaged a separate planar bare-action probe against a spatial transfer, with a finite-period cutoff on symmetrized energy differences. Equation (1) instead retains the actual signed homogeneous Hamiltonian source, original temporal Gibbs period and **uncapped** true positive-frequency inverse first moment. The kinematic pressure differentiation itself is standard; the source match and the scope of this upper bound are the improvement. Not an analysis of the finite-step isotropic Wilson pressure.

## 3. Exact obstruction to reading the averaged bound at a prescribed coupling

This is an algebraic control, not the Wilson law. Put y=x−log K and take one two-level system with positive link-independent constituents

    T(y)=e^(−y)(2I+σ_z+εσ_x),
    V(y)=e^y(2I−σ_z+εσ_x),     0<ε≤1.

It has the same H_x and H_xx identities, positive constituents and bounded energy density on |y|≤log 2. At y=0, H=4I+2εσ_x, S=−2σ_z (one cell), the ground-to-excited gap is 4ε, and its vacuum spectral mass is exactly 4. Therefore q(0)=1/ε and m_−5(0)=1/(256 ε^5), yet the uniform averaged identity still holds. At fixed β for a given coupling sweep the line is multiplied by tanh(2βε); it still diverges in the cold family βε≥1. The vacuum energy near the point is 4cosh y−2sqrt(sinh² y+ε² cosh² y), so f''(0)=4−2ε−2/ε; the spike is accounted for by the stated identity, not an omitted energy block. Adding an independent hard two-level pair with T(0)=2I+(σ_z−σ_x)/2 and V(0)=2I+(σ_z+σ_x)/2 and the same exponential y dependence retains an order-one first and third moment at y=0. On a lattice of such independent sites, the normalized sum and product vacuum reproduce the same spectrum, independently of volume, with zero propagation outside a cell. Thus locality, first/third moments, and this free energy identity cannot rule out a narrowed susceptibility concentration generically. This need not be a counterexample to the unchanged actual Wilson model.

Maxwell and a gapless density proportional to w⁴/log(e/w) both fit a first inverse-moment budget yet can fail the inverse fifth. A continuum use must still pay the clock and source renormalization, fixed coupling/volume selection and the four-dimensional isotropic limit. The remaining mathematical need is a Wilson-specific estimate on concentration about the prescribed coupling and stronger frequency decay for the actual normalized weight, not more reformulation of the coupling-averaged first moment.

[Exact fixture](verify-wilson-fixed-period-coupling-susceptibility-2026-12-17.mjs): 4,944 assertions including positive constituent matrices, signed-source/energy eigenvector selection, curvature and two-level spectral weights, and the strict separation between the positive-frequency pair and the static block. The analytic identities provide the infinite-dimensional argument.
