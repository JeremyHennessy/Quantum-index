# True coherent magnetic rotor fluctuations contract through a fixed physical slab

2026-12-02 UTC. This is a conditional, nonperturbative estimate under the actual isotropic Wilson law. It controls coherent **common rotations of many live edges** across separated slices, with errors that can be paid at physical trace normalization. It does not control the exterior-induced conditional means and is not a proof of decay in the surviving physical sector.

## Exact actual coherent variables

Work on an actual compatible four-dimensional periodic Wilson page with N slices. Choose the same m spatial links in every slice, spaced so no spatial plaquette contains two, and with a fixed spanning tree in each spatial slice avoiding the chosen links. For example use a sufficiently sparse grid of parallel links and keep an unmarked column to connect transverse trees. Express the live links in the rooted coordinates of these inactive trees; at fixed inactive data this is a left/right Haar translation on each link. In each slice let x_t be one representative live link in these coordinates and write all rooted live links as x_t Z_(t,e). Keep the relative records Z, all inactive spatial links and all temporal links, denoting these combined data by W. In the reference Haar law, the x_t variables at fixed W are independent Haar. Root gauge conjugations only change common coordinate frames; the claimed price identities are invariant.

The actual conditional density in these variables is exactly proportional to
```
exp[β Σ_t {S_t·x_t + x_tᵀ A_t x_(t+1)}].
```
There are 4m true spatial plaquettes incident to the live edges in each slice, each linear in one x_t with unit real-four-vector coefficient; S_t is their sum and |S_t|≤4m. The m varying temporal faces per layer each have one live link on both adjacent slices; their real traces are bilinear quaternion expressions with orthogonal coefficient matrices (allowing inverse orientations). Their sum defines A_t with ||A_t||≤m. All other faces remain fixed. This is the genuine conditional compact Wilson chain, not an independent model of the original local curvature field.

## Good coefficient geometries in the true law

Fix a sufficiently small constant η>0. On the true-law event B that, on every slice and adjacent layer, the respective marked spatial and temporal prices each sum to at most ηm, one has
```
|S_t|≥(4−η)m,
|x_t−q_t|≤sqrt(η/2),           q_t=S_t/|S_t|,
q_tᵀ A_t q_(t+1)≥(1−η−sqrt(2η))m.
```
Indeed S_t·x_t≥(4−η)m and |S_t|≤4m imply the first two. The temporal sum bounds x_tᵀ A_t x_(t+1)≥(1−η)m; replacing both unit vectors costs at most m times their two chord errors. Importantly the first and third properties define a **W-measurable** good-coefficient event H. No conditioned probability of B uniform over W is assumed. The [actual joint action moment](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md), applied to each full marked face set then unioned, gives
```
P_actual(Bᶜ) ≤ C N exp(−c_η β m)
```
for large β on the stated compatible pages with log(2+β)/N bounded. This charges the true price sums, not an assumption that every ancestral noise is quiet.

On H, truncate each x_t to the fixed cap chart x_t=(sqrt(1−|z_t|²),z_t) in the frame q_t, |z_t|≤r=1/10. Denote this product event by C. For η sufficiently small, B is a subset of H∩C. Thus both the probability of Hᶜ and the **averaged** true conditional probability of leaving the caps are paid by the same original-law exceptional event. The cap is not assumed likely for each possible exterior.

## Uniform contraction of the retained coherent fluctuation

For given W∈H and all other capped variables, the single-site conditional remains a vMF tilt restricted to this cap, with field h_t=S_t+A_t x_(t+1)+A_(t−1)ᵀ x_(t−1). Its longitudinal component along q_t is at least
```
(4−η + 2(1−η−sqrt(2η)−2r))m > 5.5m
```
by the measured alignments. In the z chart the potential is
```
−β h_t·(sqrt(1−|z|²),z) + (1/2) log(1−|z|²)
```
on the Euclidean ball. The Haar term is precisely the chart volume factor. The Hessian is at least 5βm I for βm sufficiently large by the longitudinal bound and the bounded Haar Hessian on the fixed ball. Changing one neighbor along a line segment in its z ball changes the potential's gradient, per unit neighbor velocity, by at most βm/(1−r²). The same curvature lower holds throughout this interpolation.

The strongly log-concave conditional Poincaré inequality on the convex ball ([Brascamp–Lieb](https://doi.org/10.1016/0022-1236(76)90004-5)) therefore bounds the derivative of a 1-Lipschitz conditional expectation along that neighbor path by 1/[5(1−r²)]<1/4. In detail, differentiate the normalized expectation to its covariance with the derivative of the potential, then apply Cauchy–Schwarz and the Poincaré bounds to the two variances. Smooth approximation extends to Lipschitz tests. Kantorovich duality gives this same influence coefficient in W1. Only the two actual neighboring slice rotors enter the conditionals.

For an observable G of rotor slices J with separate coordinate Lipschitz seminorms L_j, and arbitrary bounded F of rotor slices I at cyclic graph distance d≥1 from J, apply [Dobrushin comparison](https://arxiv.org/abs/1308.4117) to the already capped law conditional on the I coordinates. Two boundary assignments change the expectation of G by at most C (Σ_(j∈J) L_j) 2^(-d): the sum of two nearest-neighbor influences is ≤1/2, and every path from J to I has length at least d in the periodic geometry. Covariance with F is thus at most C||F||∞ (Σ L_j) 2^(-d). The chart is only used for this conditional estimate, not for an ambient Gaussian approximation.

In the untruncated Wilson conditioning, the difference between a bounded two-point covariance and its cap-conditioned counterpart costs at most C||F||∞||G||∞ Pr(Cᶜ|W) on H, by total variation of a conditional event. On Hᶜ use the trivial bound. Averaging under the actual isotropic law yields
```
E_actual |Cov(F,G | W)|
 ≤ C||F||∞ [2^(-d) Σ L_j + ||G||∞ N exp(−c_η β m)].
```
The displayed norms and Lipschitz sum may be uniform bounds over retained data. For signed native smears with a fixed finite bare stencil and polynomial cutoff envelope the same polynomial bound applies to the appropriate rotor-coordinate Lipschitz sum, since each active raw link is a unit translation of one x_t and the stencil has fixed degree. Keep all physical prefactors. At fixed positive physical separation d~a^(-1), m may grow on a fixed physical cross-section (e.g. log(1/a) or denser), so both errors can be smaller than every mesh power at the logarithmic Wilson clock. The actual full normalized testing geometry must still fit the specified separated slice supports.

## Remaining obstruction

This controls the genuine common-rotor **conditional fluctuation** in a nonlinear Wilson field, not a perturbative flat approximation, and goes through fixed physical separation even at the normalization of polynomially bounded sources. No estimate was obtained on Cov(E[F|W],E[G|W]). W retains all relative link data, correlated curvature and the inactive environment; a neutral correlation can remain wholly there. This is why even the physical length of this result does not establish D1 or a gap. The [full-volume precision countercontrol](2026-12-02-physical-trace-hidden-under-full-volume-thermal-closeness.md), transverse Maxwell and logarithmically soft gapless spectra are consistent with damping such conditional fluctuations. The decisive next study must bind the exterior-induced means or change the mechanism, not reapply this conditional chain where those means are essential.

Independent internal review checked the genuine conditional law, actual exceptional-set charge, convex caps, cyclic influence and physical source envelope. [195 finite checks](2026-12-02-verify-coherent-magnetic-rotor-slab.mjs) cover explicit constants and the cyclic comparison recurrence, not interacting lattice simulation or a mass-gap certification.
