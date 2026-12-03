# Vacuum-subtracted local magnetic Hessian of the temporal Wilson transfer

December 3, 2026. A magnetic test in the actual anisotropic Wilson family. For the true vacuum-normalized log heat trace, the quadratic error at zero spatial coupling is suppressed by a local closed-support Gibbs probability. This handles a second derivative, not continuation of its Taylor expansion to the physical isotropic point.

## Setup and bound

On the periodic cubic spatial lattice L≥8, let K be the temporal Wilson transfer with the Gauss projection, trivial kinetic eigenvalue one, and no spatial plaquettes. Gaussian or unconstrained link approximations are not used. Put r_j=I_(j+1)(β)/I_1(β), q=r_1^N, r=r_1⁴. For real coefficients h_p on the spatial plaquettes, take F=Σ_p h_p F_p, F_p(U)=Tr_fund(U_p), the unnormalized real fundamental character. The transfer for the corresponding real spatial Wilson perturbation is isospectral to
```
T_s = K^(1/2) exp(sF) K^(1/2).
```
The usual action constant drops from the vacuum-normalized ratio. Define D_N(s)=log Tr(T_s^N)−N log Λ_s, with Λ_s the actual largest eigenvalue. For q sufficiently small,
```
D_N'(0)=0,
|D_N''(0)| ≤ C N [ N + 1/(1−r) ] q⁴ Σ_p h_p².
```
For N≫β+1 the latter bracket is O(N). In particular, at fixed physical period, V=O(a^−3), β=O(log(1/a)), this entire quadratic correction tends to zero even for uniformly bounded coefficients h_p at every spatial plaquette. The same statement applies independently at a fixed positive shorter period.

## Exact local subtraction

Multiplying any spatial link by −1 commutes with K and preserves Haar and the gauge-invariant Hilbert space. The constant vacuum is even, and F_p has edge parity given by exactly its four links. Distinct plaquettes have distinct edge masks on the specified tori. This annuls all linear terms and every mixed p≠p' term at second order, both in periodic traces and in vacuum perturbation theory. It includes coincident time, for example Tr(F_p F_p' K^N)=0. Thus it suffices to use one F_p.

The constant vacuum is simple and separated on each finite lattice. Its first-order eigenvalue variation is zero. By Schur's lemma on the four plaquette links, F_p maps the vacuum to a unit fundamental plaquette excitation of K-eigenvalue r. Differentiating the eigenvector equation with the vacuum component removed, and including T_s''=K^(1/2)F_p²K^(1/2), gives
```
(log Λ_s)''|₀ = 1 + 2r/(1−r) = (1+r)/(1−r).
```
This energy denominator is explicit, not replaced by an assumed physical gap.

Let H be the reducing subspace on which the four marked link labels are trivial. It includes states carrying arbitrary labels on the other links, even at the adjacent vertices. Multiplication by F_p is an isometry H→G=F_p H: integrate the independent four Haar links, for which the product is Haar and the squared character integrates to one. The source is gauge invariant and does not change exterior labels. On each of the four marked links it introduces exactly the fundamental representation, so K(F_p v)=r F_p K v for v∈H. In particular G is reducing and orthogonal to H. Complete bases on H and G can be paired by this isometry, with arbitrary completion in degenerate eigenspaces. A spectral matrix element with one index in H has exactly this partner and no other.

Differentiation of the N periodic factors, using cyclicity, gives the periodic log second derivative
```
N Σ_(k=0)^(N−1) Tr(F_p K^k F_p K^(N−k)) / Tr K^N .
```
The k=0 term is the second derivative of one exponential, and both orientations of each paired transition are included. Write π=Tr(P_(H⊥)K^N)/Tr K^N. The part with at least one endpoint in H is exactly
```
(1−π) Σ_(k=0)^(N−1)(r^k+r^(N−k))
 = (1−π) (1+r)(1−r^N)/(1−r)
```
before multiplying by N. Subtract the Perron contribution and one loses only the omitted thermal fraction and the geometric wrap, at most ((1+r)/(1−r))(π+r^N). For the remaining both-outside pairs, the spectral weight is nonnegative. For each k the weighted arithmetic–geometric inequality and the row/column norm bound imply
```
Σ_(i,j outside H) |(F_p)_ij|² λ_i^(N−k) λ_j^k / Tr K^N
 ≤ ||F_p||² π ≤ 4 π .
```
This also works at k=0. No sign is asserted for the total vacuum-subtracted Hessian.

The [positive gauge-projected support gas](2026-12-03-gauge-projected-temporal-wilson-heat-trace.md) pays π uniformly in volume. An occupied marked edge belongs to a polymer containing it. Removing that polymer bounds its probability by its activity. Every polymer has at least four edges; rooted edge-animal counting and w=O(q) give π≤Cq⁴ after unioning the four marked edges. Also r^N=q⁴. Inserting these bounds proves the result. Independent internal review checked the Haar isometry, reducing decompositions, parity, periodic derivative and the weighted AM–GM estimate. [864 exact finite fusion-path checks](verify-temporal-wilson-vacuum-hessian.mjs) cover the algebraic allocation, not the full torus or continuum limit.

## Relation to prior work and remaining obstacle

[Billò et al., hep-lat/9601020, §§3.1–3.3](https://arxiv.org/pdf/hep-lat/9601020#page=9) already derive a periodic temporal-exact character expansion to the first nonzero spatial Wilson order. Equation (21) separates the terms, Eq. (28) treats a contact, and Eqs. (66)–(69) retain the two periodic arc lengths and bare four-link Bessel factors in the fundamental-pair contribution. Their calculation retains Polyakov angles in a periodic effective action. Neither the bare q⁴ factor nor the periodic susceptibility expansion is a novelty claim. The question tested here is the comparison to the true Perron eigenvalue and its local-error bound uniform in volume, not a claim that the periodic spatial expansion is new.

At nonzero isotropic magnetic background the independent link-center symmetries no longer commute with the transfer and the subspace H need not be reducing. Zero, first, and second Taylor coefficients cannot control the higher terms without a uniform interacting analytic/cluster estimate. This computation supplies an example of local vacuum cancellation beyond a global oscillation comparison, but it supplies no such remainder and no bound for the complete native stress-trace source, absolute low weight, missing inverse moment, or physical mass gap.
