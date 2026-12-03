# Exact crossing-centre symmetry gives a quadratic signed-source tilt budget

December 3, 2026. The [actual Wilson transfer with only crossing spatial plaquettes deleted](2026-12-03-actual-wilson-interface-activation-parity.md) allows a sharper comparison than the general [absolute mark budget](2026-12-03-actual-native-signed-weak-magnetic-stability.md). Independent crossing-link centre signs filter the complete time-ordered series into even interface subgraphs. With genuine signed sources away from the crossing links, an edge-colouring estimate gives a quadratic tilt cost and a complex analytic radius of order the inverse **square sum of aggregate strengths**, even with cycles and repeated times. This result uses fully interacting bulk on both sides but no initially active crossing spatial plaquettes.

## Geometry and actual original-page expansion

Use the precise nonwrapping or compatible two-block seam of the deleted-interface calculation. Make the transverse connector graph whose vertices are crossing links and whose edge e={u,v} is the distinct crossing-mask pair of a plaquette. If more than one occurrence has the same unordered mask, combine it in this graph as one edge. A mark occurrence o labels a spacetime face p(o) and has real activation weight w_o, with Boltzmann factor exp[z w_o W_(p(o))], W=Re U_p. The usual scalar from 1−W cancels in all normalized expectations. Allocate each occurrence to a genuine blank whole step away from complete signed source windows and any padding used to pay them. The sources, with their original normalization on that **deleted-interface** page, commute with each crossing-link centre flip; this is automatic when their complete stencils use no crossing links.

The deleted-interface transfer and its actual partition Z_N commute with the independent sign flip on each crossing link carried out simultaneously across **all** time slices. Full temporal Wilson factors are unchanged, not independently invariant under timewise flips. A marked W flips by σ_u σ_v under this transformation. Expand each exponential in its absolutely convergent power series at finite regulator; conjugating by the sign action annihilates every trace coefficient with odd total incidence at any connector, counting multiplicities over the entire time period. This is exactly the even-subgraph condition familiar from the [Ising high-temperature expansion](https://www.ihes.fr/~duminil/publi/Kac%20Ward.pdf#page=2), with the signs here coming from the actual Wilson centre action.

Each surviving coefficient with given mark powers still contains the **same complete signed source kernels**. A genuine blank step carrying any product of W powers is pointwise dominated in absolute value by its original deleted-interface positive kernel since ||W||_infty<=1. The even-period S_N cycle bounds its normalized Schatten cost by one. With the paid normalized S_4 source factors q_F,q_G and unchanged blank powers of reciprocal exponents summing to one, the normalized absolute coefficient is at most q_F q_G times its scalar Taylor coefficient. A one-source word uses its own paid S_4 block and blanks; the partition word has bound one. This is a trace comparison without reading ||F||_infty or doing a complex positivity argument.

## Square-cost bound with repeated time masks

For each connector edge e define a_e=Σ_(o:mask(o)=e)|w_o|. The same sign multiplies every occurrence with that mask, so the aggregation is necessary. The sum of absolute surviving nonconstant scalar Taylor weights equals M(|z|)−1, where
```
M(s)= E_σ exp[s Σ_e a_e σ_u σ_v] .
```
Here σ are independent uniform signs. This is a **majorant** of the absolute source series, not a claim that the Wilson face amplitudes themselves are signs independent of the bulk. Color the simple transverse connector graph into K matchings. A nonwrapping rectangular interface can use K=4 (horizontal and vertical parity colours); any bounded-degree simple graph can take K<=2Δ−1 by greedy colouring. Hölder with exponent K, independence of vertex-sign pairs in a matching, and cosh(x)<=exp(x²/2) give exactly
```
M(s) <= exp[ K s² Σ_e a_e²/2 ] .
```
For a forest the edge signs are independent already and K=1 also works, but independence on cycles is not assumed. The nonzero terms of the majorant begin at order two.

If C_num(z) is the complete signed numerator initially normalized by the original deleted-interface Z_N, and R(z)=Z_N(z)/Z_N, then
```
|C_num(z)−C_num(0)| <= q_F q_G [exp(K |z|²||a||₂²/2)−1],
|R(z)−1| <= exp(K |z|²||a||₂²/2)−1 .
```
Thus R is nonzero for |z| sqrt(K)||a||₂<=c. On this disk the actual normalized source satisfies |C(z)−C(0)|<=C q_F q_G K |z|²||a||₂². Its first derivative is exactly zero. If centering at each z is wanted, the one-source versions preserve the same budget. If all weights vanish the result is exact identity. For real z the ratio R is also at least one by Jensen, since each individual W has zero expectation at the deleted interface. For example, one mark of weight a on each of O(a^(-2)) distinct spatial connectors in a fixed physical cross-section has bounded aggregate square norm although the absolute sum diverges. This illustrates dense weak marks that the earlier absolute-budget proof would not pay.

## Limits and next question

The zero-free radius is of order 1/(sqrt(K)||a||₂), not of order the inverse total absolute strength. It is genuine interacting, magnetic, same-period stability **about the deleted interface**. It does not carry those norm bounds to the originally filled Wilson interface, where the centre signs are no longer unbiased under the measure. Turning on all omitted plaquettes throughout the original period gives aggregates of order N beta per spatial connector, far outside the proven disk. The original pinned continuum four-source convergence at the homogeneous action likewise does not automatically certify q_F,q_G on a deleted-interface page. Thus there is no physical stress-trace decay, full activation control or mass gap. The next decisive estimate concerns the oriented connector couplings in the actual restored measure, or a rigorous method of suppressing repeated-time/coherent accumulations before using this square-cost estimate. Independent internal review checked the total parity restriction, absolute kernel bounds, grouping and partition normalization. [Finite sign and colouring checks](verify-wilson-interface-quadratic-mark-stability.mjs) test the sign and colouring majorant, not continuum correlations.
