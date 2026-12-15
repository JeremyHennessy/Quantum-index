# A volume-uniform positive Wilson band for every fixed compact source footprint

December 15, 2026 UTC · Track A C/D1 · Base d0205b4180118a049e9da2a15197d96c393c71de. Filled compact SU(2) cubic tori, 4|L, L≥8, unchanged original thermal period and Gauss law. Take the established hot electric comparison at each fixed spatial graph first.

**Result.** Fix a nonzero real profile in a fixed finite spatial box. Embed the whole footprint, including its adjacent faces, without aliases in arbitrary sufficiently large tori and allow arbitrary translations. There are constants depending on the fixed profile and box, **not L or its exterior**, such that for δ small and 0<z≤c_f δ² the actual original kinetic and signed marks both satisfy

    c_f z²/δ ≤ ||1_(δ,2δ)(A_z) O_z°||²_πz ≤ C_f z²/δ.

Thus the interacting hot annulus at δ proportional to √z survives arbitrary spatial enlargement for these fixed local profiles. The density comparison now costs only the set of compact edges used by the divided source rather than the entire Gibbs tilt. This is a source-localized spatially uniform result, not a bound for profiles spreading over the torus, physical continuum normalization or fixed-z sub-√z frequencies.

## 1. Actual angular symmetrization on only the source support

Let B be the union of edges of the finite set of faces occurring in D=z^(-1)L_z O_z (independent of z). Work on the original regular Gauss phase space and write momenta in the tail convention. For each e in B and p_e≠0, the circle acts by left multiplication of U_e by exp(θ p_e/|p_e|), leaving all momenta unchanged. The tail generator p_e and the head generator Ad(U_e^(-1))p_e are unchanged by this rotation, so **Gauss law is exact at both endpoints**. The maps commute on distinct edges and are gauge-equivariant. They are the commuting Hamiltonian circle flows of the gauge-invariant |p_e| (sign of θ is immaterial for Haar). They preserve the reduced symplectic volume and kinetic Hamiltonian, hence π0; this uses ordinary [Hamiltonian reduction](https://doi.org/10.1016/0034-4877(74)90021-4), not independence of links or any auxiliary Gaussian fields. Zero p_e is a null set by the proven one-edge small ball; define the rotation there as identity. The actual z>0 flow is never replaced.

Let \(\widetilde\pi_{z,B}\) average the actual π_z over just these B angles. Relative to π0 its density is the average of the tilted density. The potential sum can only change on faces touching B, at most 4|B|, each by at most two. Consequently \(\pi_z/\widetilde\pi_{z,B}\) lies pointwise between exp(−8z|B|) and exp(8z|B|) everywhere on the original phase space. This is a comparison **over an angle orbit**, not between unconditional free and interacting states; it accommodates any correlated exterior means. The symmetrized equilibrium is used only inside an auxiliary free-source pairing, never as the actual interacting spectral law.

## 2. Pair on the local angular orbit, not the full-volume free Gibbs law

Both D and R_0(w)D have a finite exact Fourier expansion along this angle torus. A character has entries ±1 on its face and zero on other edges. Distinct face supports do not alias. The free generator's eigenvalue on each component is the sum λ=2∑ ±|p_e|, since no exterior rotation affects D. With w=x+iη, orthogonality under the angle average therefore gives the exact positive expression
\[
 \Im\langle D,R_0(w)D\rangle_{\widetilde\pi_{z,B}}
  = \sum_\alpha E_{\widetilde\pi_{z,B}}
          |D_\alpha|^2 \frac{\eta}{(\lambda_\alpha-x)^2+\eta^2}.
\]
The coefficient modulus and frequencies are orbit invariant. This is a free test in a local smooth reference, not an independently obtained physical frequency. All face coefficients satisfy the previous polynomial envelopes in actual horizontal momenta.

The twelve-private-return-cycle event from the [uniform penumbra](2026-12-15-wilson-hot-positive-penumbra.md) is volume-uniform in the **actual** z law, including the conditional Gaussian covariance on the bounded chart. Use the face with unequal edge source weights. Such a face exists: constant weights on every face imply the entire compactly supported profile is constant plus checkerboard, hence zero since a box complement contains neighboring sites in both parities. The simple resonance hyperplane meets the chart in a relatively open set where the weighted numerator is nonzero; the signed magnetic part is proportional to λ there, as in the [stationary classification](2026-12-15-wilson-hot-stationary-continuation.md). Choose a smaller bounded neighborhood by continuity. At \(x=3δ/2,\ η=\kappa δ,\ 0<\kappa≤1/4\), a slice in the fourth length gives
\[
 E_{\pi_z}|D_\alpha|^2 1_{\{|\lambda_\alpha-x|≤\eta\}}\ge c_f\eta
\]
with volume-independent constant. More explicitly the coefficient at the collinear phase point contains the kinetic numerator; varying the first three lengths tangentially inside the chart avoids its zero hyperplane, then varying the fourth realizes the simple slab. Because the integrand is orbit invariant the same lower is exact under angular averaging. It yields a uniform positive lower on the auxiliary imaginary pairing independent of fixed κ.

## 3. Transfer the pairing with only local costs

The weighted actual one-edge and face small balls, finite support and the same Laplace/derivative splitting as in the [fixed-graph resolvent annulus](2026-12-15-wilson-hot-resolvent-annulus.md) give ||R_0(w)D||_πz ≤ C_f,K η^(-1/2) and ||V R_0(w)D||_πz ≤ C_f,K η^(-3/2) when |x|≤Kη. There is **no full-volume approximation** in those bounds: only the derivative face and its touching bounded forces enter. The Laplace-integral domain proof is unchanged and finite on each graph. Consequently the actual resolvent ||R_z(w)D|| is at most C_f,K η^(-1/2)(1+z/η²), for either conjugate w, by its exact source equation. Pair that equation with the conjugate resolvent of the same source; the interacting/free test pairing debit is at most C_f,K(z/η²)(1+z/η²). The replacement of π_z by the angular average in the remaining pairing costs at most C_f,K z |B| η^(-1/2) so long as z|B|≤1, using ||D||_πz≤C_f and the orbit density ratio. Every constant is now independent of the torus volume.

At w=iδ the same actual resolvent norm gives an upper on the broad Poisson response. The pointwise ratio of the narrow to broad kernels outside (δ,2δ) is ≤24κ. Choose κ small, then z/δ² small at that fixed κ, and finally δ small. This pays every outside frequency, including exact zero and both endpoints, and puts the strict annulus derivative mass between c_fδ and C_fδ in the genuine π_z dynamics. Dividing by u² on exactly that interval using u² μ_O,z=z² μ_D,z gives the result. The fixed-graph hot Bohr comparison can carry each such strict positive lower, but its rate is still not uniform in L.

## Limits, falsification and next step

This removes genuine uncontrolled exterior volume from the old pairing when the queried profile is confined to a fixed footprint. At no point is \(\widetilde\pi_{z,B}\) assumed to commute with the **interacting** evolution or to be independently sampled outside B. If a source occupies an increasing volume, direct symmetrization still costs exp(O(z|B|)), and the summation of the center-even magnetic terms is unproved. Also the local numerator can shrink for smooth physical packets, so summing translated local lowers by rank or positivity would be incorrect: individually positive diagonal entries do not bound the minimum eigenvalue of an ambient spectral covariance. The all-ones rank-one matrix has this failure even for mean-zero profiles, and short-range constituent fluctuations can coexist with an extensive conserved mode. The result remains compatible with a gapped vacuum at finite temperature, Maxwell, logarithmically improved gapless spectra and hidden soft states. Next: use independent *local orbit blocks* with actual conditional corrections and test whether their Gram matrix is separated at √z, explicitly keeping the center-even remainder and all cross terms. Do not repeat global tilt or infer a physical mass gap.

[Exact fixtures](verify-wilson-hot-local-orbit-annulus-2026-12-15.mjs): 19,008 link incidences, 225 finite local footprints, 1,024 discrete Fourier character checks and 48 quaternion Gauss-transport checks. These are algebra/geometry controls, not a numerical spectral measurement or external review.
