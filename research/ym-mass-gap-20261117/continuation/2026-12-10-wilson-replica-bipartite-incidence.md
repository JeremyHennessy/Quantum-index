# The Wilson replica bound can keep the vertex charges erased by slab wiring

2026-12-10 UTC · Track A, C/D1 · actual finite isotropic SU(2) Wilson law on an even periodic lattice. Entire four-link Wilson replica rows can make the slab quotient strongly connected **without carrying any vertex charge**. There is an exact replacement using two graphs on actual sites. It gives a decay bound for the whole local source pairing in a stated weak-incidence regime, with no smallness assumed for the four-link rows. A true Wilson example is exactly screened by this bound while the previous wired factor approaches one. Exact gauge averaging also proves why the simple near-antipodal criterion is not a typical weak-coupling input.

## 1. Incidence preserves a constraint of the original normalized replica law

Work with the [exact signed opening law](2026-12-10-wilson-wired-replica-bridge.md#1-start-with-the-actual-measure-never-with-an-aligned-partition) for two independent original Wilson replicas, conditioned on unordered link pairs \(H\). The side lengths are even and at least four; no plaquette aliases its links. Assign lattice sites colors \(c=0,1\) by the parity of the sum of their coordinates. For a binary set of links \(r\), define \(d_c r\) to be its endpoint incidence modulo two restricted to sites of color c. Each link has exactly one endpoint of each color; this statement includes the periodic wraps.

A four-link plaquette row has \(d_c r=0\) for both colors. Of the six two-link choices on a plaquette, exactly four have nonzero \(d_c r\); those four each join the **same two diagonal sites** of color c on that plaquette. The other two choices have both selected links incident to one vertex of color c and have zero image. This uses the actual lattice boundary modulo two, not signs of the rotor representation or physical color occupation. On an open-row set \(\omega\) let \(E_c\) be the event that the graph of nonzero \(d_c\) images connects any color-c endpoint of the first source support to any color-c endpoint of the second. These endpoint sets \(S_c,T_c\) are disjoint when the sources have vertex-disjoint supports.

To see necessity, take a contributing Walsh character \(r=f+g\) in the span of open rows. The character of each single source difference is odd on its own link support, so the sum of \(d_cf\) on \(S_c\) is one, and the sum of \(d_cg\) on \(T_c\) is one. In each component of the projected graph the sum of a projected row is zero, hence the same is true of \(d_cr\). If no component meets both endpoint sets, every component meeting \(S_c\) has even \(d_cf\), a contradiction. Therefore the **exact** replica pairing obeys
\[
  2\operatorname{Cov}_\mu(F,G)
    =\mathbb E_{\rm actual}\big[{\bf1}_{E_0\cap E_1}\Delta F\,\Delta G\big].
\]
This identity uses independent full replicas before any conditioning; both exterior-mean and conditional-covariance contributions are retained. It does not claim enough paths for actual transmission: on a square, opening just the other two opposite edges gives both projected connections for a target made of the two remaining opposite edges, but that target is not in the true row span. In particular one must not interpret the two graph events as independent.

On projecting each row by \(d_c\) and replacing the signs by positive signs, the exact rank-update comparison in the [wired bridge](2026-12-10-wilson-wired-replica-bridge.md#2-wiring-and-normalized-domination) gives stochastic domination for \(E_c\). Its positive projected law is the Ising random-cluster law on the color-c diagonal graph, with combined coupling
\[
  K^{(c)}_{xy}=\sum_{i:d_c r_i=e_x+e_y}|J_i|.
\]
Zero-image rows are harmless independent factors in this positive comparison, **whatever their strengths and signs in the original model**. Parallel rows combine by multiplying their spin Boltzmann factors; summing spin configurations or using the uniform signs on open components gives the Ising connection identity. Thus a bound for the actual *intersection* is the minimum of the two single graph estimates, not their product. Write \(t_{xy}=\tanh K^{(c)}_{xy}\), \(\Phi_c=\sum_{x\in S_c,y\in T_c}\sum_{\gamma:x\to y\,\rm simple}\prod_{e\in\gamma}t_e\), and \(m=\min(1,\Phi_0,\Phi_1)\). Then
\[
 \left|\operatorname{Cov}_\mu(F,G)\right|
   \le \frac12\mathbb E_H
     \sqrt{m(H)}\sqrt{\mathbb E_{\rm actual}[(\Delta F\,\Delta G)^2\mid H]} . \tag{1}
\]
For the Ising path inequality, expand the normalized spin sums: the denominator is the sum of \(t_A\) over even edge sets and the numerator is over sets with odd vertices exactly \(\{x,y\}\). Select a simple x-to-y path in each numerator set and remove it. The residual is even, and its nonnegative weight is bounded by the full denominator for each chosen path. This proves the stated bound, without dropping signs in the original sampling measure or changing the physical factors of the sources. The graphical representation of duplicated systems is established (e.g. [Chayes–Machta–Redner](https://arxiv.org/abs/cond-mat/9806312)); the step used here is the literal Wilson site-incidence map, not a claim of novelty for that representation or the Ising path inequality.

## 2. Explicit weak-incidence regime, with full-strength flux rows

Each color-c diagonal hop moves at most two lattice bonds. Put \(L_c=\lceil \operatorname{dist}_1(S_c,T_c)/2\rceil\). If \(r_c=\max_x\sum_y t_{xy}<1\), summing all walks instead of just simple paths gives \(\Phi_c\le |S_c|r_c^{L_c}/(1-r_c)\): total \(t\)-weight of length k walks from any site is at most \(r_c^k\). This estimate also works without geometric decay assumptions on any four-row strengths.

For example, write \(A_e=(U_e+V_e)/2,\ B_e=(U_e-V_e)/2\) in unit quaternion coordinates. If all \(\|A_e\|\le\delta\), every two-row coefficient is at most \(2\beta\delta^2\), by its two A factors. The same conclusion holds if all \(\|B_e\|\le\delta\), by the two B factors. In four dimensions a site lies in 24 plaquettes, and each contributes at most four projected two-rows, so \(r_c\le192\beta\delta^2\). In particular \(\delta\le(384\beta)^{-1/2}\) gives \(r_c\le1/2\); the \(\|A\|\) case still permits strengths of order \(2\beta\) on all four-rows. Without pair restrictions, \(r_c\le192\beta\) gives an unconditional estimate for the actual local-source covariance at sufficiently small fixed lattice \(\beta\), not in logarithmic weak-coupling refinement. For a general geometry (1) is exact as an inequality even when these convenient sufficient conditions fail. It is a source-weighted statement, with no comparison to a separately normalized aligned ensemble.

## 3. Full compact example: saturated slabs, zero conditional pairing

Take \(V_e=-I\) on every link, a legitimate pure center gauge on the even torus via \((-1)^{\sum_j x_j}I\). Take \(U_e=I\) except on two separated marked links, where \(U_e=q_\epsilon=\operatorname{diag}(e^{i\epsilon},e^{-i\epsilon})\); no face meets both defects. The two marked plaquettes can be chosen transverse to the direction of slab separation, with vertex-disjoint supports. On an ordinary link the half-sum is zero. Consequently no two-row coefficient is nonzero anywhere, and every plaquette contributes just its boundary row, with coefficient \(2\beta\) or \(\beta(1+\cos\epsilon)\). The endpoints of its boundary cancel exactly under both \(d_c\), for any opening and any surrounding rows. In contrast, projecting links by their basepoint slabs sends each \(\mu\nu\)-crossing boundary to a nonzero seam row (three basepoints on one side, one on the other), so the positive whole-section arc bound tends to one as in the [saturation calculation](2026-12-10-wilson-wired-section-saturation.md). This is a **different** case from the earlier two-active-link example, where unaligned conditional propagation really occurs.

For a marked plaquette with three ordinary links, the actual replica difference of \(F=\beta W_p\) is \(\beta(\cos\epsilon-1)\) times the product of the three ordinary swap signs (the orientation does not affect the real part). It is nonzero; choosing \(\epsilon=d/\sqrt\beta\) gives its amplitude tending to \(-d^2/2\). Each such character carries odd bipartite incidence, whereas every action row is an actual cycle. The paired conditional covariance contribution is therefore **exactly zero on those pairs**, despite the large slab transmission certificate and nonzero local probes. At each finite regulator the strict difference between the bounds persists on open neighborhoods: all coefficients are continuous in ordered representatives in the finite box, and the positive graph connection formula and its weights are continuous. This pointwise counterexample is not an estimate for the physical scalar covariance of the full ensemble.

## 4. Exact original-law cost of uniformly near-antipodal (or aligned) pairs

Let \(Q\ge0\) be integrable and invariant under independent full vertex gauge transformations of each replica; e.g. \(Q=(\Delta F\,\Delta G)^2\) for the literal gauge-invariant marks, with their multipliers intact. For any fixed forest \(M\) of lattice links, jointly gauge-randomize the first replica by independent Haar \(g_x\) at every vertex. The original Wilson law and Q are invariant. Conditional on the complete initial \(U,V\), the transformed \(g_xU_{xy}g_y^{-1}\) on the forest edges are iid Haar: root each component, condition on its root gauge, and solve successively for child gauges. At each step left/right multiplication and inversion preserve Haar; equivalently the map from gauges to root gauges plus edge coordinates has product Haar Jacobian one. A fixed forest may be a spanning tree.

For a Haar SU(2) element \(u\), the set \(\|(u+v)/2\|\le\delta\) is a spherical \(S^3\) cap around \(-v\) of angle \(\theta=2\arcsin\delta\); the same cap measure applies to the aligned half-difference about \(v\). Its Haar mass is
\[
 c_\delta=(\theta-\sin\theta\cos\theta)/\pi
       \le (2\pi^2/3)\delta^3
\]
from the radial sine-squared density, \(\sin r\le r\), and \(\theta\le\pi\delta\). Consequently, without any large-volume approximation,
\[
 \mathbb E_{\mu\otimes\mu}\!\left[Q\,{\bf1}_{\{\|A_e\|\le\delta\ \forall e\in M\}}\right]
       =c_\delta^{|M|}\mathbb E_{\mu\otimes\mu}Q
\]
and likewise for \(B_e\). In the unfixed original law the uniform input condition of §2 is thus exponentially unlikely in the forest size for \(\delta=O(\beta^{-1/2})\), **also in the normalized quadratic source weight**. This does not bound all low-incidence events or prove propagation. The forest statement does not apply after an adaptive joint gauge transformation, nor to a Q depending on individual gauge representatives.

## 5. Decision and remaining obligation

There is a quantitative way to keep an exact local constraint that whole-section wiring erased, and a controlled example where it changes the conclusion. But the pointwise weak-incidence estimate plus a rare aligned/antipodal chart cannot settle the actual physical source-weighted path sum. Large four-rows can still affect the original degrees of freedom and the surviving signed coefficients; we only excluded their direct vertex charge from this comparison. Two-color connectivity is necessary, not sufficient, and does not replace a bound for the complete retained parity, spatially normalized stress, or its physical low-frequency projection. Maxwell/log-soft models, hidden states, coherent neutral return, rare weight and perimeter attenuation remain valid controls; the construction itself cannot distinguish a truly gapped continuum. No inverse-5/2 moment, original manuscript originality, or common physical gap is established.

[Reproducible verification](verify-wilson-replica-bipartite-incidence.mjs) checks 6,256 periodic faces, 75,072 projected two-rows, 131,072 span/connectivity implications, 70 direct Ising sums versus even-edge expansion and path bound, 256 marked Cartan sign configurations, 1,296 noncommuting forest coordinate cases, and 100 cap bounds. The proof is the finite incidence, affine projection and Haar arguments above; these fixtures are internal checks, not a separate mathematical referee or a full Wilson simulation.
