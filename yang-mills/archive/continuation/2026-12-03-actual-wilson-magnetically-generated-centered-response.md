# A magnetic plaquette generates an actual centered open-link response

December 3, 2026. The [centered conditional boundary field](2026-12-03-actual-wilson-centered-boundary-return-reduction.md) need not be scalar. On a genuine compact Wilson side block at an exactly soluble **pure kinetic starting point**, adding one spatial plaquette that uses the observed boundary link creates a strictly nonzero centered response on the return scale k proportional to beta. With a precisely weak activation this holds at nonzero coupling and uniformly in the finite spectator box. This falsifies a state-independent boundary-response assumption, not a claimed smallness or decay theorem for magnetic coupling at its original full value.

## Exact adjacent-face derivative at the kinetic point

Use the actual compact SU(2) kinetic convolution on each spatial link divided by its trivial eigenvalue, retaining the same partial Gauss projection as in the zero-interface construction. No spatial magnetic weights are active on this side initially. The top of C is one with constant normalized vacuum Ω_0=1; the nonconstant spectral radius is at most r=I_2(beta)/I_1(beta) on the full link space and hence on its partial invariant subspace. All four link slots of the chosen nondegenerate elementary plaquette are distinct.

Let u be the observed side link, with both ends residual boundary vertices, use its four real quaternion coordinates u_a, and let W=Re U_p for an actual spatial face p. Activate it by T_g=exp(g W/2) C exp(g W/2); the usual scalar from h=1−W may be omitted. Normalize A_g=T_g/Λ_g by its own top and let Ω_g be its normalized positive vacuum for real g. The open-link conditional field defined by the actual ground-state transform obeys
```
m_(g,k)(U) = (Σ_(a=0)^3 u_a(U) A_g^k [u_a Ω_g](U)) / Ω_g(U).
```
It is neutral. At g=0 it equals r^k exactly, with no dependence on the other links. Also C W=ρ W, ρ=r^4, Λ'_0=0, and Ω'_0=cW with c=(1+ρ)/(2(1−ρ)), by differentiating the simple ground eigenvector. Marker u_a and each u_a W are invariant under all imposed interior Gauss rotations; where needed the residual endpoint indices are kept until contraction. Thus the pure kinetic convolution identities on their link factors are legitimate before taking the neutral contraction.

Suppose p contains u. Conditional on the other face links, W is a real linear functional of the quaternion u (orientation inversion is an orthogonal coordinate map). Each product u_a W splits into a constant on that link and a traceless degree-two spherical harmonic. The constant coefficient is one quarter of the corresponding component of the linear functional; the other three face links each carry the fundamental type. Put q=I_3(beta)/I_1(beta). Summing after multiplying again by u_a gives
```
Σ_a u_a C^j(u_a W) = S_j W,     S_j=r^(3j)[1/4+(3/4)q^j] .
```
If p does not contain u the result is instead r^j ρ^j W, by independent kinetic factors with no degree mixture. Write ω_0=ω_k=1/2, ω_j=1 for interior j, for k>=1. Differentiating the exact k-fold symmetric tilt, then differentiating the Doob numerator and denominator, gives for the adjacent case
```
(d/dg) m_(g,k)|_0 = d_k W ,
d_k=Σ_(j=0)^k ω_j r^(k−j)(S_j−r^jρ^j)
                  + c(S_k−r^kρ^k).
```
Indeed the derivative of A_g^k sums the terms C^j W C^(k−j) with these endpoint weights, and the two vacuum-vector terms are c S_k W−c r^k W. The displayed regrouping uses the exact scalar identity Σ_j ω_j ρ^j=c(1−ρ^k). If p does not contain u, the derivative is zero.

Write ξ_j for the true product of j independent kinetic increments on **one** edge of the pure kinetic block. Its central law has E Re ξ_j=r^j and E[(Re ξ_j)²]=1/4+3q^j/4. Thus the bracket in d_k is exactly r^(3j) Var(Re ξ_j), strictly positive for j>=1 by the positive kinetic law. This is stronger than a formal nonnegative perturbation diagram. At g=0 the stationary field law is Haar and E W=0, E W²=1/4. Since m_(0,k) is constant, differentiating the stationary covariance between W and m cancels every derivative of the ground-state law multiplying that constant. Consequently this covariance has derivative exactly d_k/4 at zero.

## The return time scale and genuine weak activation

For fixed representation label the [large-beta Bessel expansion](https://dlmf.nist.gov/10.40.E1) gives r=1−3/(2 beta)+O(beta^(-2)), q=1−4/beta+O(beta^(-2)). Let k/beta→u>0 and V(s)=1/4+3 exp(-4s)/4−exp(-3s). Then the exact finite expression gives
```
d_k/beta → F(u)
 = integral_0^u exp[-(3/2)(u−s)−(9/2)s] V(s) ds
   + (1/6) exp[-(9/2)u] V(u).
```
Here c/beta→1/6, and the trapezoidal endpoint weights are negligible in the integral. The convergence is uniform for k/beta in any fixed compact positive interval, by uniform convergence of the exponents on that interval and a Riemann-sum estimate. V(s)>0 for s>0: its derivative is 3(exp(-3s)−exp(-4s))>0 and V(0)=0. Therefore F(u)>0.

Now set g=z/beta, with z real and sufficiently small but independent of beta. This is a genuinely nonzero weak plaquette activation in the compact transfer, not the full side magnetic coupling g=beta. The normalized top gap at g=0 is at least 1−r≥c_0/beta for large beta, uniformly in the number of spectator links. The perturbation norm at complex z is at most C|z|/beta, by ||W||<=1. On a circle of radius fixed fraction of the gap around one the resolvent Neumann series gives a holomorphic rank-one top projection with a fixed z radius, bounded uniformly after contour integration. Normalize its projected constant vacuum by analytic bilinear continuation of the real norm (near zero the bilinear square is close to one). The eigenvalue stays within O(1/beta) of one, and ||A_z^k|| stays bounded uniformly for k/beta in a fixed compact interval by (1+C/beta)^k. This applies also to the four-slot compressed G_z(k)=Σ_a M_(u_a) A_z^k M_(u_a), whose summands have bounded norm (use the isometric direct sum). The covariance can be computed as
```
< W Ω_z, G_z(k) Ω_z >
   − <Ω_z,W Ω_z> <Ω_z,G_z(k)Ω_z>
```
for real z; continue by bilinear pairings for the complex estimate. It is uniformly bounded on a fixed complex disk, and its real quadratic remainder in z is uniform by Cauchy. This argument does not require a uniform pointwise lower bound on Ω_z or uniform analyticity of the conditional quotient itself. Hence for any compact k/beta interval with positive lower end, fixed sufficiently small z>0 and large beta,
```
Cov_(μ_z)(W,m_(z/beta,k)) >= c z >0
```
with constants depending on the time interval, not the finite spectator box. The derivative in z is d_k/(4 beta), and at z=0 the covariance is zero. This uses the actual weak magnetic compact transfer, not a model distribution assigned to its boundary field.

As a consequence, use independent left and right side laws in the zero-interface product and add one such weak face on each side, incident to the corresponding observed side link. For a fixed return window 0<u_0<=k/beta<=u_1, the mixed centered conditional product tested against the product of the two centered face prices has expectation equal to the product of the two covariances. Weighting by the actual crossing r^(2k) and summing over this duration window gives a lower bound c beta z_L z_R for sufficiently small positive activations on both sides. This is a **demonstrated non-scalar short-return field** in this weak-side model, before any projected low-physical-band compression or the external β² interface prefactor. It does not assert nonzero matrix elements on the actual low physical neutral band of the full Wilson model.

## Decision

State dependence is generated by real magnetic interactions, not by replacing the transfer with independent thermal Haar links. The computed effect persists at k of order beta, precisely where a nonzero absolute loss was previously found. The calculation does not justify continuing from g=O(1/beta) to g=beta, estimate the connected centered response on the required homogeneous physical blocks, or pay the missing stress-trace inverse moment. A nonperturbative estimate or a new source/control mechanism is needed for that. Independent internal review checked the slot decomposition, strict variance sign, uniform scaled analytic argument and exact covariance normalization. [25,930 finite checks](verify-magnetic-centered-boundary-response.mjs) verify the formulas and time-scale calibration. Classical character and Riesz tools are not a novelty claim.
