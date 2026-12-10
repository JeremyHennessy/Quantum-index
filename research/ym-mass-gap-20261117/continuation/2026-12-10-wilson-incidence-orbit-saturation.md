# Positive Wilson site-incidence comparisons saturate even on an unwired plane

December 10 UTC · Track A C/D1 · original un-gauge-fixed isotropic compact SU(2) law. The [two-color site-incidence comparison](2026-12-10-wilson-replica-bipartite-incidence.md) removed false connections made solely by four-link plaquette rows. Here even the **exact positive random-cluster law on one retained site plane**, before any wiring or path entropy bound, becomes highly connected at weak coupling. This is an obstruction to an unsigned comparison, not a lower bound on physical covariance. It survives weighting by the actual gauge-invariant quadratic source.

## 1. A genuine local two-row is nonzero on every two-copy gauge orbit

For one oriented face write \(u_i,v_i\), \(1\le i\le4\), for the transported link quaternions along its boundary. In each replica give its four vertices independent Haar gauge transformations, separately in the two replicas. The Wilson law of complete fields is unchanged by these transformations. Use exactly the [replica row coefficients](2026-12-10-wilson-wired-replica-bridge.md#1-start-with-the-actual-measure-never-with-an-aligned-partition) \(J_{p,S}=2\beta\Re\prod A_i\ {\rm or}\ B_i\), with \(A_i=(u_i+v_i)/2,\ B_i=(u_i-v_i)/2\) and B at S. The scalar coefficient \(J_{p,\varnothing}\) and all nonconstant coefficients in this section include the same factor \(2\beta\).

Fix arbitrary original plaquette products \(P,Q\) in the first and second replicas. Keeping the root vertex gauge fixed, the other three gauge choices prescribe the first three oriented links freely, with the fourth determined by the product. Use \(u=(1,1,1,P)\) and \(v=(X,Y,Z,(XYZ)^{-1}Q)\), where Z is a fixed imaginary unit quaternion and \(X=(ZP)^{-1}\). Set \(C_T=\Re\prod_{i=1}^4(u_i\ {\rm or}\ v_i)\), choosing v at T. For \(T=\{1,3\}\) we have
\[
 C_T=\Re(XZP)=1,\qquad
 C_{T^c}=\Re(YZ^{-1}Y^{-1}X^{-1}Q).
\]
Y can be the identity or an imaginary unit perpendicular to Z. These two choices negate \(C_{T^c}\), so one has \(C_T+C_{T^c}\ge1\). This includes the adversarial central case \(P=1,Q=-1\); it does not assume a common plaquette trace or small curvature.

A site-center gauge of the second replica allows all eight relative sign patterns \(\eta_i=\pm1\) on the four consecutive edges with \(\prod_i\eta_i=1\). On that group the Fourier coefficient of \(J_{p,\varnothing}/(2\beta)\) at \(\chi_T(\eta)=\prod_{i\in T}\eta_i\) is \((C_T+C_{T^c})/16\), because the characters indexed by T and \(T^c\) coincide there, and these are the only coinciding pair. Thus some allowed center gauge has \(|J_{p,\varnothing}|\ge\beta/8\). Another even center pattern, minus exactly at any prescribed even S, exchanges \(A_i,B_i\) at S, converting this nonzero constant into \(J_{p,S}\). In particular **any chosen two-link row that projects onto the given color-diagonal edge** has \(|J_{p,S}|\ge\beta/8\) at some point of every orbit. This claim is about the supremum, not a uniform lower bound at each gauge.

For fixed original oriented links \(u,v\), \(J_{p,S}/\beta\) is real analytic on the connected compact space of eight vertex gauges. By the exhibited nonzero value its zero set is Haar null ([analytic zero-set theorem](https://arxiv.org/abs/1512.07276)). Uniformly in the original eight links and in the finite set of face choices S,
\[
 d(\delta):=\sup_{u,v,S}\Pr_{\rm gauges}\{|J_{p,S}|/\beta\le\delta\}\longrightarrow0
       \quad(\delta\downarrow0),
 \tag{1}
\]
where the supremum is over the tested two-row choices. If not, take a convergent subsequence of original links, fix S along a subsequence, and use uniform continuity on the compact product to include its small-value events in a shrinking threshold event of the limiting nonzero analytic function. This is a qualitative uniform small-ball fact, not an asserted polynomial bound.

## 2. The genuine non-wired graph is already dense under a gauge twirl

In an actual coordinate 2-plane of an even periodic four-torus (all lengths at least four), fix either checkerboard color and consider only the diagonal edges supplied by plaquettes **in that plane**, discarding all other positive edges. Its graph is a rotated square torus, with the opposite-color diagonal of each plaquette crossing its corresponding edge and giving the dual. Fix a particular genuine two-row for each edge. The full projected positive Ising coupling of that edge is at least the absolute strength \(|J_{p,S}|\) of this one row. On this graph and the surrounding positive projected graph, an aggregated edge of coupling K has single-edge conditional opening probability \(\tanh K\) if it joins two distinct components and \(1-e^{-2K}\) otherwise, directly by counting the factor two in the component weights. Thus by conditional sequential sampling it dominates independent uniform thresholds \({\bf1}_{U_e<\tanh |J_{p,S}|}\) on the chosen plane for each frozen unordered-pair field. Equivalently first use the lower \(\tanh K\) thresholds in the true positive graph, then lower further to this explicitly local one-face threshold. No independence of actual positive graph edges is assumed.

To estimate this lower-edge process **before** fixing unordered pairs, condition on arbitrary initial full fields and draw independent gauge variables at each site and in each replica, and independent uniforms \(U_e\). For one edge, its failure probability is at most
\[
 p_\beta=d(\beta^{-1/2})+1-\tanh(\sqrt\beta)=o(1)
\]
by (1). Bad indicators attached to faces with disjoint vertices are conditionally independent given the initial fields. For any specified set of \(\ell\) planar faces a vertex-disjoint greedy subset has at least \(\ell/9\) faces, since each face can touch at most the other eight faces in its 3×3 planar neighborhood. Thus a specified set of \(\ell\) dual edges all crossing bad primal edges has probability at most \(p_\beta^{\ell/9}\), uniformly in all original fields. This is a direct finite-range Peierls estimate, not an appeal to correlation assumptions on original Wilson holonomies or to a global heat trace. The random-cluster graphs and normalized spin laws are standard; see [Grimmett's random-cluster survey, §5](https://www.statslab.cam.ac.uk/~grg1000/papers/cornell5.pdf#page=25).

Let the plane lengths be \(L_1,L_2\), \(L_*=\min(L_1,L_2)\), and fix any two primal sites x,y of that color, possibly separated by a fixed positive physical distance. If x and y are not connected, the dual of the edge boundary of the open component of x is an even graph consisting of closed dual-edge cycles. Along any primal path from x to y their total intersection parity is odd. If no cycle has length at least \(L_*/2\), all the cycles are contractible (a nonzero wrap has length at least \(L_*\), since each step moves at most one in each original coordinate). At least one contractible simple cycle must then separate x and y. Lift it to the plane enclosing one of the two lifted endpoints; its starting point lies in an \(O(\ell)\) square about that endpoint for a length-\(\ell\) cycle. Each cycle therefore has at most \(C\ell^2 4^\ell\) candidates at length \(\ell\), while the longer cycles can all be counted from the \(O(L_1L_2)\) projected sites at at most \(C L_1 L_2 4^\ell\) possibilities. The argument uses the even graph decomposition into simple cycles and mod-two intersection with a lifted simple contractible polygon, not a claim that any one bad edge blocks all routes. With \(z_\beta=4p_\beta^{1/9}\), disconnection in this lower process has uniform probability at most
\[
 B_\beta=C\sum_{\ell\ge4}\ell^2 z_\beta^\ell+
            C L_1L_2\sum_{\ell\ge L_*/2}z_\beta^\ell,                  \tag{2}
\]
whenever \(z_\beta<1\) (or use the trivial probability bound 1 otherwise). Consequently \(B_\beta\to0\) when \(\beta\to\infty\) and the physical plane extents are fixed and comparable as the lattice is refined. More generally \(\log(L_1L_2)=o(L_*)\) suffices. This has no requirement of a specific large constant in \(\beta/\log(1/a)\).

## 3. Exact source weighting does not repair the positive comparison

Let \(W\ge0\) be any integrable weight invariant under the two independent site-gauge actions on the original replicas. For example take \(W=(\Delta F\,\Delta G)^2\) for the gauge-invariant local source marks, with every physical multiplier retained. Gauge randomization preserves the full original Wilson product law and this weight, so multiplying the **uniform conditional** estimate (2) by W and averaging shows
\[
 \mathbb E_{\rm actual}\!\left[W\left(1-
    P^+_{d_c}(x\leftrightarrow y\mid H)\right)\right]\le B_\beta\,\mathbb EW .
\]
The event and its positive probability depend only on the unordered pairs H through row magnitudes, so this is exactly the same inequality with \(L_H^2=\mathbb E[W\mid H]\) in place of W. If each source supports anchor vertices of both colors in a common such plane (for example two translated disjoint local plaquette marks), apply the bound to each color and use a union bound. Even the **minimum** of the two exact positive connection probabilities tends to one under the normalized squared weight, assuming \(\mathbb E W>0\). The path-sum majorant used in the prior certificate cannot be smaller. This does not assert a lower bound for the size, or a limit, of \(L_H\); in particular it does not convert the squared-weight result into a relative statement about an arbitrarily rare \(L_H\) weight.

## 4. Decision

The positive incidence comparison remains an exact **upper bound**, but neither its refinement to literal retained sites nor removing all four-rows can yield weak-coupling spatial decay using unsigned projected connectivity in the original unfixed gauges. The failure occurs on every original local gauge orbit, even when both physical face products are identically flat; gauge choice generates the strong rows and no interacting energy estimate entered the lower comparison. In particular it is not evidence of mass generation, actual joint signed row-span transmission, or even a nonzero true covariance in the flat comparator. Conditional signs, private row constraints and all gauge-invariant neutral exterior information still matter. A jointly fixed or relative adaptive gauge requires a new justified calculation; one cannot use the independent gauge argument after imposing that conditioning.

Pivot from these two saturated positive comparisons. The next decisive test is an actual signed-source inequality or direct near-frequency transfer control retaining the full physical stress and exterior terms, not another absolute projected connectivity. Maxwell and log-soft spectra, hidden weight, high common energies, rare normalized amplification and coherent curvature remain independent controls. No inverse-5/2 moment, common gap or change to Track B is claimed.

[Reproducible internal checks](verify-wilson-incidence-orbit-saturation.mjs): 300 exact quaternion orbit inputs including opposite central holonomies, 2,400 center assignments, 1,800 tested two-row maxima, 416 periodic face conflicts, 2,896 exact planar cut checks and 5,398 dual trails. Proof uses the uniform analytic and Peierls arguments; these fixtures are not simulations of the ambient Wilson theory or an external referee.
