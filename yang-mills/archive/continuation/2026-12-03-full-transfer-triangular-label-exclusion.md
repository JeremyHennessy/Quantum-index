# Full compact Wilson exclusion of dense fixed-label scalar survivor families

December 3, 2026. This answers a restricted physical question left open by the [scalar survivor](manuscript-partial-color/SYMMETRY-ISOTYPE-SURVIVORS-2026-12-03.md) and [kinetic half-step](2026-12-03-thermal-order-carries-kinetic-parity.md) calculations. The homogeneous fixed-label scalar families have vanishing overlap with every bounded physical low-energy window of the **full vacuum-normalized compact Wilson transfer**, even when their label is of thermal order. This does not constrain arbitrary broad superpositions over different label profiles. The [earlier thin-shell exclusion](2026-12-02-actual-thin-thermal-shell-low-band-exclusion.md) already gave a qualitative exclusion of narrow label supports. The new result is a direct full-transfer, dense-volume bound at nearly all independent edge coordinates, with no low-band action-tail or chessboard hypothesis, and with the leading thermal-label power preserved in same-period site-source tests.

## Actual vacuum normalization and the site rayleigh bound

Use a nondegenerate periodic cubic spatial lattice of equal side L≥3, with V=L³ sites and E=3V oriented link coordinates. Write the actual site transfer (T=M K M), with K a product of the probability-normalized one-link temporal kernels and M=exp(−βΣ_p h_p/2), (h_p=1-mathrm{Re},U_p). One may calculate on the unprojected link Hilbert space and then restrict to the exact Gauss-invariant space. The original full unprojected operator is positive with a strictly positive position kernel. Its unique Perron vector is gauge invariant, so its top Λ equals the physical top. No trial is asserted to be a physical low state.

Let (z_eta=int e^{-β(1-mathrm{Re},U)}dH(U)), with probability Haar; radial integration gives (c(1+β)^{-3/2}≤z_eta≤C(1+β)^{-3/2}). For a vacuum lower, take the L²-normalized indicator of the product of link caps of radius (c_0/sqrt β) about the identity. On two such slices every spatial price and every single temporal link price is O(1/β). The two spatial factors and temporal Boltzmann numerator therefore cost at most (e^{CV}); the pair integral pays the normalized single-cap Haar volume divided by z_β on each link, which is bounded below by an absolute constant. Rayleigh on this nonnegative vector gives (Lambda≥e^{-CV}) for β≥1. Also K≤I as an operator.

## A triangular Haar integral using exactly 2V−2 link pivots

In the spatial torus choose the following true plaquettes. Each step below gives a unique pivot link which appears in its own remaining face and in no **other remaining selected** face. The argument discards nonselected nonnegative spatial action terms only for an upper bound.
1. For the faces crossing the z wrap, use a spanning tree of the x,y grid at z=0. Along each tree edge take the wrapping vertical face. Eliminate the z-wrap link at each child vertex in postorder (leaves first), leaving the root wrap. The intervening horizontal links are future or unmarked coordinates. This pays L²−1 pivots.
2. Take the nonwrapping xz and yz faces between levels z and z+1, z=0,…,L−2. Now eliminate the upper x/y edges in descending z. Each relevant lower edge is still present and the higher face that could reuse the pivot has already been integrated. This pays 2L²(L−1).
3. In the bottom z=0 plane take the xy faces that cross the x wrap between y and y+1, y=0,…,L−2. Eliminate the x-wrap link at y+1 in descending y. The remaining nonwrap-x faces do not use those wraps. This pays L−1.
4. In that plane take all nonwrap-x xy faces, and eliminate the upper-x y-link in descending x. This pays L(L−1).

The total is (m=2V-2); the unmarked links comprise V−1 tree links and three wrap coordinates. On its own pivot, with the other links fixed, each selected (mathrm{Re},U_p) is the real part of a Haar translation or inverted translation. The integral of its single factor is exactly z_β. By the order just given,
```
∫_pivots exp[−β Σ_(selected faces) h_p] dH^m = z_β^m
```
for every value of the nonpivots. This is a deterministic Haar integral; it asserts no independence of Wilson-distributed plaquettes. [48,689 geometry and finite normalization checks](verify-full-transfer-triangular-label-exclusion.mjs) verify the ordering, support counts and the auxiliary convexity calculation below.

Let Ω be any finite deterministic collection of permitted joint highest-weight tuples on the pivots; the other links and all invariant intertwiners are unrestricted. Its joint Peter–Weyl projector P_Ω is gauge compatible, with constant reproducing diagonal
```
d_Ω = Σ_(j∈Ω) Π_i(j_i+1)².
```
For a vector in its range, condition on all unmarked link coordinates in the reference Haar measure and apply reproducing-kernel Cauchy–Schwarz to the entire pivot tuple. Its pointwise squared modulus is at most d_Ω times its squared pivot-fiber L² norm. Integrating against the actual M² and dropping only the nonselected face factors bounds (|M P_Ω|²) by (d_Ω z_eta^m). Combine K≤I and the genuine Λ lower to get
```
δ := ||P_Ω A P_Ω|| ≤ min(1, e^(CV) d_Ω z_β^m),   A=T/Λ.
||P_Ω Π_u||² ≤ e^u δ,   Π_u=1_[e^(−u),1](A).
```
The second inequality is the positive spectral comparison Π_u≤e^u A and compression by P_Ω.

For any **fixed joint tuple** with every selected label ≤B₀ sqrt(β), (log δ≤-(V-1)log β+O_{B₀}(V)). It includes the uniform-even-label, center-trivial, zero-momentum cubic scalar survivor space; projection onto that space can only shrink the bound. At physical energies bounded by M₀ use (u=aM₀). Thus those fixed-label states' spectral weight on the true low band vanishes, independent of magnetic parity. More generally with all labels thermal and fewer than (eta^{(1/2-eta)m}) permitted tuples, (log δ≤-eta m log β+O_{B₀}(V)) for fixed η>0. This is a support bound; the union of all thermal tuples can consume the entire gain.

## Same-period site Gibbs and fully signed reflected windows

Let (Z_N=operatorname{Tr} A^N) for the actual period. The normalized one-step trace is bounded by (Z_1≤e^{CV}(C(1+β)^{3/2})^E): (operatorname{Tr}T≤operatorname{Tr}K) and use the vacuum lower. For 1≤ℓ≤N/2, factor (P_Ω A^ell=(P_Ω A^{1/2})A^{ell-1/2}). Schatten Hölder with an operator norm in the first factor gives
```
||P_Ω A^ℓ||_(S_(N/ℓ))/Z_N^(ℓ/N)
 ≤ sqrt(δ) [Z_(N−N/(2ℓ))/Z_N]^(ℓ/N)
 ≤ sqrt(δ) Z_1^[1/(2(N−1))].
```
The last inequality is log-convexity of Z_t between 1 and N, with Z_N≥1. For ℓ=N/2 the squared result is the original Gibbs site mass. Fractional powers split existing unmarked factors algebraically.

On a compatible actual reflected native cut with a **real blank period quarter** of A between the measured site and its full source window, write the half-kernel (A^{N/4}W), where W is the complete signed block padded to the other period quarter. Use the [verified native four-source Schatten budget](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md), (q_4=|W|_4/Z_N^{1/4}), with full stencil and required clearances. The original reflected site weight in the tested Ω projection satisfies
```
||P_Ω A^(N/4) W||²_HS / Z_N ≤ δ Z_1^[1/(N−1)] q_4².
```
The extra log price is O(V log(2+β)/N), lower order for the density of pivots above at a fixed physical period. It neither normalizes by a new source partition nor compares the site projector with a kinetic midpoint projector.

This is an actual exclusion of one class of broad-dimensional but sharply labeled scalar neutral candidates, not a mass-gap result. Superpositions supported on broad joint degree sets, actual ambient retained means, and low energy weight of the complete native source outside the tested supports remain unpaid. Internal referee checks independently covered the full Perron comparison, elimination order, true-band projection and site/source normalization.
