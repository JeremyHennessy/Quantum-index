# Raw local Wilson energy chords have an unavoidable linear-in-window floor in the shell certificate

December 17 UTC · Track A A1/D1 · exact base 0195dee99d02106982d79b22b6f01b3e489c2a5b. Actual weak compact SU(2) **connected periodic** Wilson vacuum in continuous Hamiltonian time; not merely a gapped product comparator. This falsifies one sufficient strategy for the inverse fifth, not spectral decay of the actual Wilson source.

## 1. Extend both uniform positive moment estimates to the literal magnetic packets

Use the same Hamiltonian normalization as [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) and the [earlier local box-chord criterion](2026-12-17-wilson-local-box-chord-shell.md). Let B be any nonempty set of n anchor sites with the same three oriented plaquettes per site, W_B their Wilson defects, A_B=2κW_B and M_B=A_B/√n. Let ν_B be the positive-frequency vacuum source measure of M_B, and m_j^B its w^j moment. There are absolute c,C>0 independent of κ sufficiently large, B and the ambient spatial box such that

    m_1^B ≥ c,          m_3^B ≤ C.                                   (1)

The two estimates concern the actual original vacuum, not a vacuum of a truncated block. The regular periodic torus has each side at least three. The [original energy-density bound](2026-12-17-wilson-weak-rest-fsum.md) gives E₀/N≤C, and positivity and translation invariance give for any stencil region with O(n) links or plaquettes a bound O(n) on their expected total kinetic or magnetic energy. To see uniformity without assuming rotation symmetry, the expectation per translated link of each orientation is bounded by the total energy density; the same is true of each plaquette orientation. The unique gauge-invariant vacuum is translation-invariant.

**Lower bound.** Let T_E be the link kinetic energy on the links of W_B. By compact Haar integration by parts and the exact local identity ΔW_B=12(3n−W_B),

    |⟨ΔW_B⟩|² ≤ (4/a)⟨T_E⟩ ⟨|∇W_B|²⟩,
    m_1^B = a (4κ²/n) ⟨|∇W_B|²⟩.

Therefore `m_1^B ⟨T_E⟩/n ≥ 36 (3−⟨W_B⟩/n)^2`. The support contains at most 12n incident links, and ⟨W_B⟩/n=O(1/κ). Both are uniform for B up to the whole box. No small-field restriction or conditional-algebra projection is made. If the kinetic expectation vanishes the product inequality still holds; for κ large its positive right side then rules this out.

**Upper bound.** Apply the exact real-gradient twice-commuted form of the [third-moment proof](2026-12-17-wilson-rest-third-moment.md), now with X=2∇W_B/√n, S=∇X, d=div X, and the **unchanged full** potential U=κW, not κW_B. This identity was derived for arbitrary real gradient X and smooth U; the choice of mask only affects support. The kinetic tensor 2S²−∇_X S has bounded link-row degree and block coefficients O(1/n), supported on E_B; its form cost is O(⟨T_E⟩/n). The scalar derivatives built from S, X, d and Δd cost O(a): product covariant derivatives stay in the fixed plaquette collar, have the stipulated powers n^−1/2 per linear mask factor, and sum over O(n) terms. For the sole full-potential term write

    X(XU) = κ [ Hess W(X,X) + ⟨∇W,S X⟩ ].

On the mask links, the first term is bounded by Cκ|X|² using the ordinary finite-degree row bound on Hess W. For the cross term, S acts only on those same links and its operator norm is O(n^−1/2). Thus its scalar absolute value is bounded by Cκ/n times `|∇W_B|² + |(∇W)_{E_B}|²`, via Cauchy–Schwarz. These two gradient costs are bounded by a constant times the sum of Wilson defects over the original mask and the incident plaquette collar, using `|∇_e w_p|²≤2w_p`. The collar contains O(n) plaquettes, so the expectation is O(1), uniformly. The fixed-box elliptic core and true spectral moment justification are the same as in the unmasked calculation. This proves (1). In particular there is no unjustified equality between Hess W_B and Hess W.

## 2. A floor on the actual *raw* chord majorant for every step size

Let Λ=√(2C/c) after increasing C if necessary. Markov on the first-moment tail gives ∫_(0,Λ] w ν_B(dw)≥c/2, and hence ν_B((0,Λ])≥c/(2Λ)=c₀. This is a positive mass bound **in a bounded window with no lower edge**, not uniform mass away from zero.

For the original raw local perturbations H±λ_B A_B let D_B=E₀−[E₀(H+λ_B A_B)+E₀(H−λ_B A_B)]/2 as before. The exact [vacuum-reflection form](2026-12-17-wilson-ground-chord-pointwise-band.md) for affine perturbations gives

    D_B ≥ n λ_B² ∫ ν_B(dw)/(w+D_B)
        ≥ c₀ n λ_B²/(Λ+D_B).

It follows for every admitted 0<|λ_B|<1/2 and 0<η≤Λ that

    D_B(η+D_B)/(n λ_B²)
       ≥ c₀ (η+D_B)/(Λ+D_B)
       ≥ (c₀/Λ) η.                                                (2)

This uses no differentiability of the local ground energy, no perturbation expansion and no chosen coupling step. It holds for all four positive packets in the previous shell bound. Thus **the numerical right side of that particular positive raw-chord bound cannot be O(η^(5+ε))**, even with exact ground-energy enclosures or optimization of λ_B and box size. One cannot pay it by more precision, smaller steps or a larger ambient box. The earlier inequality remains true; what is ruled out is using its raw unfiltered nonnegative upper bounds to reach the required inverse-fifth scale. Signed cancellations between the four retained *positive bound terms* are not available in that inequality. Recovering a more structured signed combination would be a different estimate.

Equation (2) is a lower bound on the cost of a proof certificate, **not** a lower bound for ν₀([η,2η]) or evidence against a mass gap. The source could have a positive threshold and still incur it. Maximally similar soft-line and genuinely gapped comparators both stress this distinction; Maxwell, logarithmically improved gapless weights, rare normalization and hidden low-state controls remain. No new calibration of the isotropic transfer or of the continuum stress has been assumed.

## 3. Strategic pivot

Keep the four-packet spatial localization (it did eliminate total-volume dependence). Retire the plain raw magnetic coupling chord as a direct inverse-fifth proof. The next test is a **frequency-selective gauge-invariant perturbation or a signed subtraction of its paid positive-frequency response**, preserving the original target shell. A time-filtered local operator on the actual Hamiltonian is one candidate: choosing an even real spectral response bounded below on the target shell and small away from it preserves the desired overlap, while the force cone controls its spatial locality. One still has to prove a meaningful upper bound for this *different* perturbed energy chord or for the directly filtered dynamics; merely rewriting the spectral test is not progress. The proof must account for the high/common-energy sector and cannot infer its sign from suppression of an unrelated source.

[Exact fixture](verify-wilson-raw-local-chord-floor-2026-12-17.mjs): 27,993 arithmetic checks for genuine cubic mask support and incidences, moment tail inequalities and transfer from the bounded-window cost to the floor in (2). The compact analytical identities, not the fixture, are the interacting result.
