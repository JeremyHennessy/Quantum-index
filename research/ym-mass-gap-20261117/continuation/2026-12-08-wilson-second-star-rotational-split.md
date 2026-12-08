# The coherent Wilson correction has a nonzero rotational scalar part

December 8 UTC · Track A C/D1 · follows [the exact rooted coherent stencil](2026-12-08-wilson-second-star-coherent-symbol.md). Test of the specific hypothesis that the retained quartic in the equal-weight sum over twelve oriented stars is only an artifact of the lattice axes. This is a symbol calculation, not averaging the interacting measure or the signed native trace.

## Exact rotational split

Take the commuting two-form f from the linked construction; put M=ff^T, Q=Σ_(μ<ν) f_(μν)^2 and p=f12 f34−f13 f24+f14 f23. The homogeneous degree-four part of the sum over all oriented stars (weights one, not 1/12) is −K/4 with K=Σμ Mμμ². Its quadratic coefficient already depends only on Q. For R Haar in SO(4), each row is uniform on S³ even though the rows are not independent. The sphere fourth-moment tensor gives
```
K_0 = E_R K(R f R^T)
    = [(Tr M)^2 + 2 Tr(M^2)]/6
    = (4/3)(Q^2−p^2).
```
For the last step reduce the real skew matrix by an orthogonal change to two skew 2×2 blocks with entries u,v: Tr M=2(u²+v²), Tr M²=2(u⁴+v⁴) and p²=u²v². Haar SO(4) and O(4) give the same scalar projection here.

Consequently the surviving quartic in the scalar projection is −(Q²−p²)/3. Rotation removes only the traceless degree-four frame component: the tensor T=Σμ eμ^⊗4 minus its Haar average is symmetric and trace-free on any pair, since both traces give the identity. There is no degree-two anisotropic residual in this projection. In the self-dual/anti-self-dual sectors M is proportional to the identity, and the anisotropic residual vanishes pointwise; the scalar correction is still −Q²/4 for either nonzero sector. A single-plane field gives scalar correction −Q²/3. Thus no function only of the quadratic action density, even a nonlinear one, removes this scalar contribution on every fixed coherent chart. This claim does not rule out subtracting an independent p² operator or obtaining an exact identity using other pieces of the native source.

## Exact Gaussian local falsifier for using the quadratic budget alone

For a local isotropic Gaussian two-form diagnostic with six independent equal-variance real coordinates, condition on Q>0. This is a test of a proposed inference from isotropy and knowledge of Q, not an assertion about a gauge ensemble. Hodge orthogonality splits the form into two independent three-dimensional Gaussian vectors. The share of squared norm in the self-dual sector is Beta(3/2,3/2); with signed difference z of the two shares, p=Qz/2. Sphere moments give E[z²]=1/4 and E[z⁴]=1/8. For example the density on [−1,1] is proportional to sqrt(1−z²) and direct beta integrals give those two ratios. Hence the centered remainder after *optimal* mean-square subtraction by any function of Q obeys
```
Var( −(Q²−p²)/3 | Q ) = Q⁴/2304 .
```
In particular the counterterm is neither a pure axis artifact nor a deterministic function of action strength in this comparison. Having a nonzero scalar local remainder is not a lower bound on physical low-energy overlap: the Gaussian here has no assumed spatial propagator; cancellations with other signed source terms would need to be proved for the original Wilson law.

## Check and pivot

The fixture passed 62,759 exact assertions. It performs independent exact spherical cubature for the fourth moment (axes and sign vertices), checks the skew-matrix polynomial identity across integer flux choices, and computes the beta moments by recurrence. A nonzero Haar projection proves the stated obstruction without assuming that actual continuum limits are rotation invariant. Neither a source-weighted Wilson error at physical separation nor the inverse-5/2 moment is paid. After the two local-cancellation falsifiers, pivot away from further angular averages: derive a separated pairing or a signed-source mixing identity for the actual projected even components alongside the rest of the native observable. Previous actual-law reflection error and all scope gates remain unchanged. Internal verification only.
