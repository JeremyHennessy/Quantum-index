# An exact regular coherent soft direction of the retained Wilson action

Track A C/D1 · falsification of a uniform static action-curvature mechanism. Original isotropic compact SU(2) Wilson law on the periodic L⁴ lattice (L≥4), with the full SO(3) link field retained and center signs integrated exactly. A gauge-horizontal direction on genuinely regular, nonflat fields has arbitrarily small action curvature while the signed electric–magnetic conditional plaquette readout detects that direction at leading order. Neither statement is a physical spectral measurement.

## 1. Regular coherent fields with exact soft curvature

Let 1,2,3 be spatial and 4 time. In unit quaternion conventions take constant link lifts
`U_1=exp(iδ), U_2=exp(jδ), U_3(t)=exp(kt), U_4=1.`
The symbols i,j,k are distinct imaginary quaternion units. For rotations about perpendicular axes the half trace of the commutator of exp(iα),exp(jγ) is 1−2 sin²α sin²γ. This follows by conjugating j around i through angle 2α and taking the real component after multiplying by exp(−jγ).

At t=0 the projected gauge stabilizer is trivial for all sufficiently small generic δ≠0: it is determined by the gauge value at one vertex and that value must commute with the two based periodic holonomies. Their SO(3) rotation angles are 2Lδ about the different coordinate axes, neither zero nor π by choice. The only common centralizer element at such angles is the identity. The 12 faces have real deficit 2 sin⁴δ, so the fields are genuinely nonflat but arbitrarily close to the weak-curvature region. The derivative X in direction 3 is horizontal: infinitesimal gauge motion on a link with U_3=1 is the difference of the two vertex generators, and its scalar product with constant X sums to zero on the periodic lattice. There is no use of the singular orbit at δ=0 to define this tangent. With the product metric in which each quaternion generator has unit norm, ||X||²=V=L⁴. The path is an ambient geodesic at t=0, and the quotient Hessian of an invariant function on a horizontal tangent equals the ambient Hessian by the Riemannian submersion on the regular stratum.

With the [periodic center lift](https://arxiv.org/abs/hep-lat/0009011), write w_p for the real trace of the chosen lift and ε_p for the product of four link signs. The projected density is proportional to
`Z(w)=Σ_sign exp(β Σ_p w_p ε_p), S_eff=−log Z(w)+constant.`
This exact representation retains the periodic sign constraints without extra projection or winding truncation. Along the specified path all w'_p(0)=0, and w''_p(0)=−4 sin²δ exactly for 13 and 23, zero otherwise. Thus the sign covariance part of the Hessian drops out **because the first derivatives vanish**, not because the center variables are neglected:
`Hess S_eff(X,X)=4β sin²δ E_w[H], H=Σ_(p of orientations 13,23) ε_p.`
For small δ all w_p≥0. For incident sign ε_p, remove its own weight and expand the remaining positive-temperature factors as cosh(βw)(1+ε tanh(βw)). The expectation without its own weight is nonnegative: every term remaining in either sign sum is a Walsh monomial with integral zero or positive. Reinstate the plaquette factor and get E_w ε_p=(m+τ)/(1+τm)≥τ=tanh(β w_p). As w_p=1 here, the quotient Rayleigh curvature lies in the interval
`8β sin²δ tanhβ ≤ Hess S_eff(X,X)/||X||² ≤ 8β sin²δ.`
At any fixed L and β>0 this can be arbitrarily small on regular positive-measure neighborhoods of arbitrarily low plaquette deficit, with appropriate neighborhood radii depending on L,β,δ. No lower bound on their measure uniform in volume or β is asserted. Thus discarding only genuine singular or large-curvature fields cannot produce a pointwise strictly positive lower bound in all physical horizontal directions. This is for S_eff, not for a vacuum-transformed drift or action plus orbit-volume term.

## 2. The projected native signed plaquette readout sees the direction

Let σ_p=+1 for spatial faces and −1 for temporal ones, and define the unchanged Euclidean signed plaquette variable after conditioning by
`F(w)=β E_w G_w, G_w=Σ_p σ_p w_p ε_p.`
For signed deficits rather than traces change the overall sign and add the fixed constant. The scope is the sum on the full original Euclidean torus; it is not the midpoint spectral mark or its physical normalization. Since the first derivatives vanish,
`−F''(0)/(4β sin²δ)=E_w[H]+β Cov_w(G_w,H).`
At fixed L and β as δ→0, the sign system tends to its original fully axis-symmetric w=1 law. Put S,T for the sums of signs over the three spatial and three temporal orientations respectively. By axis invariance, their variances are equal: each has three diagonal orientation pairs and six ordered pairs of distinct orientations sharing one axis. Thus Cov(S−T,S)=Var(S−T)/2. The two terms contributing H are two of three equivalent spatial orientations under spatial permutations, so Cov(S−T,H)=Var(S−T)/3. The limit of the displayed readout coefficient is therefore
`2V μ + (β/3) Var(S−T) ≥ 2V tanhβ > 0,`
where μ is the common single-face sign mean at w=1. This includes the conditional response cross term rather than assuming it small or of a favorable sign at arbitrary δ. Continuity yields a genuine nonzero signed response on the declared regular nonflat family for all sufficiently small nonzero δ at each fixed regulator and β. It does not justify uniform bounds on the response coefficients or control of the ambient stress covariance.

## Decision

The finite-shift and static-Hessian tools cannot be turned into a uniform strictly convex retained ordinary action by deleting rare strongly curved configurations or singular gauge orbits. Weak coherent regular directions remain available and are detected by a signed original plaquette readout. This is an exact interacting configuration/conditional identity, not a Maxwell emulation, but a gapped theory can still have low potential curvature on selected fields; quantum kinetic, entropic, orbit-volume and volume effects remain. Do not infer gaplessness or claim an infrared source lower tail. Pivot toward a state-weighted dynamical estimate for the native transfer and complete normalized source. Maxwell, log-soft spectra, hidden states and absolute-versus-relative normalization controls remain in force.

[Exact replay](verify-wilson-regular-coherent-soft-direction-2026-12-20.mjs): 107163 exact checks for rational quaternion commutators and axis-symmetrized signed covariance identities. Gauge regularity, the covering metric, sign expectation bound and finite-volume limiting argument are analytical, not measurements or external review.
