# Compute the combined planar compact correction on a connected two-by-two patch

**Scope:** numerical Gaussian Wick evaluation of the true compact transfer's second-order coefficient at **fixed** b. The analytical second-variation and perturbation formulas are used; the computation below uses ordinary floating-point arithmetic for the multi-face geometry. It is not an interval certificate, an estimate of the remainder in β, or a scaling statement in width.

## Reproduction and independent contractions

[The deterministic checker](2026-12-01-two-by-two-compact-correction-check.js) expands the actual comb-gauge compact update as factorial quaternion jets through order three. It fixes the first-order Gaussian covariance from the full face-edge incidence (including spatial boundary edges), retains the colored link increments and exact regauging, and evaluates the finite moment sums by Gaussian Wick recursion with no sampling. Run `node 2026-12-01-two-by-two-compact-correction-check.js 2` for the default contraction. With `--expanded` the checker also uses a slower full polynomial contraction in place of the specialized score-square reduction. The smallest check `... 1` should recover the previous [exact one-square coefficient](./2026-12-01-direct-variation-square-and-local-terms.md).

For the virtual odd term, use the [attached pair formula](./2026-12-01-attached-odd-resolvent-sign.md) after subtracting the spectator-only contributions. A spectator pair i,j has a normalized cross-product color basis; there are three such pairs in a 2×2 patch after the lowest mode is removed. With Z,Z′ the standardized lowest mode, B the first kinetic relative cubic, and H the normalized spectator cross component, its two needed amplitudes are E[B H Z_a] and E[B H Z′_a]/ρ. This is exactly u+ρv and u+v/ρ in the pair formula. Internal tree noise is kept in the expectation and integrated by Wick pairing. Higher degree rest states do not appear in the one-hit ground-state output.

The slow and fast diffusion contractions are independent checks of the largest squared score term. In the full path, square the cubic and multiply by W directly before Wick integration. In the fast path, split each Gaussian external variable into its projection onto (Z,Z′) and an independent residual. The cubic has one variable of each color in every nonzero monomial. Its one- and two-hit tensor components then give the [exact attached score-square expectation](./2026-12-01-geometric-score-attachment.md), also for the output ground-weight score rather than the kinetic score. Contributions besides that square use the same jets and covariance in both runs.

## Results

Reported coefficient multiplies 1/β in the **log of the excited/vacuum transfer ratio**. Positive means smaller lattice-step energy, negative means larger lattice-step energy at that order.

| Component | b=1 (checker) | b=2 (checker) |
| --- | ---: | ---: |
| Potential | 1.250000000 | .734879240 |
| Heat | .076797740 | .027824804 |
| Coordinate Haar | 0 (exact) | 0 (exact) |
| Geometric drift S | −1.885618083 | .743219395 |
| Geometric diffusion RR | 1.414213562 | −2.706967362 |
| Attached odd virtual sum | 0 (no channels) | .767093912 |
| Combined | .855393219 | −.433950011 |

The b=1 number agrees with the exact (25−8sqrt(2))/16 to about 3×10⁻¹³. The two b=2 implementations agree on the combined value to about 1.4×10⁻¹³; full polynomial expansion did 36,159,156 Wick monomial evaluations versus 2,981,556 after the tensor shortcut. The three b=2 virtual pair contributions are .037923498, .002296003 and .726874411; the sign is positive as required analytically. The negative diffusion term is larger in magnitude than the positive virtual and local factors in this two-by-two calculation. Thus the one-square sign is not supported as a general assertion even by the next compact fixture. This comparison still needs certified arithmetic before making a rigorous two-by-two sign claim.

**Next:** improve width coverage and compare geometric terms before extrapolating; seek a uniform joined estimate or a structural cancellation. The two signs do not establish what happens as b grows, nor when both β grows and the lattice reaches a fixed physical width. The four-dimensional theory remains outside this computation.