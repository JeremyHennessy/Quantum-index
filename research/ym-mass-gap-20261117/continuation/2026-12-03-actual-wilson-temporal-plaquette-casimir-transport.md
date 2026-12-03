# All fixed orders of actual temporal plaquette-to-Casimir transport

December 3, 2026. A specified temporal Wilson face power can be replaced inside its own genuine step by a polynomial in that edge's electric Casimir, to any fixed inverse power of β in the original-period normalized norm. This is a direct actual temporal result, complementary to the [bounded spatial mark comparison](2026-12-03-actual-wilson-symmetric-spatial-source-transport.md). It does not substitute an electric energy for the complete physically normalized stress trace.

## Exact radial conjugation and first correction

Work on a selected genuine temporal plaquette, with the same gauge-integrated Wilson step and actual spatial half multipliers. Its relative group variable U has unnormalized kinetic density exp(−y), y=β(1−Re U). With the round SU(2)=S³ Laplacian Δ (its spin-n eigenvalue is −n(n+2)), set L=Δ/β and ε=1/β. On x=Re U, the radial part is Δ=(1−x²)∂²_x−3x∂_x. The exact conjugation on polynomials reads
```
L[p(y)e^(-y)] = e^(-y)(L₀+εL₁)p(y),
L₀p = 2y(p''−2p'+p) + 3(p'−p),
L₁p = −y²(p''−2p'+p) −3y(p'−p).
```
For the first scaled plaquette power,
```
y e^(-y) = [(L+3)/2 + ε(L²+4L−3)/8]e^(-y)
          + ε² P(y,ε)e^(-y)
```
with a polynomial P independent of the regulator. For example L₁1=−y²+3y, and (L₀²+4L₀−3)1=4y²−12y, verifying cancellation of the order-ε term. In transfer labels the leading scalar at that face is 3/2−n(n+2)/(2β), which can change sign; it is an insertion, not a positive Hamiltonian or a physical-energy eigenvalue. The older anisotropic lattice Hamiltonian connection, e.g. [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395), does not replace the exact isotropic clock used here.

## At every fixed order

L₀^j1 has degree j and leading coefficient 2^j; the family is a triangular polynomial basis. Fix integer k≥0 and order r≥1. Choose a polynomial p₀ so p₀(L₀)1=y^k. If the first j−1 residual coefficients have been cancelled, the remaining coefficient of ε^j in the finite polynomial obtained by applying the previous operator to e^(-y) is again polynomial in y. Choose p_j(L₀)1 to cancel it by the same triangular basis. Continue through j=r−1. Then for fixed polynomials p_j and a finite remainder P_(k,r) one has
```
y^k e^(-y) =
  [Σ_(j<r) ε^j p_j(L)] e^(-y) + ε^r P_(k,r)(y,ε)e^(-y).
```
These are exact identities with polynomial remainders. For β≥1 and any fixed admissibly small δ>0 the error in the link kernel is bounded pointwise by C_(k,r,δ) β^(−r) exp[−(1−δ)y]. No Bessel expansion at a growing representation label or kinetic spin cutoff is needed.

## Original full step, norm allocation and limitations

Convolution differentiation with the central Laplacian multiplies the exact coefficient c_n(β) by −n(n+2)/β. All unmarked links, magnetic multipliers and Gauss averaging remain original. The polynomial in L times the smoothed kinetic convolution is a bounded actual transfer insertion at each finite regulator, even though L itself is unbounded. The absolute error is dominated by β^(−r) times the genuine one-step price-weighted softened kernel (only the marked temporal price). The [actual marked-action bound](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) applied to the alternating even Schatten trace pays that kernel in the same original period, uniformly on pages with log(2+β)/N bounded. Alternatively take compatible periods to infinity at fixed transverse volume and β to pay the operator norm relative to ||T||; that step is a norm proof, not the physical limit. Use T unchanged as denominator. Both errors are at most C_(k,r,δ) β^(−r) in their corresponding normalized units. The softened kernel and its weights are used only as a positive domination estimate, no modified collector or altered partition.

A fixed number of spatially distinct kinetic links at one step can also carry a product of these face powers. The kernel factors before gauge averaging, and the finite product difference is dominated by the same class of frozen finite fractional marks on those links. On a compatible signed trace word these corrections may be allocated to their actual whole steps, with any separate already-paid signed windows and pads unchanged. This does not assert that the complete pinned temporal source is a polynomial in independent one-step face prices, nor that inverse powers of β dominate the a^(-4) physical normalization at logarithmic running; orders here are fixed. In particular the result leaves the signed coherent exterior means and complete stress-trace spectral weight uncontrolled. No trace moment or mass threshold is claimed. Internal independent review checked radial conjugation, triangular remainders, both correction signs and the original-period norm comparison. [Exact polynomial fixture](verify-wilson-temporal-casimir-transport.mjs) checks 37 triangular orders and the first explicit correction.
