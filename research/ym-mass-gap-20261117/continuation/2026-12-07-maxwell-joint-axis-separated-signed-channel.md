# The joint Gaussian axis residual has a nonzero separated signed channel

December 7 UTC · Track A C/D1 · rigorous massless falsification for the exact leading stencil of the [second Wilson exterior mean](2026-12-07-wilson-signed-six-link-reconditioning.md), on the transverse Gaussian control. This is a different question from the previous local variance floor: the pairing here is at arbitrarily large separation and is computed in the joint exterior field, not in an individual conditional bath. No comparison that identifies an interacting four-dimensional Wilson covariance with this Gaussian value is asserted.

## Joint linearized retained axis

Use infinite unit lattice Z⁴. For each of three independent colors let A be the four-component Gaussian potential with covariance δ_(μν)(−∆)^(-1), where ∆ is the ordinary lattice Laplacian. Take F=dA and J=d*F with the quadratic curl energy (1/2)Σ F², one plaquette per unoriented face. All source symbols below are gauge invariant; the potential covariance is a convenient gauge-fixed representation of the massless curvature, not a claim about conditional laws in Feynman gauge.

For one link X of orientation μ and its six opposite edges Y_(ν,±), use p_i=B_i−X in the linearized additive chart, where the words are oriented with X forward. This equals a signed adjacent plaquette curvature. The quadratic curl action has local diagonal stiffness six at each Y_i, so the linearized un-gauge-fixed conditional axis at that edge is A_(Y_i)−J_(Y_i)/6, by completing the square. In B_i only its own opposite Y_i appears, with sign + in this chart. Thus the linearized six-axis stencil represented as a function of the joint Gaussian field is
```
m_i = p_i − J_(Y_i)/6.
```
The projection P=I−11ᵀ/6 is the same signed score projection as before. In lattice Fourier variables p_(ν,±) have opposite principal symbols ±F_(μν) as k→0, up to terms of order |k|² times A. Each J_(Y_i) has symbol O(|k|²) times A, and at principal quadratic order it is the same component J_μ translated by at most one step. In particular that leading force contribution is removed by P; the opposite first-order curvatures are not. Consequently (Pm)_(ν,±) has principal symbol ±F_(μν). This holds at both distant anchors without assuming ambient conditional independence.

## Full joint covariance at axial separation

At separation R times any coordinate unit vector, the linear curvature-pairing kernel has leading continuum value. Here is the required error estimate, rather than a formal substitution. The pair of two finite first-order stencils has Fourier symbol A₁(k)A₂(−k)/[4Σ_j sin²(k_j/2)], summed over the appropriate potential indices. Replacing the stencil symbols by their linear homogeneous parts and the denominator by |k|² gives an error near zero with derivatives of order m bounded by C_m |k|^(1−m). A smooth dyadic partition then bounds the contribution on scale s to its Fourier coefficient by C_N s⁵(1+sR)^(-N); summing gives O(R⁻⁵). The smooth remaining torus portion decays by arbitrary inverse powers. In replacing the continuum principal term times a low-frequency cutoff by the full homogeneous distribution, any difference decays rapidly off zero: the high-frequency correction has sufficiently high derivatives integrable and integrations by parts apply distributionally. This is the elementary symbol argument for these particular stencil derivatives; compare [Uchiyama's lattice Green function expansions](https://www.cambridge.org/core/journals/proceedings-of-the-london-mathematical-society/article/abs/greens-functions-for-random-walks-on-n/080445758FA185A7BFEFB2B6A2E87C05). No lattice finite-difference identity is replaced by a field value at a coincident point.

Specifically G_c(x)=1/(4π²|x|²) in four dimensions. Its mixed endpoint derivative is (δ_ij−4 x̂_i x̂_j)/(2π²|x|⁴). Wick-contracting F=dA, the curvature matrix at axial separation is diagonal on the six **unoriented** planes with entries ±1/(π² R⁴) (minus if the plane contains the separation axis, plus otherwise). Reflection or a different face orientation changes the signs but not squared entries.

Let Q be the centered quadratic part of the retained mean, with general signed fixed coefficients w_(μ;ν,±), summed over any chosen central orientations μ at each anchor. Define
```
A_(μν)=w_(μ;ν,+)+w_(μ;ν,−)+w_(ν;μ,+)+w_(ν;μ,−),  μ<ν
```
with unused coefficients zero. The principal quadratic expression is (1/2)Σ_(μ<ν) A_(μν)|F_(μν)|². Using the diagonal pair kernel and Wick's formula for the three independent colors, two profiles w,v have actual massless stencil covariance
```
Cov(Q_w(0),Q_v(R e_j)) =
   [3/(2π⁴)] R⁻⁸ Σ_(μ<ν) A_(μν) B_(μν) + O_(w,v)(R⁻⁹).
```
The error follows by squaring the individual curvature-pairing kernels with O(R⁻⁵) remainder. Thus a self-pair has strictly positive coefficient for every nonzero net plane profile, even when its **total** weight is zero. Only cancellation plane by plane kills that coefficient; no assertion is made for its higher-order remainder. For example, weights +1 on both spatial opposite faces in one plane and −1 on both opposite faces in a second plane give net weights +2 and −2, and a positive coefficient. This directly tests the joint surviving-axis response of a signed contrast after both local eliminations.

## Decision

Local cancellation of the common axis or force, and total-weight balancing, cannot be promoted into a remote cancellation criterion. The obstruction is a real two-photon massless signal at separation, not a local lower bound, and it survives for the whole net-plane profile. A non-Abelian-specific mechanism in the actual interacting joint exterior, or a verified identification of a more restrictive native trace combination with source normalization, is still required. This does not show that the actual Wilson theory is massless or that finite inverse moments are impossible. After two related local-axis investigations, pivot away from further microscopic covariance certificates.

Executed 16,144 exact signed plane, common-force and curvature Wick Gram checks. The infinite-separation asymptotic uses the analytic symbol estimate above. No scientific-priority or mass-gap claim.
