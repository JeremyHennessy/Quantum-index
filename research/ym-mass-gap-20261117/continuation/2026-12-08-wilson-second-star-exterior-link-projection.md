# Exact one-neighbor projection of the retained Wilson correction

December 8 UTC · Track A C/D1. Following the [actual second-star correction](2026-12-07-wilson-second-star-source-counterterm.md) and [finite averaged tilt](2026-12-08-wilson-second-star-finite-tilt.md), test whether releasing the link at +2ν washes out the nonconstant coherent contribution. This is a projection under the **true marginal**, not conditioning in the pair surrogate. It absorbs the exact local innovation in a separated pairing with the genuine source but shows a nonzero quartic remains in the projected observable.

## Genuine four-link geometry

Fix a center link X on direction μ, its opposite parallel neighbors Y_± at ±ν, and the outer parallel link R at +2ν. Use sufficiently large compatible nonaliasing pages (e.g. side length at least seven) and freeze every other link F. The only plaquette involving R and another free link connects R to Y_+. No plaquette couples Y_+ and Y_- directly. Root the quaternion charts in the same fixed frame as the preceding star; choose the transport of R through the transverse connector joining Y_+ to R. Its interaction with Y_+ is then the exact quaternion inner product. R has five other fixed external staples, Y_+ four, Y_- five, and the four unintegrated staples incident to X remain fixed.

After exactly integrating X in the actual conditional density, within the thermal tangent chart let x,y,z be the coordinates of Y_+, Y_-, R. Per color the leading precision is
```
K = [[35/6,−1/6,−1],
     [−1/6,35/6,0],
     [−1,0,6]],
```
and the linear vector is (b_+,b_-,c): b_+ is the sum of the four fixed targets of Y_+ plus U_*/6, b_- the sum of the five fixed targets of Y_- plus U_*/6, c the sum of the five fixed targets of R, and U_* the sum of the four fixed center staples. The x,y block H is precisely the old precision. The x,z interaction is −|x−z|²/2 in the exponent, with all fixed-target terms literal. Eliminating the x,y block in this **joint** Gaussian gives z with covariance v I₃ and mean
```
v=1/(6−35/204)=204/1189,
m_z=v[c+(H^(-1)(b_+,b_-))_1].
```
In particular using variance 1/6 from R's single-link heat bath while freezing neighboring Y_+ is not the marginal projection requested here.

## Uniform conditional moment comparison

Let M_F be one plus the maximum scaled chord of the fixed targets to the rooted pole. These all lie a fixed number of chord-triangle steps apart through actual plaquettes, including paths via the free links. The original marked exponential moment therefore gives E exp(c M_F²)≤C in the true exterior. On M_F≤β^δ (δ=1/100), the product of the exterior axial terms alone confines x,y,z around axes within O(M_F/√β) of the pole, each axial mean having norm bounded below (at least three for the four-staple sum). The remaining quadratic cell factors, written as exp(−β times nonnegative chord deficits), are ≤1; the exact X factor divided by Z(6β) is also ≤1. On unit tangent balls around the pole these factors cost at most exp(−C(1+M_F²)); the product volume is Θ(β^(-9/2)). The same product-axial cap comparison as for the original pair proves exponentially small relative error outside radius Aβ^δ for A fixed sufficiently large. In this cap the exponent and chart-Jacobian expansions, after their fixed constants, differ from the stated Gaussian by β⁻¹ times a fixed polynomial in tangent variables and M_F, uniformly o(1). In particular the X weight has the leading Gaussian exponent −d(x,y)/6, not the full second-star polynomial silently added to its leading law. Integrating any fixed polynomial of bounded-degree tangent coordinates yields error O(β⁻¹) times a polynomial in M_F by standard Gaussian moments. Outside the exterior event compact polynomials in scaled coordinates grow at most polynomially in β, while the actual exterior tail pays every such fixed L^p error. The positive-hemisphere cap is justified by the same axial bound. This proves the following comparison in L^p of the original further exterior; it is not a deterministic arbitrary-exterior claim.

## The actual projected polynomial and its separated pairing

For z varying let s=H^(-1)e_1, m(z)=H^(-1)(b_+,b_-)+s z. Keep the prior d, its Hessian L, and ell=(U_*,U_*). Put D(z)=d(m(z))+Tr(LH^(-1)⊗I₃)/2, with L,H acting per color and this trace taken over both slots and all three colors. Put a=s^T Ls/2 and g_z=∇_z D(m_z). Write V_d for the earlier conditional variance polynomial (the one already containing the x,y thermal fluctuations). With ζ∼N(m_z,v I₃), the new leading polynomial P_out=E[P(ζ)] is obtained by
```
Dbar = D(m_z)+3av,
E D² = Dbar² + v|g_z|² + 6a²v²,
E V_d = V_d(m_z) + 3v (Ls)^T H^(-1)(Ls),
P_out = Dbar/24 − (E D²+E V_d)/432.
```
The centered odd Gaussian terms vanish; no Gaussian hypothesis on F is made. In the third formula v_d's varying part is the quadratic in Lm−ell; its trace term is unchanged. The tower comparison, using contraction of conditional expectation and the original βJ−P bound, gives
```
|| E[βJ | F] − P_out ||_p ≤ C_p/β .
```

If the fixed separated product H_phys=F_phys θF_phys is outside the four released links it is F-measurable. Then E[(βJ−E[βJ|F])H_phys]=0 exactly. In the original orthogonal-reflection arrangement with the full involved support in the opposite half, the remainder is supported there and costs at most Cβ⁻¹ sqrt(M4), with the original fourth-reflection budget. The centered covariance has the same order. This proves a supported projection of the actual corrected insertion and pays its local innovation without conditioning away the effect of the remaining exterior.

## It does not remove the coherent part

In the same commuting constant-curvature chart, the centers x=f_(μν), y=−f_(μν), z=2f_(μν) solve the displayed linear system: the fixed-target sum for R is 11 f_(μν), from one outer axial and four transverse targets; Y_+'s remaining four sum to 4f_(μν). The fixed center sum is zero in the common pole before a translation. The leading homogeneous quartic of P_out is therefore still −S_μ²/12 with S_μ=Σ_(ρ≠μ)f_(μρ)², since Gaussian contraction changes only lower homogeneous degrees. In particular releasing an additional link clears its innovation but not this nonconstant exterior term. The next decisive test is propagation of the actual correlated outer means under the signed physical pairing, not iterating more fixed local eliminations and treating their discarded innovations as decay. No separation-uniform bound on the retained part, bulk simultaneous integration, inverse spectral moment or gap follows. Internal verification only.

[Fixture](verify-wilson-second-star-exterior-link-projection.mjs): 6,260 exact assertions.
