# A conditional center-flux component estimate beyond the quadratic comparison

**Scope and boundary:** a contractible open four-dimensional box with unrestricted center lifts, conditioned on **every** SO(3) link in the box. It is a compact Wilson statement, not a Gaussian approximation. It does not apply unchanged to a Wilson subbox with center lifts pinned on the boundary, to all quotient configurations, or to the full conditional curvature covariance. The center split itself is standard [Tomboulis SO(3) × Z(2)](https://arxiv.org/abs/hep-lat/9709042); see also [Alexandru–Haymaker on periodic constraints](https://arxiv.org/abs/hep-lat/0009010).

Choose one lift B_e of each quotient link, let r_p=|Re B_p| and η_p=sign Re B_p. Conditional Haar decomposes into fair link signs σ_e, so the exact conditional Wilson weight is proportional to exp(β Σ_p r_p η_p (dσ)_p). The physical trace sign is z_p=η_p(dσ)_p. Assume every quotient plaquette has a positive-trace lift within SU(2) geodesic distance ρ of identity, with 0<ρ<π/6. In particular r_p≥cosρ>0.

For each elementary cube, the six based face holonomies, with conjugations and inverse orientations as needed, satisfy the non-Abelian Bianchi product identity by cancellation of oriented edge paths (equivalently, the one-layer exact prism telescope). Replacing each by its near-identity sign choice changes the product by the central scalar Π η_p. A product of six elements within distance ρ of identity has distance ≤6ρ<π and cannot equal −1. Hence the cube parity Π η_p=+1 even before choosing a lift gauge. Since the full open cell complex is contractible, the resulting Z₂ 2-cocycle η is a coboundary. Changing the lifts by link signs absorbs it. Every allowed z is now an arbitrary closed Z₂ 2-cochain, and has the same number of preimages, independent of z. (This last step is where contractibility and free center boundary matter.)

## A deletion map that pays for the full component

Make a graph on plaquettes, adjacent when they are faces of a common elementary cube. Its maximum degree is at most 20 in four dimensions. A negative support z=-1 is a union of its connected components. Every component has even parity separately at every cube: all negative faces of a given cube must be in the same component. Conversely a union of compatible, closed components is allowed. Relative to the all-positive weight, a configuration has weight Π_{p negative} exp(−2βr_p). Thus, conditionally on the quotient, the negative supports form an exact hard-core gas of closed connected components with explicit positive activities. The open box definition permits boundary faces and simply uses its actual cubes for the parity constraint.

For a prescribed component C, deleting it preserves the cube parity and maps the event that C is an exact component injectively into the allowed configurations. Therefore

    P(C occurs | quotient) ≤ exp[−2β cos(ρ)|C|].

A deterministic depth-first walk encoding bounds the number of size m connected candidates containing one fixed plaquette by 20^(2(m−1)), including candidates failing closure. For q=400 exp(−2β cosρ)<1, it follows that

    P(p in a negative component of size ≥m | quotient)
      ≤ exp(−2β cosρ) q^(m−1)/(1−q).

If p and p′ belong to the same negative component, m can be taken to be 1 plus their graph distance. This controls only the common-component event, not the covariance of occupation in different components. It yields a conditional local bound for the center correction in β(1−w_p)=β(1−r_p)+2βr_p 1_(z_p=-1), with conditional mean correction bounded by 2β exp(−2β cosρ)/(1−q).

For one elementary cube, an exhaustive Z₂ check of all 4,096 link-sign assignments gave 32 attainable, even-parity face-sign patterns and 128 lifts per pattern. This verifies the local cochain convention, not the conditional control for arbitrary fixed boundaries.

## Next check

The bound addresses a genuinely compact excitation ignored by the quadratic comparator, but only after conditioning and in this free smooth quotient setting. The actual periodic subbox may have quotient monopoles near bad faces, nontrivial global flux class, or imposed sign boundaries. Even an exponentially mixing center gas in the smooth setting leaves the covariance of the continuous quotient magnitudes entirely open. Next verify whether conditional center-lift **covariance** itself has a similarly explicit bound in the free smooth setting, and determine which boundary or frustration defect first prevents transferring it to the actual Wilson measure; do not infer a physical gap from the center correction.