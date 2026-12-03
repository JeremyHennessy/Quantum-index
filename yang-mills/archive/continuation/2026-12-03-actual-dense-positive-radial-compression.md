# Dense positive radial compression of the actual SU(2) Wilson transfer

December 3, 2026. This removes radial tail modes across *all* links of a physical cut, with a price smaller than any prescribed mesh power at logarithmic running. It also permits all eligible source-free steps at fixed physical period and spatial volume in the mesh limit. The angular variables, magnetic interactions, and full physical low band are retained. This is not a mixing, finite-total-rank or spectral-decay result.

## Uniform one-link theorem

Use the [exact Gaussian half-step convention](2026-12-03-actual-gaussian-midpoint-radial-release.md): beta >= 1, b=sqrt(beta), z=r w under the standard four-dimensional Gaussian, q(z,u)=exp(-beta+b z·u). Write rho for the chi-four radius; rho_* is its tilt by exp(2br) with total normalizer M_b. Let f_b=exp(br)/sqrt(M_b), t_u=b(w·u-1) in [-2b,0], and P_k the orthogonal projection at each angle onto f_b times radial polynomials of degree less than k. This projection commutes with all left-right quaternion actions, since they fix r and rotate w. In the conjugated radial space L²(rho_*), projection is just polynomial truncation. Let C_k be its Gram kernel (integrating w) and C the original unnormalized temporal kinetic kernel.

For any L>0 there is A_L such that with k=ceil(A_L beta),
```
0 <= C(u,v)-C_k(u,v) <= exp(-L beta) C(u,v).
```
Both C_k and its complementary defect are positive semidefinite operators, and are pointwise nonnegative. The relative bound actually holds within the common angular integral, including opposite endpoints or backward directions. No exceptional set is removed.

**Sign.** Let p_j be positive-leading orthonormal polynomials under rho_*. Their roots are simple and interior by the ordinary sign-change argument ([DLMF §18.2(vi)](https://dlmf.nist.gov/18.2.vi)). Interpolate exp(tr) at the j roots, with t<=0. Off the roots the divided difference of order j has sign (-1)^j or vanishes; the remainder is that divided difference times the monic root product. Multiply by p_j and integrate; the interpolant integrates to zero. Thus (-1)^j <p_j,exp(tr)> >= 0, including the constant case and t=0. Every term in the same-angle bilinear expansion for t_u,t_v therefore has nonnegative sign. Polynomials approximate these exponentials in L²: the Taylor norm error below tends to zero for fixed b. This suffices for the expansion, without assuming general completeness. Consequently each of the kept and omitted series is nonnegative and their sum equals the original Gram integrand, up to its common positive factor exp(-2beta) M_b.

**Magnitude.** The tilted log density potential r²/2-3 log r-2br has curvature at least one. The same is true after any further real linear tilt; [Brascamp–Lieb](https://doi.org/10.1016/0022-1236(76)90004-5) gives a log-MGF second derivative at most one. Thus r-E_*r is 1-subGaussian by integration. Radial integration by parts gives E_*r²=4+2b E_*r (boundary terms vanish), so E_*r<=b+sqrt(b²+4)<=4b. SubGaussian tail integration yields ||r-E_*r||_(2k)<=2 sqrt(k), hence ||r||_(2k)<=4b+2sqrt(k). The global remainder of the Taylor polynomial at zero is at most (|t|r)^k/k! for tr<=0. Cauchy–Schwarz bounds the absolute omitted term by the product of two L² errors, each at most
```
[(2 e b/k)(4b+2sqrt(k))]^k.
```
Jensen bounds E_* exp((t_u+t_v)r) below by exp(-16 beta). For k>=A beta the last base is at most 2e(4/A+2/sqrt(A)). Choose A so it is <=1/2 and 2A log 2 >= L+16. Then the relative error is at most exp(-L beta), uniformly for all endpoints and angles. This proof uses the original half-step only, not approximate angular alignment or annealing.

## Dense transfer, physical energies, and untouched signed sources

Take m marked temporal links in a full step and tensor the radial projections at these links. If T is the original spatially weighted, Gauss-averaged transfer and T_k its compressed version, the defect D=T-T_k is PSD by the full complementary Gram. Magnetic multiplication, gauge averaging and product positivity give pointwise
```
0 <= D(U,V) <= delta T(U,V),  delta=1-(1-exp(-L beta))^m <= m exp(-L beta).
```
The two inequalities here are complementary: the second is in kernel order, not an assertion D <= delta T in semidefinite order. Positive kernel domination gives ||D|| <= delta ||T|| by taking absolute values of both test vectors before applying T. For original eigenvalues λ_j and Λ=λ_0, min–max therefore gives λ_j-delta Λ <= λ'_j <= λ_j and the analogous inequality for Λ'. For every original physical band E_j=-(1/a)log(λ_j/Λ)<=E_* with delta exp(a E_*)<=1/2, logarithmic comparison bounds the change in its vacuum-relative physical energies by 4 delta exp(a E_*)/a. This retains genuinely light states on the original list, rather than inferring their absence.

For period N>=2 (or a compatible page), the positive cyclic integral gives ||D||_N <= delta Z_N^(1/N), Z_N=Tr(T^N); likewise ||T_k||_N <= Z_N^(1/N). More generally for each integer power needed in a genuine blank run its kernel is bounded by the corresponding original power. Telescope the modified genuine blank factors on the full original page. Apply Schatten Hölder with the original exponents: a defect costs delta times its true blank step budget; compressed blank segments have the same norms no larger than the original at the integer cyclic powers used for even signed windows, or can be assigned per-step S_N. Untouched signed windows keep their *original* paid norms and their original blank padding reserved for those norms is not modified. The cost is at most sum of delta over edited steps times the same normalized source budget; pure partition changes can also be bounded directly by the product of pointwise lower factors. The genuine signed budgets are the fixed separated source budgets in [the marked midpoint paper](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md). In a pair-numerator radial projection the [squared HS cut identity](2026-12-03-actual-gaussian-midpoint-radial-release.md) now has delta instead of O(m/beta), without altering the selected source windows.

At fixed finite spatial box and period, m=O(a^(-3)) and at most O(a^(-1)) genuine blank steps are edited. If beta/log(1/a) tends to a positive constant, choose L so the accumulated rate is smaller than any prescribed power of a. This is the ordered mesh limit at fixed volume, not a uniform simultaneous infinite-volume assertion. No raw source envelope, small-ancestral-noise assumption, or typical-angle comparison is used. Spectral comparison does not establish an infrared threshold; it holds whether or not T carries arbitrarily light states.

## Decision and controls

The prior small-mark radial cost has been removed as an obstacle for the operator and signed-trace comparisons. The projection is not physical conditional averaging given w: densities K², signed numerators N and conditional ratios N/K cannot be identified with the reference projection. The remaining directions are continuous. The same approximation mechanism is compatible with a massless comparator and does not rule out hidden low-energy spectral weight, coherent angular circulation, or correlated neutral exterior means. Next investigate dynamics/source overlap in the retained angular sector, not further optimizing radial degree. The stress-trace inverse moment remains unpaid.

Independent internal referee checked the interpolation sign, whole-angle Jensen price and uniform high-degree tail; reproducer [checks 77,112 exact discrete coefficient signs and 880 quantitative margins](verify-dense-radial-compression.mjs). No external review or literature priority claim.
