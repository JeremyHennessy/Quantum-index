# Relative kinetic-half-step mixing for compact Wilson scalar survivors

December 3, 2026. The [previous full magnetic leakage estimate](2026-12-03-fixed-label-wilson-magnetic-leakage.md) gave a relative split before the kinetic factor and an absolute bound after it. Here the relative split survives the **actual** kinetic half-step for even uniform carriers with ((n+2)^3≤c_*β). The argument is nonperturbative at g=β/2. It neither reaches all thermal labels nor locates a vacuum-relative spectral band.

## Statement

On the same even nondegenerate periodic cubic spatial lattice, let ψ be any unit gauge-invariant vector with every edge in highest weight n even. Let V be the number of sites, F=Σ_p Re U_p, g=β/2 and f=e^(gF) ψ. Normalize the temporal product convolution K by its trivial one-link factors; the common magnetic constant is omitted throughout because it cancels in the final ratio. The checkerboard sign C changes F to −F, fixes ψ, and commutes with K. Put P_-=(1−C)/2. For absolute c_*,c,C>0 and sufficiently large β,
```
| ||P_- K^(1/2)f||²/||K^(1/2)f||² − 1/2 |
 ≤ C exp[−c β V/(n+2)²]        if (n+2)^3 ≤ c_* β.
```
The sign of the deviation need not be negative after K. On invariant vectors the Gauss projection is identity here; the ratio is exactly that of the actual Wilson marked half-step. It is not a ratio to the physical Perron eigenvalue.

## Positive- and negative-magnetic amplitudes have exponentially small kinetic pairing

Write f♭=C f=e^(−gF)ψ. The previous full-exponential magnetic lower gives (|f|^2=|f♭|^2≥exp[c_1 β V/(n+2)]). Choose (delta=c_2/(n+2)) with c₂ sufficiently smaller than c₁. Because the magnetic probability weight is (e^{βF}|psi|²), the squared relative mass of f outside (F≥delta V) is at most (exp[-c_3 β V/(n+2)]). The analogous estimate for f♭ uses (F≤-delta V). This is a consequence of the proven compact sign average, not an assumption about typical Wilson vacuum fields.

For normalized product K, fix x and draw y from its time-link density. Define (H(x,y)=Σ_e[1-mathrm{Re}(x_e y_e^{-1})]). Norm invariance of multiplication and the triangle inequality on each plaquette give
```
|F(x)−F(y)| ≤ 4 Σ_e |x_e−y_e| ≤ C sqrt(V H(x,y)).
```
Thus the sets (F≥delta V) and (F≤-delta V) are separated by (H≥cdelta² V). The one-link normalized exponential has moment at β/2 bounded by a universal constant: it is the ratio of the Haar integrals of (e^{-(β/2)h}) and (e^{-βh}), both of order ((1+β)^{-3/2}). Markov's inequality and the product give uniformly in a starting point in either good set a transition probability to the other of at most (e^{C V-cβdelta² V}). Symmetry gives both row and column bounds, so Schur bounds the off-diagonal operator norm by the same estimate. On gauge-invariant inputs the product K equals its physical restriction; the good sets are also gauge invariant. Decomposing f and f♭ into their good and bad pieces, using K contractive on the bad pieces, gives
```
|<f,K f♭>|/||f||² ≤ C exp[C V−c β V/(n+2)²].
```
This uses absolute pairings and remains valid for complex ψ; no positive sign of the state is used.

## A sharp enough denominator via tilted fixed-degree harmonics

An upper off-diagonal pairing alone is insufficient. For one edge e, the fixed-label ψ is an exact eigenfunction of its sphere Laplacian, (-Delta_epsi=n(n+2)psi). Integration by parts for the product (f=e^{gF}psi) gives the exact identity
```
||∇_e f||² = n(n+2)||f||² + ∫ g² |∇_e F|² |f|² .
```
The crude bound on the added term would be O(g²) per edge and would lose the comparison. Instead freeze the other links: (F=F_0+s t) on that edge, where t is a quaternion coordinate relative to the spatial staple direction and (0≤s≤4). If s=0 there is no added term. Otherwise write (r=2g s), decompose the degree-n section as in the preceding (S^3) proof, and integrate the angular variables. Each nonnegative radial summand of the tilted |f|² density has the form
```
e^(r t) (1−t²)^(ℓ+1/2) |q_(n−ℓ)(t)|² dt,     0≤ℓ≤n.
```
Angular orthogonality removes the cross terms. Change to (y=r(1-t)); with (alpha=ell+1/2) this equals a constant times
```
e^(−y) y^α |q̃_(n−ℓ)(y)|² (1−y/(2r))_+^α dy .
```
Weighting a positive measure by the last, decreasing cutoff can only lower its mean y, by the covariance inequality for an increasing and a decreasing function. The untruncated probability with density proportional to (e^{-y}y^alpha|	ilde q(y)|²) has mean ≤C(n+1): for a polynomial of degree k=n−ℓ, compress multiplication by y to polynomials of degree ≤k. In the orthonormal Laguerre basis its diagonal entries are (2j+alpha+1) and absolute off-diagonals (sqrt{(j+1)(j+alpha+1)}); the [classical recurrence](https://dlmf.nist.gov/18.9) bounds its row sums by (C(k+alpha+1)). This works at every r>0, not only in a large-r power series. Since (|∇_e F|²=s²(1-t²)≤2s²(1-t)), the tilt gives
```
g² ∫ |∇_e F|² |f|² ≤ C g(n+1)||f||² .
```
Sum over the 3V edges for the whole Casimir expectation.

The [Bessel recurrence](https://dlmf.nist.gov/10.29) and (I_{j+1}(β)≤I_j(β)) imply
```
I_j/I_(j−1) ≥ (1+2j/β)^−1,
r_k=I_(k+1)/I₁ ≥ exp[− k(k+3)/β].
```
Therefore K dominates spectrally the exponential of −C/β times the product-group Casimir (compare each joint edge-eigenlabel). Jensen in the spectral law of f yields
```
<f,K f>/||f||² ≥ exp[−C V(n²/β+n+1)]
```
at g=β/2. No eigenvalue bound relative to the actual Wilson vacuum is implicit in this inequality.

## Relative conclusion and range

Because K commutes with C, the odd fraction is exactly (rac12(1-langle f,Kf♭angle/langle f,Kfangle)), and the cross pairing is real. Combine the preceding bounds, absorbing (CV(n²/β+n+1)) into the negative term (cβV/(n+2)^2) by taking c_* small. This proves the stated estimate, including fixed n and sufficiently slow growing labels; it does not reach n of order sqrt(β).

The estimate holds uniformly for every linear combination in the same fixed-label subspace. Consequently for any such subspace S, on (mathcal W=K^{1/2}e^{gF}S) the compression of C has norm ≤C exp[−cβV/(n+2)²]; this follows from the self-adjoint quadratic-form bound. Equivalently the images (mathcal W) and (Cmathcal W=K^{1/2}e^{-gF}S) are nearly orthogonal. Zero momentum and spatial scalar choices of S remain so under the relevant magnetic and kinetic factors. This is a genuine dynamical half-step statement, not preservation of any partial-sector truncation by the full transfer.

The square root of the temporal kernel, its action on signed states, and the use of a true denominator in this ratio all remain in the calculation. The denominator is the norm of this **test state**, not the normalized spectral heat or the physical Perron level. No inverse moment, stress-source overlap, or mass-gap bound follows. Independent internal review checked the tilted one-link estimate, the Bessel/Jensen denominator, Schur coupling and carrier range. [1,008 finite weighted-harmonic and Bessel checks](verify-kinetic-relative-wilson-parity.mjs) exercise the exact inequality inputs.
