# Exact lowest-band visibility for all single-plaquette SU(2) characters

Scope: fixed finite periodic cubic spatial lattice with all sides at least six; temporal Wilson coupling t>0 and spatial coupling v near zero. Extends the adjoint check in 088584af. The index j is twice the spin.

Write T(v)=exp(vV/2) K exp(vV/2), V=∑ₚχ₁(Uₚ)/2, λₙ=(Iₙ₊₁(t)/I₁(t))⁴ and q=λ₁. Let P(v) continue the isolated q cluster on the physical Hilbert space and ψ(v) be the normalized continued vacuum. Set O=∑ₚ cₚχⱼ(Uₚ) for a real array c, and a(v)=(O−⟨ψ(v),Oψ(v)⟩)ψ(v). For every integer j≥2,
    
    ||P(v)a(v)||² = v^(2j−2) A(j,t)² ∑ₚ cₚ² + O(|v|^(2j−1)),   A(j,t)>0.

All constants in this statement may depend on t, j and the torus. It gives a strictly positive lowest-band contribution for any nonzero fixed c and sufficiently small nonzero v. It does not identify the crossover time when intermediate bands are present.

## Why a full lattice coefficient reduces to one face

Use Riesz expansions of the vacuum and q projections, with ψ(v)=P_vac(v)1/√⟨1,P_vac(v)1⟩ on the real axis. Centering has no effect because P(v)ψ(v)=0. Expand ⟨χ₁(U_s),P(v)χⱼ(U_p)ψ(v)⟩. Unperturbed propagators preserve each edge spin. Each spatial insertion of χ₁(U_r) changes the twice-spin on any edge of r by at most one; off r it leaves the spin unchanged. On an edge of p, the left and right spins at the operator insertion must sum to at least j, by the tensor product triangle condition. Their sum cannot exceed the output label on that edge plus the number of spatial insertions touching it. Hence every coefficient of order below j−1 vanishes. At order j−1 any edge of p not in s would force at least j insertions. When s=p, every insertion must touch all four edges of p, so all are on p. Distinct elementary squares cannot share all four edges under the side-length condition. Scalar vacuum normalization corrections multiply zero lower-order coefficients.

The characters of that one face span a reducing subspace for K and multiplication by χ₁(U_p). Therefore the leading diagonal coefficient on the full lattice equals the one-face coefficient. The χ₁(U_s) are orthonormal by Haar integration on a nonshared edge and span the unperturbed first band. The map P(0) on ran P(v) is invertible onto ran P(0) near zero and its norm distortion tends to zero: for x=P(v)x, ||(1−P(0))x||≤||P(v)−P(0)|| ||x||. This converts coordinate asymptotics to the claimed norm expansion.

## Positive one-face recurrence

In the orthonormal character basis the first possible coefficient of T(v) from k to n≥k at order n−k is
    
    B(n,k)=4^(−n+k) ∑_{r=k}^n λᵣ / ((n−r)!(r−k)!).

This follows by taking only up-steps in the two exponentials. For m=0,1 put C(m,m)=1 and
    
    C(m,n)= [∑_{k=m}^{n−1} B(n,k) C(m,k)]/(λₘ−λₙ), n>m.

The n-th coordinate of the continued normalized m eigenvector starts at order |n−m| by the same bandwidth argument (using its Riesz projection). Its upper coordinate at that order is C(m,n) by the eigenvalue equation. Contributions from k<m or k>n have strictly higher order. The denominator is positive since Iₙ₊₁(t)/Iₙ(t)<1: for integer n≥0 this ratio is the expectation of x in the positive density proportional to exp(tx)(1−x²)^(n−1/2) on (−1,1), by the integral formula and logarithmic differentiation. Now the minimum-order entries of χⱼ between the two eigenvectors have indices a,b with a+b=j and a≥1, with product multiplicity one. The analytic projection contributes a factor 1+O(v), so
    
    A(j,t)=∑_{a=1}^j C(1,a) C(0,j−a)>0.

This reproduces A(2,t)=[(q+λ₂)/(q−λ₂)+(1+q)/(1−q)]/4 from the adjoint case. As a direct corollary, any v-independent finite sum of different character probes with some nonzero coefficient array has a nonzero contribution governed by its smallest nonzero character index (ignoring a constant term, which vacuum subtraction kills). This is not a totality result for all observables.

## A uniform anisotropic neighborhood at fixed volume

By the [fixed-order Bessel expansion](https://dlmf.nist.gov/10.40), λₙ=1−2n(n+2)/t+O(t⁻²). In the recurrence, only k=n−1 can produce the highest power of t. Since B(n,n−1)→1/2 and t(λₘ−λₙ)→2(n−m)(n+m+2), induction gives
    
    lim C(m,n)/t^(n−m) = (2m+2)!/[4^(n−m)(n−m)!(n+m+2)!].

Writing N=j−1, the product sum reduces by Vandermonde's identity to
    
    lim A(j,t)/t^N = 48 binom(2N+6,N+2)/[4^N N!(N+6)!] > 0.

Exact integer checks for N=1,…,40 confirm the convolution; j=2,3,4 give 2/15, 1/128, 11/40320.

For γ=tv consider S_t(γ)=t(I−T(γ/t)). At γ=0, fixed contours |z|=1/2 and |z−6|=1/2 isolate vacuum and first band uniformly for sufficiently large t. Indeed an edge label n≥3 alone has t(1−Iₙ₊₁/I₁) bounded below asymptotically by 15/2, by monotonicity. This leaves finitely many assignments at fixed volume, whose limiting energies are ∑ₑ nₑ(nₑ+2)/2. The physical support of a nonvacuum spin network has degree at least two at each incident vertex, so it has at least four edges and energy at least 6; equality requires exactly a fundamental square. Remaining energies cannot accumulate at either contour. On a fixed γ disk the perturbation norm is bounded by |γ| ||V|| exp(|γ| ||V||/t). Shrink the disk to make the resolvent Neumann series uniformly bounded and to keep ⟨1,P_vac(γ)1⟩ in a neighborhood of 1 admitting its analytic square root. The vector P(γ/t)Oψ(γ/t) is then bounded holomorphically throughout that disk uniformly in t. For complex γ this vector, rather than a squared norm or an expectation involving a conjugated analytic vacuum, is the quantity to which Cauchy bounds apply.

The lower coefficients of the projected vector vanish: apply P(0) and the edge-spin argument, then use that any first nonzero vector coefficient belongs to ran P(0) by the projector identity. Its order-N coefficient is (A(j,t)/t^N)∑ₚ cₚχ₁(Uₚ). Uniform Cauchy estimates give a remainder O(|γ|^(N+1)) and consequently a positive lower bound proportional to |γ|^N for the projection norm at sufficiently large t and small nonzero real γ. The guaranteed radius depends on volume through ||V||; this is not a uniform thermodynamic bound, not an isotropic continuum limit and not a mass-gap proof. A key next test is whether a quantitative overlap estimate survives with local probes and uniform volume controls rather than this global perturbation norm.
