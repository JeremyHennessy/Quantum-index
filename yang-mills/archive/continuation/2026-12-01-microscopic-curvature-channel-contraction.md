# A cutoff-uniform loss of information for one actual curvature measurement

**Scope:** stationary Wilson history at fixed dyadic spatial regulator first, then varying cutoff, using the [true vacuum chessboard bound](./2026-12-01-vacuum-chessboard-latent-failures.md). The same proof applies in any true Wilson regulator with that stronger fixed-moment input. This is a source-specific comparison, not a uniform adjacent full-shell norm and not a physical correlation rate.

Fix a face p and select one of its four links e. Let E be the sigma-field of all other full SU(2) links, and D=β(1−Re U_p). At every fixed spatial lattice and β, the single-link heat-bath specification survives the stationary limit: in the finite thermal measure the conditional expectation of a bounded continuous test of the link is the same continuous function of the local staples; test the identity against finitely supported continuous outside functions, pass to the fixed-regulator cylinder limit, and use a monotone class for the rest. No uniform convergence rate is required. The DLR identity can be evaluated in the ungauge-fixed lift of the stationary history, or with the equivariant gauge-invariant tests that determine the present variance.

## Actual one-link residual and moment scale

Given E, X=U_e is a tilted unit quaternion with strength κ≤6β. The face trace is X·B for a unit staple B. The least eigenvalue of the quaternion covariance for any tilt κ is at least c/(1+κ)²: compact κ intervals follow by positivity, and the two eigenvalues along and perpendicular to the axis behave as 3/(2κ²) and 1/κ. This is the same polar computation as in the [single-link signed Gram](./2026-12-01-wilson-signed-curvature-innovation.md). Consequently

    Var(D | E) ≥ β² c/(1+6β)² ≥ c′,  for β≥1,

uniformly even when the external staples are frustrated.

For the true stationary law the stronger bad-cube estimate has base min(1,exp(C−cβρ²)) before any auxiliary variables. Integrating its single-plaquette implication gives E[D²]≤C′ independent of β and dyadic spatial size. For example the Frobenius chord squared is 4(1−Re U_p); integrate the exponential tail up to its fixed chord threshold and use that same threshold bound above it, with D≤2β. This uniform second moment, rather than the weaker log² bound for arbitrary thermal boxes, is essential here.

## The loss persists for the quotient measurement

Let A=β(1−|Re U_p|). Since P(Re U_p<0)≤C exp(−cβ) in the true stationary law and |D−A|≤2β on that event, ||D−A||₂≤Cβ exp(−c′β). Let F be E[D|Q_loc] for any local quotient window including all quotient links of p. The variable A is already measurable there, so ||F−A||₂≤||D−A||₂. Thus the original D, its quotient-only projection F, and A have the same lower residual norm up to O(β exp(−c′β)), via the contraction of I−E[⋅|E]. For any G measured without access to e, Cauchy–Schwarz and total variance imply that for all sufficiently large β,

    |Cov(F,G)| ≤ ρ_0 sqrt[Var(F) Var(G)],   with ρ_0 < 1 independent of β and volume.

Indeed the E-residual variance of F is bounded below by a strictly positive constant, and Var(F)≤Var(D)≤C′. The same conclusion for D or A follows in the same way; if a mark is constant the covariance is zero. This is an actual loss for a specified microscopic gauge-invariant source, not just an abstract energy bound on a macroscopic cut.

For a packet of separated faces each with a private selectable link such that no plaquette contains two selected links, summing the conditional innovations gives the lower variance c′Σ weights² for the original weighted action. This does not give a cutoff-uniform *fraction* of its total variance without a matching packet-scale upper bound. A smooth physically normalized packet may have a large collective component or important weighting cancellations. No multiplication of the single-mark factor across shells is justified: the conditional expectation of a microscopic energy need not remain in that source class. The finite-grid contraction thus does not advance the spectral claim by itself.

**Next:** choose a physically normalized packet and calculate whether the piece erased locally is a nontrivial fraction of the separated, rather than coincident, spectral norm. If the loss is entirely ultraviolet noise, keep it out of the rate estimate instead of multiplying it.