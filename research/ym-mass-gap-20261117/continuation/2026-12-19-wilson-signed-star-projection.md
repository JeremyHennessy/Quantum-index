# Native Wilson star: classify local signed cancellation and retain an extensive lower bound

2026-12-19 UTC · Track A C/D1 · native isotropic four-dimensional periodic SU(2) Wilson measure, every side at least four. A static, exact conditional projection test of the signed plaquette-density mechanism. It is not a spectral lower bound or a claim about gaplessness.

For a fixed link e, give its six incident plaquettes deterministic coefficients c=(c₁,…,c₆), put F_c=βΣ_i c_i(1−Re tr U_{p_i}/2), and let B be the complement of e. Define L_B to be orthogonal projection in the conditional L² onto the three tangent components of the unit quaternion at e, measured relative to the direction of the total ordinary staple. Set L_B=0 if that sum has norm ≤5. This convention is only for defining the test on exceptional exteriors; it does not change the Wilson law or the source.

For c fixed and average c̄ we prove, uniformly in the torus and the link,
$$
 \liminf_{\beta\to\infty}\inf_{\Lambda,e}
 \mathbb E_B\left[\|L_B F_c\|^2_{L^2(\mu_\beta(\cdot\mid B))}\right]
 \ \ge\ \frac1{12}\sum_{i=1}^6(c_i-\bar c)^2 .
$$
At finite β equal coefficients have **exactly zero** projected component. Nonconstant coefficients cannot generically be assigned the even-channel gain of a mode-centred radial mark. For the signed density with c=+1 for all-spatial plaquettes and −1 for time-space plaquettes, each spatial link has four +1 and two −1 coefficients, so its lower bound is 4/9. A temporal link carries equal coefficients and its projection vanishes. This identifies both a real cancellation and a noncancellation. It does not identify this Euclidean anisotropy density with the complete physically normalized reconstructed stress trace.

## 1. Exact conditional signed identity before perturbation

Rotate/invert each complementary path so the six staples v_i are unit quaternions in the same two-ended gauge convention as the central u. Write S=Σv_i, S_c=Σc_i v_i and, on r=|S|>5, p=S/r. The original one-link conditional density is e^{βr u·p} against Haar. Resolve u=x p + ξ with ξ perpendicular to p. Conditional symmetry gives E_B ξ=0, E_B[xξ]=0, and covariance of ξ equal to E_B[1−x²]/3 times identity on the tangent plane. Hence the actual linear projection is
$$
  L_B F_c=-\beta\,\xi\cdot P_{p^\perp} S_c .
$$
On the round S³, Δx=−3x and |∇x|²=1−x². Integrate the divergence of e^{βrx}∇x to obtain βr E_B[1−x²]=3 E_B[x] and thus
$$
  \|L_B F_c\|^2=\frac{\beta\,\mathbb E_B[x]}{r}\,|P_{p^\perp}S_c|^2 .
$$
The exponential family has E_B x→1 uniformly for r bounded below by 5 (a fixed spherical cap near x=1 and an exponential energy deficit prove this). When c is constant, S_c=c̄S, so the projection vanishes identically for all allowed exteriors and β, not merely in a Laplace limit. This uses the ordinary Wilson one-link heat-bath algebra, not a new definition of the signed mark.

## 2. Resample the six true opposite links, not six invented staple fields

For each incident plaquette select its opposite parallel link f_i. They are translates of e by ±1 in one of its three transverse directions. Two of these translates are never nearest neighbors in their transverse coordinates (the sides≥4 hypothesis matters). Therefore a plaquette meets two of the seven selected links only when it is one of the six original faces at e. Each f_i has five other plaquettes that meet none of the other selected links. There are exactly 36 affected faces, six shared and 30 single. Change variables at f_i by the orthogonal map that returns v_i=s_{e,p_i}; the other three links in that face are fixed and orthogonal changes preserve sphere Haar. Conditional on the complement B₇ of the seven links, the exact Wilson density for u,v₁,…,v₆ is
$$
   \mathrm{const}\ \exp\{\beta[\sum_{i=1}^6 a_i\cdot v_i + u\cdot\sum_{i=1}^6v_i]\},\quad |a_i|\le5 .
$$
This is the true law, not an approximation of an independent exterior. If the sum of the actual 36 face deficiencies is ≤δ, then every v_i is within O(√δ) of the realized u and each a_i is within O(√δ) of 5u, by norm expansion. The exterior-measurable consequence is that the a_i lie within O(√δ) of a common length-five direction. The uniform Wilson cap/convexity estimate puts the probability of failure at O(log(2β)/(βδ)), using translation invariance separately for each face orientation. Choose δ=β^{−1/3}. No conditioning on the 36-face event is used to define the conditional law.

At aligned fields all links equal the common direction at the unique mode. In tangent coordinates the negative star Hessian in one color has centre entry 6, all six outer diagonal entries 6, and centre-outer entries −1; all remaining entries vanish. Its Schur complement at the centre is 5, and the outer covariance is
$$
       \operatorname{Cov}(Y_1,\ldots,Y_6)
       =\frac16 I_6+\frac1{180}\mathbf 1\mathbf 1^T
$$
in each of three independent colors. Close to alignment, the compact maximum isolation and the nonsingular Hessian give a unique true mode, and convergence of the β-scaled Gaussian chart uniformly over good B₇. Explicitly, the implicit-function theorem gives mode and Hessian convergence, Taylor with bounded third derivatives bounds the local density by a common e^{−c|z|²}, and the fixed outside energy deficit makes the outside integral exponentially small against the polynomial normalizer. Taking the marginal gives the actual outer law in these charts. This is the same elementary finite-dimensional method as the previous four-link comparison, applied here to a different exact actual star.

## 3. Common-mode removal is exact; centred color variance remains

For the function D(v)=P_{S^\perp} S_c, evaluate in frames at the true seven-link mode, and set d_β=√β D(v*) in the ambient R⁴. At exact alignment the differential of D on the outer tangent increments is Σ(c_i−c̄) y_i: the derivative of p subtracts c̄ times their common sum. On every bounded scaled outer ball the exact smooth derivative therefore gives
$$
   \sqrt\beta D(v(Y/\sqrt\beta))=d_\beta+\sum_i(c_i-\bar c)Y_i+o(1),
$$
uniformly along good exterior sequences; assume neither that d_β vanishes nor that it remains bounded. The projected covariance contribution of the shared Gaussian term 11ᵀ cancels precisely. The contrast sum retains variance Σ(c_i−c̄)²/6 in each tangent color.

On bounded outer balls the one-link multiplier E_B x/r from §1 tends to 1/6. If |d_β| diverges along a subsequence, the nonnegative conditional mean of the squared projection diverges on any fixed ball of positive probability. On any subsequence with bounded shifts take a further limit d, integrate on fixed balls with the uniform expansions and Gaussian densities, then enlarge the balls. The liminf is at least
$$
   \frac16\left(|d|^2+\frac36\sum_i(c_i-\bar c)^2\right)
   \ge \frac1{12}\sum_i(c_i-\bar c)^2.
$$
A sequence argument gives this lower bound uniformly over the shrinking good exterior sets. Integrating their original probabilities tending to one proves the claim without an independence assumption on distant exteriors.

## 4. A volume-normalized static consequence for the full signed sum

Write M for the total lattice sites. In any one fixed spatial direction, the graph whose nodes are that direction's links and whose edges denote sharing a plaquette has degree at most six. Greedy select an independent set I of at least M/7 links. Condition on the common exterior of I. The original action factors over these links; the six staples relevant to each selected link are determined by the common exterior. Their conditional tangent projections are centred and conditionally orthogonal, since no face meets two selected links. The projection of the full observable βΣ_p c_p(1−Re tr U_p/2)/√M onto their direct sum is exactly 1/√M times the sum of the separate projections: all the other face terms are conditionally constant for each component. Consequently for the magnetic versus time-space signs above,
$$
 \liminf_{\beta\to\infty}\inf_{\Lambda}
 \mathbb E\big[\|\text{conditional tangent projection of full signed sum}\|^2\big]
 \ \ge\ \frac{4}{63}.
$$
The same is a static variance lower bound for that full normalized sum, because the conditional projections are orthogonal to exterior-measurable observables. It does not survive as a bound on any particular Hamiltonian-energy shell without an actual comparison of this projection with the physical transfer. The estimate precludes an argument that the whole finite Wilson signed source is pointwise in the even local class. It does **not** preclude stress cancellation after signed cross terms, exact contact subtraction, or projection onto a physical band. Equal-coefficient uniform action is the opposite exact control: zero local projection does not erase its correlated exterior.

## Scope and precedent

The round-link conditional heat bath is standard; for example the Wilson staple reduction in [de Forcrand–Jahn, §2](https://arxiv.org/pdf/hep-lat/0308033#page=3). [Chatterjee's weak-coupling free-energy paper](https://arxiv.org/abs/1602.01222) is prior context for concentration and local Gaussian estimates. We claim no novelty for these methods. The signed star classification and explicit bound here apply to this particular native conditional projection. The leading Gaussian mechanism is already present in the Maxwell comparator. No proof of absolute spatial connected decay, the physical inverse moment, the virial/stress cancellation, or a common gap follows. After the paired and signed star failures, pivot from one-time local parity to actual two-time signed propagation of the full source, including the exact conditional component and the exterior means at both times.

[Exact fixture](verify-wilson-signed-star-projection-2026-12-19.mjs) verifies geometry on four periodic sizes, full rational inverse and signed contrast for all 729 ternary coefficient patterns: 63,038 checks. It is not a Wilson sample or peer review.
