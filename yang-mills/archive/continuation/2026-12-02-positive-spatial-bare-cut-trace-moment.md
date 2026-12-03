# The missing trace moment is a positive bare spatial-cut norm

2026-12-02 UTC. This gives an exact positive finite-regulator alternative for the first missing stress-trace inverse moment, with no use of the full stopped RG posterior. It does not supply an upper bound on the norm at large spatial radius.

## Measurable native source and exact positivity before limits

Use the [same degree-four pinned trace](2026-12-02-pinned-trace-buffered-coarse-norm-qualification.md), with its fixed physical normalization and bounded bare stencil, and choose a fixed real nonnegative smooth compact packet f of mass one. Use a geometric site reflection \(\vartheta\) in one **spatial** coordinate \(x_1\), fixing the slice at \(x_1=0\) and the antipodal slice of the even periodic lattice. The Wilson action treats this coordinate like time for the finite conditional factorization; there is no use of a selected vacuum or a volume-before-mesh limit. The actual trace is scalar for this reflection; use the pinned signed scalar reflection and real representative, or the corresponding Hermitian pairing of its fixed conjugated representatives.

For each fixed sufficiently large physical r, put \(F_r\) equal to the native finite packet centered at \(-r e_1/2\) minus its copy centered at \(-3r e_1/2\). Normalize the discrete sample mass of each fixed translated continuum smear separately as before. Then the finite-law mean of \(F_r\) is exactly zero. The stencil thickens the support by at most \(C_\Theta a_N\); choose p sufficiently large and N sufficiently fine so that both packets and their reflections are supported in opposite open halves with positive clearance from the two cuts. At the fixed r under consideration the cut is still \(x_1=0\) at every mesh; the packet centers need not be mesh points. Let \(B\) consist of the complete transverse link data on **both** cuts. Bare Wilson factorization then gives
\[
 {\cal B}_{N,p}(r):=E[F_r\,\vartheta F_r]
   =\|E[F_r\mid B]\|_{L^2(\mu_{N,p})}^2\ge0.
\]
This identity measures the actual full reflected correlation, not the result of first projecting onto an incomplete coarse collar. It is an alternative to bounding the mixed and stopped RG pieces separately, conditional on a direct estimate of this particular bare cut posterior.

## Same low-mass requirement, no loss from extra differencing

In the ordered mixed limit let \(C(r)\) denote the correlation of the original shape and its spatial mirror, with centers distance r apart along \(e_1\). Reflection and translation give the exact ordered limit
\[
 {\cal B}(r)=C(r)-2C(2r)+C(3r).
\]
At finite p,N this expression is **defined** by the two signed lattice sources, not by formally translating off-grid representatives. Each of its four terms is a fixed separated tensor test times convergent discrete mass factors. The phase vacuum constants cancel in the expression, because each signed packet has zero total mass. Write \(C_{\rm nv}\) for the nonvacuum part, whose radial kernel \(K_s(d)\) is integrated over the massive trace spectral measure and nonnegative pair weights. The pair separation is \(r+O(1)\), uniformly for all points in the fixed supports. Its radial inequality \(K_s(cd)\le c^{-2}K_s(d)\) for \(c\ge1\), used in the [fixed-time spatial criterion](2026-12-02-fixed-time-spatial-trace-response.md), gives
\[
 C_{\rm nv}(2r)\le(1/4+o(1))C_{\rm nv}(r)
\]
uniformly in the mass integral, since for a pair of smear positions the ratio of the two separations is \(2+O(r^{-1})\). The third term is nonnegative and \(C_{\rm nv}(3r)\le C_{\rm nv}(r)\) for large r. Therefore \({\cal B}(r)\asymp C_{\rm nv}(r)\) at large r, with positive constants. In particular
\[
 \int_{r_0}^\infty r^6{\cal B}(r)\,dr<\infty
 \quad\Longleftrightarrow\quad
 \int_{(0,1]}s^{-5/2}\sigma(ds)<\infty.
\]
This is the same first unknown moment as the original fixed-time spatial dilation difference; the scale-r displacements have not weakened its infrared requirement. Both formulations compare to the same radial shell kernel and the same running label. Ward supplies only the r⁵ bound.

## A positive residual identifies exactly what partial observations omit

If S is any actual coarse statistic with its full backward halo in the opposite closed half, the [previous cut argument](2026-12-02-actual-coarse-cut-separated-source-norm.md) gives \(E[F_r\mid S]=E[E[F_r\mid B]\mid S]\). On the actual joint bare-and-seed law,
\[
 {\cal B}_{N,p}(r)=\|E[F_r\mid S]\|_2^2+
 E\!\left[|E[F_r\mid B]-E[F_r\mid S]|^2\right].
\]
The residual is nonnegative. A bound on the observable part alone gives a lower rather than an upper on the full cut norm unless the residual is also controlled. The useful quantitative next target is a directly measured or proven spatial decay of this missing cut information, or bounds on the complete bare cut mean that need no coarse proxy. It does not follow from the known depth-free projected budget.

Massless transverse Maxwell and logarithmically improved gapless spectra still satisfy the positive identities, and the preceding logarithmic stress comparison can fail the r⁶ moment. A bare spatial cut neither deletes neutral singlet transmission nor detects all states; coherent curvature and relative/perimeter effects must still be addressed when approximating the posterior. The construction does not eliminate the need for an interacting estimate; it eliminates the signed cancellation between separately bounded RG terms **if** that estimate is obtained directly on this positive cut norm. Independent internal review checked the two-cut positivity, off-grid smearing, and unchanged moment requirement.

The [positive finite transfer fixture](2026-12-02-bare-spatial-cut-norm-fixture.mjs) independently reproduces 24 exact two-cut norm and spatial double-difference identities, not the interacting Wilson large-distance upper.
