# A sharp matrix-free source bound from two certified positive-time intervals

**December 1.** This removes the need to amplify many noisy monomial moments in the [Krylov source formula](2026-12-01-wilson-source-krylov-physical-delay.md), at the expense of a possibly broad interval. It uses two independently qualified **normalized vacuum ratios**, not the unresolved finite-period Wilson data.

Let Z=e^(−hH) in the normalized spectral law of the already-separated anchored source, h>0. With x=E Z, y=E Z², a later ratio at time rh is E Z^r, r≥2, also for fractional r when defined by the same transfer. The exact feasible moments obey x²≤y≤x. For 0<x<1 the tight bounds at fixed (x,y) are

    L(x,y)=x^(2−r)y^(r−1),
    U(x,y)=1−(1−x)g(u),  u=(x−y)/(1−x),  g(u)=(1−u^r)/(1−u).

Use g(0)=1 and g(1)=r by continuity; degenerate x=0 or 1 is exact and r=2 gives y. The lower bound is size-biased Jensen: in the probability with density Z/x the new mean is y/x, and the nonnegative convex power r−1 gives the inequality. Its optimizing measure has atoms at 0 and y/x, with weight x²/y at the latter. The upper is the one-interior-node Radau estimate with endpoint 1 from the prior work: a quadratic Hermite interpolant touching z^r at u (twice) and 1 bounds the function above. For 2<r<3 use (z+ε)^r and a uniform limit to handle the possibly singular third derivative at zero. The upper extremizer puts weight (1−x)/(1−u) at u and the rest at 1. Both reproduce the two exact moments.

For a source orthogonal to the vacuum at a fixed regulator, an atom at 1 itself is forbidden. This does not improve the universal upper for strict x²<y<x by itself: choose the upper atom at w<1 tending to 1 and the lower at (w x−y)/(w−x), with the unique positive weights matching x. For w>y/x both atoms lie in [0,1); actual moments remain x,y and the ratio tends to the same Radau extremum. Excluding unresolved arbitrarily light positive energy needs additional spectral input, not simply removal of the vacuum vector.

## Exact optimization over certified rectangular intervals

Suppose the source has a strictly positive independently qualified reference, and its two ratios satisfy x∈[a,b], y∈[c,d] after intersection with [0,1]. Feasibility is exactly x∈I=[max(a,c), min(b,sqrt(d))], with empty I rejected. For a given x the feasible y range is [max(c,x²), min(d,x)].

Both L and U increase with y at fixed x and do not increase with x at fixed y. For U, ∂_x U=g−(1+u)g'≤0, since g(u)/(1+u)=(1−u^r)/(1−u²) is nondecreasing: it is the 2z-weighted mean of (r/2) z^(r−2) over [u,1]. On the lower feasible y boundary the bound decreases toward x=sqrt(c) and increases as x^r past it. On the upper y boundary it increases as x up to d and is nonincreasing thereafter. Consequently the exact box envelope is obtained with

    x_L=clamp(sqrt(c),I),  y_L=max(c,x_L²),
    x_U=clamp(d,I),        y_U=min(d,x_U).

The extrema are separately attainable by valid spectral measures. This is not the same as putting independently selected noisy point estimates into a putative transfer matrix. Ratios formed with a common noisy reference need simultaneous confidence intervals and a lower reference bound; the rectangle is safe when verified but may discard look-up correlations.

[Fixture](2026-12-01-two-lag-interval-fixtures.mjs) checked 2,560 seeded deterministic finite-measure cases (including fractional powers and infeasible data), plus the optimizer against grids on each box. Separate internal review verified Hermite sign, endpoint limits and optimization. For an **illustrative synthetic** x∈[.13,.18], y∈[.02,.04], at r=5 the sharp box interval is approximately [0.000057,0.02963]. Even fairly bounded short ratios need not resolve long decay. The actual Wilson pilot does not have certified vacuum C(t₀), C(t₀+h), and C(t₀+2h); neither the periodic estimates nor open positional flatness are admissible inputs. **Next:** pursue actual separated anchor information or a noncircular estimate of the relevant physical spectral weight. No mass gap or physical-time bound was measured here.
