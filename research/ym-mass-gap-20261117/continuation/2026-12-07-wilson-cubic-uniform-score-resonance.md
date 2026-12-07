# Uniform Wilson action scores fail to cancel a higher-color dispersion resonance, except on one rate line

December 7 UTC · Track A C/D1 · exact compact SU(2) on a fixed three-face open ladder. Unlike the [earlier affine-profile obstruction](2026-12-06-wilson-strip-affine-score-higher-color-obstruction.md), the present obstruction uses a **uniform** score and the cubic Wilson dispersion. It lies at a different magnetic clock from the [two-loop uniform cancellation](2026-12-06-wilson-strip-actual-coupling-score-fusion-cancellation.md).

## A genuine magnetic edge with different cubic dispersion

Use the full gauge-invariant transfer T=BKB, B=exp(εV/4), V the sum of the three fundamental spatial plaquette characters, and ε=cβ⁻³ with c>0 fixed. All temporal link kinetic kernels have β. Label the three horizontal edges on each rail and the four rungs:
```
A: top (2,0,2), bottom (2,2,2), rungs (2,2,2,2).
B: top (2,1,2), bottom (2,3,2), rungs (2,1,1,2).
```
Here the tuple name B is only a state label in this display, not the magnetic multiplier. At all vertices the SU(2) triangle and parity conditions hold, with the missing exterior edge treated as a zero label. Each intertwiner is unique. The states differ only on the four edges of the middle face. Uniform kinetic leading Casimir `C=Σn(n+2)` equals 72 for both; the squared-Casimir sums are 576 and 636.

The magnetic matrix element is nonzero. With x the horizontal touched spinor, y the rung and z the unchanged label-2 leg, the two local transitions are (0,2,2)→(1,1,2) at each top corner and (2,2,2)→(3,1,2) below. Attach the fundamental cup and take the horizontal up and rung down contraction; up to orientation sign and a nonzero normalization it acts by x·∂_y. It sends [yz]² to 2[yz][xz], and [xy][yz][zx] to [xy][xz][zx]. Thus all four projections are nonzero. Edge fusion and endpoint contractions are multiplicity one; the matrix element factors into those four nonzero coefficients and nonzero edge normalization factors. No other face changes these four edges. Therefore v=〈A,V B〉≠0.

## Full cluster and genuine action derivative

Let P be the entire kinetic Casimir-72 cluster. For fixed labels the [logarithmic Wilson expansion](2026-12-07-wilson-resonant-fiber-finite-period.md) gives, on this cluster,
```
log K = ℓ(β) I + β⁻³ D + O(β⁻⁴),
ℓ = −36/β−18/β²,  D = Σ [h_e²/24−3h_e/16], h_e=n_e(n_e+2).
```
In particular D_B−D_A=5/2. The expansion can be differentiated at each fixed label with the same-order logarithmic-derivative remainder, by the Bessel recurrence or the tilted Laplace expansion with one extra smooth factor. The all-label ratio bound excludes total highest-weight sum ≥25 from this cluster by an order-β⁻¹ fixed margin, while the finitely many remaining other Casimirs are separated on the same scale. Standard finite-rank contour transport from P to the actual full cluster P_c has norm error O(β⁻²), since ||T−K||=O(β⁻³); its diagonal block differs from identity by O(β⁻⁴). Pull back to P by the direct unitary. With T_c the actual restriction,
```
L_β = β³(log T_c−ℓ I) = D + c PVP/2 + O(β⁻¹).
```
The transport remainder in the transfer block is O((ε²)/(β⁻¹))=O(β⁻⁵), and `{V,K}/4` restricted to P has leading coefficient PVP/2. No other heat-bath or auxiliary energy replaces this cluster.

For bounded fixed log-coupling rates s,t insert the actual derivative dot T=(s ε∂_ε+t β∂_β)T (holding the variables independent at differentiation), normalized once on each side by T_c⁻¹/². Let M_β be this transported normalized derivative. The magnetic part before multiplication by s is exactly ε{V,T}/4. The temporal part is B(β∂_β K)B. If W=BUP for the direct transport U, its Q component is O(β⁻²), so the global bounded kinetic derivative and kinetic diagonality charge only O(β⁻⁴) on Q with no cross term. The P component of W differs from I by O(β⁻³); the uniform scalar derivative there is O(β⁻¹). Normalizing by T_c after subtracting the scalar changes it only by O(β⁻⁴) since T_c has width O(β⁻³). Therefore
```
S_β = β³(M_β − t(β∂_βℓ) I)
    = −3t D + s c PVP/2 + O(β⁻¹).
[L_β,S_β] = (s+3t)c[D,PVP]/2 + O(β⁻¹).
```
Scalar normalization of raw action or by the actual vacuum adds only a plateau term. The A,B entry of the leading commutator has modulus (5c/4)|s+3t||v|. If s=−3t the whole cluster leading score instead commutes, not just this entry. For the opposite unit coupling rates (s,t)=(1,−1), it does **not** commute. The exceptional rate relation is tied to the chosen ε∼β⁻³ matching, not derived from a continuum stress normalization.

## Original-period consequence

Choose even integer β, physical time spacing β⁻¹ and the original number of transfers N=β. The full partition normalized by the true vacuum stays bounded above and below. Indeed min-max compares nonzero eigenvalues of BKB using K¹/²B²K¹/² with factors exp(±O(ε)); εN→0, and the full kinetic trace is bounded by the product of ten convergent link sums using the all-label bound with multiplicity (n+1)². The two-end thermal factor for any selected pair tends to the same positive weight after the common normalization; it is bounded below uniformly, since all selected energies tend to 36 and the top transfer differs from 1 by O(ε). Subtracting the true vacuum shifts all cluster energies equally.

The restriction of the spectral pair sum for S_β against squared **rescaled log detuning** (with a bounded cutoff equal to the square throughout the bounded cluster) is the thermally weighted Hilbert–Schmidt commutator square. It has positive liminf for s+3t≠0. Since the cluster rank is fixed and S_β is uniformly bounded, some weight stays in a rescaled band separated from zero, i.e. at physical detuning of order β⁻². For the exceptional rate the corresponding second moment is O(β⁻²) in the rescaled measure. Even this does not establish a higher inverse moment. For the unscaled score the nonzero band carries ≥const β⁻⁶, so an inverse frequency power p>3 loses uniformity in this benchmark. Do not assign the normalization of this score to the complete physical scalar trace. The same conclusion is compatible with gapless controls; neither the full four-dimensional estimate nor a mass gap follows.

[Independent exact fixture](verify-wilson-cubic-uniform-score-resonance.mjs) returned 16,973 checks of the spinor projections, label constraints, sums and rate relation. Next determine which genuine native complete source coefficients if any satisfy a corresponding matched rate after projection, rather than assume uniform action differentiation suffices.
