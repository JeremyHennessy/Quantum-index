# Shared-edge isotropic Wilson plates: soft-shell weight for the actual local face mark

December 7 UTC · Track A C/D1. The [vertex-joined square chain](2026-12-07-wilson-square-chain-magnetized-spectator.md) transmits an angle bias without blank edges but not through repeated shared edges. The [single-row strip](2026-12-07-isotropic-logarithmic-period-seam-threshold.md) needed a logarithmically longer period to meet this comparator's fifth-inverse error budget at the unchanged local face. A filled two-dimensional spatial h×h square plate (one temporal direction) changes the local mode weight enough to pay the proportional shell at thermal period N proportional to h. The scalar mark and time-lag kernel are not rescaled to obtain this result.

## Actual compact law and the ordered weak-coupling limit

Use free spatial boundary, all h² spatial faces and every temporal link plaquette at the same β. Fix a maximal spatial tree (all vertical edges and the bottom horizontal row) on both slices. The h² free horizontal variables are successive prefix holonomies of the spatial plaquettes in each column: with vertical edges identity their adjacent products give the corresponding face holonomy. Haar is product in either system, by successive translation. At fixed h a large magnetic action confines every free chord by the triangle inequality from its column's face angles. At fixed temporal root twist, integrate the tree thermal increments, with their positive normalized Wilson densities, exactly as in the [filled square chain](2026-12-07-wilson-square-chain-magnetized-spectator.md); the only difference is that their sums now overlap.

To first order under the β^(1/2) chart, each elementary face increment is the sum, with orientation signs, of four independent link noises, plus the common adjoint rotation of the previous slice. This follows either by adding the linear chord differences after the tree-path substitution or by applying the plaquette curl to all independent increments; the linear gradient used to fix the tree cancels. The face covariance is therefore D=BBᵗ, where B is the oriented plaquette-to-link incidence. Two faces sharing an edge have opposite signs on it, so D=4I minus the nearest-neighbor adjacency in the square of faces, with Dirichlet convention (diagonal 4 even at the edge). It is positive definite. This is a full correlated Gaussian, not one independent oscillator per face. Fixed-h rescaled chord densities are bounded uniformly, tree densities have Gaussian tails, and the magnetic factors supply a Gaussian envelope in the face charts (or a fixed-h weaker envelope in free-chord charts). These facts give the fixed-h Hilbert–Schmidt limit, including local polynomial weights, by dominated convergence. The limiting kernel before the root projection has magnetic half weight exp(−||y||²/4) and Gaussian transitions of covariance D. Only one Haar rotation is used, so the physical kernel is its simultaneous singlet projection. Marked traces and the simple vacuum limit are then justified as in the filled square chain. No estimate here is uniform in h before the compact limit.

## Local acoustic counting and a vacuum fifth moment

The sine modes indexed by 1≤k,l≤h have
```
d_kl = 4 sin²(πk/[2(h+1)]) + 4 sin²(πl/[2(h+1)]),
ε_kl = arcosh(1+d_kl/2),  v_kl = d_kl/(2 sinh ε_kl).
```
The last two are the Mehler logarithmic ratio and one-coordinate variance. Let a index the two face coordinates and φ_kl(a) be the normalized product of sines. Then w_kl=φ_kl(a)²v_kl≤C ε_kl/h² and ε_kl is comparable to sqrt(k²+l²)/h throughout. For every site and E≤1, the local linear cumulative vacuum weight Σ_(ε≤E)w is ≤C E³: there are at most C(hE)² modes and each weight is ≤C E/h², including the empty range below the first mode.

Take the genuine compact mark Fβ=β(1−Re G_a), limiting to |y_a|²/2. Its centered vacuum correlation is 3/2 times (Σ w exp(−εt))². This equality remains physical after simultaneous projection because the mark acting on the vacuum is already invariant. Consequently its vacuum measure on (0,E] is ≤C E⁶ (both constituent mode energies must be ≤E). A dyadic decomposition gives a finite vacuum fifth-inverse cost on (0,1] uniformly in h in this ordered comparison. This is the lattice comparator's frequency measure, not the native four-dimensional stress measure.

## Original-period optical-free thermal shell

Let N/h→T>0, t/h→f in (0,T/4), both integer. On the genuine projected oscillator Gibbs law condition on the one retained rotation R. At either lag t,2t, the matrix covariance has vacuum term and all winding terms, of norm bounded by
```
C Σ_(k,l) w_kl ( e^(−t ε_kl)+ e^(−(N−2t)ε_kl) )/(1−e^(−N ε_kl))
  ≤ C_(T,f) h^(−3).
```
The denominator is separated from zero at these finite aspect ratios and the dimension-two exponential mode sum is finite by the displayed acoustic comparison. This estimate is uniform in the angle, so it does not approximate or discard the normalized projected angle law. Conditional means are independent of time by scalar rotation invariance, so covariance of the retained conditional means cancels in the lag difference. Gaussian Wick then gives the normalized projected lag difference between t and 2t at most C h⁻⁶ in absolute value.

For the positive physical Bohr measure on ω>0 (lower endpoint Gibbs weight), that lag difference integrates exactly
```
(e^(−tω)−e^(−2tω))(1−e^(−(N−3t)ω)).
```
At ω∈(0,b/h] the kernel is at least c_(T,f,b)(hω)² by the positive lower bound for (1−e^(−x))/x on bounded intervals. Thus ∫_(0,b/h] (hω)² μ_N(dω)≤C h⁻⁶; on every fixed interior window [a/h,b/h] its inverse-fifth cost is O(h⁻¹). This applies to all common energies for the declared comparator, not just the vacuum transition. For a window containing the first two-quanta singlet frequency strictly in its rescaled interior and a site whose coordinate fractions stay interior, the shell mass is also ≥c h⁻⁶. The vacuum→radial two-quanta mode has weight (3/2)w_11² and w_11 is comparable to h⁻³ there. Its thermal vacuum probability is bounded below because the unprojected relative partition ∏_(k,l)(1−e^(−Nε_kl))^(−3) is uniformly bounded, and projection can only decrease it. The lower bound uses no angle-conditioned term as though it were a physical energy.

For any fixed h,N the compact marked traces converge and the specified vacuum line gives an interior-window lower bound by compact spectral convergence; degeneracy can split, but the full isolated packet and weight converge. The upper bound can be transferred via the same **positive lag test**, choosing β(h) diagonally so its error is o(h⁻⁶). No unregularized inverse-fifth estimate follows for finite-thermal frequencies much smaller than 1/h; the kernel vanishes quadratically there. The comparison also does not reach a four-dimensional unsigned or signed stress source, fixed physical separation at logarithmic β, shared exterior means before plateau cancellation, or a physical threshold. Main implication: true shared-edge propagation does not force the single-row obstruction; transverse mode counting changes the budget. Next test the complete scalar gauge-invariant stress combination on a three-spatial-direction compact geometry rather than changing this mark's normalization.
