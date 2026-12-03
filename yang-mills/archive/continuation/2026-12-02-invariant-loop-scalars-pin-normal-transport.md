# Closed loop scalars pin normal transport at thermal scale

2026-12-02 UTC. This strengthens the [actual local matrix reconstruction](2026-12-02-actual-two-curvature-axes-pin-normal-transport.md): a specified set of genuine gauge-invariant loop traces determines the relative rotation in curvature-defined frames. This is an audit for a proposed refresh preserving these data, not a bound for the one stress-trace observable.

## Gauge-invariant input
Let A_i be two lower magnetic square holonomies and B_j two upper ones, both pairs ordered and based at the respective ends of one normal link V. Set C_j=V B_j V⁻¹. In imaginary coordinates a_i,b_j,c_j, the two within-slice Gram matrices follow from individual traces and Re(A₁A₂), Re(B₁B₂). In addition one can read the six mixed invariants
```
a_i·c_j = Re A_i Re B_j − Re(A_i C_j),
(a₁×a₂)·c_j = [Re(A₂A₁C_j)−Re(A₁A₂C_j)]/2.
```
Every word is a closed nearby contour, not a raw group matrix. The last two values specify orientation, which four dot products alone may not specify. Make each canonical frame using its first magnetic axis, the perpendicular part of its second, and their oriented cross. When both frames exist, the six invariants give the images of the two upper axes in the lower frame and hence determine the proper rotation. This is the adjoint transport relative to the frames, not an absolute gauge-fixed normal link.

## True conditional tube at the correct scale
For one pivot unit quaternion with density proportional to exp(κ n·q), project onto the two-plane perpendicular to span{1,reference axis}. Haar projects to the uniform disk. Its tilted density relative to disk probability at z is
```
exp(κ b·z) I₀(κ A sqrt(1−|z|²)) / Z₃(κ),
A²+|b|²=1,
Z₃(κ) ≍ exp(κ)/(1+κ)^(3/2).
```
This is the circle integration at fixed z. When |z|≤1/2 and A≥1/2, the bound I₀(t)≤C exp(t)/sqrt(1+t) (from its [circle integral](https://dlmf.nist.gov/10.32.E1)) pays a half power, and the combined exponent is at most κ by the Euclidean inner-product inequality. When A<1/2 the combined exponent is at most √3 κ/2: maximize b·z using r=|z|≤1/2, and optimize sqrt(1−A²)r+A sqrt(1−r²) in A,r on that square. This proves the uniform tube bound C(1+κ)u², using a trivial bound for u>1/2. The ordinary full density bound still gives probability ≤C(1+κ)^(3/2)u³ for |Im q|≤u≤1/2. Multiplication on either side or inversion preserves Haar and converts a vMF tilt to another vMF tilt, with κ≤6β for any true Wilson heat bath and any exterior. Thus the same estimates apply to a loop with one private pivot.

## Exact-Gram, noisy-mixed stability
Scale all axes by sqrt(β), β≥1. In those units each transverse height and each axis length has bounded inverse L^p moment for p<2 (p<3 for length), uniformly conditional on the opposite private pivot. For pair area use length of one axis times transverse height of the other: condition on the first before using the height inverse moment, then integrate its axis length. The two-axis inverse smallest singular value is at most sqrt(2) over the lesser of the two heights, via area divided by sqrt(sum of squared lengths). Adding the cross product as an orthogonal third column makes the inverse singular value at most this bound plus the inverse area.

Use complementary opposite quadrants in the same transverse plane: (++),(−−) on the lower slice, (+−),(−+) on the upper. In each square choose its x-edge opposite the base in the y direction. With periods ≥4 these four private pivots share no ordinary face. Within a slice the pivots are parallel with y-distance two; across slices no pair has the same spatial edge, whereas a mixed face needs identical spatial edges on its two slices. Fixing all other links gives independent true Wilson pivot heat baths, so the two frame inverse moment bounds multiply **conditionally**. A positive tilt measurable on their common exterior preserves this argument.

Assume exact within-slice Grams and Euclidean error at most ε in the mixed data, after multiplying dots by β and triples by β^(3/2). In the two canonical frames set L to the three lower scaled column vectors (the scaled axes and their cross) and H to the two upper scaled axes. With exact frame vectors, the data are Lᵀ R H. Choose a proper rotation minimizing the residual. The true rotation is a competitor, so ||Lᵀ(Rhat−R)H||_F≤2ε. Invert the lower matrix and apply the two-axis rotation bound to the upper, giving
```
||Rhat−R||_op ≤ C ε / [s_min(L) s_min(H)],
||Rhat−R||_(L^p) ≤ C_p ε, 1≤p<2.
```
Both singular values are strictly positive almost surely. Alternating the quadrant families gives consistent frames on an open corridor. The product error across m slabs is at most C_p m ε in L^p by the orthogonal product inequality, with no slab independence. For fixed physical length m~a⁻¹ this worst-case guarantee requires ε=o(a) in thermal units. This argument does not estimate errors in the Grams, errors with unbounded pivot dependence, or the actual blocked readout.

## Scope
These richer local invariants can pin continuous transport even when raw winding statistics do not carry a remote trace source. Their stability is relevant to checking a proposed refresh, not to inferring long-distance dependence of the actual normalized trace from local information. The inverse degenerates for commuting axes. Neither a neutral stress correlation bound, a physical inverse moment, nor a gap follows.

An independent derivation checked the bounded ellipse exponent, conditional moment factorization and rotation comparison. [21,289 finite checks](2026-12-02-verify-invariant-curvature-frame.mjs) cover quaternion identities, the Gaussian-exponent inequality and pivot incidence; they are not a simulation of the interacting measure.
