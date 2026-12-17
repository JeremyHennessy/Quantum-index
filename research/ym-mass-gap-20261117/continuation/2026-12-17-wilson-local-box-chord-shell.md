# Four positive local energy chords suffice for the original Wilson rest shell

December 17, 2026 UTC · Track A A1/D1 · exact parent ea6068536a99475f4eea4513f433dc69fef24863. Actual compact SU(2) continuous-time spatial Wilson vacuum on a periodic box. This removes **total box volume** from the prior global-chord criterion without deleting correlations inside the physical propagation radius. It does not yet pay the smallness of the four local chords.

## 1. Scope and result

Use the same lattice Hamiltonian and unmodified translation-invariant vacuum Ω as in the [pointwise ground-chord result](2026-12-17-wilson-ground-chord-pointwise-band.md): H=aΣL²+κΣ_p w_p with a=(2κ)^−1, κ≥1. Let G=H−E₀ and B_x=2κ times the sum of the three spatial plaquette actions anchored at x. The **complete signed homogeneous** mark has the same strictly positive-frequency matrix elements as N^−1/2 Σ_x B_x: the difference is the actual conserved H/√N. This replacement is at rest only. The block probes below use B_x to estimate that rest measure, and are not a claim that the local signed and magnetic densities coincide at nonzero momentum. Set M to a simultaneous bound for the norms and fixed first link derivatives of B_x, so M≤Cκ in these conventions.

For an integer L and largest block side 2L, keep each torus side greater than 4L plus the fixed plaquette collar. For a box B with three side lengths each L or 2L, let A_B=Σ_(x in B) B_x. Pick 0<λ_B<1/2 and define

    D_B = E₀ − [ E₀(H+λ_B A_B) + E₀(H−λ_B A_B) ]/2.

These two perturbations change only the positive plaquette weights with anchors inside B, not the kinetic action. They are finite-region perturbations of the full connected Hamiltonian, **not** free-boundary energies of B. Write ν₀ for the original positive rest spectral measure and η>0 for the target window. There are universal constants c,C and, for each fixed integer filter parameter m≥2, C_m, such that, for L≥C(1+v/η), v=C√(aκ),

    ν₀([η,2η]) ≤ C_m [
      8 D_(2L,2L,2L)(η+D_(2L,2L,2L))/(|B_(2L,2L,2L)| λ_(2L,2L,2L)^2)
      + 2 Σ_(three boxes with exactly one long side)
              D_B(η+D_B)/(|B| λ_B²)
      + M² (a/η) exp(−c L) ] .                                    (1)

The sum may use different λ_B and separate energy enclosures. No factor N multiplies D_B, and there is no additional power L³ multiplying its normalized contribution beyond the block whose energy chord is explicitly required. Positivity will apply to whole packet responses, never to individual signed spatial cross terms.

## 2. Reconstruct the rest response with a flat spatial plateau

Use the prior [compact-time positive shell filter](2026-12-15-wilson-finite-ball-magnetic-shell.md):

    h_η(w) = (w/η) sinc(w/(4mη))^(2m).

On w>0 it is nonnegative; on [η,2η] it is bounded below by an absolute positive constant. It is odd on the full real line and has an integrable Fourier time kernel of norm ≤4m supported in |t|≤1/(2η). Let

    F(r) = Re ⟨ B₀ Ω, h_η(G) B_r Ω ⟩.

The exact vacuum Lehmann pairing writes F(r) as one half of the time-kernel integral of ⟨[τ^t(B₀),B_r]⟩ in the consistent orientation. The positive and negative frequencies give the conjugate pair; any exactly static part vanishes. No claim is made that F(r) itself is nonnegative. The normalized full rest response is Σ_r F(r). The normalized box-packet response is

    W_B = ⟨A_B Ω, h_η(G) A_B Ω⟩ / |B| ≥ 0,
    W_B = Σ_r F(r) ∏_(i=1..3) (1−|r_i|/b_i)_+ .

The overlap formula counts pairs of sites of B with that displacement; symmetry and the condition on torus sides avoid wrap ambiguity in the contributing interval. The one-dimensional weight identity

    2(1−|r|/(2L))_+ − (1−|r|/L)_+
      = 1                    for |r|≤L,
        2−|r|/L               for L<|r|<2L,
        0                    otherwise

is the ordinary de la Vallée Poussin plateau [classical two-Fejér construction, §3](https://arxiv.org/pdf/1601.03978#page=16). Take the product across the three axes. It equals one in the inner cube and lies between zero and one everywhere. Its expansion is a signed sum of the eight box weights; coefficients are 8 for three long axes, −4 for two, +2 for one and −1 for none. Thus the plateau-weighted sum of F is exactly the weighted sum of the eight W_B. Discard **only the four negative coefficients of already nonnegative packet responses** to obtain the upper bound 8 W_(2L,2L,2L)+2 Σ_(one long side) W_B. This is not a pointwise sign assumption or independent-block approximation.

The [actual Wilson force cone](2026-12-17-wilson-all-distance-magnetic-cone.md) bounds the missing tail ∑_(||r||∞>L)|F(r)| by C_m M²(a/η)(1+L)^3 exp(−c₁ L+C₁ v/η). The link graph is comparable to the spatial stencil metric for this purpose; absolute support size is fixed. For L≥C(1+v/η) absorb both the time exponent and polynomial into exp(−c L). This is where the compact time support matters; there is no uncontrolled long-time truncation. For an η-dependent bound one can enlarge L by a multiple of log(1/η) and the log of any positive mesh- or source-amplification prefactor. The comparison retains all correlations in the packets.

## 3. Apply variational positivity to each packet against the full vacuum

The [two-sided vacuum reflection calculation](2026-12-17-wilson-ground-chord-pointwise-band.md) applies directly to H±λ_B A_B with c=1, s=λ_B. The difference A_B is bounded at the fixed regulator. Ground subtraction and the average after reflection in Ω cancel every block-diagonal perturbation entry, giving D_B≥0 and

    ∫_(0,∞) ν_B(dw)/(w+D_B) ≤ D_B/(|B| λ_B²),

where ν_B is the **unchanged** spectral measure of A_B/√|B|. If D_B=0, its positive-frequency response is zero by the same two-sided form. For D_B>0, the sinc bound yields sup_(w≥0) [(w+D_B)h_η(w)]≤C_m(η+D_B): set x=w/η and use x|sinc(x/4m)|^(2m) and x²|sinc(x/4m)|^(2m) bounded. Thus W_B ≤ C_m D_B(η+D_B)/(|B| λ_B²). Insert all four positive packet terms and the locality tail to prove (1).

The bound can use independently enclosed **local energy differences**: an upper enclosure of the center E₀ and lower enclosures of each perturbed ground energy bound D_B above, but extensive additive errors in all three enclosures would reintroduce a total-volume loss. Supplying the local ground-energy *changes* to appropriate precision is a new transparent sufficient input, not already a consequence of typical-field estimates, old thermometry, or the retarded cone.

## 4. Negative controls and precise remaining work

- For independent uniformly gapped cells, the exact B-normalized packet response equals the single-site response for every box, because offsite spectral entries vanish. The positive-coefficient upper bound overcounts that response by at most a factor 14, not by the ambient N. Each chord nevertheless can grow with **|B|** and its smoothing debit D_B is real, so taking L→∞ without further work is insufficient. The fixed-volume global chord's independent-cell failure is not hidden by the plateau; it is replaced by a local energy-precision obligation.
- The plateau yields no control for distant static or slowly varying neutral covariance without the retarded filter and actual cone; there is no bound on separately conditioned exterior means or their signs. It is valid for gapless theories with such a cone, including Maxwell. We have not excluded the logarithmically soft spectral densities, hidden states, coherent flux or rare-event relative normalization costs.
- To give the weighted inverse-fifth budget, the right side must be O(η^(5+ε)) for the actual calibrated Wilson source along the prescribed limit. One sufficient example is a bound D_B≤η and D_B/(|B|λ_B²)=O(η^(4+ε)) for all four positive boxes, with the spatial tail paid independently. Neither condition is claimed. The weak-coupling calibration of the isotropic finite-step transfer and dense state coverage remain distinct. Do not compute global uniform thermodynamic chords in place of these exact local energy changes.

[Reproducible fixture](verify-wilson-local-box-chord-shell-2026-12-17.mjs): 74,022 exact assertions on actual box overlap multiplicities, the tensor plateau, signs and positivity of translated packets for a signed periodic correlation. The operator proof, not the fixture, yields (1).
