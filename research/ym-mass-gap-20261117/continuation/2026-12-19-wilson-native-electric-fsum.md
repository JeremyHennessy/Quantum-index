# A volume-uniform collective electric first-moment bound at the original Wilson step

December 19 UTC · Track A C/D1 · actual compact SU(2) Wilson transfer on a spatial cubic torus, original integer thermal period N≥2 and all true common energies. Unlike the [ordered Hamiltonian magnetic f-sum](2026-12-12-wilson-collective-magnetic-fsum.md), this is a fixed-step **electric Casimir** bound. It does not assert an infrared gain of the complete calibrated stress.

## 1. A true Gibbs current, with no localization of the source

Use A=kW, M=exp(−A/2), the exact temporal Wilson convolution K at z>0, T=MKM in physical Gauss space, and X=K^(1/2) exp(−A) K^(1/2)=UTU* in the exact polar frame. The [positive physical transfer](https://bib-pubdb1.desy.de/record/396349) is not replaced. Take the collective electric quadratic operator R=V^(−1/2)Σ_ell(−Δ_ell), acting in that polar frame. It commutes with K and the Gauss projection. The true transfer mark is R sharp=U*RU, **not** a new Hamiltonian nor an identification with the native score. Scalar proportionality constants for an alternate Casimir convention can be put into R.

At the same original integer N, write Z=Tr X^N and

    f(θ)=Tr X^(N−1) exp(iθR) X exp(−iθR) / Z.

There is no variation of the Gibbs state or period. Let true transfer eigenvalues be λ_i=exp(−x_i)>0, and write δ=x_f−x_i>0. Direct differentiation at θ=0 in the physical eigenbasis gives

    −f''(0)=2 Σ_(δ>0) λ_i^N/Z (1−exp(−(N−1)δ))(1−exp(−δ)) |(R sharp)_fi|² ≥0.

Equal-energy blocks are absent for this derivative. All spectral trace manipulations are valid for the compact smoothing K: each finite-order derivative of the original convolution is smooth, and K^(1/2) is also smoothing by its exact compact Peter–Weyl eigenvalues. On a fixed lattice R has order two, and unitary rotations by R preserve Sobolev spaces. Duhamel differentiation below can equivalently be done on smooth vectors by differentiating products before taking the smoothing trace; it does not require bounded operator-norm derivatives of the rotated A.

## 2. An exact cancellation pays the collective square

Set C=i[R,A], L=−[R,[R,A]] and G=[A,C]. Then C is a first-order symmetric differential operator on smooth vectors, L is a symmetric second-order differential operator, and G is multiplication. In particular ad_A²(C)=0 and ad_A³(L)=0. Define ⟨·⟩ using ρ=T^N/Z. Differentiating exp(−exp(iθR) A exp(−iθR)) and conjugating the two bounding M factors into the trace yields the exact identity

    −f''(0) = ⟨L − C² − (1/8)[G,C]⟩_ρ.           (*)

For details, the linear Duhamel term on the second derivative has the centered integrand exp((s−1/2)ad_A)L and integrates to L+(1/24)[A,[A,L]]. The ordered quadratic term is twice the triangle integral of [C+(s−1/2)G][C+(t−1/2)G] for 0≤t≤s≤1; it equals C²+[G,C]/6. The difference gives the sign in (*), using [A,[A,L]]=[G,C] by Jacobi and [A,G]=0. The original trace normalization is kept: M K^(1/2) X^(N−1) K^(1/2) M = T^N exactly. As a separate check of (*), conjugate [R,[R,exp(−A)]] by exp(A/2) on both sides; use R_±=exp(±ad_A/2)R and expand R_+²+R_-²−2R_+R_- with ad_A³(R)=0.

The C² term is its actual nonnegative norm \|Cψ\|² in the trace. It includes all cross-link terms, with no termwise sign assumption. The expression L is a sum over individual original plaquettes of nested derivatives on their bounded supports: unaffected links commute with that mark and its derivatives. On a cubic lattice, integrations by parts and bounded quaternion plaquette derivatives give the quadratic form

    |⟨ψ,Lψ⟩| ≤ C_0 k (||ψ||² + V^(−1) Σ_ell ||∇_ell ψ||²).

The adjoint coefficients use at most four derivatives of the plaquette, bounded in the compact metric; the first-order terms are absorbed by the corresponding link gradient and ||ψ|| on each plaquette, with bounded overlap. Also G=2i k² V^(−1/2)Σ_ell |∇_ell W|², and [G,C] is multiplication of size at most C_0 k³: each derivative of that sum overlaps only the finitely many incident plaquettes. Thus no global squared action or covariance bound was substituted. Equation (*) shows that **both** −f''(0) and the static collective square ⟨C²⟩ are bounded above by C_0[k(1+V^(−1)Σ⟨−Δ_ell⟩)+k³] and their sum is bounded by the same expression.

## 3. Close the fixed-regulator thermal bound with the original positive kernel

For completeness, each individual original Gibbs ⟨−Δ_ell⟩ is at most C_1(1+k+z)² at fixed dimensional coordination, uniformly in N,V. In the original ambient kernel T(x,y)=M(x)K(x,y)M(y), the logarithmic first and second derivatives on a single left link are bounded by C(k+z) because only its incident plaquettes and one temporal Wilson kernel factor involve that variable. Hence |Δ_ell T(x,y)|≤C_1(1+k+z)² T(x,y) pointwise. Insert this on the first factor of the positive cyclic product and impose the Gauss projection by Haar integration at the boundary. This gives a trace bound with the same partition function; nonnegative kernels and projection measures justify taking absolute values before integrating. It is deliberately coarse at large z. Any sharper verified local Gibbs gradient bound can replace it in (*).

For the positive commutator measure μ^c of R sharp and true dimensionless transfer difference δ, 1−exp(−(N−1)δ)≥(1/2)(1−exp(−Nδ)) and 1−exp(−δ)≥(1−e⁻¹)δ for 0<δ≤1. Combining with (*) gives

    ∫_(0,1] δ μ^c(dδ) ≤ C [k(1+k+z)² + k³],

uniformly in spatial volume and period N≥2. The absolute physical-frequency value uses the stated clock factor 1/h. The auxiliary mark R sharp is a polar-transported quadratic Casimir; substituting the exact all-spin Wilson temporal score or its deviation from the logarithm into (*) is **not** justified, because the commutator degree termination generally fails for that nonpolynomial symbol. Nor is a first moment an inverse-moment bound. The Maxwell and interacting thermal tower controls remain relevant. What is gained is a finite-step interacting collective estimate with the cross terms intact and no absolute-volume energy penalty. Next test whether the same cancellation can pay a certified part of the exact temporal symbol or the full calibrated signed stress, with an actual stronger low-shell bound.

[Exact replay](verify-wilson-native-electric-fsum-2026-12-19.mjs): 9,198 symbolic differential-operator and rational detailed-balance checks. The coefficients in (*) were checked by direct conjugation rather than reusing the Duhamel integration. The original gauge transfer, trace estimates and domain argument are analytic.
