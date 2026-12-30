# December 30 literature-to-research audit: exact Pfaffian presentation and source-restricted hyperboundedness

Owner-requested research direction, December 30, 2026. Pinned research head `cf44b423e8c92498161669b81936c7b6eabf92a9`, genuine most recent worker receipt `9e356e59f874fc41dc09ce81c7a5cd56cd7c2f26` (14:26:16 UTC finish), register `0cdba5e03e79a247d8697bd06624e2d8e8c1390d`. This is an additive owner review and mathematical investigation, not an execution receipt, external referee verdict, priority certificate or a full Yang–Mills proof. Both manuscripts remain readiness B.

## 1. Precise claims assessed and literature scope

The frozen Paper I Theorem 1 concerns the simultaneous survivor dimension of actual noncommuting proper-subset spin projectors in six SU(2) carriers. Its 871/1536 to 53/64 limiting interval is not an exact fraction. Theorem 2 uses original isotropic compact Wilson transfer, a proper-subset low-channel projector at separated marked sites, a positive midpoint, and an original-period blank factor. Preserve the distinction between low **partial** color, upper link-electric cutoffs, and physical energies. Paper II B.2 concerns 11 selected two-carrier cuts, unequal labels (n,n,n+2δ,n,n,n+2ε), q=floor(n/8), 0≤δ,ε≤q and individual powers at the literal quarter. It claims hereditary matching-complex exactness, not just an Euler characteristic, and gives the two-parameter limiting survivor fraction. Historical all-455 twelve-cut equal-carrier evidence for n≥9 has been recovered, but full standalone dependency audit is pending; the disjoint thirteen-cut global compatibility step is conditionally closed, adjacent remains open. See [frozen manuscript](MANUSCRIPT.md), [B.2](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md), [reconciliation](../recovery/2026-12-30/0245/PAPER-II-TWELVE-CUT-HISTORICAL-FRONTIER-RECONCILIATION.md), [disjoint case](../recovery/2026-12-30/1330/PAPER-II-DISJOINT-THIRTEEN-CUT-GLOBAL-REFLECTED-POWER-VANISHING.md), [adjacent obstruction](../recovery/2026-12-30/1415/PAPER-II-ADJACENT-FULL-LEADING-COVARIANT-DIMENSION-OBSTRUCTION.md).

Searches covered separately powered Plücker coordinates, determinantal and binomial-edge ideals, Koszul/Tor syzygies, multigraded regularity, SU(2) projector and VBS/AKLT literature, strong/weak coupling lattice gauge theory, intrinsic hypercontractivity, conditional entropy/LSI and Hardy rearrangement. Primary source sections below were inspected where available. This is not exhaustive, and search absence does not establish priority. Earlier review of the Cox ring, ordinary/symbolic powers, binary inverse systems, graph splines, classical straightening and distributive arrangements remains in [LITERATURE](LITERATURE.md). Exact source/theorem for the older degree-719 to 19 construction was not recovered in this pass; recover its dated proof and precise statement before an originality comparison. Do not conflate it with the eight/twelve/thirteen-cut theorem.

## 2. Closest algebra literature and precise scope

1. **Conca–De Negri–Gorla**, [Cartwright–Sturmfels ideals associated to graphs and linear spaces](https://arxiv.org/pdf/1705.00575), Theorem 2.1, p. 10: for unpowered binomial edge ideal of an arbitrary graph the multigraded generic initial ideal is radical with path generators; the original ideal is CS. This is very close to our bracket setup, but the individual-powered ideal in the spinor ring is NOT CS when all its exponents m_e>1: with common power m, a nonzero degree-two bracket cannot belong to the ideal generated in total degree 2m, while its m-th power does. More generally choose any edge if every m_e>1. Thus the ideal is not radical and cannot be CS. This obstruction is elementary and not a novelty claim. A radical/unpowered initial degeneration loses actual powered strand data. Their [2026 generalization](https://arxiv.org/abs/2512.22012) concerns unpowered 2-minors from higher row counts, not this problem (abstract and search summary scope).
2. **Józefiak–Pragacz–Weyman**, [Resolutions of determinantal varieties and tensor complexes associated with symmetric and antisymmetric matrices](https://www.numdam.org/item/AST_1981__87-88__109_0.pdf), Theorem 3.14, Corollary 3.16, pp. 136–137: resolves the Plücker coordinate ring of Gr(2,n) using skew-rank Pfaffian geometry. **Galetto's** [HighestWeights example for Gr(2,6)](https://macaulay2.com/doc/Macaulay2-1.25.11/share/doc/Macaulay2/HighestWeights/html/___Example_sp1.html) gives ranks 1,15,35,42,35,15,1, and first free modules in shifts 2 and 3; the F2 generator representation has SL6 weight (1,0,0,0,1). This is a substantial established tool, not our construction. The actual cap-tensored maps below are a direct classical homological reformulation that deserves a test, not a theorem of all-grade vanishing.
3. **Maclagan–Smith**, [Multigraded Castelnuovo–Mumford regularity](https://arxiv.org/abs/math/0305214), and **Bruce–Cranton Heller–Sayrafi**, [Bounds on Multigraded Regularity](https://arxiv.org/pdf/2208.11115), §1.1, Theorem 4.5: multigraded local-cohomology and asymptotic regularity tools. Powers I^k of a fixed ideal are not (f_1^k,...,f_r^k); global regularity or eventual saturation alone does not locate the specific moving grade n versus m≈7n/8. Use only to seek an effective earlier disjoint local-lift threshold after identifying the precise local module and support; no implication claimed.
4. **AKLT/VBS**, [Entanglement in Valence-Bond-Solid States](https://arxiv.org/pdf/0908.2345), §2, bond projectors, Eq. (17): bond total-spin projection and singlet-polynomial construction are classical; the VBS state avoids high-spin channels whereas our exclusion is of low pair-spin channels. Here the low-spin subspace is a sum of bracket-power ranges and the survivor is its perpendicular complement. Standard VBS intersection/product reasoning is not a computation of this sum's rank or the actual Wilson transfer. Credit prior work; local projector Hamiltonians and frustration freedom are not novel.

## 3. New research interface: fixed Pfaffian maps for the actual first homology

Let R=C[z_ij: 0≤i<j≤5], multigraded by deg z_ij=e_i+e_j (ordinary degree 1). Let Z be the 6×6 skew matrix and J the 15 four-index Plücker/Pfaffian quadrics. A=R/J is the SL2 invariant ring of six spinors by classical invariant theory. For a selected graph G put L=(z_e^{m_e}: e∈G). The first new practical point is to use a fixed free resolution of A over R, not a moving family of separate detector polynomials.

The z_e^{m_e} form a regular sequence **in R**, being powers of distinct polynomial variables. Resolve R/L by its Koszul complex, then tensor A. At the actual carrier degree D the chain entries are A_{D−Σ_e m_e deg z_e}. When adjacent cut powers sum above the common carrier degree, only matching chain entries survive. Multiplication by the actual products of primitive brackets identifies these terms with the actual U_M, using literal divisibility in the spinor polynomial ring, and takes the signed Koszul arrows to the actual matching arrows. Consequently

    H_i(actual matching complex)_D = Tor_i^R(A,R/L)_D,
    dim physical survivor = dim (R/(J+L))_D.

No commutativity of projectors, saturation or ordinary powers of the graph ideal is involved. The dimension equality holds for each chosen graph and actual admissible multidegree, including unequal raises. If higher actual homology vanishes in an admitted family, the Euler rank differs by H1; outside that scope it need not, as the small fixtures show.

**Explicit first two resolution matrices.** For i<j put Q_ij=(-1)^(i+j) Pf(Z with rows/columns i,j deleted) using indices 0..5, Q_ji=-Q_ij, Q_ii=0. The skew Pfaffian adjugate identity ZQ=Pf(Z) Id gives the 15 quadrics and the 30 off-diagonal relations plus 5 independent diagonal differences. Let u_ij=-u_ji be the basis of F1 corresponding to Q_ij. Then

    d1 u_ij = Q_ij,
    d2 v_ij = sum_k Z_ik u_kj, i != j,
    d2 v_i = sum_k Z_ik u_ki − sum_k Z_0k u_k0, i=1..5.

The columns are homogeneous of multidegrees 1+e_i−e_j and vector 1=(1,1,1,1,1,1), respectively. F1 shifts are 1−e_i−e_j. The 30 off-diagonal columns have distinct weights and are individually nonzero. For a diagonal linear combination of the six formal rows with coefficients λ_i, the coefficient of the term z_ij u_ij is ±(λ_i+λ_j). Every pair sum zero implies all λ_i zero over characteristic zero. Thus the five differences are independent too. By the cited minimal resolution F2 has exactly 35 degree-three generators and no additional generators in other degrees. These independent 35 linear syzygies therefore generate the entire kernel of d1 over R, not just a chosen subspace. The Pfaffian relation, signs and 35 independent columns have been checked by exact symbolic/rational replay below. This is a classical resolution in concrete coordinates, not a new general syzygy theorem.

Tensor with R/L and take D. Each coefficient space has a monomial basis with precisely the selected caps exponent<m_e. No changing degree in the differential formulas! Write C0', C1', C2' for these finite coefficient spaces; d1',d2' are the two capped fixed maps. The exact target is

    dim H1 = dim C1' − rank(d1') − rank(d2'),
    dim survivor = dim C0' − rank(d1').

Only these two matrices are needed for H1, so no need to construct F3–F6 first. Compute on the actual weight D, not a total-degree or Laurent chart quotient. This is an independent route for the adjacent13 problem, the disjoint threshold verification, and 14/15 finite checks. The cap monomial counts are elementary: if 2 selected incident powers exceed D_i, a monomial can be divisible by both powers only for disjoint edges. This remains true at all nonnegative shifted degrees D−shift. Matching inclusion–exclusion computes the dimensions of C0', C1', C2' exactly; it does **not** compute their map ranks. The monomial spaces can be much larger than the invariant space; exploit sparse weights, repeated shifted residual patterns, and bounded banded shifts. Do not assume faster than the existing proof. The desired next result is a quotient-compatible analytic rank argument, or a new actual obstruction. Compare actual finite n=8 onset and n=9..15 known ranks before investing in large q. The same Tor identity works with a polynomial presentation of the known Cox ring and powered boundary generators, but the requisite first syzygies for that 40-generator presentation are a separate task.

### Exact fixture (internal, not an all-grade claim)

[Python, no dependencies beyond the standard library](verify-capped-plucker-pfaffian-2026-12-30.py). The script enumerates multigraded multigraph monomials and computes exact rational ranks of genuine projected Plücker relation rows and independently expanded spinor brackets in an affine chart (homogeneity makes the chart injective on each fixed multidegree). All 24 small graph/power cases agree, including both thirteen-cut types and 14/15. It verifies all 36 Pfaffian adjugate equations, the 35 independent syzygies, and directly compares capped first homology to the original invariant matching complex for 13 test cases: 12 zero cases at n=1,2 and the **nonzero** adjacent13 case at n=3, m=3, H1=1. The latter detects a genuine homology class in that small, different cutoff regime. None of these n<8 cases is the principal literal-quarter moving-grade theorem. Some small Euler errors are negative due to higher homology; no Euler-only inference. The source was rerun with all tests in one process, exit 0.

SHA256 source: 07da6f6ccd37d64c9a441789ede5d405eb81cd87671cb0efff94149a31e7042a
SHA256 stdout: e57ac7b8905f4118235b98160f0e6c679dbf47346d649a3e53c79fb2fc683315

Exact stdout (columns n, m, graph, ambient, actual survivor, Euler, difference; Tor1 rows as labeled):
```
1 1 11 5 0 1 -1
1 1 12 5 0 3 -3
1 1 13-adj 5 0 3 -3
1 1 13-disj 5 0 3 -3
1 1 14 5 0 4 -4
1 1 15 5 0 5 -5
2 2 11 15 0 0 0
2 2 12 15 1 1 0
2 2 13-adj 15 0 0 0
2 2 13-disj 15 0 0 0
2 2 14 15 0 0 0
2 2 15 15 0 0 0
3 2 11 34 0 3 -3
3 2 12 34 0 18 -18
3 2 13-adj 34 0 18 -18
3 2 13-disj 34 0 19 -19
3 2 14 34 0 26 -26
3 2 15 34 0 34 -34
3 3 11 34 9 8 1
3 3 12 34 8 8 0
3 3 13-adj 34 7 6 1
3 3 13-disj 34 7 6 1
3 3 14 34 6 5 1
3 3 15 34 5 4 1
PASS 51 exact rational presentation and capped-monomial assertions
Tor1 1 11 0
Tor1 1 12 0
Tor1 1 13-adj 0
Tor1 1 13-disj 0
Tor1 1 14 0
Tor1 1 15 0
Tor1 2 11 0
Tor1 2 12 0
Tor1 2 13-adj 0
Tor1 2 13-disj 0
Tor1 2 14 0
Tor1 2 15 0
Tor1 3 13-adj 1
PASS 102 total exact rational and Pfaffian/Tor assertions
```

## 4. Physical estimates: use the closest established entropy theory, carefully restrict scope

- **Davies–Simon (1984)**, [Ultracontractivity and the heat kernel for Schrödinger operators and Dirichlet Laplacians](https://math.caltech.edu/SimonPapers/173.pdf), early definitions and ground-state transform. Hypercontractivity, higher-moment smoothing and ground-state Markov semigroups are established; the exact original positive-delay Wilson source is where the missing estimate lives.
- **Gross (2025)**, [Invariance of intrinsic hypercontractivity under perturbation of Schrödinger operators](https://doi.org/10.1515/ans-2023-0190), Theorems 2.2 and 2.12. Reference LSI plus exponential moments of positive and negative potential yields ground-state LSI with constants depending on those moment norms; defective LSI is separated from a Poincaré inequality. The product of potential moment norms M may be extensive in volume/cutoff; finiteness for every finite product space is not regulator-uniform control. This concerns a Schrödinger/Dirichlet generator, not a proof of the prescribed Wilson transfer continuum. Test source-local or conditional version.
- **Otto–Reznikoff (2007)**, [A new criterion for the logarithmic Sobolev inequality and two applications](https://webdoc.sub.gwdg.de/ebook/serien/e/sfb611/274.pdf), Theorem 1: conditional one-coordinate LSI constants and upper cross-Hessian bounds form a positive comparison matrix. **Grunewald–Otto–Villani–Westdickenberg (2009)**, [A two-scale approach to logarithmic Sobolev inequalities](https://doi.org/10.1214/07-AIHP200), Theorem 3: uniform conditional and coarse marginal LSI plus bounded cross-Hessian yields global LSI. These apply to their Euclidean setups, not automatically to the actual compact Wilson ground law. Their hypotheses pinpoint the unresolved exterior coupling/marginal entropy. Conditional product resampling alone does not pay them.
- **Shen–Zhu–Zhu**, [A stochastic analysis approach to lattice Yang–Mills at strong coupling](https://arxiv.org/pdf/2204.12737), Assumption 1.1, Theorems 1.2 and 1.4: strong-coupling small |β| curvature regime gives unique infinite-volume invariant measure and LSI; physical correlations are controlled there. Its Langevin sampling time and full Euclidean gauge measure are distinct from the ground-transformed physical transfer time. No application at large β prescribed continuum path without new estimates.
- **Piazza–Shen (2026)**, [Log-Sobolev inequality for 2D SU(N) lattice gauge theory at all couplings](https://arxiv.org/abs/2610.35286), public abstract only; fixed β,N, volume-uniform, two-scale disintegration in dimension 2; full text could not be retrieved. Assess if accessible, especially how gauge fixing creates independent variables in 2D and why this does not carry to 4D. Not an all-coupling four-dimensional result.
- **Bhattacharjee et al.**, [The Yang–Mills Mass Gap from One Bound at One Scale](https://www.preprints.org/manuscript/202611.1282/v1), public preprint November 2026, abstract and §1: conditional physical-scale partition-function/slab criterion and strong-coupling results; its weak-coupling bound explicitly remains open. Treat as a related conditional route, not established external validation; compare exact normalized rest/covariance and continuum hypotheses before importing. No proof claim based on search alone.
- **Elworthy–Li (1994)**, [Formulae for the Derivatives of Heat Semigroups](https://doi.org/10.1006/jfan.1994.1124) (publisher abstract), established stochastic derivative/log-kernel gradient formulas; [latest adaptive endpoint Fisher report](../recovery/2026-12-30/1415/ACTUAL-ADAPTIVE-ENDPOINT-FISHER-WEIGHTED-GRADIENT.md) must credit this general tool family. Its actual adaptive weighted cancellation and normalized, rank-free magnetic/exterior geometry require a separate theorem-level comparison. The rearrangement/Hardy integration in [critical Orlicz transfer](../recovery/2026-12-30/1415/ORIGINAL-BANDPASS-CRITICAL-ORLICZ-HARDY-TRANSFER.md) is also classical analysis; no claim of inventing Hardy or hypercontractivity.

### Concrete source-restricted physical entropy criterion

The recent Orlicz result permits any uniform p>2 for v_(t,S) once the actual earlier-delay L² bound is paid. Here is an actionable sufficient condition from the classical Gross variable-exponent calculation. Write P_t=e^(−t L_phys) for the actual original positive ground-transformed diffusion at the admitted physical scale, Dirichlet form E in that clock. Write v_t=P_(t−t0) v_t0 for the finite integrated source over the same slab S. For a smooth positive norm trajectory p(t)≥2, w=|v_t|^(p/2), N=E_μ w², the chain rule yields (use regularization for signed v and zeros):

    d/dt log ||v_t||_p =
      p'/p² Ent_μ(w²)/N − 4(p−1)/p² E(w)/N.

If the actual source trajectory (only these w, not all functions) obeys defective LSI Ent_μ(w²) ≤ C E(w)+D N with C>0 and D finite uniform in regulator/volume in physical units over [t0,t1] and p∈[2,2+ε], choose p'≤4(p−1)/C, p(t0)=2. Then

    ||v_t||_p ≤ exp[D(1/2−1/p)] ||v_t0||_2.

One positive physical time interval supplies some p>2, giving the existing bandpass criterion. No global LSI, Poincaré inequality, uniform physical mass gap, thermal common-energy result or limiting-atom control is implied. The source-specific defective entropy bound and initial actual L² remain unpaid. This derivation is the classical hyperboundedness implication specialized to our exact source target; it is NOT a new abstract theorem.

For the actual retained exterior sigma-field H use exact entropy disintegration with g=w²:

    Ent_μ(g)= E_μ[Ent(g|H)] + Ent_(μ_H)(E[g|H]).

Do not bound the second term by conditional resampling. Seek an estimate of the particular exterior marginal term ≤ C_ext E(w)+D_ext N plus a microscopic bound from true conditional log form and the actual rank-free adaptive endpoint Fisher. Constants must be controlled in physical units with original complete signed electric and magnetic source, neutral interacting covariance, source calibration, and rare/typical split. This targets a finite positive physical delay, rather than optimizing an already sufficient Orlicz exponent. Check asymptotics of Gross' moment constants and source-specific two-scale conditional estimates; accept a precise actual Wilson falsifier. Continue the ordered E_rest/no-zero-atom/long-time inverse-fifth and dense-family/continuum obligations independently. Classical hyperboundedness is insufficient when the earlier L² physically normalized rest covariance diverges, and global LSI of a finite measure is not enough.

## 5. Disposition and next priorities

No reviewed source explicitly supplies the stated moving-degree, graph-specific hereditary eleven-cut rank nor the unresolved adjacent13 rank; that limited search result is **not** a worldwide originality verdict. The most promising standalone contribution remains the precisely scoped all-graph/powered-degree rank result, with classical infrastructure explicitly attributed. Preserve Paper I's actual compact Wilson finite-regulator result as a distinct candidate, not general uncertainty/transfer novelty. The new fixed Pfaffian map is a classical shortcut brought into our workflow; the potentially novel part would be a genuinely new uniform capped-rank theorem or meaningful obstruction. The thirteen-cut problem is still open in its adjacent case and earlier disjoint local threshold is not yet explicit. Recover the exact degree-19 theorem separately before assigning novelty. No frozen manuscript edit, publication, outreach or readiness promotion. Track A remains primary; Track B's parallel finite proof target is advanced only on actual evidence. No fake worker receipt, no second scheduler.
