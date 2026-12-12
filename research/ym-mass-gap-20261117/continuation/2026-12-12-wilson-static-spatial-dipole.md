# Direct static dipole control at the original Wilson coupling

December 12, 2026 UTC · Track A C/D1 · exact base 7a4756b94bb1e88f5a66f5f9ce3ab37de1863064 · research only.

**Result.** An original-period, time-averaged tangent magnetic stencil has spatial **difference** covariances with a definite alternating sign and a uniform physical-distance derivative bound after time refinement. For first differences, two static dipoles separated by physical distance R have their covariance per squared dipole size bounded by \(C/R^2\), including the periodic reverse arc. There is no tilt or coupling average. The undifferenced zero harmonic is not controlled: the spatially constant or almost constant neutral contribution is deliberately absent from this difference estimate. The complete normalized physical stress remains open.

## 1. Rotate the genuine finite Wilson transfer before taking limits

Work on the actual positive anisotropic compact SU(2) Wilson torus of the [magnetic endpoint bound](2026-12-12-wilson-magnetic-endpoint-bridge.md). Physical time spacing is sent to zero first at fixed spatial lattice, fixed \(B\ge4t_*\), and fixed \(\kappa,\gamma\). Spatial lattice spacing is \(\ell\), the number of sites in the chosen normal spatial direction is L, and \(\log b/L\) remains bounded, with \(b=\sqrt{\kappa\gamma}\). At finite time spacing, put a signed bounded-coefficient stencil of the actual scaled magnetic prices \(b(1-w_p)\) **entirely within** a plane normal to that spatial direction. The spatial faces in a given profile are tangent to the plane, not crossing either spatial seam. Average over the whole original Euclidean period B, using the same finite-time stencil on all the planes. Let \(A_j\) denote the resulting centered real multiplication on spatial slice j.

Use the same original spatial-transfer mechanism as the [periodic spatial susceptibility](2026-12-12-wilson-spatial-susceptibility-shell.md), now with no source tilt. At each finite regulator the [positive Wilson transfer construction](https://bib-pubdb1.desy.de/record/396349) applies along the chosen spatial normal: the face kernels across its links have nonnegative SU(2) character coefficients, possibly different for transverse temporal versus spatial directions, and persistence of Gauss follows from the positive projection. The product of tangential terms is split symmetrically at each slice. Thus \(T\) is positive on the physical transverse space, with its actual spatial period L, and
\[
 C(r)=\mathbb E[A_0 A_r]=
 \frac{\operatorname{Tr}(T^{L-r} A T^r A)}{\operatorname{Tr}T^L}.
\]
Spatial translation creates an identical mark on the neighboring slices; no reflection-even assumption on the signs of the individual face coefficients is necessary for the positive sum with the same self-adjoint \(A\) on both sides. The marked covariance is between static (time-averaged) observables in the original source law, not a chosen low-energy subspace or an auxiliary process.

Write \(z=\log(\lambda_i/\lambda_j)\ge0\) for ordered positive transfer eigenvalues \(\lambda_i\ge\lambda_j\). In the original finite-L normalized eigenbasis expansion the positive strict-energy pair weights are \(\lambda_i^L |A_{ij}|^2/\operatorname{Tr}T^L\). Add half of the equal-eigenvalue covariance weight at z=0, using entire equal blocks. Then
\[
 C(r)=\int_{[0,\infty)} (e^{-rz}+e^{-(L-r)z})\,\mu(dz),\qquad
 \mu([0,\infty))\le C(0).
 \tag{1}
\]
For SU(2) the positive Wilson kinetic coefficient is strictly positive in every ordinary irrep at nonzero coupling, so the transfer has no physical kernel. Alternatively no zero-eigenvalue issue enters strictly interior terms. Centering is already included in A. All common arbitrarily high spatial transfer energies are included in \(\mu\).

## 2. Direct static derivative bound, with both arcs

For integers \(m\ge1,h\ge1\), define a finite difference of a time-averaged stencil,
\[
 D_{m,h} A_j=\sum_{u=0}^{m}(-1)^u{m\choose u}A_{j+uh}.
\]
For \(m h<r<L-m h\), the exact static cross-covariance satisfies
\[
 0\le (-1)^m\mathbb E[(D_{m,h} A_0)(D_{m,h} A_r)]
 =\int (1-e^{-hz})^{2m}
       [e^{-(r-mh)z}+e^{-(L-r-mh)z}]\,\mu(dz).
 \tag{2}
\]
Indeed the two forward binomial sums give \((1-e^{hz})^m(1-e^{-hz})^m\), and the backward arc has the same sign. This is an identity at the original coupling; static equal-energy weight cancels after the explicit differences and has not been assumed small. Let \(D=\min(r,L-r)-mh>0\). Bound \(1-e^{-hz}\le hz\), then maximize \(z^{2m}e^{-Dz}\) over \(z\ge0\). The result is
\[
 |\mathbb E[(D_{m,h} A_0)(D_{m,h} A_r)]|
 \le 2 C(0)(2m/e)^{2m}(h/D)^{2m}.
 \tag{3}
\]
In particular, dividing each first difference by its physical separation \(a=h\ell\) gives a positive magnitude bound \(C/[\ell\min(r,L-r)-a]^2\) for the cross-covariance of the spatial difference quotients. No small-separation extrapolation is needed: (3) holds all the way down to one spatial step, provided the two marked blocks are disjoint.

## 3. Uniformity after the actual time limit, and what it leaves untouched

At fixed spatial regulator b and all magnetic multipliers are bounded. The physical time-continuum limit of products of finitely many such gauge-invariant position marks follows from the fixed-volume actual heat limit. Their finite-grid time averages converge, by expressing them as integrals of the stepped-time products and applying bounded domination. After this limit the actual endpoint second moments of \(b(1-w_p)\) are uniform by the preceding physical theorem; Jensen over the time average and Cauchy–Schwarz over the finite signed stencil then give \(C(0)\le C\) on the qualified refined tori. Thus (3) is a genuine physical-distance estimate after one limit, not only a bound at fixed lattice spacing with uncontrolled constants.

The right side does not pay the constant term of (1) or a slow nonconstant contribution when \(\mu\) concentrates near z=0. For instance positive transfer mass moving to \(z\ll 1/r\) gives a large undifferenced covariance and an arbitrarily small dipole covariance; knowing all bounds (3) cannot exclude it. The usual massless Gaussian controls and neutral long-distance modes are compatible with (2), and a cell difference is not a replacement for the complete stress. For the next attempt, use a physical Ward or genuinely source-specific estimate that bounds that surviving absolute weight rather than applying further differences. No vacuum limit, physical normalization, zero-sector exponential decay, inverse-5/2 moment or common threshold has been proved.

[Arithmetic checks](verify-wilson-static-spatial-dipole.mjs): 1,476 exact signed periodic identities, 1,476 distance-power checks and 246 explicit plateau cancellations. Verification of the geometric algebra is separate from any numerical gauge-theory or external-review claim.
