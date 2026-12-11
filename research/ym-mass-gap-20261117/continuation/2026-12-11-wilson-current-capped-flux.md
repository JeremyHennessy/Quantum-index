# Actual periodic Wilson law: capping local monopole currents leaves trivial residual flux with high probability

December 11, 2026 UTC · Track A C/D1 · exact base 8b7f425751deb76680d61984a4bba05333f391d7 · research only.

**Result.** In the actual isotropic periodic four-dimensional compact SU(2) Wilson ensemble, cap every sufficiently small projective monopole component in a contractible dual box. The six resulting center-flux bits are well defined on the retained SO(3) links, independently of the chosen center lift or the local capping convention. For bounded aspect ratios and \(\beta\ge b\log L\), with any fixed \(b>0\), the probability that a component is too large to cap or that any of the resulting flux bits is nonzero is at most \(C V\exp(-c\beta L^\alpha)\), for an explicit \(\alpha>0\) below. No global smoothness or absence of small currents is required. On the complementary quotient event the exact center-lift sum is over one explicitly locally described affine fiber. Its excluded sector costs less than any polynomial cutoff power for both pieces of a source covariance when the original source moments grow polynomially. The signed interacting covariance on the retained fiber and its continuous quotient are **not** bounded by this argument.

## 1. Which flux is being tested

Use a finite rectangular cubical four-torus with lengths divisible by eight, minimum side \(L\), and \(V\) sites. The Boltzmann weight relative to probability Haar is \(\exp[-\beta \sum_p (1-t_p)]\) with \(t_p=\frac12\operatorname{ReTr}U_p\) and each unoriented plaquette counted once. All chains and cochains below have coefficients in \(\mathbb F_2\); plaquettes with zero trace form a null event. Write \(I_p=1_{\{t_p<0\}}\), let \(I^\vee\) be the corresponding dual two-chain, and put \(D=\partial I^\vee=(dI)^\vee\). In particular \(D\) is a closed dual edge current, and its connected components are taken using shared vertices. For retained \(Q\) comprising all SO(3) links, all true center lifts have \(I(Q)+dC^1\) as their common affine space of possible values. Thus \(D\) depends on \(Q\), not on the chosen lift. This is the ordinary periodic Wilson center constraint; see [Alexandru and Haymaker, sections 2–3](https://arxiv.org/pdf/hep-lat/0009010), and [de Forcrand and Jahn, §3, equations (1)–(3)](https://arxiv.org/pdf/hep-lat/0205026). Our flux is not the bare sign product on one plane when \(D\ne 0\).

Take an integer \(1\le R\le L/64\). If a component has at least \(R\) edges, declare the quotient event bad. Otherwise, for each current component \(C\) choose a root and lift the component to \(\mathbb Z^4\). Path consistency follows because the fundamental cycles of a spanning tree use at most \(|C|\) edges, fewer than needed to wind around any side. A lift from the root places all vertices at supremum distance at most \(|C|\) from it. Fill \(C\) by a finite dual two-chain \(S_C\) in the rectangular bounding box of its lifted vertices; project that fill back to the torus. A constructive choice is successive coordinate extrusion to the box's lower corner. On mod-two cubical chains the extrusion along axis \(i\) is a homotopy between the identity and projection to its lower face: \(\partial H_i+H_i\partial=1+\pi_i\). Projection kills cells spanning that axis. On a cycle, the extrusions telescope and the final projection of a one-chain to a point is zero. Thus \(\partial S_C=C\); the fill need not be a simple surface, even when the component is branched.

Define \(S=\sum_C S_C\), \(J^\vee=S\), and
\[
          \Phi_R(Q)=[\,I^\vee+S\,]\in H_2(\mathbb T^4;\mathbb F_2).
\]
This is well defined for all quotients whose current components have size \(<R\). First, the chain is closed. Second, changing a lift adds the boundary of a dual three-chain. Third, two local fills for \(C\) of the stated type differ by a two-cycle inside a common embedded contractible box: use the same reference root lift and a box within supremum radius \(2R+1\) of it. They give the same class. There are exactly six bits by cellular homology of a product of four circles. The good quotient event \(G_R\) requires the component cap and \(\Phi_R=0\). It does not forbid homologically trivial sheets or erase their weights, nor does it declare that the continuous quotient is perturbatively flat.

## 2. Localization in the actual negative faces, even with many small charges

Use the physical negative dual faces \(\mathcal N=\operatorname{supp} I^\vee\) of a particular actual lift only in this proof. Join two such faces in a graph when the periodic supremum distance of their lower-vertex anchors is at most \(4(R+1)\). Every physical negative face incident on a given dual edge belongs to one graph component: its anchor is within one of either endpoint. More generally every pair of adjacent current edges connects all physical negative faces incident on either edge to the same graph component. A current edge has at least one such face by its odd incidence. Each whole current component thus attaches to **one** negative-face component \(K\). This assignment uses the actual lift, not the capping algorithm.

Group the corrected chain as
\[
             Z_K = (I^\vee)|_K+\sum_{C\ {\rm attached\ to}\ K}S_C .
\]
An edge cannot meet negative faces from two different \(K\)'s. Hence \(\partial (I^\vee|_K)\) consists **exactly** of the current components attached to \(K\), including all their edges; no extra boundary is created between groups. Each \(Z_K\) is therefore closed. Every point of a capped component assigned to \(K\) lies within supremum \(R+1\) of one of \(K\)'s anchors, using a negative face incident on the cap's root edge. If \(k=|K|\), all anchors are within \(4(R+1)(k-1)\) of a fixed anchor of \(K\). Set
\[
                  M=\left\lfloor \frac{L}{32(R+1)}\right\rfloor .
\]
When \(M\ge2\) and \(k<M\), \(4(R+1)(k-1)+R+1<L/4\). The entire chain \(Z_K\) is supported in an embedded cubical box; its cycle class is zero. Summing \(Z_K\) yields \(I^\vee+S\). This proves the deterministic implication
\[
   G_R^c \ \Longrightarrow\
   \{\text{some current component has at least }R\text{ edges}\}
   \ \cup\
   \{\text{some range-}4(R+1)\text{ negative-face component has at least }M\text{ faces}\}.  \tag{1}
\]
The implication is valid for **every** admissible center lift of a bad quotient. In particular, it can be estimated by one true Wilson marginal, not a fictitious ensemble of independent signs. Simply counting all negative faces would incur an unnecessary volume-scale entropy and cannot replace the connected argument.

## 3. Joint Wilson price and macroscopic estimate

Make the reflection layout explicit: side-four tiles with an even number of tiles along each axis. In a tile, put the lower corner of the marked plaquette or three-cube **one site inside** the tile in every axis, so all its links lie off all reflection planes and full disseminations do not share its plaquettes. A physically negative plaquette costs at least one unit of \(\sum(1-t_p)\). A projectively charged cube costs at least \(b_*=1+5(1-\cos(\pi/10))>1\) by the [six-face argument](2026-12-11-wilson-projective-monopole-barrier.md). For a fixed type of mark, joint chessboard dissemination follows by the [Wilson integral-kernel/Schatten proof](2026-12-02-bare-periodic-joint-circulation-chessboard.md); the general reflection method is [Biskup and Kotecký, Theorem 2.4](https://www.math.ucla.edu/~biskup/PDFs/papers/forbidden-gap-final.pdf). Identity caps of radius \(\beta^{-1/2}\) on all links give \(Z_\beta\ge\exp[-V(48+6\log\beta-4\log c_0)]\) for a fixed \(c_0>0\). Full dissemination and the side-four tile root therefore bound a single chessboard factor by
\[
      q_-=\min(1,C_0\beta^{1536}e^{-\beta}),\qquad
      q_D=\min(1,C_0\beta^{1536}e^{-b_*\beta}).
\]
All constants are independent of the torus. For \(m\) prescribed different negative faces, retain one per lower corner and then the largest among \(4^4=256\) residue classes. This uses at least \(m/(6\cdot256)\) distinct marks in a common shifted tiling, where their orientations may differ. The joint probability is at most \(q_-^{m/1536}\). For prescribed charged cubes the same argument uses four possible orientations, giving \(q_D^{m/1024}\). Dualizing only relabels the cells to which these actual estimates apply.

There are at most \(4V\) dual-edge roots and at most \(6V\) dual-face roots. The shared-vertex graph on dual edges has degree at most 14. The range-\(4(R+1)\) graph on all dual-face anchors has degree at most \(D_R=6(8(R+1)+1)^4\). In a graph of degree at most \(d\), there are at most \(d^{2(m-1)}\) connected \(m\)-sets through a root, by a fixed spanning-tree depth-first traversal. Every larger component contains such a connected subset. Combining these elementary counts and the joint estimates gives
\[
 \Pr(G_R^c) \le \min\!\Big(1,\,
       4V\,196^{R-1}q_D^{R/1024}
       +6V\,D_R^{\,2(M-1)}q_-^{M/1536}\Big).                  \tag{2}
\]
In particular let \(0<\alpha<\min(1/2,b/100000)\), \(\beta\ge b\log L\) and \(R=\lfloor L^\alpha\rfloor\). Both chessboard factors are at most \(\exp(-\beta/2)\) for sufficiently large \(L\). The face-graph exponent \(2\log D_R=8\alpha\log L+O(1)\) is then less than \(\beta/6144\) for large \(L\); the current-graph entropy is a fixed constant per edge. Also \(M\) is eventually larger than a fixed multiple of \(L^\alpha\). This proves the claimed \(CV\exp(-c\beta L^\alpha)\). No exponent optimization is needed. At fixed nondegenerate physical side lengths, with \(a\asymp L^{-1}\), this beats every fixed power of \(a\) before a further physical-volume limit. The explicit volume factor is not a thermodynamic-limit bound at fixed mesh.

## 4. Exact good-sector fiber and the source cost

On \(G_R\) the physical sign fiber is **exactly**
\[
                \{\,J(Q)+d\lambda:\lambda\in C^1\,\}.
\]
This follows from the vanishing homology class by duality. Thus the exact original quotient weight, up to the common action constant, is
\[
  W_\beta(Q)=e^{\beta\sum_p r_p}\,\frac{|\ker(d:C^1\to C^2)|}{2^{4V}}
          \sum_{B\in dC^1}e^{-2\beta\sum_p r_p (J(Q)+B)_p},\qquad r_p=|t_p|.       \tag{3}
\]
The bit in the exponent is interpreted as 0 or 1 **after** mod-two addition. This is a fiber parameterization, neither an independent plaquette gas nor a substitute for the continuous marginal. In particular local caps are not set to zero and nothing gives a lower bound on the actual conditional partition near them.

Write \(\mu^G=\mu(\,\cdot\,|G_R)\) and \(\varepsilon=\mu(G_R^c)\le1/2\). Given any actual signed or complex sources \(F,G\) with original \(L^p\) moments, \(p>2\), the difference of covariances before and after this exact conditioning is at most
\[
     12\,\|F\|_p\|G\|_p\,\varepsilon^{\,1-2/p}.
\]
This holds with the original normalizations of \(F,G\); there is no source replacement. Indeed for \(X\in L^r\), \(r\ge1\), \(|\mu X-\mu^G X|\le3\|X\|_r\varepsilon^{1-1/r}\) by Hölder and the exact normalizer. Apply this to \(FG\) and to the two means separately. Since the admission event is \(Q\)-measurable, the conditional Wilson law given \(Q\) on \(G_R\) is exactly unchanged. The conditional mixed covariance has \(L^{p/2}(Q)\) norm at most \(2\|F\|_p\|G\|_p\), hence its averaged change is at most \(6\|F\|_p\|G\|_p\varepsilon^{1-2/p}\). The exterior-means covariance obeys the same 12 bound by conditional Jensen. Thus the *excluded global sector* costs less than any polynomial in the physically normalized units whenever the **actual** moment norms have a polynomial cutoff bound. No such moment bound is asserted here for an unidentified construction. Relative comparison to a vanishing measured signal also needs a suitable independently controlled denominator.

## 5. Controls, distinction from prior work and next estimate

The earlier [globally smooth forced-sheet result](2026-12-01-periodic-flat-quotient-forced-sheet.md) needs no charges anywhere for its global rarity bound. Equations (1)–(3) allow arbitrarily many small charges subject to the controlled cluster condition and change the observable to the invariant class after capping. They also do not condition on a benign exterior before estimating probability. Classical center lift constraints and twists, including flat twist-eater examples, are prior mathematics cited above, not originality claims. This calculation is an additive Wilson typical-law consequence, with no claims about twisted ensembles, the Villain ensemble, Wilson-loop area laws or the uniqueness of a continuum theory.

Independent executable checks use exact binary cellular incidence: compactly supported charged cycles near periodic seams, alternative cap orientations, all six winding sheets with local charge added, lift changes by dual three-boundaries, and actual compact Abelian-link configurations with nonzero current. They passed 240 local and 240 alternative-cap fixtures, 1,440 winding/capping and 1,440 lift-equivalence checks, 96 exact grouped partitions, two cutoff crossings, and 192 actual compact link fixtures (68 with nonzero current). The checks do not simulate a Wilson thermal law; the exponential upper bound is analytic. In gapless transverse Maxwell theory no center charges analogous to \(D\) are needed; absence of macroscopic corrected flux alone therefore cannot generate a gap. Logarithmically soft, hidden low-energy and neutral-singlet controls likewise survive this operation. The relative rare-event warning is paid only in the stated original \(L^p\) units. Remaining: control the signed connected source on the good affine fiber and the ambient continuous quotient, including small capped clusters and coherent curvature, or directly bound the qualified timelike source. Neither the inverse-5/2 moment nor a common physical threshold is obtained.

[Reproducible exact fixture](verify-wilson-current-capped-flux.mjs).
