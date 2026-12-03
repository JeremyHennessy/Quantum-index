# Dense Wilson-cut rotations of the unsmoothed native source

December 3, 2026. The [previous adaptive deformation bound](2026-12-02-actual-adaptive-cut-finite-deformation.md) needed a square-root conditional regression smoothing; its interacting loss remains unpaid. This proof **does not smooth the native source**. It gives a finite first- and second-order bound for the actual normalized, marginal-compensated deformation on a balanced **site** cut, using one true blank endpoint transfer and a separated four-source budget. It neither assumes nearby exterior fields quiet nor estimates uncompensated center repairs.

## A true Wilson-step derivative priced by two Haar isometries

On a qualifying finite original isotropic Wilson page let T be the original positive site transfer with crossing gauges integrated, and Z_N=Tr T^N for even original period N. Pick one cut and rotate active tangential link variables x by φ_t: x_e→exp(t A_e)x_e, with imaginary quaternion velocities depending only on inactive **coordinates of that same cut**. Set V=sup_x Σ_e|A_e|². The flow preserves product Haar, and each velocity is fixed along its orbit. Gauge equivariance may additionally be imposed for an invariant-output interpretation; the norm argument is on full slice Haar so it does not require a non-equivariant pullback to preserve the invariant subspace. Nonzero original T partition and norms there are the physical ones. Hold the other site y and all the temporal integration variables fixed.

Write W(t) for the log of the one-step Wilson weight at (φ_t x,y). Each plaquette enters with its original temporal factor or split spatial half factor. A compact quaternion product derivative costs at most (Σ participating link |A_e|)², each link has bounded incidence, and X A_e=0 along this flow. Hence |W″(t)|≤CβV on all fibers and all t; this does not assume good fields. If V=0 the result is immediate. Otherwise write b=βV and t₀=b^(-1/2). Taylor's lower bound gives
```
e^(W(t₀))+e^(W(−t₀)) ≥ 2 e^(W(0)−C) cosh(t₀ W′(0)).
```
Using |z| and z² ≤C cosh z, together with the same bound on W″, makes the absolute first derivative of e^W at zero ≤C√b times this sum and the absolute second derivative ≤Cb times it. Integrate the same temporal variables, without changing any link normalization. If D_X^(j)T is the corresponding first or second signed kernel derivative,
```
|D_X^(j) T(x,y)| ≤ C_j b^(j/2) [T(φ_(t₀)x,y)+T(φ_(−t₀)x,y)],  j=1,2.
```
The positive operator-kernel sum on the right is not being asserted PSD. For even N the alternating cyclic trace formula Tr[((D_X^(j)T)(D_X^(j)T)*)^(N/2)] permits **absolute** kernel domination by the cyclic integral of this nonnegative right-hand sum. The two positive kernels on the right are Haar-unitary left pullbacks of T, so each has exactly the original Schatten N norm. Triangle inequality *after* the cyclic comparison therefore gives
```
||D_X^(j)T||_(S_N) ≤ C_j b^(j/2) Z_N^(1/N).
```
This is a same-period signed derivative bound without a cut dimension factor; it cannot be obtained by presuming general signed Schatten monotonicity from pointwise order.

## An all-orders cutoff-scale bound from the same two real shifts

For β≥1 set R=b^(-1/2). At fixed inactive data use the matrix inverse and normalized half trace to extend the SU(2) weight analytically along the complex parameter z; the compact half trace is real on the original real line and the complex extension uses no conjugation. In a plaquette there are at most four changed slots and ||exp(zA_e)||≤exp(|Im z||A_e|). For |z|≤R the additional factor in the second derivative is at most exp(4R√V)≤e⁴ times the usual incidence bound. Hence |W″(z)|≤Cb, uniformly, and W′(0) is real. Taylor in the complex disk gives Re W(z)≤W(0)+R|W′(0)|+C. The very same two actual real shifts at ±R therefore dominate the modulus of the complex weight on the circle. Cauchy's formula before temporal integration proves the pointwise derivative bounds with factor C j! R^(−j) for all j≥0. Apply the same even Schatten cyclic majorization to obtain
```
||D_X^j T||_(S_N) ≤ C j! (βV)^(j/2) Z_N^(1/N).
```
The single pair of positive majorant kernels and universal prefactor do not grow with j. This is analyticity of the boundary-flow vector on a specified disk, not analyticity in the interacting coupling or a complex Wilson probability measure.

## The complete reflected native source, with its real normalization

Take two equal antipodal site cuts and the complete real signed native packet F inside one half with positive physical clearances. It has half-kernel N_F and h_F=N_F/K against full cut density p=K²/Z_N, with K=T^(N/2). At each cut keep at least one true blank endpoint step. A fixed short source block can be allocated a quarter of the period by [one-sided padding and the compact four-source comparison](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md), leaving the endpoint steps untouched for sufficiently large qualifying pages. The signed source factor has S4 norm at most Z_N^(1/4) S_F, where S_F is the verified fixed-shape separated four-source budget, bounded on the prescribed ordered tail. Every other allocated blank step contributes its actual T Schatten factor (fractional powers may only divide existing unmarked lengths), and the endpoint derivative contributes the same factor times C_j b^(j/2). Their exponents sum reciprocally to 1/2, because the traced half occupies exactly N/2 steps. This proves
```
||D_X^(j) N_F||_(HS) / √Z_N ≤ C_j (β V)^(j/2) S_F,  j=1,2.
```
For any j the same one-endpoint argument with one original blank step gives C j! (βV)^(j/2) S_F in the normalized half-kernel norm. No derivative falls on the signed source or on an unused cut conditional. The estimate holds separately at either end. For a product of separate flows on the two cuts (neither velocity depends on the other cut) insert one first derivative at each end to bound the mixed derivative by Cβ√(V_1 V_2) S_F; triangle bounds the simultaneous first and second derivatives with total V_1+V_2 up to absolute constants. If velocities depend on other active coordinates or across endpoints no such factorization is claimed.

Under the isometry h↦√p h=N_F/√Z_N, the physical cut unitary
```
U_t h(x,y) = sqrt[p(φ_t x,y)/p(x,y)] h(φ_t x,y)
```
is precisely Haar pullback of the unsmoothed numerator. The inequalities above bound its ordinary skew generator and generator square on **h_F itself**. Integration in the unitary group, or the integral Taylor remainder for the centered average, yields
```
||U_t h_F−h_F||_(L²(p)) ≤ C|t|√(β V) S_F,
||((U_t+U_−t)/2−I) h_F||_(L²(p)) ≤ C t² β V S_F.
```
One can telescope any declared sequence of these centered contractions without commutativity, paying Cβ S_F Σ t_j² V_j, using the untouched h_F on the right of each individual error. This does not authorize choosing the operators from already observed random outcomes and claiming centered cancellations. Cross pairings with any other genuine normalized cut source are bounded by its paid L² norm times these errors. For order a² rotations on O(a^(-3)) cut links at fixed physical extent, V=O(a); the centered relative-to-S_F error is O(aβ) and vanishes at logarithmic running.

For example, two distributions of a scalar flow time supported in |t|≤rR, r<1, with their moments equal through order q, have their averaged compensated action on this same source within 2 C S_F r^(q+1)/(1−r). Expand the convergent boundary-flow series and cancel the matched terms before summing the norm. This is only a declared common-direction comparison; it does not establish the matching of actual non-Abelian refinement noises.

## Scope and next obstacle

This removes the interacting conditional-regression smoothing loss **from this compensated deformation argument**; it does not prove that the loss itself vanishes or that h_F is close under uncompensated pullback. Differentiating h_F=N_F/K directly introduces the still-source-weighted cutoff ratio X K/K, which is not paid by the four-source numerator bound. The compensated result also does not identify actual finite-depth blocking or discrete π sign repairs with these small Haar-preserving motions. Uniform comparison relative to a decaying long-distance reflected norm is not given by a separated fourth budget for a fixed source. Coherent continuous neutral information and Maxwell/log-soft controls remain; no retained-covariance D1 upper or mass gap follows. A decisive use now needs either an actual physical deformation/coupling with this small accumulated squared budget or direct control of the source-weighted denominator.

Independent internal review checked the Taylor comparison before temporal integration, cyclic signed Schatten domination, endpoint placement and cut isometry. [Fixture](2026-12-03-verify-unsmoothed-cut-derivative.mjs) verifies the scalar derivative inequality and the unitary pullback/cyclic mechanism in finite models, not Wilson decay.
