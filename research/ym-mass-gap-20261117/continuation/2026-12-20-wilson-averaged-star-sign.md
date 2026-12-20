# The averaged Wilson star keeps opposite signs in different geometries

Track A C/D1 · exact base `559a31c08108641055a99fba84d35175454625b9`. Original finite isotropic periodic SU(2) Wilson measure on even hypercubic sides N; β→∞ with N≥H² and H=floor(β^η), 0<η<1/120, the verified central chart regime. All marks are the unchanged thermal-scale signed plaquette deficits F_i=β(1−Tr(U_i)/2) on the six faces incident to one link. This is a microscopic, genuine Wilson averaging result, not a physical-scale decay estimate.

The [previous signed-star result](2026-12-20-wilson-typical-signed-star-covariance.md) establishes positive probability of both signs before averaging. Averaging over **the original Wilson exterior** does not give one neutral sign: perpendicular face pairs have positive mean conditional covariance; coplanar opposite face pairs have negative mean conditional covariance. The total covariance is positive in both cases because the exterior predictor adds a larger positive term in the coplanar case. This pays the sign of the actual averaged nearest-star entries, not of arbitrary large-distance connected kernels.

## 1. Passing the actual transported field to its microscopic Gaussian law

Orient the six faces so that the same link's infinitesimal variation gives +1 at every face, and bring the plaquette quaternions to the common endpoint of that link. With s_i in the compatible two-ended staple coordinates, conjugacy traces can be read as Re(u⁻¹s_i). Put X_i=√β Im(u⁻¹s_i). A change of common gauge conjugates all X_i by one rotation; the dot products, squared norms and subsequent expressions are invariant.

The [verified periodic chart and ambient equipartition](2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md) give a Gaussian chart on a true exterior-conditioned window, with an O(H⁴β^−1/5) relative density error on the chart, negligible complement and vanishing central RMS harmonic curvature. The [Dirichlet comparison](2026-12-02-actual-ambient-wilson-curvature-high-pass-covariance.md) gives O(H^−4) convergence of each central face cross entry to the full-lattice curl projection P. In the chart these six oriented, commonly based logarithms differ after scaling from the corresponding signed linear curls by O(β^−3/10); multiplying by the bounded number of short transporters contributes the same order. These facts, averaged over the original exterior using the RMS bound, establish joint convergence for bounded invariant Lipschitz tests to the centered Gaussian with three independent colors and one-color covariance matrix P restricted to the star. This uses a joint six-face restriction of the same comparison, not independence or a pointwise flat exterior. The actual [uniform natural-scale periodic exponential tails](2026-12-17-wilson-staple-exception-chessboard.md) allow expected squares and products: β|Im(u⁻¹s_i)|²≤2F_i, and the finitely many F_i have uniform moments of every fixed order. The angular estimates concern fixed star size, not a physical-sized region. The free-energy starting comparison is in the tradition of [Chatterjee](https://arxiv.org/abs/1602.01222); the conditional entries below are a consequence of the scoped local Wilson limit, not a claim of priority for the Gaussian Hessian.

Write J for the matrix with all entries one. The signed incidence vector on this star is the full curl of the unit link. P fixes that vector, so the restricted row sums equal one. Hence in the limiting star the centered curvature vectors X_i−X̄ have one-color covariance W=P−J/6. This subtraction is in the proof, not a replacement source.

At bounded thermal curl scale the exact single-link formula gives the joint limits
```
Cov(F_i,F_j | H_e)  →  (X_i−X̄)·(X_j−X̄)/6 + 1/24,
E(F_i | H_e)       →  1/4 + |X_i−X̄|²/2 .
```
For example β(1−n·s_i)→|X_i−X̄|²/2 by normalized averaging of the six spherical quaternions in the u-based frame, while β(1−m(βr))→1/4 from the gamma law with r→6. The covariance limit follows from the previous axial/transverse expansion. These statements may be restricted first to all F_i≤K: there q_i=u⁻¹s_i are in a common small chart and the expansions are uniform. Then use the uniform exponential moment to remove the restriction. For the conditional means, Jensen furnishes uniform higher moments from those of F_i; the conditional covariance has absolute value at most sqrt(E[F_i²|H_e] E[F_j²|H_e]), also uniformly bounded in L² by Jensen and Cauchy–Schwarz. Thus anticipation of a rare exceptional exterior plays no role in passing the averaged identities.

Wick's second and fourth moment formulas now give exact limits, with no unspecified normalization:
```
conditional entry averaged over H_e       A_ij = P_ij/2 − 1/24,
covariance of two exterior predictions   D_ij = (3/2)(P_ij − 1/6)²,
full covariance                          C_ij = (3/2)P_ij² = A_ij+D_ij.
```
There are six diagonal terms P_ii=1/2, and the full incident-link sum of the averaged conditional entries equals 3/2 because Σ_ij P_ij=6. The exterior term does not follow from this one-link sum.

## 2. Exact sign, with a certified Fourier interval

Let a_j=2−2cos k_j and D=Σ_(j=0)^3 a_j under normalized product angles on [−π,π]^4. Let the updated link be direction 0. In Fourier variables the curl depends on g_j=e^(i k_j)−1. An oppositely situated face in direction j has the negative translated orientation −e^(−i k_j), so its coefficient for the chosen link is again +1. For distinct transverse directions j,k, the signed projection entry, for either choice of side, is
```
b = E[a_j a_k/(4D)] .
```
Indeed the rank-one numerator of the 0j,0k projection is a product of g_j and a conjugate g_k (or their respective conjugated forms at the opposite side). Independent sign symmetry kills each imaginary sine, leaving the product of real parts a_j a_k/4. The single remaining off-diagonal entry in the row is the opposite coplanar face, with value o=1/2−4b by the exact row sum. Directly the opposite entry equals −E[cos k_j (a_0+a_j)/D], furnishing an independent sign/orientation control.

For a certified interval put Y=1−D/16∈[0,1] and T_j=2cos k_j. Truncate the geometric series for 1/D after powers 0,…,63:
```
b_low = Σ_(s=0)^63 E[(2−T_j)(2−T_k)(8+ΣT)^s] / (4·16^(s+1)),
0 ≤ b−b_low ≤ E[Y^64−Y^65].
```
The upper remainder follows from a_j a_k≤D²/4. All needed moments are integers: E T^m=0 for odd m and binomial(m,m/2) for even m, by the constant Fourier coefficient. Exact binomial convolution gives
```
0.1077 < b < 0.1079,     0.0684 < o < 0.0692 .
```
In particular b>1/12 but o<1/12. Plugging into A gives a positive perpendicular mean, about +0.0122, and a negative coplanar mean, about −0.00723. Their total covariances are positive because D pays the exact signed square. We do not infer that a local absolute-value comparison at another orientation or a distant averaged comparison can ignore that contribution.

The [replay](verify-wilson-averaged-star-sign-2026-12-20.mjs) uses 73 exact integer checks and 24 additional Fourier/normalization checks, including the independent opposite-face formula and both signs over successively refined periodic midpoint grids. Quadrature is not used to certify the interval. Uniform chart scope is essential: the quantitative constants here have no interpretation as a decay rate at fixed physical distance or as a physical transfer eigenvalue. The limiting Gaussian is a massless comparison, so the result cannot establish the scalar inverse moment. Log-soft and hidden low states, coherent curvature, high-common-energy thermal Bohr transitions, and source/rare/perimeter problems all remain. The next interacting test must survive the fixed physical scale instead of merely settling another local averaged sign.
