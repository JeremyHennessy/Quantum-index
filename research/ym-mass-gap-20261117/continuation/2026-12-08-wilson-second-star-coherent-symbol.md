# The second Wilson counterterm survives constant curvature and uniform star averaging

December 8 UTC · Track A C/D1 · [second-decimation counterterm](2026-12-07-wilson-second-star-source-counterterm.md). This computes the exact coherent leading symbol of that actual compact Wilson decimation. It rules out removing the retained interaction by uniform star averaging or a local contact argument on constant commuting curvatures. It is not a distribution or propagation estimate for those curvatures.

## Use the actual staple paths

Fix a center link with direction μ and decimate its ±ν parallel neighbors, for ν≠μ. In the stencil choose a commuting axial chart Uμ(x)=exp(i β^(-1/2) Σ_(ρ≠μ) f_(μρ)xρ τ), where τ is a fixed unit color; other links in this slice are the identity. This realizes the desired constant incident curvature, up to a simultaneous sign convention, without a periodic flux constraint: it is enough to extend the local links as a configuration on a sufficiently large periodic box. To test all μ simultaneously use the commuting connection Aμ(x)=1/2 Σρ f_(μρ)xρ for an antisymmetric matrix f. Use a local gauge for each tested star in which its transverse links are independent of the μ coordinate; the curvature among the transverse directions need not vanish. Each target-to-central path has an area relative to the direct parallel link only in a μρ plane, plus possible ρσ pieces for two-step transverse displacements. The latter must be checked, rather than silently assumed absent.

In fact, for the five targets of the +ν parallel link the rooted transport through the +ν center staple uses the ordered transverse path ν then ±ρ. With the conjugating same reverse path on its other end, transverse ρσ curvature drops out: the transverse connector at one μ endpoint is the inverse of the connector at the other, and in this commuting chart all transverse links are independent of xμ after a gauge placing all μρ flux on the μ links. Such a gauge is obtained by adding a bilinear scalar to the symmetric gauge; transverse-transverse flux stays in xμ-independent transverse links. The result works for any antisymmetric f simultaneously, using a separate local gauge for each star. A change of root pole subtracts the same tangent vector from every input and leaves d and its variance unchanged.

In the common tangent pole at the direct center link, the four fixed inputs are ±f_(μρ) for the two axes ρ≠μ,ν. The five targets for the neighboring δν-link (δ=±1) are the displacements 2δν and δν±ρ for both other axes. Their sum is 6δ f_(μν), and the fixed-input sum is zero. The precision H has antisymmetric eigenvalue 6, hence its mean fills the two missing inputs with ±f_(μν). Put Sμ=Σ_(ρ≠μ) f_(μρ)^2. Therefore d(m)=6 Sμ. The symmetric and antisymmetric eigenvalues of LΣ are 12/17 and 1. The three color at-temperature fluctuation constants are retained even on a one-color coherent chart:
```
m_d = 87/34 + 6 Sμ,
v_d = (3/2)[(12/17)^2 + 1] + 12 f_(μν)^2 .
```
The second term in the variance follows from Lm=6m on the antisymmetric slot and Σm=m/6. Subtraction of the zero-curvature value gives
```
P_(μν)(f) - P_(μν)(0) = (73/408) Sμ - f_(μν)^2/36 - Sμ^2/12.
```
This is the leading βJ_E symbol on the stated exact-link witness at fixed f. It is not obtained by taking an unscaled smooth-field limit at fixed physical extent. The prior actual-law remainder and separated signed-pairing bound are unchanged.

## All cancellations in this coherent symbol

For oriented star weights w_(μν), let Wμ=Σ_ν w_(μν). The quartic coefficient is −Σμ Wμ Sμ²/12. The four squares are linearly independent as polynomials in the six variables f_(αβ)^2: the product of two distinct incident plane variables sharing μ occurs in Sμ² and no other Sλ². Hence the quartic vanishes identically only if Wμ=0 for every μ. The remaining quadratic then vanishes exactly when w_(μν)+w_(νμ)=0 for every plane. Thus the simultaneous kernel is the three-dimensional space of antisymmetric weights with zero row sums (the incidence map on the six edges of connected K4 has rank three). No nonzero set of nonnegative weights is in the kernel.

In particular, equal weights leave −Σμ Sμ²/4 at fourth degree. This is **not** a function of Σ_(μ<ν) f_(μν)^2 alone: put unit flux in one plane, or split its squared strength equally between two disjoint planes. The squared total flux is identical, but Σμ Sμ² is respectively 2 and 1. Thus adding a scalar multiple of the usual quadratic action density, even supplemented by its square in this symbol, cannot erase the averaged remainder. Local gauge-invariant divergences and terms proportional to the abelian equations of motion also vanish on constant jets, so these cannot explain away the witness. This statement does not preclude other quartic counterterms or a cancellation in the *complete measured native trace* after other terms of the construction are included.

## Falsification and next step

The fixture checks the rooted target sums, raw precision/variance and signed coefficient formula, rank-three antisymmetric kernel and equal-action counterexample. It passed 46,055 comparisons using exactly representable integers; the proof of the symbol and null conditions is algebraic. Constant commuting curvature is a negative control for a claim of local cancellation, not evidence of a light physical state. The immediate test is whether a native Ward-consistent combination actually projects out this non-scalar quartic or whether it must be kept in a separated interacting bound. Do not identify this star correction with the complete normalized source, treat its coherent configurations as typical, or infer the missing moment or a mass gap. Internal verification only.
