# Exact exterior elimination of separated Wilson correlations

30 November 2026. Follow-up to [the exterior-gated influence estimate](EXTERIOR-GATED-WILSON-OBSERVABLE-INFLUENCE-20261130.md). Its difference-in-L² estimate cannot control a continuum-normalized action density. Here there is an exact alternative for separated correlations, with a precise limit to what the alternative establishes.

## Result 1: projected insertions preserve separated connected correlations

Use the reflected side-four layout and conditioned pair product law in the previous note. Q_i denotes the two editable links in pair i, H all untouched links, and P_i conditional integration of Q_i at fixed H and other pairs. Choose any active index set J(H) measurable in the untouched links, including either every pair or the set of incompatible exteriors. Set P_J=Π_(i∈J)P_i. For an observable A, let I_A be the deterministic set of pairs on which A can depend at fixed H. Suppose I_A∩I_B=∅. At fixed H, neither conditional integration nor J(H) changes what editable pairs an observable depends on. Product integration therefore gives both
```
P_J(AB)=(P_J A)(P_J B),     E[P_J A]=E[A],
Cov(A,B)=Cov(P_J A,P_J B).
```
The same argument factors any finite collection with pairwise disjoint editable-pair supports. It requires neither a small probability for J(H) nor independence among the gates. It is irrelevant if the two projected insertions become correlated through H; that correlation is part of the original answer.

A concrete test uses A_a=a^−4 Σ_(p∈D_0) w_p(f(θ_p)−E[f(θ_p)]), with deterministic real weights on a finite plaquette set D_0 (e.g. weights normalized to average one fixed physical spatial region at one time); B_a(t) is a time translate. Here a is the spatial/time lattice spacing in the isotropic model and f=1−cos. The a^−4 is a prescribed bare normalization, not proof that this insertion is the source-renormalized stress trace. If the edge supports of D_0 and D_t do not meet any common editable pair, then equality of covariances is exact at *that normalization*. In particular this holds when their supports have temporal separation greater than the stencil's temporal range, including across the periodic seam. For two disjoint choices of time separation t and t+Δ from the first insertion the difference of covariances also agrees exactly. Any valid source factors, additive constants, or deterministic finite linear combinations can be carried through the identity without introducing a rarity error; the source itself must still be identified and its limit justified. The translations used here need not preserve the specific tile origin: the equality is to the original covariance at every admissible separation, not a theorem that the projected insertions for different separations are exact one-site translates.

This is the conditional-integration principle used in [Lüscher–Weisz's locality and multilevel method](https://arxiv.org/abs/hep-lat/0108014), specialized here to the simultaneous two-link stencil and exterior-dependent gate. In this argument, the physically normalized comparison is exact, not obtained by comparing a tiny error to a divergent prefactor. The resulting observable is dressed by the local exterior of each touched pair. It is gauge invariant for the all-pair projection or for the angular gate, by gauge covariance of the marginals and invariance of that gate. Projection is not generally valid for overlapping insertions: taking A=B to be a private face trace yields loss E[Var(A|H)]>0 if its pair is always integrated (or E[1_(F_i) Var(A|H)]>0 for the incompatible gate with a strict open incompatible exterior). Thus separated-point correlation equality is not an equality of coincident source terms.

## Result 2: exact effective weight and a uniform local Laplace comparison

Take J=I for a fixed elimination geometry. Partition total action into S_ext(H) (terms not meeting editable links) and eleven-face actions S_i(H,Q_i). The law of H, relative to product Haar on untouched links, is exactly proportional to
```
exp(−β S_ext(H)) Π_i Z_i(H),
Z_i(H)= ∫_(SU(2)^2) exp(−β S_i(H,q)) dHaar(q).
```
Each Z_i is positive and depends only on the exterior of its eleven faces. Thus this elimination changes both the insertions and the Boltzmann weight. The resulting interaction is local on the stencil neighborhood but is not asserted to be a Wilson action on a smaller lattice; most original links remain. Dropping Z_i or replacing a conditional pair by a repaired link is not justified by the identity.

There is a uniform comparison to m_i(H)=min_q S_i(H,q). For β≥1,
```
m_i ≤ −β^−1 log Z_i ≤ m_i+(3 log β+C)/β,
```
with absolute C independent of H and volume. The lower bound is immediate with normalized Haar. For the upper bound, pick any minimizer and move each of its two coordinates along a great circle of speed d_x,d_y. The first derivative of S_i there is zero, including at degenerate minima. A private trace has absolute second derivative ≤ its coordinate speed squared. For the shared trace the product rule bounds it by (d_x+d_y)^2. Therefore |S_i''|≤5d_x²+5d_y²+(d_x+d_y)²≤7(d_x²+d_y²) along the product path. Points with d_x,d_y≤β^−1/2 have S_i≤m_i+7/β. Each S³ geodesic ball of radius s≤1 has normalized mass (2/π)∫_0^s sin²(u)du≥c s³ by sin(u)≥sin(1)u. The product ball has mass ≥c² β^−3. Integrating over it proves the bound. This bound for the *local free energy* does not replace the exact effective weight in a normalized covariance: the log-weight discrepancy can add up over a large region, and the bound gives no decay of interactions under successive elimination.

Independent finite replay returned a maximum discrepancy <2×10^−15 for the separated identity over 64 pairs of exterior-dependent gates of a binary product law, and an overlapping variance loss of 0.16 for the single shared editable coordinate. These fixtures check the projection algebra, not a continuum limit. The exact Wilson-law factorization uses the already verified disjoint-pair plaquette geometry.

**Pass:** eliminate a specified class of microscopic variables from separated gauge-invariant two-point functions without any physical normalization loss. **Not passed:** a decay bound on the remaining exterior covariance, or repeated blocking at physical scales. Next check which actual effective-weight interactions are generated across the separator for the second elimination and whether they admit a quantitative connected bound. No continuum gap or novelty claim.
