# Full Wilson interface: exact Ising sign orbit and source-weighted rigidity

December 3, 2026. At the **fully restored, original homogeneous Wilson action**, the static centre signs of one spatial seam have an exact conditional Ising law. The original joint action moment makes its good orbit ferromagnetic at very large coupling. More importantly, orienting the transfer normal to that seam makes the full orbit exception a **single genuine temporal-normal step**, so the loss in the complete signed native source can be bounded without a coincident source norm. This controls the sign component only, not the coherent continuous neutral fields.

## Exact sign orbit on the original Wilson path

Work on a compatible periodic hypercubic regulator with ordinary Euclidean time extent N_parallel and one spatial seam between two adjacent x slices, using its full set of crossing links. Each connector vertex e labels an ordinary transverse spatial position on that seam; its sign σ_e multiplies the x-crossing link by that centre sign at every ordinary time t. Do not flip other seams. The ordinary-time temporal plaquettes containing these crossing links are unchanged because the two crossing factors have the same σ_e. The spatial crossing plaquettes at the seam correspond to edges {e,f} of the transverse connector graph and have real values W_(ef,t)=Re U_(ef,t). They multiply by σ_eσ_f. No other action factor changes.

Condition on the orbit of the original complete field under these static signs. The action-independent product Haar pushes each finite orbit to uniform counting before tilting; multiplying by centre signs acts freely on the raw links, regardless of subsequently taking gauge-invariant expectations. The **exact** conditional law is therefore
```
Pr(σ | orbit) proportional to exp[ Σ_{ef} J_(ef) σ_e σ_f ],
J_(ef)=β Σ_t W_(ef,t)
```
relative to any representative. This is an Ising orbit conditional, not an independent-sign approximation of the fully restored law. Changing representative switches the coupling signs along a cut; the orbit law is unchanged. A source whose full stencil avoids the crossing links is invariant under these signs.

Let J0=β N_parallel/2. Call an orbit good if it contains a representative with all J_(ef)>=J0. The bad-orbit event is invariant and is contained in the union of actual representative events J_(ef)<J0, since any field satisfying the good inequalities supplies a representative. For an edge this actual bad event requires Σ_t h_(ef,t)>N_parallel/2. The actual [joint Wilson marked-face moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md) at these distinct faces gives an ordinary union bound C |E| exp(-c β N_parallel) on compatible pages with beta sufficiently large and controlled log(2+β)/N in the moment evaluation. The statement uses the original full-coupling Wilson action, not merely the deleted interface.

On a good orbit choose a ferromagnetic representative. Let v be the number of connector vertices and c_0 its number of connected components. The rigid sign assignments are the constant signs on each component (2^c_0 assignments). Their conditional probability r equals Z_rigid/Z_Ising. Every configuration modulo those componentwise flips corresponds bijectively to a choice of disagreeing edges on a fixed spanning forest. Disagreements cost at least 2J0 per such edge; additional graph edges can only increase the loss. Thus
```
0 <= 1−r <= (1+exp(-2J0))^(v-c_0)−1 =: epsilon_r .
```
The representative's sign choice cannot change r or the set of rigid configurations in the orbit; the latter consists exactly of all representatives with the good positive couplings. On the bad orbit set r=0. This is genuine restored-interface order in the static sign *conditional law*, not a statement about absence of gauge freedom, independent temporal signs, or mixing of the continuous variables.

## Source-weighted rare orbit using the normal transfer

Now choose the transfer direction x, normal to the spatial seam. All N_parallel plaquettes of a column {e,f} are then temporal-normal plaquettes on the **same** x-transfer step; the ordinary-time direction is transverse. The orbit-good test and r are functions of the seam's columns, hence of the variables of that one genuine Wilson step, including its integrated temporal-normal links. This avoids trying to insert a nonlocal event through many source windows. Reorient the original joint marked-face estimates (the native action is isotropic). Use compatible x-period N_normal, and place the complete native signed source blocks and their paid separated four-source pads away from the seam step. Let q_F, q_G denote their original normalized S_4 costs. This assertion is conditional on exactly those source placements; no short or colliding geometry is inferred.

Pointwise under the transfer integration the actual bad-column indicator is bounded by exp[-δ β N_parallel/2] exp[δ β Σ_t h_(ef,t)] for a fixed sufficiently small δ>0. The real tilted step is repeated through the original x-period to estimate its S_(N_normal) cost via the true joint marked moment; the same finite marked multiplicity conventions as in the existing rare-step argument apply. With N_parallel marked faces this costs at most exp(C_B N_parallel) before the first exponential factor. Positive kernel domination and the original even Schatten cycle then give for the actual one-step selector (a sum over columns suffices)
```
||T_(orbit bad)||_(S_(N_normal)) / Z_(N_normal)^(1/N_normal)
      <= C |E| exp(-c β N_parallel).
```
This use of one-step domination is justified even though the signed sources elsewhere are not pointwise positive. On good orbits 1−r<=epsilon_r, and on bad orbits it equals one. The whole one-step kernel for 1−r thus has normalized Schatten cost at most
```
delta = epsilon_r + C |E| exp(-c β N_parallel).
```
It follows by same-period Hölder with untouched q_F,q_G that the original normalized signed pairing changes by at most q_F q_G delta when multiplied by r. The identity-source case pays the partition change by delta. After positivity-preserving reweighting by r and re-normalizing, the signed pairing difference is at most 2 q_F q_G delta/(1−delta) when delta<1 (the original unmarked signed pairing is bounded by q_F q_G). For sign-invariant native source products, reweighting by r is exactly the result of retaining only the good rigid representatives inside each orbit: conditional expectation of the actual rigid-indicator equals r. In contrast for non-invariant sources multiplication by r is merely a permitted comparison, not the same as retaining sign representatives. No bound on E|FG| or coincident stress-trace norms is inserted.

This works for a fixed finite number of distinct compatible seam steps by telescoping their masks where required and preserving the genuine native blank allocations. For one physical seam with polynomially many connectors and N_parallel of order a^(-1), delta vanishes faster than any fixed power at logarithmic beta. This pays the **source-weighted sign exception at full interface coupling** on qualifying pages. It is not an approximation of all plaquette correlations by a ferromagnetic model.

## Remaining ambient problem

Even perfectly rigid signs leave all continuous holonomies and their interacting orbit marginal. Choosing a representative does not make that marginal a product, and the large Ising energy itself depends on the continuous orbit. Correlated exterior means and surviving neutral transmission remain possible. Neither the first inverse stress-trace moment nor any physical neutral gap follows. A next useful result must act on the continuous retained orbit/controller without replacing these source-weighted signed estimates by total variation. Internal independent review checked the reorientation of the transfer, one-step orbit selector, symmetry normalization and scope. [692 finite checks](verify-restored-wilson-interface-sign-rigidity.mjs) exercise the orbit and spanning-forest inequalities; they are not physical-limit simulations.
