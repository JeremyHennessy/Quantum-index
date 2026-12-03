# Actual compact Wilson relative orientation has a mode-dependent transport law

2026-12-02 UTC. This advances beyond a static continuous shell coordinate: it computes the conditional transport of the relative SO(3) orientation between two weakly prescribed cuts in the **actual** compact SU(2) half-cylinder. It takes the weak-coupling limit at fixed cylinder geometry first. It is not an estimate uniform in native physical size and cutoff.

## Exact gauge coordinate and the genuine conditional weak limit

Use [the two-cut Wilson conditional half](2026-12-02-flat-cut-holonomy-forces-normal-wilson-flux.md), with vertices ([0,T]\times(\mathbb Z/n)^3), T,n≥3 fixed, normal direction 1, and ordinary Wilson face action. At the two cut slices prescribe tangential links (U_j^\pm(z)=\exp(A_j^\pm(z)/\sqrt\beta)) with fixed real Lie-algebra cochains. Purely tangential boundary faces give fixed constants. The active data are interior tangent links and all normal links, including those at the ends. This is an exact conditional Gibbs law, which can also be used for fixed prescribed cut data when conditioning a source tilt depending only on those cuts.

Gauge fix the upper-root normal forest: set normal links at levels (t=1,\ldots,T-1) to identity by interior vertex gauge transformations that are identity on both prescribed cuts. Conditional on the old forest coordinates this is a product Haar reparametrization of the remaining link variables. Denote the remaining lower normal links by (M_z). Fix an anchor (z_0), let (g=M_{z_0}), and write (M_z=g N_z) with (N_{z_0}=1). This triangular Haar change retains the actual end-to-end relative gauge variable g and gives independent Haar reference for it and the other (N_z). The bottom mixed face traces, by cyclic conjugation, now compare the interior to (operatorname{Ad}_{g^{-1}}U^-), using (g^{-1}U^-g) for each lower prescribed tangent link. All other faces have the usual gauge-fixed form. In particular at (A^-=A^+=0) the conditional action is independent of g.

In the remaining free coordinates the flat minimum at zero boundary angles is unique: with normal forests fixed, flatness propagates the identity tangent links from the upper slice down; the bottom mixed faces make all (N_z) equal and hence identity by their anchor. The same argument with linearized curls shows the quadratic Hessian on the **transversal free coordinates** is positive definite. The root g itself remains a flat Haar variable at zero boundary, not a supposed additional massive direction. This is the boundary gauge mechanism behind the calculation; for general physical context see [Lüscher's Dirichlet setup](https://luscher.web.cern.ch/luscher/lectures/LesHouches88.pdf#page=35).

At prescribed (eta^{-1/2}) cut amplitudes, finite-dimensional Laplace gives the joint weak limit of g and the rescaled free logarithms. Compactness away from the above single transverse flat minimum gives a uniform positive excess action there (uniform in compact g), and in a fixed log chart the uniform Hessian lower bound and gradient O(β^-1/2) majorize the rescaled density by a Gaussian times a fixed constant. Taylor expansion on compact rescaled sets yields the exact quadratic Wilson form, including the rotated bottom boundary; the Haar Jacobian is asymptotically a common factor. The resulting conditional distribution of log coordinates at fixed g is a Gaussian whose **mean** depends on the rotated boundary and whose Hessian/determinant do not. Integrating those coordinates leaves g with density proportional to exp(−the minimum quadratic action for that boundary), with respect to normalized Haar. This is a limit of the true compact conditional distribution, not an assumption about the nonlinear law at uniform large width.

## Explicit propagation of transverse orientation

Take one real normalized tangential mode b, divergence-free, with (|b|_2=1) and (d_s^*d_s b=\kappa b), (kappa≥0). Set the boundary cochains to (b u_-) and (b u_+), with color vectors (u_\pm\in\mathbb R^3). At the linearized level normal (N_z) variables contribute only a tangential gradient to the bottom mixed faces, orthogonal to b. Orthogonal tangential modes decouple and have zero boundary data unless prescribed. Thus the minimum involving this mode is over color amplitudes (y_0=Ru_-), (y_T=u_+), (R=\operatorname{Ad}_{g^{-1}}\in SO(3)), with action

    (1/2) Σ_(t=0)^(T−1) |y_(t+1)−y_t|² + (κ/2) Σ_(t=1)^(T−1)|y_t|².

For κ>0 let (omega=\operatorname{arcosh}(1+\kappa/2)). The interior equation is ((2+\kappa)y_t=y_{t-1}+y_{t+1}), hence

    y_t = [sinh((T−t)ω)y₀ + sinh(tω)y_T]/sinh(Tω).

On this solution the action equals half of the two boundary normal derivatives paired with their values. Its only rotation-dependent part is (-J\,u_+\cdot R u_-), with

    J=sinh(ω)/sinh(Tω)       (κ>0),      J=1/T       (κ=0).

The κ=0 case is the exact linear interpolation limit of the same recurrence. Thus the actual compact weak-limit relative angle (z=\widehat u_+\cdot R\widehat u_-) has density proportional to (e^{\xi z}) against uniform z∈[-1,1], with ξ=J|u_+||u_-|. Its sign-even Legendre probe (P_2(z)=(3z²−1)/2) has leading mean ξ²/15+O(ξ⁴) at small ξ. This follows from the second Taylor moment of the tilted uniform law. At fixed positive κ, (J\asymp_\kappa e^{-T\omega}) as T grows **after** the compact weak limit; the leading even alignment then decays at twice that rate. There is no uniform such rate across low (kappa).

## More than one mode and an ordered chiral term

For finitely many orthonormal transverse eigenmodes (b_j), superpose boundary color vectors (u_{\pm,j}), with the same eigenbasis on both cuts. The quadratic minimizations decouple, but the single common proper orientation R is shared. Define the real matrix (B=\sum_j J_j u_{-,j}u_{+,j}^{\mathsf T}). The genuine weak-limit orientation density on SO(3) is proportional to (exp(\operatorname{tr}(BR))). The normalized Haar orientation partition (mathcal Z(B)) has

    log Z(B)=||B||_F²/6 + det B/6 + O(||B||_F⁴).

To see the cubic coefficient directly, Haar invariance gives E[R_ia]=0, (E[R_{ia}R_{jb}]=\delta_{ij}\delta_{ab}/3) and (E[R_{ia}R_{jb}R_{kc}]=\epsilon_{ijk}\epsilon_{abc}/6) (the two invariant alternating tensors, normalized by det R=1). Contracting with B gives first moment zero, second (|B|_F²/3) and third det B. Mirroring one boundary color array by an improper orthogonal map takes B to a left or right improper multiple, whose Haar integral is (mathcal Z(-B)) by absorbing a proper rotation. Consequently

    Z(B) − Z(mirrored B) = det B/3 + O(||B||_F⁵).

This term only sees three independent modal orientations: Cauchy–Binet expresses det B as the sum over increasing triples of products of the three J factors and the two oriented boundary color determinants. For equal positive κ and a nonzero determinant the leading even and chiral powers scale respectively as (e^{-2T\omega}) and (e^{-3T\omega}) in the iterated fixed-width calculation. No estimate of the large-volume stress source's projection onto these prescribed modes is implied.

## Flat energies and the physical comparison

A tangential harmonic torus mode can have κ=0. On a single direction with constant color cochain both cut arrays are exactly flat tangentially, yet the weak-limit orientation law still has J=1/T. Several independent harmonic directions can carry a nonzero det B term; if their color vectors do not commute, their tangential plaquette commutators have angles O(β^-1), hence β-scaled boundary energies still tend to zero at fixed n,T. In that iterated harmonic example the even and chiral terms cost powers (T^{-2}) and (T^{-3}), not an exponential independent of κ. The statement is an exact conditional limiting calculation, not a bound on native frequency or probability of such cut data. It is consistent with the previous observation that [flat cut energies miss relative holonomy](2026-12-02-flat-cut-holonomy-forces-normal-wilson-flux.md).

For comparison, in a subsequent Gaussian continuum scaling at nonzero physical tangential momentum k, (kappa\sim a²|k|²), (T\sim r/a), and (J\sim a|k|/\sinh(r|k|)). For fixed physical Fourier amplitudes the canonical normalized boundary coefficients are of order (a^{-1/2}) in three tangential dimensions (link integral a times the discrete-volume normalization), leaving the familiar coefficient (|k|/\sinh(r|k|)), which tends to 1/r at low k. This is an illustrative iterated comparison, not a simultaneous estimate from the nonlinear compact law on native pages. One cannot infer a massless Wilson theory from it, nor a mass gap from fixed-mode attenuation. The actual source-weighted low physical modes, both complete trace posterior terms, and arbitrary ultraviolet refinement at fixed output still need control.

Internal independent review checked the fixed-volume gauge/Laplace computation, boundary harmonic action, proper Haar moments and limits. The [fixture](2026-12-02-relative-root-wilson-transport-fixture.mjs) checks 400 modal boundary actions and 1,200 group-tensor moment identities with proper signed coordinate rotations. These are analytic cross-checks, not Wilson simulation or literature-priority evidence.
