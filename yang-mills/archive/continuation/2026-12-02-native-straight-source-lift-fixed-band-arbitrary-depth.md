# Straight native offset transport keeps a fixed link degree at arbitrary refinement

2026-12-02 UTC. This promotes the [actual nonlinear selector-free section readout](2026-12-02-native-bond-selector-free-physical-section-lift.md) to an exact all-depth decomposition, not to a physical error bound. It removes a potential growth in link representation degree and identifies where large-support and nonlinear errors still enter.

## Exact straight lift and its geometry

Let P_j be the true conditional forward observable kernel from actual level j output readings to functions of the fine input at j+1, integrating the actual site and bond selectors and native noise. Define L_j separately as the straight lift of an observable: choose one common offset z_j with the true native roll weight for the *entire* observable, and evaluate it on true straight coarse words of length R_j=a_j/a_(j+1) in the fine links at that translated grid. For a gauge-invariant reading this is exactly the common-offset target in the selector comparison, not the actual block kernel.

In a prescribed sequence of offsets, a coarse vertex x lifts to R_j x+z_j. A straight coarse edge splits into consecutive fine edges all in the same direction; reversed edges give the reverse inverse word. Thus after all lifts to level N, every directed original link has path length Π_(j=m)^(N−1) R_j on the same straight axis in the fine lattice, translated by the one global integer vector

    Σ_(j=m)^(N−1) [Π_(h=j+1)^(N−1) R_h] z_j.

This follows by elementary concatenation, not by treating actual native selectors as translation maps. The physical displacement is Σ_j a_(j+1) z_j. Its entire halo is ≤C a_m(J(m+1)+5) by the [native support sum](2026-12-02-conditional-finite-range-for-deep-paired-wilson-history.md), uniformly over arbitrarily fine terminal meshes at fixed output. Require compatible embedded patches so that no aliasing turns separate links into repeated links accidentally. A common value of the shift is used for all links in each summand.

## No growth of the true per-link polynomial degree or supremum

At each prescribed shifted grid, distinct original unoriented positive coarse links expand to edge-disjoint subdivided paths, meeting only at vertices: they are edges of one translated coarse cubical lattice. Inserting the quaternion/matrix word for one original link gives each fine quaternion entry degree at most the degree in that original link. Occurrences of the same coarse link, including inverses, are all measured in that same original degree; they do not create new degree in another chain. This remains true for every mixed-radix offset summand, hence in the average. Thus the fixed polynomial band of the actual native section (including [its repeated-link terms](2026-12-02-native-polynomial-two-marker-shared-noise.md)) is preserved under all these straight lifts; the physical label grade is not substituted for that true band. The supremum cannot increase because each straight map makes a valid compact coarse configuration and the offsets are averaged with probability weights. Fixed output normalization is kept throughout; it is not redefined at the fine stage.

This controls **degree per link**, not the number of distinct links in the lifted support. The number can grow like the subdivision lengths along the fixed physical network. Constants depending on the number of slots in the one-layer polynomial correction must not be treated as uniform in depth.

## Exact decomposition along the true histories

For f at the fixed output, put f_m=f and f_(j+1)=L_j f_j. Conditional on the terminal bare field, the full difference is the exact telescoping operator equality

    P_(N−1)…P_m f − L_(N−1)…L_m f
      = Σ_(j=m)^(N−1) P_(N−1)…P_(j+1) [(P_j−L_j) f_j].

Read empty compositions as identity. This holds on bounded finite-regulator readings; any integrable source measurable in the terminal bare field can multiply the identity before averaging without making it independent of descendant data. Each summand retains the actual later fine-side kernels rather than feeding a smoothed comparison law forward. At fixed j the defect splits into the difference between the true measurement and the redirected/deconvolved fine-record measurement, and the independent-versus-common-offset difference. The latter has the exact [mixed second correction](2026-12-02-native-coherent-offset-bias-and-cross-counterterm.md) plus a higher remainder. The polynomial band is available at every j for those local calculations. The **full** defect still includes the first comparison, noise mean attenuation, growing support, changed-frame dispersion and large disconnected-source cancellations. The exact telescoping identity does not supply a terminal-uniform summable majorant.

Applying the common shift to a product of two signed readouts gives an appropriate joint polynomial, but in general L(fg) is not (Lf)(Lg). One cannot infer preservation or decay of a connected correlation by multiplying two separate conditional mean identities. A neutral slowly varying background, Maxwell and logarithmically improved or hidden low-energy spectra are compatible with these algebraic facts. Relative perimeter attenuation, coherent non-Abelian accumulation and source-weighted exceptional defects remain. No actual fixed-output physical action bound or improved stress moment. Independently checked with [441000 finite route fixtures](verify-native-straight-lift-fixed-band.mjs); not a formal or external proof.
