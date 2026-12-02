# The actual magnetic factor regenerates soft partial color from thermal labels

2026-12-02 UTC. This analyzes the magnetic factor of the same Wilson transfer on the partial-color orbits used by the [proper-subset constraint](2026-12-02-actual-proper-subset-color-constrained-transfer.md). It gives a quantitative large-jump upper and shows why it cannot suppress mixing across the typical thermal representation scale. It is not a bound on the complete magnetic evolution of the retained Gauss-singlet sector.

## Exact conditional orbit, with true bare good-set control

At a spatial site vertex rotate a nonempty proper subset S of outgoing-oriented link variables on their left by one unit quaternion g. As in the previous geometry there is at least one crossing face and only finitely many. A face containing both rotated edges is conjugated; one containing neither is unchanged. Each spatial plaquette crossing the chosen subset contains exactly one rotated occurrence (possibly read inversely), so its real trace is a linear form of g by cyclicity and quaternion inversion. Let k be the crossing face count and B the sum of its k unit coefficient vectors. At fixed all inactive and relative coordinates the true magnetic half-multiplier is a scalar independent of g times

    f(g)=exp[−βk/2 + (β/2) B·g],      κ=β|B|/2.

Changing the reference origin on the same orbit rotates B and preserves its length. Thus for the actual bare configuration, the event |B|<k/2 forces total crossing price to exceed k/2 for every point on its orbit. The [actual scaled face tail](2026-12-02-bare-neutral-star-center-fiber-adjoint-reduction.md) on compatible tori makes it O(exp(−cβ)) by a finite union of fixed positive price events. On other orbits κ is comparable to β apart from the fixed geometry. This typicality is for the original **site** Wilson marginal, not a claim about an arbitrary positive source tilt.

## Large-charge jumps are quantitatively expensive only beyond the thermal scale

After a Haar translation the angular dependence of f is an unnormalized central S³ weight of concentration κ. Its coefficients are a scalar times the positive vMF multipliers r_n(κ)=I_(n+1)(κ)/I_1(κ). Integrating the [Bessel slope bound](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md) to infinity gives r_n≤exp(−c n²/(κ+n)) for κ≥1. For κ≤1 use coefficient monotonicity or the compact radial integral. Relative to the pointwise orbit supremum f_max≤1, its absolute Fourier sum in degrees greater than N is bounded by

    C exp[−c N²/(1+κ+N)].

Indeed the contribution per degree is at most f_max Z_κ (n+1)^2 r_n(κ), with Z_κ≤C(1+κ)^(-3/2). Split n≤κ and n>κ (Gaussian and exponential tails), reserve half the exponent to sum the remaining coefficient budget, and use n≥N for the other half. The estimate survives left/right translates. Conditional inactive/relative coordinates make the global magnetic multiplier a scalar times this one group function. Clebsch–Gordan multiplication shows its piece of degrees ≤N can move an orbit weight by no more than N. Therefore for site orbit-spin projectors and true magnetic half-factor M,

    ||P_(≤J) M P_(≥K)|| ≤ C exp[−c (K−J)²/(1+β+K−J)],      K>J

(up to harmless constants for integer endpoints). This is an absolute operator-norm statement for M in the Haar Hilbert space, not a bound relative to the interacting transfer norm. At jumps of order sqrt(β) it does not tend to zero.

## Exact nonvanishing relative thermal mixing in the local constant row

The operator P_0 f from an orbit to its constants is the Haar linear functional with representing vector f. Its squared norm at input degree n is proportional to (n+1)^2 r_n(κ)^2. In the weak limit κ→∞ the probability weights obtained by dividing by their total, and putting t=(n+1)/sqrt κ, converge to the law with density proportional to

    t² exp(−t²),  t>0.

For the proof the central single-orbit angle density is proportional to sin²(φ) exp[κ(cos φ−1)]. Hence sqrt κ φ converges to the three-dimensional unit Gaussian radius, with uniform Gaussian domination after rescaling. The normalized character is sin((n+1)φ)/((n+1)sin φ); uniformly on compact scaled t the expectation converges to E[sinc(t |G_3|)]=exp(−t²/2) by angular averaging the ordinary Gaussian Fourier transform. The coefficient bound above provides a uniform Riemann tail, splitting at n=κ. Squaring, including multiplicity and summing yields the claimed density. Accordingly every fixed positive-width thermal input band carries a strictly positive limiting fraction of the **constant-row** squared norm, even though the same row is absolutely small when the unnormalized magnetic multiplier is concentrated. This same relative statement applies to the actual good site orbits with κ comparable to β; taking two fixed inner bounds on κ/β also works for bands expressed in sqrt(β) units.

## Scope and next decision

Large angular jumps are controlled, but thermal degrees can regenerate soft partial charges with nonvanishing relative local weight in the real magnetic factor. A claim that magnetic mixing is uniformly small within the only band still visible to the normalized source would be unjustified. The row is a conditional Haar calculation with all relative fields fixed: it gives neither a lower bound for transition from each invariant state nor an upper/lower on the normalized trace overlap. In particular, combining the row with partial-charge screening still needs an interacting comparison transferring actual source mass across repeated slabs, not a statement about a chosen direction in one fiber. No inverse moment or physical threshold follows.

Independent internal review verified the actual orbit factor, the normalization and limiting row. [394 angular checks](2026-12-02-verify-magnetic-partial-row.mjs) are bounded quadratures, not lattice simulation.
