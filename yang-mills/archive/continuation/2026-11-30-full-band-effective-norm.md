# Uniform quadratic effective operator for the whole Wilson plaquette band

Research only; fixed spatial spacing, sufficiently weak spatial coupling v=g/t in open rectangular boxes, P elementary faces and t≥C(P+1)². On that controlled growth path the [actual physical first band](2026-11-30-growing-box-full-wilson-band.md) has exactly P dimensions. There is a unitary from the free P-dimensional coefficient space onto that whole interacting band under which the actual energy differs from E_q(t)I+g² M_t by O(g⁴ (1+log(1/|g|))^K) in operator norm, for fixed finite K, uniformly in box and large t. Here M_t is the exact finite-t Hessian effective operator; it need not have well-separated eigenvalues. In particular all eigenvalues of the whole band, counted with multiplicity, match the ordered effective eigenvalues to that tolerance. No spatial-continuum claim.

## A uniform intertwining residual

Let a map coefficients to the exact vacuum-centered fundamental plaquette traces (twice-spin one). Put X=U^floor(t/10), x_q=exp(−floor(t/10) E_q(t)/t), and B_t=−(floor(t/10)/t)x_q M_t. Use the [local polynomial filter](2026-11-29-uniform-higher-spin-leading-weight.md) W_t with W_t(x_q)=1, nuisance zeros of multiplicity at least five and finite spin caps for jets through order four. Set b=W_t(X)a as a map on arrays. All statements about jets at fixed t and box use the isolated-at-zero q cluster and canonical analytic transport, not a uniform complex disk. By [exact sign symmetry on open boxes](2026-11-29-even-coupling-plaquette-concentration.md), the transported X block is even and starts at x_q I+g² B_t. The transported fundamental source is also even (one minus from the input and one from the free cluster) and starts at the identity map on face coefficients. The filter preserves this leading coefficient and parity. Finite spectral jets for the true filtered vector agree through order four with those of the projected, filtered vector by the same contour discrimination; this applies to the fundamental input with order N=0.

It follows that the two maps
     
    D=(X−x_q)b−g² b B_t,       R=(X−x_q)² b
     
have no Taylor terms of degree below four. Also b* b starts at I and has no linear term. For clarity, the entrywise stationary expansion and weighted matrix remainder used in the [fourth-order analysis](2026-11-29-even-coupling-plaquette-concentration.md) apply to every squared-norm matrix here. Each entry is a finite sum of two-face lag moments, with a finite number of nearby shifted faces where B_t occurs. B_t has bounded entries and fixed incidence range by the Hessian formula. Thus all the matrices have exponential spatial decay for real g and uniform entrywise stationary Taylor expansions to each fixed needed order. The Taylor coefficients also decay exponentially by the same real forward-difference argument. Summing the near and far row bounds at radius C log(1/|g|) gives uniform operator remainders. In particular
     
    ||D||+||R|| = O(|g|⁴ ℓ^K),     ||b*b−I|| = O(g² ℓ^K),    ℓ=1+log(1/|g|),
     
increasing finite K if needed. For the first two bounds, their squared Gram matrices have zero coefficients through order seven, and the uniform remainder at order eight is followed by a square root.

## Polar transport onto the actual full band

Let P_band be the actual band projector. The controlled-box full-spectrum result places all the band in [5.9,6.1] and separates it from the other spectrum by a fixed real distance in the X variable to x_q (take t large enough and use 25/4 as the next allowed low cut). Thus ||(I−P_band)b||≤C||R|| by the spectral theorem. Let F=P_band b and G=F*F. Then ||G−I||=O(g²ℓ^K), so F is injective at small g uniformly, and its target has exactly the same dimension P by the actual full rank theorem. The polar map S=F G^(-1/2) is therefore a unitary to the band.

Projecting the intertwiner residual gives ||(X−x_q)F−g²F B_t||=O(g⁴ℓ^K). Hence
     
    S*(X−x_q)S = g² G^(1/2) B_t G^(-1/2) + O(g⁴ℓ^K)
               = g² B_t + O(g⁴ℓ^K).
     
The second equality uses the uniform norm of B_t and ||G−I||=O(g²ℓ^K). The actual X eigenvalues on the band thus lie within O(g²) of x_q. Expanding −(t/floor(t/10))log X by functional calculus at the scalar x_q, with uniform bounded derivatives in this neighborhood, gives the asserted energy operator estimate. In finite dimensions the sorted-eigenvalue comparison follows directly from min-max. This covers the full band, rather than just isolated test windows with a rank lower bound. It does not give arbitrary-volume finite-t isolation or a spatial continuum result.
