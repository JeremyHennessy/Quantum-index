# Mathematical research overview

**Scope and status.** Internal editorial synthesis of Quantum Index's Yang–Mills research at commit `f385ae0468d9b847ed671eca22b890567d547004` (2026-12-03 16:54:02 UTC). This is a guide to the original records, not a new theorem, a replacement proof, external peer review, or a priority announcement. The core manuscript is frozen; the actual research notes retain their hypotheses, exact proofs, verification scripts and negative controls. [Live proof obligations](PROOF-OBLIGATION-REGISTER.md) are authoritative for this snapshot.

## 1. Problem and mathematical setup

The Jaffe–Witten problem asks for a nontrivial quantum Yang–Mills theory on R⁴ for every compact simple gauge group, satisfying the stated axioms, with a positive physical mass gap. The program here uses compact SU(2) as a pilot. A successful result must survive the relevant continuum and infinite-volume limits and give a common positive threshold for the vacuum-orthogonal physical spectrum, not merely for one probe or a fixed finite regulator. See the [official specification](https://www.claymath.org/wp-content/uploads/2022/06/yangmills.pdf), [research charter](../RESEARCH_CHARTER.md), [historical review](../RESEARCH_REVIEW_2026-11-17.md) and [claim registry](../claim-registry.json).

For oriented nearest-neighbour links U_e ∈ SU(2), let U_p be the ordered plaquette holonomy, using inverse links in the opposite orientation. The compact Wilson probability on a finite compatible periodic lattice has density proportional to exp(−β_W ∑_p h(U_p)) against product Haar, with h(U_p)=1−Re tr(U_p)/2. Gauge transformations act at the two endpoints of each link; physical observables and states are gauge invariant. The positive Wilson transfer T acts on the gauge-invariant slice Hilbert space. At a fixed finite regulator write A=T/Λ, Λ=||T||, and E_i=−a⁻¹ log λ_i for its positive vacuum-normalized eigenvalues. Zero transfer eigenvalues are treated separately; representation labels, auxiliary stochastic-generator spectra, electric occupation and physical transfer energies are not interchangeable.

The finite-regulator estimates use original isotropic Wilson weights, exact Haar integrations and the specified period and source clearances. The physical mesh a, running coupling β and ordered limits are part of each theorem. In the logarithmic running regime, a lattice width growing like β^η still has physical width aβ^η→0. Finite-box weak-coupling convergence therefore cannot be extrapolated to a fixed physical region or thermodynamic limit without a new uniform estimate.

## 2. Proof-obligation map

| Obligation | Current achievement | Missing inference |
|---|---|---|
| A: compact benchmark | All-face compact weak-coupling analyses; certified nonlinear fixed-cube splitting | Uniform control at fixed physical volume |
| B: multiscale refinement | Arbitrary-depth comparisons for selected perturbations; sparse fixed-output stability | Dense coherent stochastic stability, physical normalization and uniqueness |
| C: neutral dynamics | Partial-color screening, restricted conditional corridor contraction, joint representation and intertwiner exclusions | Control of broad correlated neutral propagation and retained exterior means |
| D1: scalar spectral weight | Exact positive cut and shell tests; finite physical-window enclosure | First missing inverse moment or stronger actual interacting upper |
| D2: physical spectrum | Contact-free probes and low-spectrum preservation under qualified compression | Common positive threshold on a dense vacuum-orthogonal family |
| E: full continuum scope | Assessed existence foundations and restricted regulator investigations | Complete nontrivial four-dimensional theory and all compact simple groups |

## 3. The exact scalar infrared objective

The pinned local scalar stress trace has a fixed physical normalization and a complete stencil, including temporal dependencies. At separated supports, plateau-subtracted two-point functions are represented by the actual scalar squared-mass spectral measure σ. This program has isolated a first missing inverse moment, not proved it:

```
∫_(0,1] s^(−5/2) σ(ds) < ∞.
```

For the qualified synchronized time/spatial dilation tests, the mixed stress-shell response X_R admits a positive scalar spectral integral against s^(−2)σ(ds), after the prescribed ordered limits. The equivalent dyadic condition is ∑_{j≥j0} 2^j X_{2^j}<∞. The known Ward budget pays only the unweighted dyadic sum. Neither the Ward identities nor finitely many exact separated observations force this stronger budget. Even proving this moment finite would allow gapless spectral measures. It is not an exclusion of all support arbitrarily close to zero. See [synchronized stress-shell test](2026-12-02-synchronized-local-stress-shell-test.md) and [genuine translation-generating phase-mixture falsifier](2026-12-03-translation-generating-ward-phase-mixture-falsifier.md).

For the positive bare spatial-cut formulation, F_r is a qualified centered difference of two physically normalized separated source packets. Reflection positivity and the exact Wilson conditional factorization at both complete cuts B give

```
E[F_r θF_r] = ||E[F_r | B]||²_{L²(μ)} ≥ 0.
```

This identity concerns the full cut posterior, not an incomplete coarse boundary observation. Its physical tail, with the required normalization and limit order, remains to be bounded. See [positive bare cut](2026-12-02-positive-spatial-bare-cut-trace-moment.md). For retained data H, total covariance splits into E[Cov(F,G | H)] and Cov(E[F | H],E[G | H]). Controlling the first term in a selected corridor does not bound the second. The [two-sided bridge result](2026-12-03-wilson-bridge-low-energy-innovation.md) pays centered innovations in bounded absolute energy windows via D_r*D_r≤tanh(raH_phys); the actual doubly retained mean is unpaid.

## 4. Physical spectral and thermal comparisons

On a fixed compatible page, a complete signed reflected half-source B defines a positive squared-source measure μ_B(f)=Z⁻¹∑_{i,j}|B_ij|² f(E_i,E_j). The [finite-grid construction](2026-12-03-actual-wilson-positive-grid-full-signed-source.md) controls the full actual Wilson weight and complete signed source at prescribed mesh powers. The [energy-window enclosure](2026-12-03-native-signed-source-finite-grid-energy-window-enclosures.md) compares smooth brackets around bounded energy rectangles without assuming isolated eigenvalues. Sharp bracket mass and its infrared uniformity are unproved. This is not a measurement of small physical low-energy weight or a practical full-volume simulation.

On the original periodic transfer, two complete cuts have a joint probability J(x,y)=A^m(x,y)A^{N−m}(x,y)/Z_N, Z_N=Tr A^N. With common marginal μ, Hellinger affinity H_N to μ⊗μ and mutual information I_N, the [cut-information theorem](2026-12-03-wilson-cut-information-heat-bound.md) gives log Z_N≤−2log H_N≤I_N. Its [balanced cut](2026-12-03-balanced-wilson-cut-renyi.md) refinement minimizes the integer Rényi certificates, not necessarily the Shannon information. A [quadratic posterior staple transport](2026-12-03-wilson-staple-transport-cut-information.md) supplies a sufficient radial/angular cost, not a construction of a coupling attaining the required cost. An unknown or merely bounded information is not a positive common threshold.

Global purity at fixed physical time is not necessary for a gapped extensive theory. Independent gapped two-level systems give Z(P)=(1+e^(−mP))^V. Local source vacuum accuracy may be uniform even when total heat weight diverges. Even a gapped local comparator can have tiny errors on bounded Bohr tests but divergent inverse moments at each fixed period. See [gapped extensive control](2026-12-03-gapped-extensive-local-source-tail.md) and [local gapped Bohr-band control](2026-12-03-local-gapped-bohr-band-uniform-integrability.md). The actual Wilson high-common-energy and near-diagonal source estimates must pay shrinking windows or justify a vacuum-first passage, rather than assume thermal purity. The [latest pinched spectral contrast](2026-12-03-native-pinched-spectral-contrast.md) removes false diagonal reordering and pays grid error on certified windows; the near-diagonal dynamical contribution remains open.

## 5. Non-Abelian dynamics and representation exclusions

The [certified fixed-cube splitting](2026-12-03-open-cube-certified-nonlinear-neutral-splitting.md) evaluates the full order-β⁻¹ vacuum-normalized correction to the first singlet cluster. For λ_cluster/λ_vac=r₄²+β⁻¹c+o(β⁻¹), the outward intervals are:

| Sector | Multiplicity | c, certified enclosing interval |
|---|---:|---|
| Trace | 1 | [0.01776219736626, 0.01776219736628] |
| Diagonal traceless | 2 | [−0.00293587011075, −0.00293587011073] |
| Off-diagonal | 3 | [−0.00339582716580, −0.00339582716577] |

The signs concern transfer ratios (the lattice log-energy correction reverses the sign), not continuum masses. This actual non-Abelian correction includes cubic feedback, quartic and Haar contributions and vacuum subtraction. An [exact hidden neutral channel](2026-12-03-actual-wilson-hidden-cross-neutral-channel.md) is invisible to every individual face-price probe in the qualified glued box; a composite has limiting weight 9/112. These fixed-box results make the danger of incomplete spectral coverage concrete. Established selection rules are prior art; no claim of novelty attaches to the general principle.

Joint low-rank intertwiner exclusions constrain the actual low band and qualifying anchored sources; the [full-transfer triangular exclusion](2026-12-03-full-transfer-triangular-label-exclusion.md) excludes dense fixed-label scalar families, and the [adaptive label entropy](2026-12-03-adaptive-wilson-label-entropy.md) result also constrains adaptively selected low-entropy profiles. The remaining broad joint thermal superpositions are not excluded. Signed magnetic transition cycles cannot simply be replaced by positive weights; magnetic resummation can reverse a cycle's sign. The original physical transfer, not an individual electric or magnetic operator, is the object requiring control. See [joint neutral rank](2026-12-03-actual-wilson-joint-neutral-intertwiner-entropy.md) and [magnetic sign cycle](2026-12-02-actual-cube-thermal-gauss-magnetic-sign-cycle.md).

## 6. Frozen manuscript: finite-domain theorems

The manuscript *Partial-Color Spectral Exclusion and Surviving Neutral Sectors in SU(2) Lattice Gauge Theory* was frozen at commit `13dae728d25451a161bdec03691d2fd58931415f`, blob `e7f43f486474844b83e1dbc1599d4c965edf3e2d`. It has two central results. Read the [complete manuscript](manuscript-partial-color/MANUSCRIPT.md), [unified internal referee](manuscript-partial-color/UNIFIED-REFEREE-2026-12-03.md), [readiness](manuscript-partial-color/READINESS.md), [open issues](manuscript-partial-color/OPEN-ISSUES.md) and [literature comparison](manuscript-partial-color/LITERATURE.md).

Let V_n be the SU(2) highest-weight n carrier and H_n=Inv(V_n^⊗6). For each nonempty proper subset S of the six slots, P_S(K) projects to inclusive diagonal highest weight ≤K, restricted to H_n. Complementary subsets agree on H_n, while overlapping projections need not commute. The classical dimension D_n=((n+1)^3+(n+1))/2 follows by Clebsch–Gordan multiplicities. With q=floor(K/2), the pair and triple ranks R₂ and R₃, and J₂,J₃ defined in the manuscript, the [strengthened bound](manuscript-partial-color/NONCROSSING-UPPER-2026-12-03.md) reads:

```
dim ker_all ≥ max(0,D_n−15R₂+30J₃−10R₃),  n≥3q+2, K<n;
dim ker_all ≤ D_n−(6R₂−9J₂+2J₃+3R₃), 0≤2K<n.
```

At K/n→1/4 this gives 871/1536 ≤ liminf dim(ker_all)/D_n and limsup dim(ker_all)/D_n ≤53/64. This is not an exact limiting fraction or a population of low-energy states. A separately scoped [symmetry-isotype companion](manuscript-partial-color/SYMMETRY-ISOTYPE-SURVIVORS-2026-12-03.md) retains the lower fraction in each fixed spatial permutation isotype; magnetic multiplication does not have to preserve a fixed-label sector.

The operator theorem concerns low proper-subset diagonal color deletion (not the usual high individual-link irrep cutoff) in the actual isotropic compact SU(2) Wilson transfer. It uses specified exposed faces at separated stars, marked midpoint action tails, genuine positive transfer factors, original-period Schatten allocation and signed windows with complete source support. It gives low-band overlap and vacuum-relative eigenvalue comparisons plus qualified original-period signed estimates. Those comparisons preserve light states if present. The SU(r) site and Gaussian auxiliary modules are separate, not all-group continuum theorems.

## 7. Negative results, originality and next test

Mandatory comparators include transverse Maxwell, logarithmically soft gapless measures, hidden states, coherent curvature, raw perimeter attenuation, rare relative amplification, gapped extensive heat traces, phase mixtures and magnetic sign cancellations. A result shared by a suitable gapless comparator does not independently prove mass generation. Failed approaches are retained as evidence, rather than deleted.

The fresh unified internal review passes the scoped finite core mathematical chains. Originality remains unresolved (readiness B). Classical representation dimension formulas, recoupling, noncrossing bases, positive transfer techniques, general spectral compression and exact dual source transcription are known. The relevant candidate difference is the precise combination of low proper-charge deletion, actual whole-low-band preservation, original-period signed-source comparison and simultaneous rank bounds. The [latest priority decision](manuscript-partial-color/PRIORITY-DECISION-2026-12-03-1540UTC.md) classifies them as nontrivial candidate extensions with priority unresolved. This is not external peer review or certified novelty.

The next decisive mathematical test is an actual interacting bound on the complete normalized neutral/exterior source, uniform in the prescribed physical limit. A stronger scalar inverse moment would be meaningful intermediate progress; even that cannot replace a common positive spectrum threshold and the complete continuum/group-scope proof. The next manuscript task is a concentrated theorem-level priority comparison while preserving the frozen core.
