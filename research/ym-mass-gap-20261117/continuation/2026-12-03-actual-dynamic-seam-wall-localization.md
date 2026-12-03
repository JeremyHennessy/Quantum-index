# Time-varying centre walls on a fully restored Wilson seam localize in the signed source estimate

December 3, 2026. Replace the [static sign orbit](2026-12-03-actual-wilson-restored-interface-sign-rigidity.md) by arbitrary centre signs along the three transverse coordinates, including ordinary Euclidean time. At the original full Wilson action two lifts of the same one-step continuous seam data differ by microscopic closed walls, plus one global sign, except for an event controlled in the original signed-source trace. Unlike the [two-midpoint link-lift result](2026-12-03-actual-source-tilted-center-lift-localization.md), this is a true normal-step orbit of crossing links; the walls are dual faces and the relative sign is a zero-cochain. No wrapped degree-one ambiguity remains after local fillings, but the continuous orbit remains uncontrolled.

## Original one-step conditional and two genuine lift marginals

Take an original compatible isotropic Wilson torus. Use x as the transfer direction, fix one x-normal cut between adjacent slices, and let U,V denote the two endpoint spatial fields of that step, with all three transverse variables (including ordinary time) retained. The crossing links form the vertex set of the transverse three-dimensional torus graph. Independent multiplication of each crossing link by a centre sign modifies only the normal temporal plaquettes; each is associated to an edge e of that graph and has two such crossing links. Keep U,V unchanged. For normal link orbit Q modulo those independent signs, the conditional law of signs in the original genuine one-step kernel is exactly the 3D Ising law with couplings βW_e for a chosen lift, W_e the normalized plaquette real trace. Haar sign counting and the actual Boltzmann factor yield this conditional, with no independence assumption on Q or on signs under that law.

At each fixed U,V first integrate Q under the original one-step kernel, then draw two conditionally independent lifts given U,V,Q. Both single-replica marginals are *exactly* the original positive step at the same endpoints, before any signed window is used. If the relative vertex sign is σ, then W'_e=σ_uσ_v W_e. Call e a wall when σ_uσ_v=−1. For every wall at least one lift has W_e<=0 (ties also satisfy this statement), so h_e>=1 in that lift. This argument relies only on true conditional exchange of replicas, not on uniform good signs or separate contours of a frustrated Ising model.

## Positive-kernel cost of a wall set with complete signed sources

For any specified set A of m distinct transverse edges to be all walls, one lift must have h>=1 on a subset of size ceil(m/2). Union over the two lifts and such subsets. Conditional exchange of the two replicas **at fixed endpoint fields** means both single-lift selectors yield precisely the same genuine one-step kernel. For each specified marked subset H, its selector is dominated pointwise before crossing-gauge integration by
```
exp(−δ β |H|) · exp(δ β Σ_(e∈H) h_e)
```
for fixed small δ. All these faces are genuine temporal-normal plaquettes in the same step. Repeat the real marked kernel around the original normal period and apply the [original marked moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md); seam overlap is bounded and distinct marked faces need not be independent. At the original period N and partition Z, the positive paired selector kernel obeys
```
||T_(all A walls)||_(S_N) / Z^(1/N) <= exp[−(c β−C)m] .
```
Here the counting factor 2^(m+1) is absorbed into C. The scalar-positive bound uses the original even Schatten cycle, not positivity of the signed source windows.

Place the complete signed native windows and their original separated S_4 padding away from this cut's actual edited step, with normalized budgets q_F,q_G. Hölder in the same period charges any such event insertion at most q_F q_G times the displayed cost. This is a bound on a signed insertion, not a probability under a signed measure. Identity windows pay the ordinary probability. Moreover if L is the total number of wall edges and there are M candidate bonds, the exact nonnegative expansion of exp(s L)−1 as a sum over nonempty subsets with coefficient (exp(s)−1)^|A| gives normalized step cost at most
```
[1+(exp(s)−1) exp(−cβ+C)]^M−1     (s>=0).
```
The signed trace version has the same q_F q_G multiplier. The estimate permits many small walls; it does not assume zero defects.

## Closed surfaces, bounded repairs, and signed trace interpretation

In the three-dimensional transverse torus the exact primal coboundary of a vertex sign is a dual 2-cycle. Connect wall plaquettes by shared dual **edges**. Each component is closed mod two: at a dual edge the closed surface has an even number of incidences and all its incident wall plaquettes are in the same component. There are at most C M C_0^m connected sets of m faces by bounded line-graph degree. Any larger component contains a connected set of m faces, so probability and compatible signed insertion of the event of a component of size >=J are bounded respectively by
```
C M exp[−(cβ−C_1)J],    and the same times q_F q_G.
```
For a fixed physical seam and logarithmic beta choose a fixed J to pay any prescribed mesh power. Each surviving component with <J faces fits in an unwrapped contractible dual box of diameter O(J) once the transverse side lengths exceed that constant. It bounds a dual 3-chain in that box by cubical homology; working mod two is essential. The dual primal vertex repair has support at most C J³. Subtracting these local repairs from the relative vertex sign leaves a closed zero-cochain, hence a constant global sign on the connected transverse graph. In this degree there are no extra flat winding cochains. No claim is made that all repairs together are supported in a single small region or that their physical source influence is small. On the good event their total repaired vertex count divided by the transverse volume has expectation O_J(exp(−cβ+C)) by the single-wall bound; the analogous paired insertion is bounded in absolute signed norm by the same factor times q_F q_G, using nonnegative selector kernels dominated by the sum of the single-wall counts.

If the native source ignores the crossing links, adding the conditional replica and any event supported purely on that seam uses exactly the original complete source fields. There is no assertion that arbitrary sources crossing the edited step keep their norm. Passing to a quotient data record still leaves a nontrivial orbit marginal; local fillings are possible but not independent and the continuous neutral correlations remain unpaid. This is a source-weighted full-coupling discrete control beyond a static alignment test, not a full covariance or mass-gap bound. Internal independent review checked conditional marginals at fixed transfer endpoints, even Schatten domination and zero-cochain topology. [Finite wall-topology and moment checks](verify-dynamic-wilson-seam-wall-localization.mjs) support the combinatorial and operator majorants. No novelty claim is made for dual Ising wall topology or centre disintegration.
