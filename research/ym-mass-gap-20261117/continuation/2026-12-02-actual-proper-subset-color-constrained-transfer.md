# Proper-subset color constraints are costly in actual Wilson propagation

2026-12-02 UTC. The [crossed color bound](2026-12-02-actual-midpoint-crossed-soft-color-pairs.md) needed different pair couplings. A separate geometric argument now bounds an **unchanged specified** soft partial color constraint. It uses actual magnetic faces rather than assuming the dynamics changes coupling order. The conclusion concerns specified projected transfers, not all surviving neutral propagation.

## A proper part of the gauge star exposes an actual magnetic face

Work at a genuine positive kinetic midpoint with transverse dimension three. At a vertex x orient all six incident spatial links outwards, inverting the incoming raw variables; these are still product Haar in the reference. Choose a nonempty proper subset S of those orientations. Join signed coordinate directions on distinct axes in a graph; it is the connected graph K_{2,2,2}. Thus there are nonparallel e∈S and f∉S. Choose their elementary plaquette in that quadrant at x. It uses exactly one of the selected star links, namely e. For vertices separated by at least four in lattice graph distance the exposed faces are edge-disjoint and cannot use another selected star's edge. Require nondegenerate periodic sides.

Simultaneously rotate every outward variable in S by the same left multiplication, leaving the complement untouched. At fixed inactive links choose V=U_e and Z_g=V⁻¹ U_g for g∈S minus e. These reference coordinates preserve product Haar, and the action is just left multiplication of V at fixed Z. Under site gauges, V transforms by its own two endpoint gauges, and Z by the respective neighbor gauges only. The Peter–Weyl projector on V thus commutes with the full gauge representation. Its index is the total representation of the proper subset, with possible multiplicity, not a cutoff on each individual edge. Given the inactive links and relative records, the exposed face is a one-link translated/inverted price in V independent of all the other active coordinates.

## Same-period bounds for the actual source

At M such vertices prescribe one subset each. Let P be the simultaneous spectral projector onto highest weights n≤J for these M commuting (different vertex) tests. The [actual midpoint cap and Haar uncertainty proof](2026-12-02-actual-midpoint-subthermal-electric-occupation.md) now applies without any change to magnetic geometry or the half-root moment. For E={βΣ_exposed faces h≤KM}, use the genuine same-period tail P_mid(Eᶜ)≤exp[−(tK−C)M]. On E the conditional Haar volume is at most [C(K/β)^(3/2)]^M. The conditional reproducing diagonal is D_J^M, D_J=Σ_(n≤J)(n+1)^2. Thus for any required A>0, first choosing K and then γ suitably, J+1≤γ√β implies

    ||P N_mid||_HS/sqrt Z ≤ e^(−A M)(||N_mid||_HS/sqrt Z + ||F||∞)

for the same physically normalized signed trace F and its complete reflected insertion N_mid. It holds at either qualified cut, with no absolute-energy restriction. This can remove an unchanged designated pair-singlet constraint if it occurs at sufficiently many exposed vertices. If only the number of tested vertices or the assignment of proper subsets is specified, one can control the **sum of squared norms** over such assignments (binomial times at most 62^M for fixed size, paid by increasing A). The projections for different subsets at the same vertex need not commute; this is not a bound for their noncommuting join or an assertion about an unmeasured joint event.

## Actual projected propagation relative to the transfer top

The [midpoint cap event operator bound](2026-12-02-actual-midpoint-subthermal-electric-occupation.md) also applies to these exposed faces before taking a thermal trace:

    ||R* 1_(Eᶜ) R|| ≤ Λ exp[−(tK−C)M],    T=R*R, Λ=||T||.

Recall why: the half-root bridge bound dominates the kernel by C^M times an endpoint action exponential times the weakened normalized kinetic transfer (retain the original single-link normalization factors). Monotonicity of every normalized Bessel coefficient puts the weakened transfer below T in form. For the positive kernel sandwich use ||e^(sA) T'||≤||e^(sA) T' e^(sA)||^(1/2)||T'||^(1/2); the [localized transfer action tilt](2026-12-02-actual-low-transfer-band-local-action-tails.md) pays the first factor relative to Λ. No PSD ordering of event indicators and kernels is needed beyond this use of the positive sandwich.

Write T̂=RR*/Λ on the physical midpoint Hilbert space. It is unitarily equivalent to T/Λ by the exact [midpoint polar map](2026-12-02-actual-site-to-kinetic-midpoint-trace-transport.md). For Π̂_u=1_[e^(−u),1](T̂), the cap error on its range is bounded by exp[(u−(tK−C)M)/2] using R T^(-1/2) on the original low band. Combine with Haar uncertainty as above:
 
    ||P Π̂_u|| ≤ e^(−A M)(1+e^(u/2)).

Consequently for each integer ℓ≥1, split at u=A M and get

    ||P T̂^ℓ|| ≤ 2 e^(−A M/2)+e^(−A M ℓ).

After enlarging A in the input, this is at most e^(−αM) for any fixed requested α>0 and sufficiently small fixed γ. For a corridor with specified such projections P_j at successive cuts separated by ℓ_j≥1 original steps, multiply these actual operator bounds. Its product norm normalized by Λ for every original step is at most exp(−αΣ_j M_j). This works even with sparse constraints repeated through a whole physical distance. For a fixed same endpoint vector φ in the physical transfer band E≤Ephys, its unmarked diagonal is at least exp(−a Ephys Σℓ_j)||φ||²; hence there is a relative diagonal comparison at fixed physical length for that qualified band. The product statement is **not** a same-period all-energy trace bound for inserting one sparse Fourier projector at every step.

## The irreducible alternative

For S equal to the full star the action is an actual gauge transformation and its charge is identically singlet on invariant states. The exposed face proof necessarily fails there. The physical neutral source can use the full Gauss singlet with thermal partial charges; no rule shows that it must encounter a specified low partial constraint at any cut. Both the real source estimate and the projected corridor estimate narrow a class of paths but do not bound unrestricted scalar covariance, the missing inverse moment or a gap. Kinetic representation degree and physical transfer energy have been linked only by the stated compression inequalities, not identified.

Independent internal review verified the exposed-face geometry, gauge action, true event-operator input and finite-band splitting. [3,530 finite arithmetic checks](2026-12-02-verify-proper-subset-color-transfer.mjs) are not an interacting simulation or a proof of unrestricted decay.
