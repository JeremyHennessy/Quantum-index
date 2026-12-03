# Balanced signed Wilson trace compression without unbalanced boundary variances

2026-12-02 UTC. This pays the signed pairing and its centering with the already established separated physical norms, using a joint kinetic cutoff on the entire transverse slice. It is an auxiliary operator reduction, not a positive modified classical field law or a decay bound.

## Balanced geometry and exact recentering

Place two antipodal kinetic midpoint cuts strictly inside the two unmarked arcs so that the complete supported signed sources F and G lie in opposite halves. Work on compatible even pages; if the cuts cannot be placed without intruding into a full source stencil this statement does not cover that test. The prescribed reflected stress-trace packet with positive cut clearance is included. This uses the [true positive kinetic midpoint construction](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md) of the ordinary [Wilson transfer](https://bib-pubdb1.desy.de/record/396349); no change in physical period is made.

Orient both half kernels in the same left/right coordinates, reversing the second one with the adjoint convention. Work with real signed sources, or pair a complex source with the conjugated convention. U is the unmarked symmetric half, N_F and N_G are the actual signed half kernels, and Z=||U||²_HS is precisely the original partition. Reflecting each source half gives its own separated positive norm ||N_i||²_HS/Z. Write μ_i=⟨N_i,U⟩/Z and B_i=N_i−μ_i U. Thus the actual connected result C=⟨B_F,B_G⟩/Z. Each ||B_i||²/Z is bounded by its own separated norm; no equality is assumed between a two-cut conditioned variance on an unbalanced window and a reflected pairing.

Let P1,P2 be any gauge-compatible orthogonal projections at the two cuts. On Hilbert–Schmidt kernels the map P:N↦P1 N P2 is orthogonal. Write D=1−P; then the modified numerator uses precisely PN_i. It is obtained by placing P_i between the exact half factors R* and R of the kinetic step at cut i. The modified denominator is exactly Z'=||PU||²=(1−t)Z, where t=||DU||²/Z. The split time clock is unchanged. No claim of pointwise positivity for the projected transfer is needed. In particular, for t<1 these expressions define normalized signed operator pairings; they need not be probabilities of new classical field histories.

With δ_i=||DB_i||/sqrt(Z), exact orthogonality and centering give

    C' = [ C − ⟨DB_F,DB_G⟩/Z ]/(1−t)
           − [⟨DB_F,DU⟩/Z][⟨DB_G,DU⟩/Z]/(1−t)^2,
    |C'−C| ≤ t |C|/(1−t) + δ_F δ_G/(1−t)^2.

Indeed ⟨PB_i,PU⟩=−⟨DB_i,DU⟩ because each original B_i is orthogonal to U. Thus the deleted side enters the signed comparison as a **product** of the two discarded norms, not a linear norm error times the surviving physical trace. Both the partition correction and the recentering term are included. Separately ||DN||²≤||(1−P1)N||²+||N(1−P2)||² by orthogonality of the two independent side decompositions. No factorization or independence of the interacting cut fields is assumed.

This is complementary to the [two disjoint positive finite-rank gap comparison](2026-12-02-actual-periodic-source-weighted-gap-swaps.md): this one uses balanced geometry and retains the signed pairing directly rather than bounding absolute contrast-weighted TV. Its normalizations are the paid separated norms and discarded source mass, not the unbalanced endpoint variances. It does not pay the absolute TV budgets of that positive comparison.

## An actual full-section joint representation cut and its Gauss rank

At each complete cut with k transverse links choose P_i to keep S=Σ_e n_e(n_e+2)/(β+n_e+1) ≤ Lk using the true local midpoint highest weights. Choose a fixed L sufficiently large. The proved *joint* operator comparison R*1_{S>Lk}R≤exp(Cθk−cθLk)T_+ for one mark layer applies to all k links; the strengthening of the kinetic cost still satisfies T_+≤T pointwise, not as an operator assertion. For U and each centered B_i the same true four-kernel domination gives

    t ≤ C exp(−c'k),
    δ_i² ≤ C exp(−c'k) ||F_i−μ_i||∞².

This is in the original partition and includes all common thermal energies. No uncontrolled shortening of the period occurs. The earlier fixed-support a^(-4−o(1)) envelope for the genuine normalized sources pays the tail; the envelope is used only for discarded high degrees, not to assign a coincident physical variance. With k comparable to a^(-3) on an admitted fixed transverse physical page, the connected signed error and partition relative error are smaller than any prescribed mesh power. Fixed physical offsets and page precede the ordered limits.

The same elementary form preserves genuinely low physical states if present. On the actual invariant slice let R=V T^(1/2). Pointwise domination of nonnegative T_+ by T implies ||T_+||≤||T|| via the absolute-value quadratic form; it need not imply positive-semidefinite domination. For Π_u projecting onto T/||T||≥e^(−u), insert T^(−1/2) restricted to this spectral band, not as a global bounded inverse. Then ||1_{S>Lk} V Π_u||²≤exp(u−c'k). Thus the finite-rank cut does not throw away the true surviving low neutral band (u=a E_phys for fixed E_phys). This does not imply that every retained state has low physical energy.

For clarity the rank can be counted on the Gauss-invariant part, not all link tensors. Choose a spanning tree of the connected spatial slice with v vertices. Every finite Peter–Weyl gauge-invariant function restricts injectively to the slice with all tree links identity: a gauge transformation moves every configuration to that slice, and equality of continuous representatives from a.e. invariance is pointwise. Restricting the tree links contracts their representation matrices only, not degrees of remaining edges. The dropped cost is nonnegative. There are m=k−v+1 links left, and residual simultaneous conjugation can only decrease dimension. Hence

    rank_phys(P_i) ≤ exp(Lk) [Σ_{n≥0}(n+1)² exp(−n(n+2)/(β+n+1))]^m
                   ≤ exp(Lk) [C(1+β)^(3/2)]^m.

For the last bound, n≤β has a quadratic cost of order n²/β, and n>β a linear cost of order n. This counts general gauge singlet loop and intertwiner wavefunctions without projecting individual links onto tiny thermal spin. It improves on independent degree-O(log(1/a)) counting on all links, but k and m still diverge in the physical limit; there is no uniform finite rank or efficient numerical method implied. For background see [Baez's graph spin network basis](https://arxiv.org/abs/gr-qc/9411007); related hard-cutoff fidelity work in [Mihajlovic, §41](https://arxiv.org/abs/2611.11534) uses the Kogut–Susskind vacuum, rather than this signed isotropic Wilson periodic comparison.

## Interpretation and falsification

* Transfer positivity alone cannot bound the unbalanced projection norm; the [explicit positive path semigroup obstruction](2026-12-02-balanced-planar-collar-norm-and-unequal-slab-control.md) still applies there. Balance and the product of discarded contributions are what avoid it here.
* A positive semidefinite projected transfer need not be a nonnegative pointwise kernel. A central positive-coefficient character sum c0+c1 χ1 with c1>c0/2 is negative at the central element −1. Therefore no positive conditional posterior or swap affinity is assigned to a general collective cutoff.
* Keeping the physically light band and the normalized signed response is compatible with the transverse Maxwell comparator and with additional hidden soft singlets; it supplies no physical suppression of either. The comparison neither clips coherent curvature to a flat chart nor treats raw loop perimeter attenuation as physical decay. It pays the selected true high electric tail, not rare normalized source amplification in the surviving sector.
* [Internal fixtures](2026-12-02-verify-balanced-signed-trace-aggregate-kinetic-cut.mjs) check 1,000 signed recentering/partition cases, including near-zero projected partitions, and 16,561 degree-pair enumerations. Independent internal checks verified balanced geometry, loss algebra, the thermal comparison and tree restriction. No external or formal certification.

**Effect on D1.** The signed physical trace can be studied on balanced gauge-projected finite kinetic cuts without an unbalanced variance estimate. The remaining low-electric, neutral magnetic interaction still needs a physical upper or a summable long-distance estimate; neither this comparison nor the preceding absolute seam diagnostic supplies it. No inverse moment, physical threshold, or mass-gap conclusion.
