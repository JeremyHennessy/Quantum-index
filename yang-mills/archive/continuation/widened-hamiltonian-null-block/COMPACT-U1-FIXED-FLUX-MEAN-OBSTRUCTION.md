# Fixed tangential flux obstructs a uniform mean bound

The [masked compact U(1) concentration estimate](COMPACT-U1-MASKED-CONCENTRATION.md) controls centered fluctuations at any block length. The missing mean cannot be bounded uniformly over all fixed tangential data, even on a fully good principal-angle sheet and at logarithmic inverse temperature. The example concerns a lifted angle test, not an unbounded compact group observable.

## Setup and statement

Take the four-dimensional open cell with 2b vertices on each axis, b≥2, freeze its tangential boundary links and omit plaquettes entirely in the boundary link set. Fix 0<f<θ<π/2, independently of b, and prescribe on the boundary the trace of the real link phases A_2(x)=f x_1, A_i=0 for i≠2, exponentiated in U(1). Let F⁰ be the resulting constant real angle array: f on the (1,2) included faces and zero on other orientations. Let D be the included plaquette coboundary of free links. Condition the compact Wilson measure on the affine sheet F⁰+im D and the empty mask (every included principal angle has absolute value at most θ). This event has positive probability: F⁰ is in the interior of the coordinate box, and a relative neighborhood within the affine sheet projects into the angle domain.

Let T_b average the oriented flux of all b⁴ translated b×b squares in the (1,2) plane as in the preceding Gaussian analysis, rooted at the lower corner of this 2b-vertex cell. Squares have edges ending no farther than coordinate 2b−1. If a face of one of the squares is entirely frozen, include its fixed real lift from the background when defining the test; equivalently add a deterministic contribution and remove those coefficients from the random linear form. Its free coefficient norm is at most one by the known triangular-count formula, and T_b(F⁰)=b²f independent of which summands are deterministic. Then
```
| E[T_b | sheet, empty mask] − b² f | ≤ 8 b² / sqrt(β cosθ).
```
In particular, for any fixed B>0 and β=B log b, the conditional mean divided by b² tends to f. Thus a scale-uniform absolute mean bound cannot follow from the good-angle hypothesis, even with no high-curvature pockets at all.

## Why the constant field is the exact minimizer

Each free oriented link in direction μ has two opposite adjacent plaquettes in the (μ,ν) plane for every ν≠μ. To check this at a near-boundary free link, its three transverse coordinates are strictly interior; a tangential link with a transverse coordinate at an endpoint would have been frozen. Its longitudinal starting coordinate may lie at the edge of its allowed range, but the two adjacent plaquettes only shift in ν, so both still exist. Both are included because they contain that free link. Thus the contribution of sin(F⁰)=sin(f) in the (1,2) orientation to D* sin(F⁰) cancels pairwise, and other orientations contribute zero. The exact compact action restricted to the affine sheet therefore has zero tangent gradient at F⁰. On the convex good-angle polytope it is strongly convex with modulus β cosθ, so F⁰ is its unique minimum in angle coordinates. No link-space uniqueness is required.

## Finite-temperature mean control around the minimum

Write Z=F−F⁰ in the r-dimensional space im D. The domain is a compact convex polytope with the origin in its relative interior. On every facet Z·n≥0 for the outward unit normal n, since the polytope contains the origin. For the potential V(Z)=β∑(1−cos(F⁰+Z)), the divergence theorem on this affine space gives
```
r − E[Z·∇_T V(Z)] = ∫_(boundary) (Z·n) exp(−V(Z)) dσ / ∫_(domain) exp(−V(Z)) dZ ≥ 0.
```
Strong convexity and tangent stationarity at the origin imply Z·∇_T V(Z)≥β cosθ ||Z||². Therefore E||Z||²≤r/(β cosθ). The dimension r is at most the number of free links, at most 4(2b)^4. Cauchy–Schwarz applied to the free coefficient test yields the stated 8 b² bound. A zero-dimensional domain is deterministic and obeys the same inequality.

This obstruction does not contradict the 1/(β cosθ) variance bound: the conditional ensemble concentrates around a large mean forced by the boundary. It does not establish that such boundary data are typical under periodic Wilson sampling or that fluctuations in compact SU(2) obey analogous estimates. Relevant next objectives are control after subtracting a coarse background, or a tail estimate for the boundary-induced mean under a specified random boundary law. No mass-gap or continuum claim.
