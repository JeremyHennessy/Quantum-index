# A finite stencil test for corrections provably invisible at physical normalization

2026-12-02 UTC. The finite-period difference comparison works for actual multiplication probes but not arbitrary balanced matrices. This note identifies an exact finite-stencil class in which replacing the native section by a simpler probe **would** be legitimate, and why the public jet-fit condition alone does not certify the replacement. No claim is made that the pinned section passes it.

The pinned [SectionData.Sound](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean) fixes a real signed gauge-invariant polynomial section with classical Taylor matching. The [actual fixed scalar lift](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) gives running factor a^(-4) b_a with |b_a|≤a^(-o(1)). Its smooth classical jets cannot distinguish some large rough-field corrections, as the [previous exact jet-null variance obstruction](2026-12-01-jet-null-source-size-obstruction.md) showed. The following sufficient criterion instead controls a separated physical norm.

## Finite translation-moment criterion

Suppose a real finite cylinder Q_x is exactly a finite sum of translated bounded local operators,
```
Q_x = Σ_(α,z) c_(α,z) R_(α,x+z),
Σ_z c_(α,z) z^γ = 0 for every α and every multi-index |γ|≤4.
```
All coefficients and stencil offsets are independent of the regulator. Let f be a fixed smooth compact physical test, with all supports and shifts nonwrapping and positive clearance from the reflection cut; divide by a known mesh normalization tending to a positive constant if using individually normalized signed lobes. On the exact finite original lattice, discrete summation by parts moves all shifts onto f:
```
Σ_x a⁴ f(ax) Q_x = Σ_(α,x) a⁴ R_(α,x) Σ_z c_(α,z) f(a(x−z)).
```
Taylor's theorem with the exact discrete moments gives O(a⁵) in sup for the entire smear, since each R is bounded on compact link fields and only a bounded physical volume contributes. The error after the original normalization is O(a^(1−o(1))) **uniformly on every bare configuration**. No near-flat law, covariance assumption, or relative probability estimate is used. For a symmetric centered sixth-order difference, e.g. the cube of a centered one-axis lattice second difference, the same argument gives O(a^(2−o(1))).

Call the physically normalized correction D_a. The true reflected seminorm satisfies ||D_a||_ref≤||D_a||∞. Positivity and Cauchy–Schwarz on the genuine bare reflection form therefore bound each cross term by ||D_a||_ref times the **already paid** reflected norm of the actual normalized trace, not its raw sup. Thus replacing the original trace by a candidate differing exactly by Q does not change any of the qualified fixed reflected norms in the actual ordered limits. For a separated nonsymmetric pairing the same reasoning needs a common reflection separation and valid finite separated anchor bounds for the two individual arms; this is not a blanket coincidence estimate.

## A direct finite algebra audit when coefficients are available

One can turn the criterion into a translation-orbit test even if a representation as a sum of differences is not supplied. Expand the finite polynomial in the product Peter–Weyl functions on its finitely many links, using the fixed orientations. After removing constant factors, each nonconstant term has finite nonempty support. On the infinite cover the translation action on such basis terms is free. Choose one representative per orbit and form the Laurent coefficient polynomial p_α(z)=Σ_x c_(α,x) z^x. The condition is exactly vanishing of Taylor coefficients through order four at z=(1,1,1,1); ordinary raw moments and the corresponding falling-factorial moments are related by a triangular change of basis. The resulting exact coefficient test does not assume that individual basis factors are gauge invariant, only that the resulting source correction qualifies in the actual reflection argument.

No such conclusion follows from the gauge/signed/unit and smooth-jet conditions alone. As a concrete check, the classically order-eight signed-clover correction Σ_p (1−Re U_p)² from the previous jet-null test need not have even a vanishing zeroth translation sum. It is strictly positive on a translation-invariant background with noncommuting constant matrices in two coordinate directions. Every correction of the displayed translation-moment class vanishes on every such background, because all the shifted R of one orbit are equal there and its coefficients sum to zero. Thus the conditions on smooth radial jets do not certify this physically harmless normal form. The actual pinned section is a choice of a witness with additional contracts, not an evaluated coefficient list in the inspected declarations. This is a sufficiency test for a future exact coefficient identity, not authorization to change the section or assume the actual trace is a time-slice plaquette multiplier.

The criterion survives all the existing gapless controls because it is just lattice translation and physical normalization. It clears no interacting spectrum by itself. The actual matrix comparison and the first missing moment remain open.

Independent internal review checked the exact smear comparison and the same-reflection norm payment. [27 finite checks](2026-12-02-verify-physical-translation-moments.mjs) verify a sixth-order stencil example; actual section coefficients were not evaluated.
