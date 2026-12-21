# Compact rotor countertest: a real high rare floor coexists with a bright ordinary soft response

December 21 UTC · Track A A1/A3/D1. This explicit compact, smooth, positivity-improving rotor tests whether a fixed-coupling rare-floor argument becomes sufficient merely by imposing elliptic dynamics and a physical signed potential-minus-kinetic observable, instead of using the earlier finite-state obstruction. It does not. The model is **not the spatial Wilson plaquette Hamiltonian**; in particular its potential is deliberately chosen to have two unequal-curvature wells and contains a coupling-dependent order-one term. The example isolates an additional dynamical property a Wilson proof must use, rather than predicting such wells or masslessness in Wilson theory.

## 1. Exact original ground state in a compact SU(2) loop sector

On the unit quaternion sphere S³=SU(2), z=Re Tr(U)/2, consider the class function

    u(z)=(1−z²)(2+z),              a=1/(2κ),     ψ_κ=Z_κ^−1/2 exp(−κu),
    V_κ=κ|∇u|²/2−Δu/2+C,          H_κ=−aΔ+V_κ,     A=H_κ−C.

With C=20 the potential is nonnegative, since Δu=(1−z²)u''−3zu' and its absolute value is bounded by 34. The finite coupling operator is smooth and self-adjoint on the compact elliptic domain and has positivity-improving heat by the scalar positive kernel; equivalently A= a(∇+κ∇u)^*(∇+κ∇u) on functions. In particular ψ_κ is its exact unique ground state. All observables below are class functions, so preserve the invariant sector of a single loop under simultaneous conjugation, itself reducing for H_κ. We use the true positive excitation spectrum and no stochastic identification in its place. The ground-state transform gives the exact test-vector form

    <g ψ_κ, A g ψ_κ>=a ∫|∇g|² ψ_κ² dHaar.

Such reversible Witten-type constructions are classical (see [Helffer–Klein–Nier, quantitative analysis of metastability](https://www.numdam.org/item/JEDP_2004____A8_0.pdf)). The new comparison here uses simple form and spectral estimates to track both the **actual signed Hamiltonian source** and its high rare restriction, not just the existence of a small eigenvalue.

The two minima are at the identity and negative identity, each having nonsingular three-dimensional Hessian, respectively 6I and 2I in normal coordinates. This follows directly from the geodesic expansions z=±(1−r²/2+O(r⁴)). Write u_+=6 and u_−=2 for those curvatures; the two Gaussian masses in ψ_κ² tend to p_± proportional to u_±^−3/2, both positive. In particular Z_κ is comparable to κ^−3/2. For each well the genuine potential mean tends to C−3u_±/4. Indeed scaled normal coordinates y=√κ x yield the density exp(−u_± |y|²) at that well, so κ|∇u|²/2 tends in expectation to 3u_±/4 while Δu/2 tends to 3u_±/2. These limits follow by dominated Laplace rescaling: the wells have a uniform positive quadratic lower bound in sufficiently small fixed balls, the Taylor-rescaled integrands are bounded by a polynomial times a Gaussian, and the complement has positive minimum u and exponentially small mass even with the factor κ. The well potential means consequently differ by three in the limit despite the same original ground energy. With T=−aΔ, the true signed potential-minus-kinetic observable S=V_κ−T has nonstationary vacuum vector exactly 2V_κ ψ_κ, since H_κ ψ_κ=Cψ_κ.

## 2. A vacuum soft projection test for the complete source

Take a smooth class function g(z) with g=+1 for z≥1/2 and −1 for z≤−1/2 and |g|≤1. On its derivative support u≥(3/4)(3/2)>1. Center g in ψ_κ² to get g_c. Its squared norm tends to 4p_+p_− and

    <g_c ψ_κ,V_κ ψ_κ> → 2p_+p_− [(C−3u_+/4)−(C−3u_−/4)] ≠ 0.

Let η=exp(−κ) and P_η=1_(0,η](A) be the actual physical positive band. The mean-zero vector has no vacuum component. From the exact ground form,

    ||(1−P_η)g_c ψ_κ||² ≤ (a/η) E_ψ |∇g|²
                               ≤ C₁ κ^(1/2) exp(−κ).

Since ||V_κ||≤C₂κ, projection of the test onto this band cannot destroy its order-one potential overlap. Cauchy–Schwarz gives a volume-one lower bound ||P_η S ψ_κ||²≥c>0 for large κ. For independent compact loops on a spatial lattice use the actual sum of the Hamiltonians and V_lattice^−1/2 times the sum of the signed observables. After deleting the stationary part, the single factor excitations from different sites are orthogonal; their normalized rest band has the exact same measure at every volume. This is local compact elliptic dynamics, but deliberately not interacting Wilson dynamics.

The actual first positive spectral moment of the complete source stays bounded: it is 4a E_ψ|∇V_κ|². The polynomial derivative in z is O(κ), while |∇z|²=1−z²≤u and E_ψ u=O(κ^−1) by the same Laplace argument. The integrated weight below η therefore coexists with this exact finite special moment. The inverse fifth on (0,1] diverges at least as c exp(5κ) along the family, with no asymptotic identification of an individual eigenfunction needed.

## 3. True rare cap and strict Dirichlet floor in the same model

Choose a nonnegative smooth χ, at most one, supported inside the fixed cap interval 63/64<z<127/128 and one on a smaller nonempty interval. There u≤1/8, u has a positive minimum, and |∇u| has a strictly positive minimum. In particular V_κ−C≥c₁κ there for sufficiently large κ. The genuine Dirichlet compression of A to that cap has floor at least c₁κ because the Dirichlet kinetic form is nonnegative. The rare mark Q=χ V_κ is exactly the high-cap part of the original potential, not an additional freely designed rare source. It has exponentially small vacuum norm because the cap minimum of u is strictly positive. Nonetheless

    E_ψ Q ≥ c₂ exp(−κ/4),      <g_c ψ_κ,Q ψ_κ> = (1−E_ψ g) E_ψ Q.

The lower bound follows by integrating the smaller interval on which χ=1, where V_κ≥cκ and u≤1/8; ignoring the favorable normalization/polynomial factor is valid. The contribution lost in replacing g_c ψ_κ by P_η g_c ψ_κ is O(κ^(5/4)exp(−κ/2)) by section 2 and ||Q||≤Cκ. That is little-o relative to the rare mean lower bound. Thus ||P_η Qψ_κ||²≥c₃ exp(−κ/2) and this **uncorrected** rare mark itself has inverse fifth at least c₃ exp((9/2)κ), simultaneously with its true order-κ cap floor and small absolute norm. Removing it from the full mark leaves the full order-one overlap on the positive band: the small absolute norm cannot cancel that ordinary contribution. The physical source identity and all projection statements hold without tuning a spectral filter or averaging the coupling.

## Decision

Positivity, the local compact differential metric, an actual rare cap floor, a true kinetic-plus-potential source identity and a good first sum rule do not give the original infrared bound even together. A Wilson-specific proof must remove the ordinary configuration-space transport bottleneck or exclude its source overlap by exploiting the actual Wilson potential and collective dynamics; a clipping or first-moment estimate cannot be upgraded by ellipticity alone. The very different Maxwell and logarithmically improved gapless controls, the earlier finite-state rare comparator, and the possibility of hidden neutral states remain relevant. No claim about the actual Wilson vacuum, physical refinement, or dense threshold follows. [Replay](verify-compact-rotor-rare-ordinary-soft-control-2026-12-21.mjs) checks 3,109 exact-grid geometric and independent radial quadrature facts; analytical inequalities above prove the asymptotic physical-band statements for this comparator.
