# Paper I priority audit: what exact electric-energy records cannot certify

December 21, 2026 UTC · Track B · additive companion, not a change to the frozen manuscript. This audit isolates a precise gap between established reference-energy or link-irrep truncation and the complete low-band preservation claim for the original isotropic Wilson transfer. It also identifies the converse limit: earlier methods that **keep** the full local intertwiner register have no such information loss just from choosing an electric basis.

## 1. Comparison of primary methods

| Prior source and locator | What is actually supplied | Implication for the manuscript |
|---|---|---|
| [Draper–Gupta, §3.2 (47c)–(48), §3.3 (49)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS2) | Anisotropic Euclidean representation-basis seams; the site-singlet section resolves flux braiding, not merely the link tuple. | Credit the nearest original prior measurement geometry and the fact that it can distinguish site singlets. The label-only obstruction below does **not** apply to their actual site-singlet readout. A seam probability and its anisotropic scaling do not on their own supply the required repeated proper-subset defect for the original isotropic transfer. The [correct-slot audit](PAPER-I-ONE-SEAM-BALANCED-2026-12-14.md) remains controlling. |
| [Tensor Networks for Lattice Gauge Theories beyond one dimension, §II.B Eq. (6), §II.C Eqs. (7)–(9), and §II.D Table I](https://arxiv.org/pdf/2407.03058#page=5) | Upper cutoff on individual quadratic Casimirs; the dressed-site construction subsequently spans all admissible gauge singlets and imposes matching of the two half-link labels. Table I counts resulting sites with a dynamical fundamental matter multiplet. | The cutoff decision itself is scalar on each accepted pure-gauge fixed-label fibre. The retained dressed-site state space is not scalar and may encode the desired projectors by recoupling. Do not conflate an upper cut with losing the intertwiner data, and do not equate their matter-coupled local dimensions to the six-carrier common kernel. No transfer approximation for deleting an internal low-colour sector follows from their dimension count. |
| [Houtz–Ingoldby, §2 Eqs. (1)–(2), §3 and §4](https://arxiv.org/html/2509.17890v1#S2), with [finite-cutoff spectral tests, §5 Eq. (42) and Figs. 1–5](https://arxiv.org/html/2509.17890v1#S5) | One spatial interval, axial gauge eliminating independent gauge fields, solved free Dirac H_0, a global high-reference-energy cut, and an improved/nonperturbative finite Hamiltonian spectrum with explicit benchmarks. | Credit the established index and cutoff logic. Their H_0 is not the Wilson electric K and there is no six-link local fibre after axial elimination. The toy transfer obstruction below diagnoses any proposed **inference from reference-energy labels and physical eigenvalues alone**, not a failure of their interaction matrix calculation. |
| [D’Andrea et al., §§III.A, V, App. A and Fig. 7](https://arxiv.org/pdf/2307.11829#page=8) | Compact SU(2) maximal-tree gauge Hamiltonian, with radial evolution plus residual conjugation angular labels, using known electric and magnetic structures to improve truncation. | The [existing mixed-angular audit](PAPER-I-MIXED-ANGULAR-SITE-DENSITY-PRIORITY-2026-12-16.md) credits an exact proper-pair identification for a matching loop. The present result concerns only **link Casimir or total reference-energy data**, not all mixed angular channels. No reason to attribute angular recoupling or general finite-matrix truncation to Paper I. |

## 2. Fixed-label fibre: best possible summary from electric energy alone

Let H_n, D_n, and P be the six-carrier invariant space, dimension and projector onto the common kernel of all proper-subset soft cuts of [§1 of the frozen manuscript](MANUSCRIPT.md). Retain its usual positive carrier/quarter-cutoff sequence K/n→1/4. Set r_n=rank(P)/D_n. The verified simultaneous bounds give

    liminf r_n ≥ 871/1536,       limsup r_n ≤ 53/64.

The rank fractions bounded here are those of an entire **intersection of kernels**, not one projector or a projector onto a particular recoupling tree. Insert H_n into a genuine physical cubic lattice fibre by the three-loop embedding from the manuscript. Every individual link Casimir, and every joint function of them (including the total electric reference energy), restricts to a scalar on that fibre. Thus even all these electric records, not just a coarse energy bin, have exactly the same distribution on the range and kernel of P. Central link scalars are unaffected by the endpoint dual convention.

For 0<r_n<1 the following identities hold exactly within the fibre. For any bounded scalar a, complex allowed, the error spectrum for P−aI has the two values 1−a and −a, with their actual multiplicities. Therefore:

    inf_a ||P−aI|| = 1/2,
    inf_a ||P−aI||²_(normalized HS) = r_n(1−r_n),
    min_(a∈{0,1}) ||P−aI|| = 1.

The first infimum is attained by 1/2, and the second by r_n. Under the quarter-cutoff bounds the normalized Hilbert–Schmidt error has liminf at least sqrt(583)/64 (the smaller of the two endpoint errors comes from 53/64). This concerns *all cuts simultaneously* and supplies a quantitative role for the existing two-sided rank estimate. It is not derived from one crossed-projector commutator, and makes no approximation claim for records with genuine angular information.

Lift to M disjoint copies of the three-loop cubic star, prescribe zero on the remaining connecting links of the ambient lattice, and keep bivalent intertwiners at the other active vertices. Peter–Weyl factorization within this one fixed assignment gives H_n^⊗M, exactly, even though the ambient lattice may be connected. Let the outcome bit at star i say whether the i-th common-kernel test accepts. The stars' outcome projections commute across copies, though constituent cuts at one star need not commute. The test at a star is a single projection P, **not** a sequence of noncommuting ideal measurements. All 2^M outcome patterns have nonzero joint subspaces, identical complete electric-label records, and exactly reproducible unit vectors. For any procedure accessing only that label algebra:

* Worst-case probability of guessing the entire exact pattern is at most 2^(-M), since the same probability distribution over guesses must serve every deterministically realizable pattern. Uniform guessing attains the bound.
* In the maximally mixed fixed-label fibre the pattern with k acceptances has probability r_n^k(1−r_n)^(M−k). The best full-pattern success is exactly max(r_n,1−r_n)^M. For each ε>0, for sufficiently large n on the stated cutoff sequence this is ≤(53/64+ε)^M (take ε small enough for a nontrivial bound). This uses only a reference microstate distribution, never an estimate of the physical Wilson Gibbs law or its thermal entropy.

The scalar and pattern bounds are routine consequences of projection geometry **given** the nontrivial exact simultaneous-kernel bounds; they are not new proofs of those bounds or evidence about the surviving physics.

## 3. Why even the full uncompressed list of eigenvalues does not pay deletion

On one such finite fibre take unit u in ran P and unit v in ker P, and let 0<α<1. The two positive matrices

    T_u = α I + (1−α)|u><u|,    T_v = α I + (1−α)|v><v|

have identical full spectra, identical partition functions at every positive integer period, global norm 1 and identical link label data at every energy. They are related by a unitary entirely inside the same gauge-singlet fibre. Yet the retained transfer P T_u P has top eigenvalue 1, while P T_v P has top eigenvalue α. In the original normalization the leading retained energy therefore differs by log(1/α). Assigning an identical positive trace-class block of operator norm <α on the orthogonal complement gives the same abstract nonimplication on the full physical space. All claims concern positive operators, not pointwise nonnegative Wilson kernels; **these matrices are not Wilson transfers**. Tensoring the witness gives identical extensive spectra between choices of local u or v while the product-corner compression norm can fall to α^k when k chosen factors lie in rejected directions. This version is a deliberately artificial diagnostic, not a new interacting phenomenon.

Consequently even exact spectral convergence statements expressed *only* in eigenvalues, combined with complete Casimir records and perfect gauge invariance, cannot imply preservation after deleting the particular neutral projector. What would bridge them is independently verified control on the **orientation of the exact low subspace relative to the projector**, e.g. the manuscript's nonnegative repeated defect estimate in its exact admissible geometry. The finite Ritz conversion once this orientation is known is prior functional analysis, not an originality claim.

## 4. Disposition and limits

* **Previously established:** local electric representation cutoffs, dressed-site multiplicities, mixed-angle variables, use of free Hamiltonian spectra for truncation, and separated Euclidean representation/site seams.
* **Direct consequence, add only as explanatory diagnostics:** the optimal mean-square and minimax pattern loss and the isospectral positive-operator obstruction. Do not submit these as a foundational new theorem.
* **Nontrivial extension relative to the compared results, worldwide priority unresolved:** the quantitative simultaneous-kernel interval, and the original-period interaction estimate for the actual specified Wilson projector and its justified whole physical low-band and signed-source consequence. Do not claim prior methods fail when they retain recoupling data or compute the full interaction. Nor does the difference in spacetime dimension alone establish novelty.
* **Readiness remains B.** No external referee or outreach. Next substantive priority comparison should be the precise interacting transfer defect or a modular linear functional detecting the unresolved proportional residual, not more repackaging of dimension counts. Nothing here settles Track A's inverse moment.

[Exact arithmetic controls](verify-paper-i-energy-only-fibre-priority-2026-12-21.mjs) check the quarter-range endpoint minimum, finite-pattern weights and isospectral compression identities. They supplement, and do not replace, the frozen representation and transfer proofs.
