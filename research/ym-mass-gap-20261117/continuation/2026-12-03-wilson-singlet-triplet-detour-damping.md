# Actual Wilson two-word damping when retained detours mix singlet and triplet

December 3, 2026 UTC. Track A / C. The [plaquette-independent link layer](2026-12-03-uniform-wilson-polynomial-multihit-block.md) permits the exact compact conditional integration below in the **unchanged** homogeneous four-dimensional SU(2) Wilson law. The result controls two specified, partly overlapping raw Wilson words and their pairing with a separated reflected source. It is not a bound for the complete normalized stress trace or for a perimeter-normalized loop.

## A two-copy channel that can retain a singlet

Consider two closed SU(2) words based at a common point, with the same n selected links in the same cyclic order, each traversed once and with matching orientation in both words. No plaquette contains two selected links. Between successive selected links let V_i,W_i be the two retained path transports with common ends. Write x_i=Re(V_i W_i^-1), d_i=sqrt(1−x_i²). These are gauge invariant. Condition on the entire true exterior of the selected layer. Its joint law is neither altered nor assumed independent.

The product of the two normalized real fundamental traces is the normalized trace on C² tensor C². In the 0⊕2 SU(2) decomposition, exact conditional expectation of each shared selected transport is
```
K_i=P + kappa_2(beta s_i) R_i Q,
```
where P is the antisymmetric singlet projection, Q=I−P, s_i is its staple length in [0,6], and R_i is unitary on Q: a rotation by the staple direction in the triplet. For zero field its triplet coefficient is zero. Matching inverse orientation just takes the corresponding adjoint. This follows from centrality around the staple direction and Schur orthogonality. The coefficient of the singlet is **one**, not the product of two fundamental attenuations. Write λ=kappa_2(6 beta). From monotonicity and I_1(b)−I_3(b)=4I_2(b)/b, 1−λ²≥c/beta for beta≥1 (see [DLMF recurrence](https://dlmf.nist.gov/10.29.E1)).

At gap A_i=V_i⊗W_i, the singlet overlap is x_i, since (V⊗V) fixes the singlet and its reduction on either carrier is I/2. Thus ||Q A_i Ω||=d_i for a unit singlet Ω. Two adjacent conditional factors with this gap satisfy
```
||K_i A_i K_(i+1)||² ≤ 1−(1−λ²)d_i²/16 .
```
For a unit v the norm loss is at least (1−λ²)(||Qv||²+||Q A_i K_(i+1)v||²). If ||Qv||≥d_i/4 the first term suffices; otherwise ||Pv||≥sqrt(15)/4 and the second norm is at least d_i(sqrt(15)−1)/4. Grouping disjoint adjacent pairs and using ||A_j||=1 gives
```
|E[L L'| exterior]| ≤ exp[−(c/beta) sum_(i in J) d_i²],
```
for every tested disjoint gap set J, with an absolute c>0. Here L,L' are the two raw normalized trace observables, not separately perimeter-corrected quantities. The bound need not hold for an arbitrary joint word with different selected-link ordering.

## Private retained hinges give a genuine original-law average

Suppose each tested gap has one private retained hinge, traversed once in exactly one of its two words and absent from all other tested gap mismatches. Require the hinge set to be plaquette-independent itself, not necessarily independent of the original selected set. In the ORIGINAL Wilson law condition on all links other than the hinges, including the initial selected layer. Each hinge is then an independent compact quaternion under its own exact vMF single-link bath, with concentration b∈[0,6 beta]. Its squared gap mismatch has the form 1−(v·t)^2 with a fixed unit t in its vMF chart (quaternion left/right multiplication and conjugation are isometries).

Choose a unit p orthogonal to both t and the vMF axis. Then d_i²≥(v·p)^2 and the latter conditional second moment is r(b)/b (at zero 1/4), where r(b)=I_2(b)/I_1(b). The identity follows by angular symmetry and integration by parts; it is bounded below by c/(1+beta), using r(b)→1 and positive continuous r(b)/b near zero. For any fixed θ>0,
```
E[exp(−θ d_i²/beta)| all nonhinges]
 ≤ 1−(1−exp(−θ/beta)) E[d_i²| all nonhinges]
 ≤ exp(−c_θ/beta²).
```
The first bound is the secant inequality on d_i² in [0,1]. By the private incidence assumption and the exact conditional product of these hinge baths, the actual expectation of exp[−θ sum_J d_i²/beta] is at most exp[−c_θ |J|/beta²]. Although the first calculation conditions on the initial selected layer's complement and the second on the hinges' complement, they are **not** assumed to commute: the first upper bound is an exterior function and the second merely integrates that function under the same original marginal by the tower property.

An explicit nonaliasing geometry exists: take selected forward x-links at x=4j on a common straight outgoing rail. For intervals from x=8i+1 to x=8i+4, one path advances straight and the other goes one step in y, advances three steps, then returns to y=0. Other gaps can be common. Each first vertical step is private, and such hinges are separated by eight lattice units. Close both with a common return displaced one step in a third coordinate, so the loops are contractible if embedded away from periodic wrap. The full geometry and stencils may be inside one open reflected half if sufficiently much clearance is provided.

In particular the original L² norm of E[L L'|exterior] is bounded by exp(−c' |J|/beta²). If centered real F is on the opposite open reflected half with full stencil clearance, reflection positivity bounds the signed overlap |E[F L L']| by sqrt(E[F θF]) exp(−c' |J|/beta²). No coincident source budget or independence of the entire exterior is assumed. Long corridors with |J| proportional to 1/a under logarithmic beta yield a superpolynomial small **raw paired word** contribution.

## Mandatory identical-path control

If V_i=W_i throughout, every gap preserves the singlet. Conditional product trace is 1/4 plus a triplet part of magnitude at most 3 λ^n/4. In this case each separately conditioned fundamental trace goes to zero in absolute value as n/beta→∞ while their conditional covariance tends to 1/4. Thus increasing length or counting selected links cannot itself bound a replicated neutral observable. In the private-detour case it is the actual mixing of singlet and triplet at unmatched retained gaps that pays the upper bound. Neither result controls sums of coherent common-path contributions in the renormalized stress source; dividing by perimeter factors or changing normalization is not justified.

Internal referee checked the two-copy algebra, two-step norm loss and the private-hinge averaging hypotheses. [Fixtures](verify-wilson-singlet-triplet-detour.mjs) include 29,376 two-dimensional numerical norm cases and 72 exact nonaliasing coordinate/conflict tests. They are not simulation of the full Wilson law. Representation decomposition and Bessel methods are standard. No mass-gap, physical threshold or priority claim.
