# The normalized Wilson replica bridge is bounded by a wired rank comparison

December 10 UTC · Track A C/D1 · original isotropic compact SU(2) Wilson law, two independent replicas, arbitrary finite nonaliasing periodic box. The true binary constraint rank improves the old independent-opening bound even when the graph has frustration and many cycles. A spatial slab map gives an explicit **two-arc, normalized** bound on the complete connected pairing of local real source functions; it retains both exterior correlations, rather than conditioning on an ordered outside and keeping only one component. A source-normalized physical estimate still requires a bound on the actual random wired cut strengths.

## 1. Start with the actual measure, never with an aligned partition

Use exactly the [Wilson unordered-pair and parity expansion](2026-12-09-wilson-replica-parity-bridge.md), not a new switch on blocked variables. For \(U,V\) independent complete Wilson replicas let \(\mathcal H\) be all unordered link pairs. With representatives \(A_e=(u_e+v_e)/2,\ B_e=(u_e-v_e)/2\), the paired action on swap orientations \(\sigma\) is constant plus \(\sum_i J_i\chi_{r_i}(\sigma)\), where i runs through individual face terms, each \(r_i\) is a binary vector supported on two or four links of that face, and
\[
   J_{p,S}=2\beta\,\Re\prod_{e\in\partial p}^{\rm ordered}
       (B_e^{\rm or}{\bf1}_{e\in S}+A_e^{\rm or}{\bf1}_{e\notin S}).
\]
Retain the exact order and adjoints. Conditional on \(\mathcal H\), introduce opening weights \(v_i=e^{2|J_i|}-1\) and signs \(b_i\) corresponding to \(\operatorname{sgn}J_i=(-1)^{b_i}\). Terms with v_i=0 can be removed. The auxiliary law has exact normalized weight
\[
  P_{\rm s}(\omega)\ \propto\ \prod_{i\in\omega}v_i\,
               2^{d-\operatorname{rank}(r_\omega)}
               {\bf1}\{r_i\cdot x=b_i\ (i\in\omega)\ \text{consistent}\};
\]
the swap assignment \(x\) conditional on the graph is uniform over the solutions. This is the known parity version of the cluster representation, not a claim of an original graphical transform; see [Chayes–Machta](https://www.math.ucla.edu/~lchayes/lchayes_website_folder/old_publications_folder/graph_rep_1.pdf) and [Sokal, Eq. (1.3)](https://arxiv.org/pdf/math/0503607#page=1) for the graph/matroid partition framework. The signed law is the all-positive rank-weighted law on the same rows conditioned on consistency. Direct use of [FKG](https://math.bme.hu/~balint/oktatas/perkolacio/percolation_papers/fortuin_kasteleyn_ginibre.pdf#page=2) then dominates increasing events: rank submodularity gives log-supermodularity of \(2^{-\operatorname{rank}}\), and consistency is decreasing. This comparison uses no lower bound on the probability of consistency.

## 2. Wiring and normalized domination

More generally choose any linear map \(\pi\) of the binary row space, possibly depending measurably on the unordered pairs. Define \(P_\pi^+\) on the same opening indices by **all-positive** signs and rows \(\pi r_i\), with the same v_i. At any fixed feasible set off row i, the exact conditional opening probability of that row is
\[
  0\ \text{if inconsistent},\qquad
  \frac{v_i}{v_i+2}=\tanh|J_i|\ \text{if it increases rank},\qquad
  \frac{v_i}{v_i+1}=1-e^{-2|J_i|}\ \text{if redundant and consistent}.
\]
The factor two is the exact loss of allowed orientations, not a low-temperature approximation. When \(B\subseteq C\) are other open indices, every row redundant against \(B\) in the original space is redundant against \(C\) after projection. An independent original row has only the middle probability, bounded by either projected opening probability; an inconsistent original row has zero. Therefore the conditional Bernoulli at signed B is dominated by the projected one at C. Couple random single-index heat-bath updates by a common uniform variable, beginning at the empty opening set in each law. Inclusion is preserved, and the finite chains converge to their respective normalized laws: every compatible open set can be removed to the empty set and added back with positive probabilities, and a holding step exists. Thus there is a stochastic coupling \(\omega_{\rm s}\subseteq\omega_\pi^+\), and it strengthens the previous independent comparison \(P_\pi^+\preceq\bigotimes_i{\rm Ber}(v_i/(1+v_i))\). This is an exact finite-law comparison, not treating an update spectrum as a physical Hamiltonian.

One must not keep arbitrary signs when passing to the wired graph. Two independent rows with opposite right-hand sides may both be open originally and become the **same** row after projection, rendering that pair inconsistent in the wired signed law. The positive quotient is essential for this comparison. Conversely, if a witness must use a coloop (an original row independent of the span of every other full row), its exact conditional opening is \(\tanh |J_i|\) in every outside state, and all such designated coloops are independent of one another and of the other indices. Redundant rows can require the larger probability and cannot all be charged at \(\tanh |J_i|\) in the original hypergraph.

## 3. Exact two-arc bound for the actual whole normalized covariance

Partition spatial links into slabs by the longitudinal coordinate of their oriented basepoint (always expressed in the stored positive orientation). Slabs may group consecutive coordinates. Every elementary plaquette touches at most two adjacent slabs, also at the cyclic seam. Use at least three nonempty slabs. Map any binary row to its parity in each slab. Every Wilson row is even, so the only nonzero possible images are the two-unit vectors for neighboring slabs. Parallel row factors at one seam combine as generic Ising bond strength
\[
               K_j(\mathcal H)=\sum_{i:\pi r_i=e_j+e_{j+1}}|J_i|.
\]
All entries are computed from the original pair configuration, not selected or averaged independent seam variables. The other projected rows are zero and do not affect connectivity. Let real \(F,G\) depend on links supported wholly in two distinct slabs f,g, respectively, and write \(\Delta F=F(U)-F(V)\), \(\Delta G=G(U)-G(V)\). Their normalizing multipliers stay in the functions. Every Walsh character in either difference is odd in that slab's signs. Consequently a term in their product can survive affine orientation averaging only if the actual open rows can span a vector projecting to \(e_f+e_g\). Let E be the event that the projected open span contains \(e_f+e_g\); then
\[
     2\operatorname{Cov}_\mu(F,G)
        =\mathbb E_{\rm actual\ replicas,aux}[{\bf1}_{E}\Delta F\Delta G].
\]
In this formula the full law of unordered pairs is the **actual law**, not a product of ordered exterior means. There is no missing covariance-of-means term: the initial identity used independent complete replicas before any pair variables were fixed.

In the normalized positive projected graph, E is the connection event on the inhomogeneous ring; it is exactly its Ising two-spin expectation. Write \(A=\prod_{j\in\mathrm{arc}_1}\tanh K_j,\ B=\prod_{j\in\mathrm{arc}_2}\tanh K_j\). Then
\[
      P_{\rm s}(E\mid\mathcal H)\le P_\pi^+(E\mid\mathcal H)
        =H(\mathcal H):=\frac{A+B}{1+AB}
        \le A+B .                                      \tag{1}
\]
Indeed expanding \(\exp(K_j s_j s_{j+1})=\cosh K_j(1+\tanh K_j\,s_js_{j+1})\), even vertex degrees in the denominator allow only the empty and full rings; the two endpoint odd degrees in the numerator allow precisely the two arcs. This includes zero strengths, which may disconnect the ring. When one arc is absent, its weight is zero and one obtains the open-chain product. The denominator in (1) is the actual **normalized positive comparison**, not the aligned Wilson partition.

Conditional Cauchy–Schwarz on the actual augmented law gives the source-weighted estimate
\[
 |\operatorname{Cov}_\mu(F,G)|
 \le \frac12\mathbb E_{\mathcal H}\!
       \left[\sqrt{H(\mathcal H)}
             \sqrt{\mathbb E_{\rm actual}[(\Delta F\Delta G)^2\mid\mathcal H]}\right].
                                                               \tag{2}
\]
Thus the remaining sufficient bound has a specified weight, not plain unconditional seam typicality. For example write \(L_\mathcal H^2=\mathbb E[(\Delta F\Delta G)^2\mid\mathcal H]\). If, on a set G, each arc has at least b seams with \(K_j\le K_*\), the exact RHS is at most \(\frac12[\sqrt2\,(\tanh K_*)^{b/2}\mathbb E L_\mathcal H+\mathbb E(L_\mathcal H{\bf1}_{G^c})]\). This explicitly pays the same-law normalization and leaves the rare contribution in actual source units. It does not assume the condition on G or the source norm. Multislab signed spectral insertions need a separately justified character-support treatment; operator insertion spectra are not inferred from equation (2).

## 4. Exact compact sharp test and surviving physical obstruction

For a literal conditional Wilson calibration, use a padded nonwrapping strip of elementary spatial squares. Make the opposite shared parallel links of successive squares the only active unordered pairs, with each \(\{\exp(i\delta),\exp(-i\delta)\}\) in one fixed Cartan subgroup. All other pairs are identical between replicas; an end probe can use a private extruded face whose common outer angle is \(\alpha\). Each strip plaquette has orientations with opposite parallel signs in its loop, so its paired exponent is \(2\beta\cos(\delta(s_j-s_{j+1}))\). This is a constant plus \(K s_j s_{j+1}\), where \(K=2\beta\sin^2\delta\); other faces use at most one active sign and are swap-invariant. This is a different two-active-link calibration from the previous three-sign triangle strip. The effective open path has exactly the rank penalty \(\tanh(K)\) per seam. At \(\delta=d/\sqrt\beta\) with fixed d>0, K tends to \(2d^2\), so the strict gain over the independent old factor \(1-e^{-2K}\) is retained at thermal scale. A marked end difference for \(\beta W_p\) is \(-2\beta \sin\alpha\sin\delta\,s_{\rm end}\); nonzero \(\alpha\) gives a gauge-invariant scalar mark. The actual conditional product therefore attains the path coefficient times the genuine two mark amplitudes. This calibration is conditional on the specified link pairs; it supplies no ambient probability for those values or lower bound for the complete scalar.

For the actual four-dimensional pressure problem the projection can be very costly: \(K_j\) in (1) adds all nonzero crossing rows on a transverse section. The [near-flat pure-gauge obstruction](2026-12-09-wilson-replica-parity-bridge.md#3-isotropic-finite-wilson-countertest-a-pure-relative-gauge-produces-a-long-bridge) still applies: gauge-invariant source values alone do not ensure that this comparison's relative representatives give small wired costs. Projecting also can make a target artificially reachable by forgetting its private spectators. Neither effect is a theorem about physical propagation; they are why (2) is an upper certificate, not an equivalence. At present there is **no verified physical-scale density of bounded wired seams under the L-weighted original pair law**, or a construction that chooses a narrower genuine projection retaining the source's Walsh support at both ends. There is also no uniform bound on that native source weight once its physical normalization is applied.

The result uses a spatial separation hypothesis and keeps the original finite time period, but never identifies the induced Ising arc factors with physical low Bohr modes. A pure Cartan or massless comparator can display local normalized spin-chain contraction; it cannot identify mass generation. Log-soft spectra, hidden neutral weight, rare amplification, coherent curvature, strong sign cycles and Wilson-loop perimeter issues all remain. The inverse-5/2 moment and mass-gap threshold are open. The next rigorous use is a source-weighted thin **rank** cut or a justified joint gauge alignment with a bound on the lost projection branches; the already failed aligned absolute partition approach is not used again.

[Executable checks](verify-wilson-wired-replica-bridge.mjs) compare the normalized signed and wired laws and pointwise conditional odds in exact integer arithmetic, reconstruct ring factors and verify the true Cartan cell. They test the stated finite identities, not the probability of qualified typical seams or the full continuum source. Separate proof referee pending.
