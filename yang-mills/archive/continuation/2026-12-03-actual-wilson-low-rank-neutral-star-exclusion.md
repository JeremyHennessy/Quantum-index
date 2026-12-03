# Five relative Wilson faces exclude low-rank neutral selections across broad thermal labels

December 3, 2026. A genuine interacting Wilson estimate prices a prescribed small-dimensional family of **gauge singlets that may survive every tested proper-subset constraint**. It need not be a fixed irrep, a thin thermal shell, or a soft-charge subspace. The estimate is uniform under the stated dimension bound, but does not price the full neutral survivor space.

## Subspaces and actual transfer

Use the [original positive compact Wilson midpoint](manuscript-partial-color/MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion), T=R*R, A=RR*/Λ, Λ=||T||, on the declared compatible nondegenerate torus. Select m stars with spatial graph distance at least four, using simple local plaquettes. Orient the six incident links of each star outward. For each tuple n⃗ of highest weights with n_i≤B√β take any predetermined subspace W_(v,n⃗) of the central singlets Inv(⊗ V_(n_i)), and keep every external endpoint factor. Zero subspaces are allowed. Let P_v be its orthogonal projector on the star links, and P=∏_v P_v. These commute across stars. They also commute with all site gauges: the central range is invariant, and independent right actions at each external endpoint commute with the test. No state or transfer information enters the definition of the predetermined W. The fixed-graph tensor decomposition is classical, e.g. [Baez](https://arxiv.org/abs/gr-qc/9411007).

The finite-rank star diagonal in the normalized Haar connection representation is constant: independent right translations of the six links act transitively and commute with P_v. Its value is the exact Haar trace
```
D_v = Σ_(n⃗) dim W_(v,n⃗) ∏_(i=1)^6 (n_i+1).
```
In particular if dim W≤r and n_i≤B√β, then D_v≤C_B r β⁶, with no restriction on the widths or on the number of distinct tuples beyond that broad thermal range.

## Five actual Wilson prices and the fiber estimate

The graph on six signed coordinate directions connecting nonparallel legs is K_(2,2,2). Select a fixed spanning tree (five edges). At v, for each tree edge select the elementary spatial plaquette through those two outgoing legs. Its other two links lie outside the selected star and all other marked stars in the admitted geometry. Different chosen faces can share star links at one star; they are not assumed independent under the Wilson law.

Freeze all links outside the union of stars. For one tree face the price has the form 1−Re(U_i B_ij U_j^(−1)), where the connector B_ij is now fixed (or use the reversed orientation). In a product Haar integral, successively integrate leaves of the tree. A leaf appears in just one remaining tree face, and the change of its link variable to that face product preserves Haar. Thus for the nonnegative Wilson action of the five tree faces at every star, the conditional Haar integral of exp[−(β/H)Σ h] is exactly the product of 5m one-link integrals. No stochastic independence of the exterior is required. Put E={βΣ h≤Hm}. For β≥H≥1 the radial SU(2) cap integral, plus Markov, gives
```
sup_exterior Haar(E | exterior) ≤ [ C (H/β)^(15/2) ]^m.
```
Integrate the fiber pointwise reproducing bound |P f(U)|²≤(∏ D_v)||f||²_(fiber) over its E-fiber, and then over the exterior. This gives
```
||P1_E||² = ||1_E P||² ≤ ∏_v [ C D_v (H/β)^(15/2) ] .
```
There are fifteen relative coordinates' dimensions, not eighteen: each of the five independent Haar face prices contributes three dimensions, leaving the common star rotation unmeasured.

## True bad-event price, with no period dilution

If E fails, one of the five face classes, consisting of one chosen plaquette per star, has scaled action >Hm/5. Within each class the m true spatial faces are edge-disjoint. Apply the [native marked midpoint action bound](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md) to each class for operator norm and the [repeated actual bad-event kernel](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md) on the original period for normalized S_N. Union of the five events gives an upper bound by a sum of positive forms; monotonicity and triangle bound the operator and Schatten norms of R*1_(Eᶜ)R/Λ by 5 exp[−(tH/5−C)m] in their original units. Polar transport yields the **squared** corresponding norms of 1_(Eᶜ) A^(1/2) in operator norm and normalized S_(2N). A one-time probability to the power 1/N would not suffice.

Consequently for each fixed ε>0 and D_v≤β^(15/2−ε) uniformly, choose H=C_ε log(2+β) to pay the bad part. At sufficiently large β the logarithmic term in the good part is dominated by the power slack, and for some c_ε>0
```
||P A^(1/2)|| ≤ C β^(−c_ε m),
||P A^(1/2)||_(S_(2N)) /(Tr A^N)^(1/(2N)) ≤ C β^(−c_ε m).
```
Use the original compatible period and log(2+β)/N bounded. This yields ||P Π_u||≤C e^(u/2)β^(−c_ε m) on the true band Π_u=1_[e^(−u),1](A). If the selected projector is inserted at a genuine eligible kinetic midpoint outside all signed source stencils and pads, its one-step defect R*PR/Λ has the squared normalized Schatten cost. Allocate precisely one original step; unchanged source windows keep their own paid budgets. At logarithmic running, m of order log(1/a)/logβ is enough for prescribed mesh powers inside the stated geometry.

## Scope of the advance

One may choose W entirely inside the exact simultaneous kernel of all soft proper-subset tests wherever that kernel exists. For example the retained equal-label counting theorem provides many such fibers at n comparable to √β; in addition arbitrary unequal-label fibers are allowed wherever independently available. Taking at most β^(3/2−ε) directions per tuple (up to fixed constants or slightly decreasing ε) is enough. This test therefore filters some genuinely surviving broad-label neutral families without asking for joint soft-projector angles. Selection of one such family is not a covering of the surviving sector: at equal label the full neutral multiplicity is of order n³, and the cap bound offers no gain when the weighted total D_v reaches order β^(15/2). It does not determine the native stress-trace source weights across that large multiplicity, or pay a join of arbitrarily many such selections. The unknown remains actual spreading/propagation in the complementary large neutral sector; there is no first-moment or threshold result.

Internal independent review checked the right-invariant rank, leaf changes, positive event-kernel union, and same-period norm allocation. [Exact finite checks](verify-low-rank-neutral-star-tree.mjs) verify 786,432 non-Abelian finite-group assignments as a tree-geometry fixture and 1,025 arithmetic rank-size cases; those are not compact Wilson simulations. No scientific priority is asserted.
