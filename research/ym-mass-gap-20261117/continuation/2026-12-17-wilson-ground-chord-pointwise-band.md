# A pointwise finite-coupling chord certificate for the original Wilson vacuum source

December 17, 2026 UTC · Track A A1/D1 · exact base 0ee62e87059201e739896c5ce9e9379460a37ca4. This controls the unchanged source at a single coupling by **independently bounded ground-energy chords**, not by averaging the spectrum. It identifies a new explicit extensive debit. No ground-energy chord bound of the necessary physical scale, finite-temperature extension, or mass gap is claimed.

## 1. Exact two-sided form for the original source

At a finite spatial periodic compact SU(2) regulator use x=log κ and H(x)=e^(−x)T₀/2+e^x W, with the original physical Gauss sector and the source S=(V−T)/√N on N sites. See [the fixed-period susceptibility](2026-12-17-wilson-fixed-period-coupling-susceptibility.md) for its earlier averaged estimate and [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) for the Hamiltonian variables. Fix x with H=H(x), E₀=min spec H, and its normalized unique vacuum Ω. At this regulator gauge invariance and positivity of the compact heat operator put the unique positive vacuum in the physical sector. Let P be its projection, Q=1−P, A=V−T, and ν(dw)=||1_(dw)(H−E₀)SΩ||² on w>0. This is the original homogeneous signed source with its constant part removed only by the strict positive-energy projection.

For h≠0, c=cosh h and s=sinh h, the actual two neighboring Hamiltonians on the same domain satisfy

    H(x+h) = c H + s A,    H(x−h) = c H − s A.

Let E± be their true ground energies and let D=cE₀−(E₊+E₋)/2. It is nonnegative by testing each on Ω and adding the two upper variational bounds. Define the **vacuum reflection** J=P−Q, a bounded unitary preserving the kinetic form domain, since Ω is a smooth elliptic eigenvector. Average the positive forms H(x+h)−E₊ and J(H(x−h)−E₋)J on the *same* input. In the P⊕Q split the result is exactly

    [ D                   s P A Q               ]
    [ s Q A P             c Q(H−E₀)Q + D        ]   ≥ 0.                (1)

In particular all excited-to-excited A entries cancel, not only diagonal entries, and the vacuum-to-excited matrix elements survive with their full original normalization. There is no finite excited-state truncation. The bounded vacuum offdiagonal uses AΩ in L²; the original A can be unbounded elsewhere. No symmetry assumption about A intra-band or graph cut.

When D>0, completing the square in the Q component is legitimate for the positive resolvent bounded by D⁻¹. Equation (1) gives

    N s² ∫_(0,∞) ν(dw)/(c w + D) ≤ D.                                (2)

If D=0, positivity forces Q AΩ=0 (take a vector with a fixed vacuum component and an arbitrarily small Q perturbation of either sign), and the positive-frequency source vanishes. If one has only an **upper** bound D≤D*, the same comparison with D* on both diagonal blocks gives an immediately certified numerical input. In particular an upper enclosure of E₀ and lower enclosures of both E± suffice; three upper Rayleigh energies do not certify this.

## 2. Low-band bound and conditions making it stronger than an averaged result

For any r>0, (2) implies the explicit central-coupling bound

    ν((0,r]) ≤ D (c r + D)/(N s²).                                  (3)

This works at a **specified actual** x, no coupling selection and no change to the measured source. The resolvent controls an inverse first only above its infrared smoothing scale D/c. If D≤c r then (3) costs at most 2c r D/(N s²). For example a chord with D≤c r and D/(N s²)≤C r^(4+ε) would suffice for dyadic inverse-fifth summability at that scale. This is a specific, independently testable new sufficient input, not something inferred from the earlier integrated susceptibility. One cannot call the first quantity a per-site error: D is total ground-energy chord loss, and this is where volume enters even though the source is normalized. Under physical frequency and source rescaling, replace r by the properly calibrated lattice frequency and apply the common source factor to ν; the two conversions remain unpaid.

At fixed finite box and fixed x, letting h→0 recovers the earlier second-derivative identity for the vacuum: D/s²→(E₀−∂²_xE₀)/2 and (2) tends to its first-inverse moment equality. The gain at finite h is that certified energy **chords** can be used without knowing second derivatives or a physical lower threshold. It does not advance the result merely to take h→0 at each box and assume a volume-uniform remainder. A generic bound e≤C on the three energies allows D proportional to N and is not sufficient. The first/third positive moment bounds do not supply the required chord scale or inverse fifth.

## 3. Exact one-site saturation and the extensive gapped check

This control is not Wilson. On one site at x=0 take positive constituents T=2I+εσ_x/2−σ_z/2, V=2I+εσ_x/2+σ_z/2 with 0<ε≤1. Scale them by e^(−x) and e^x, respectively. Then H=4I+εσ_x, A=σ_z and the vacuum mass is one at gap 2ε. The chord d=√(c² ε²+s²)−cε exactly satisfies d(d+2cε)=s²: (2) and (3) at the line are **equalities** with N=1. Thus even one site shows the additive smoothing debit is not a defect of estimated operator norms.

Make N independent copies, with the same local source and the normalized global sum. The true vacuum source mass stays one at w=2ε (the one-site excitations are orthogonal); the true threshold is fixed, and no propagation between sites is needed. The total chord is N d. At r=2ε the right side of (3) is exactly 1+(N−1)d²/s². Consequently a bound using only the global chord from (1) can be extensively wasteful even in a uniformly gapped system. This is a concrete requirement for an improved local/source-weighted positivity argument, not evidence that weak Wilson has the same low-energy line. Letting ε→0 reproduces the closing-line issue; Maxwell, log-soft gapless and hidden-state controls still forbid a mass-gap inference from either a finite chord or an inverse-first budget. There is no claim about finite-step isotropic transfer or pure Yang–Mills continuum.

[Exact fixture](verify-wilson-ground-chord-pointwise-band-2026-12-17.mjs) performs 25,150 integer assertions including the exact offdiagonal block cancellation and exact one-site saturation with many gapped spectators. The analytic form identity and resolvent argument prove the result. After the earlier averaging and the present extensive obstruction, pivot to a source-local or non-thermodynamic physical mechanism unless an actual uniform chord payment becomes available.
