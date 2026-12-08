# A growing unstable transverse band in the actual nonflat periodic Wilson action

December 8 UTC · Track A, C/D1. This falsifies uniform positive Gaussian integration of all but a bounded number of ordinary hard modes over a general small, nonflat constant-link neighborhood. It does not alter the [flat gauge-angle identity](2026-12-08-wilson-hard-slice-gauge-angle-cancellation.md) or the fixed-N Laplace theorem. It is a fixed-slice action statement, not a physical spectral-weight lower bound.

## Compact calculation on the full periodic lattice

Use the original SU(2) Wilson deficit S=Σ_{x,μ<ν}(1−Re U_{μν}(x)) on (Z/N)^4, with quaternion units I,J,K and per-configuration weight exp(−βS). Fix V₁=exp(tI), V₂=exp(tJ), V₃=V₄=1. In left-translated exponential coordinates take U₁(x)=exp(ε f(x₃,x₄)J)V₁ and U₂(x)=exp(ε f(x₃,x₄)I)V₂ and leave U₃,U₄ unchanged. The real field f has mean zero. Ordinary divergence vanishes exactly for these tangent vectors because neither modulated component depends on its own link direction. Thus the variation belongs to the nonconstant fixed ordinary Hodge slice used in the flat calculation. The path is linear in those exponential coordinates, so no acceleration from holding a tilted axis at fixed angle is silently added. Translation invariance makes every constant tuple stationary in those mean-zero directions.

With z=εf, s=sin t, c=cos t, the imaginary vectors of the two links are (a,b,−d) and (b,a,d), with a=s cos z, b=c sin z, d=s sin z. The 12 plaquette is exactly their group commutator. For any unit quaternions with imaginary vectors v,w, its deficit is 2|v×w|², by conjugation or direct multiplication. Here |v×w|²=(s²−sin²z)²+2d²(a+b)². Thus the local 12 deficit has second ε derivative −8s²c² f². For μ=1,2 and ν=3,4 the entire μν plaquette reduces to exp of the difference of the same generator at neighboring sites, so its deficit is exactly 1−cos(ε ∇ν f). The 34 deficit is zero. Counting each oriented positive-plane plaquette once gives the exact slice Hessian
```
S''(0) = 2N² Σ_{y∈(Z/N)^2} [ |∇₃ f|²+|∇₄ f|² − sin²(2t) f² ].
```
This is the quadratic form of the full Wilson action restricted to the specified subspace, not an assertion that the subspace is invariant under the full Hessian. Every nonzero Fourier momentum (k₃,k₄) with λ(k)=4[sin²(πk₃/N)+sin²(πk₄/N)]<sin²(2t) contributes a negative direction. Conjugate labels count two real directions per pair, not twice that; the square below avoids Nyquist labels.

## Volume dependence and decisive falsification

At t=2π/N, N≥8, the mode k=(1,0) is already negative: for x=π/N≤π/8, sin(4x)≥8x/π>2 sin x. These backgrounds tend to identity even at the scale 1/N, so fixed-N continuity of positive hard curvature does not give a uniform positive neighborhood.

More strongly for 0<t≤π/8, put K₀=floor(Nt/(8π)). Every nonzero label in [−K₀,K₀]² has λ≤8π²K₀²/N²≤t²/8 while sin²(2t)≥16t²/π². The negative index of the full ordinary mean-zero slice is therefore **at least (2K₀+1)²−1**. No codimension-m hard subspace with fixed m can be positive throughout such a family when Nt→∞: it still intersects this explicitly negative subspace. This holds, for instance, on any full coordinate ball admitting t of order β^(−1/4) with β logarithmic in N. It does not rule out removal of an expanding set, configuration-dependent localization or a weighted treatment of the exceptional nonflat backgrounds. At t=0 the Maxwell quadratic comparator recovers the ordinary positive nonzero-mode gradient form exactly. It has no counterpart of the negative magnetic mass term. The small-volume vacuum-valley background is classical; see [van Baal’s review](https://arxiv.org/abs/hep-ph/0008206). No novelty claim is made.

## Consequence for source-weighted research

The sign is an actual bare plaquette variation. To pass from it to complete normalized signed stress correlations one needs the actual measure of the region and its influence on separated sources. The coherent tuple has action 2N⁴ sin⁴t; its bare Boltzmann weight is not its probability or a bound on a neighborhood, and at β^(−1/4) the action cost in the exponent is extensive. Nor are negative slice Hessian values physical transfer eigenvalues. This calculation neither estimates the actual Wilson probability of the unstable set nor advances the inverse-5/2 moment. It rules out the all-background positive-hard-Gaussian assumption. The next decisive test is to weight the unstable portion by the original Wilson law and the two separated signed source factors, rather than seeking a uniform ellipsoid over all constant backgrounds.

Verification: explicit compact identity and Fourier/min–max proof; separate multiplication of integer quaternion Taylor jets at 6,069 plaquette configurations, and 278,488 numerical band checks. The asymptotic index bound is analytical. No external referee review, physical threshold or manuscript readiness change.
