# Actual fixed-graph positive Wilson bands for every nonstationary-profile class

December 15, 2026 UTC · Track A D1 · Base f0f6f93ef7e97527d41832039c304e97b51a1a29. Filled compact SU(2) cubic tori, 4|L, L≥8, original period and true reduced Gauss measure. Take time refinement and then the hot electric comparison at each fixed spatial graph. Constants below depend on the fixed graph and profile. No continuum or fixed-interaction shrinking-volume assertion.

**Result.** For every real site profile outside constant plus checkerboard, and either original kinetic or complete signed mark O_z, there exist c_f,C_f,δ_f>0 such that if 0<δ≤δ_f and 0<z≤c_f δ²,
   
    c_f z²/δ ≤ ||1_(δ,2δ)(A_z) O_z°||²_πz ≤ C_f z²/δ.

The zero atom is not counted. In particular one genuine positive hot-frequency band at δ=M_f√z carries order z^(3/2), for every such profile, not just the previously tested site via the retained pendulum. This localizes an order-equivalent portion of the earlier lower; it neither asserts that most of the inelastic mass lies here nor pays the much smaller fixed-z moving window. The fixed-graph proof also yields a mesoscopic resolvent comparison uniformly away from the √z-scale boundary when z/δ²→0.

## 1. Use the derivative only to compare the spectra of the intact mark

Use the actual A_z=−iL_z, with L_z=L_0+zV and actual Gibbs Hilbert product. Let D=z^(-1)L_z O_z, the same function for every z, as in the [stationary-continuation classification](2026-12-15-wilson-hot-stationary-continuation.md). Thus on nonzero frequency the actual measures satisfy u² μ_O,z(du)=z² μ_D,z(du) exactly. No replacement of the signed source or assumption on stationary states enters. Centering changes only a zero-frequency part.

Under the free group, D is a finite sum of local face-angle harmonics with frequencies λ=2∑ ±|p_e| and coefficients bounded by C_f J (J one plus the face lengths). The [weighted simple-resonance estimates](2026-12-14-wilson-hot-signed-retained-stress.md) give weighted small balls O_f(r) for |λ|<r and for |p_e|<r, through fixed polynomial weights. Also, the [actual local Gauss chart](2026-12-15-wilson-hot-stationary-continuation.md) contains a positive Lebesgue slice for one face where the kinetic derivative's numerator is bounded below on λ=0. Distinct faces are orthogonal under λ-multipliers in π0 by independent center flips, and the target harmonic is isolated on the chart at small positive frequency. Hence μ_D,0([x−η,x+η]) ≥ c_f η whenever x=3δ/2, 0<η≤δ/4 and δ is small enough. The signed part contributes a numerator proportional to λ, so it cannot erase the lower on this fixed chart.

## 2. Source-level perturbed resolvents

Let R_z(w)=(A_z−w)^(-1), w=x±iη with η>0 and |x|≤Kη for a fixed K. The free estimates imply

    ||R_0(w)D||_πz ≤ C_f,K η^(-1/2),
    ||V R_0(w)D||_πz ≤ C_f,K η^(-3/2).

To check the first use |λ−w|^(-1) on each harmonic and dyadically sum the weighted resonance bound for |λ|≤(K+1)η and successive shells. Differentiating the denominator gives one more inverse resolvent and |∂λ|≤2, hence squared loss O(η^(-3)). When the differentiated edge length is at least η, the coefficient derivative is bounded by C_f J(1+|p_e|^(-1)); use the coarse 1/η resolvent bound and the weighted one-edge small ball for squared inverse radii cut at η, again O(η^(-3)). On |p_e|<η instead differentiate the unsplit Laplace integral of the smooth compact free evolution; its derivative is bounded by C_f J∫_0^∞e^(-ηt)(1+t)dt and this region has weighted probability O(η), giving the same bound. No artificial pointwise derivative estimate near a singular angle axis is used. The true force in V is bounded; the fixed finite sum costs graph/profile constants. For the domain: work with the unsplit Laplace expression, differentiate on finite intervals first, and let their endpoints tend to infinity in the graph norms by the polynomial derivative bound with e^(-ηt). Thus R_0(w)D belongs to the interacting generator domain as well. The interacting and free equilibrium norms are comparable with density ratio 1+O_L(z), because only a bounded finite-graph potential is tilted; never assume the free group is unitary for πz.

The resolvent identity on this vector and the true spectral norm ||R_z(w)||≤1/η then give

    ||R_z(w)D||_πz ≤ C_f,K η^(-1/2)(1+z/η²).
    
Use the conjugate interacting resolvent on the other side of the quadratic form to gain a second source norm, rather than paying the global resolvent norm twice. With G_z(w)=<D,R_z(w)D>_πz (linear in the second slot),

    |G_z(w)−G_0(w)| ≤ C_f,K [ (z/η²)(1+z/η²) + z η^(-1/2) ].

The second term accounts for the actual change of Gibbs pairing by bounded density ratio. The first is z times ||R_z(conj w)D|| times ||V R_0(w)D||. This is where the fixed-profile derivative localization improves on the naive unfiltered norm perturbation. In particular at w=iδ the imaginary response is uniformly bounded if z≲δ²; it pays μ_D,z([−2δ,2δ])≤C_fδ by comparison with the positive Poisson kernel. More generally this comparison at fixed complex w/δ holds as z=o(δ²); it is not a pointwise density claim at arbitrary fixed z.

## 3. Remove the zero block and every outside-band contribution

By the spectral theorem Im G_z(x+iη) integrates η/((u−x)²+η²) against the actual derivative measure. Choose η=κδ and x=3δ/2 for a constant κ≤1/4. On the free positive chart |u−x|≤η this kernel is at least 1/(2η), so Im G_0 is bounded below by a fixed a_f>0 independently of κ. On the complement of (δ,2δ), put t=u/δ and use

    [η/((u−x)²+η²)] / [δ/(u²+δ²)]
       = κ(1+t²)/((t−3/2)²+κ²) ≤ 24κ,

because |t−3/2|≥1/2. This includes both endpoints, negative frequencies, high frequencies and any exact atom at 0. Choose κ small enough that 24κ times the already uniform Im G_z(iδ) upper costs at most a_f/4. Then choose c_f small at this fixed κ (the constant K=3/(2κ) is now fixed) and δ_f small so that the source-level comparison costs at most a_f/4. The true mass inside the strict annulus contributes at least a_f/2 to the kernel integral. The kernel is at most 1/(κδ), so the actual μ_D,z in the open interval is ≥κδ a_f/2 and ≤C_fδ. Divide by u² through the exact derivative identity. A smooth positive compactly supported test inside the open interval can recover any smaller lower by monotone cutoffs; the established fixed-graph ordered Bohr comparison transfers that lower (no volume-uniform quantum rate). Both spectrum and weights belong to the actual interacting dynamics; free-angle harmonics were only estimates for an auxiliary resolvent.

## 4. Controls and consequences

A purely static model cannot pass the narrow-kernel vs broad-kernel test: the contribution of its atom is entirely charged as a tail. The harmonic signed cancellation at rest remains a valid adverse control; this specific proof needs the nonconstant endpoint numerator and doesn't cover constant-plus-checkerboard. A gapped vacuum with hot transitions, gapless Maxwell/logarithmically improved spectra and hidden neutral states remain compatible. The hot frequency conversion is δ√(BΔ)/B at the lower edge, not δ in physical units. The new upper is only on the indicated positive bands at δ≥fixed-graph multiple of √z. In particular the volume-dependent tilt costs, coherent accumulated errors and the unknown moving stationary part preclude extending this argument to the prescribed fixed physical coupling and separation. The inverse-5/2 moment remains open. The next useful question is whether locality and true conditional covariance can replace the fixed-volume Gibbs pairing and pay the surviving center-even resonant term, not whether another scalar window shape reproduces this same estimate.

[Exact scalar controls](verify-wilson-hot-resolvent-annulus-2026-12-15.mjs): 2,616 outside-window inequalities, 860 derivative conversion checks, 60 scale checks and 12 zero-atom controls. These verify the reductions, not numerical Wilson frequencies or external peer review.
