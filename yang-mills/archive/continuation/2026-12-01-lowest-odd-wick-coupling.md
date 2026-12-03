# Actual first-order Wilson coupling into the lowest odd determinant

**Scope:** coefficient of the genuine compact transfer in signed q=β^(-1/2) coordinates at a fixed planar square, with an explicit uniform-in-width bound on that coefficient. It is not a uniform expansion at fixed physical width. This is a first source-weighted calculation following the [allowed odd modes](./2026-12-01-odd-invariant-patch-window.md).

Let H(X)=det(X_1,X_2,X_3)/sqrt(6 s_1s_2s_3), the unit odd determinant of modes (1,1),(1,2),(2,1), where s_i=sqrt(λ_i/(λ_i+4)). Here X,Y are consecutive Gaussian face configurations tilted by the two unnormalized ground amplitudes and transfer, then normalized. Per mode Cov(X_i,Y_i)=ρ_i s_i. Let f(Y)=(|Y_1|²−3s_1)/(2sqrt(λ_1)), the centered Gaussian limit of the normalized compact source. Work in Gaussian ground-state coordinates, dividing the first transfer derivative by the Gaussian leading eigenvalue. Compact ground normalization has zero first derivative by even parity, so it would produce the same first-order matrix elements.

## Actual differentiated update

In the comb gauge let a_R and a_L be the rescaled linear vertical chords on the right and left edges of a face, obtained by adding face coordinates along the row starting from the left boundary. At fixed inputs x and Gaussian link increments ζ, the oriented local word to linear order has the list

    ζ_bottom, a_R, ζ_right, −ζ_top, −ζ_left, −a_L.

Its scaled logarithm z has first-order part y=x+Dζ. The coefficient R_p of q is the sum of ordered pair cross products of this list, **excluding** the one pair (a_R,−a_L): the exact unperturbed compact face is exp(q x_p), so the unperturbed second-order chord terms cancel that pure base pair. Add 2g_p×y_p for the new comb gauge, where g_p is the linear sum of increments in its root-to-vertex path. This is the Lie expansion of the full compact update, not a fitted continuum vertex. Direct central differences of the fully regauged quaternion log in 550 random faces at q=±10⁻⁵ checked this derivative, maximum discrepancy 8.56×10⁻⁸.

Differentiate the Markov kinetic expectation at the **output** against M and the test function. Haar-coordinate factors, normalized heat density at fixed input and spatial potential have zero first variation. For a polynomial f and odd test H this gives

    <H, (T′/Λ_G) f>_(ground) =
         E[ H(X) Σ_p R_p · (∇_p f(Y) − Q_p f(Y)) ],
    Q_p=Σ_i (1/2+1/(2s_i)) φ_i(p) Y_i.

The vector Q is the negative log-gradient of the product of Gaussian spatial weight and ground amplitude. Differentiation is legitimate in the fixed-graph weighted norms of the [parity expansion](./2026-12-01-even-source-parity-comparison.md).

## Wick reduction and uniform estimates for this transition

Given X,Y, the mean of ζ is D*L^(-1)(Y−X), and the centered noise has scalar covariance times the color identity. Its same-color contractions in every cross product vanish, so in the formula above replace the increment vectors by their conditional means. For color-isotropic jointly Gaussian vectors U,V,W,

    E[det(X_1,X_2,X_3) det(U,V,W)]
       = 6 det(Cov_scalar((X_1,X_2,X_3),(U,V,W))).

Internal contractions vanish against the antisymmetric tensors. Inserting |Y_1|²−3s_1 differentiates this identity under a rank-one scalar covariance perturbation and multiplies the derivative by two (Gaussian integration by parts). Explicitly for each column corresponding to A∈{U,V,W}, replace that column by Cov_scalar(X,Y_1) times Cov_scalar(Y_1,A), then sum these three determinants. This produces both matrix elements, for f=1 and for the lowest squared source, from three-by-three determinants without sampling.

For these fixed low modes the normalized sine profile is O(b⁻¹), its edge difference including boundaries O(b⁻²), s_i and 1−ρ_i are O(b⁻¹), and λ_i is of order b⁻². In scalar covariances against X_1,X_2,X_3 or Y_1, a face coordinate is O(b⁻²), a base chord or comb-path sum O(b⁻¹), a mean increment O(b⁻²), and Q_p O(b⁻¹). For instance Cov(X_i,ζ_e)=s_i(ρ_i−1)(D*φ_i)_e/λ_i. Every surviving cross product has at most one chord/path factor, so its contraction with Q_p is O(b⁻⁴) in the determinant formula. Sum b² faces and divide by sqrt(6 s_1s_2s_3), of order b^(-3/2): the vacuum-to-H coefficient is O(b⁻¹ᐟ²). For the squared source, the gradient term has φ_1(p)/sqrt(λ_1)=O(1) and the covariance of Y_1 with the X_i is O(b⁻¹), the same count as Q_p. In the centered square term the rank-one replacement adds one extra covariance factor of order b⁻¹ to each determinant, and 1/sqrt(λ_1) cancels it. Thus its coefficient into H is O(b⁻¹ᐟ²) as well. Constants here depend on the fixed chosen low modes, not on b.

[Reproducible arithmetic](2026-12-01-lowest-odd-wick-coupling-check.js) gives illustrative coefficient pairs (vacuum, squared source): b=8 (−.35202,.11320), b=32 (−.41245,.19460), b=128 (−.25861,.13519). These values are numerical, not nonvanishing certificates. The analytic upper bounds do not rely on observed asymptotics.

## Implication and the missing sum

The lowest determinant has an odd/even spectral denominator of order 1/b in the Gaussian calibration. Therefore the second-order Schur contribution of **this one intermediate direction** on the normalized squared source is bounded by C q² b·b⁻¹=C/β. This is a genuine source-weighted improvement for one contribution, not the total shift. Many other triples and degree-five directions may contribute, and the direct even second-order term could contribute or cancel. Next test the weighted total odd spectrum (and the direct even term) rather than extrapolating from this channel. No fixed physical width or four-dimensional conclusion follows.