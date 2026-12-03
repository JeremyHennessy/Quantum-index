# Sum the actual first variation over the low odd window, not only one mode

**Scope:** in the planar patch perturbation calculation, T′ is the first derivative of the actual compact Wilson kernel at the Gaussian chart, evaluated at each finite b. This bound is uniform in b for its indicated spectral windows. It is not a uniform compact second-order expansion, and it does not bound the unsmoothed full Schur term.

Let w=(T′/Λ_G)f in Gaussian ground-state coordinates, with f the centered normalized lowest squared flux from the [explicit Wick calculation](./2026-12-01-lowest-odd-wick-coupling.md). The same arguments apply to f=1. Write H_G for the one-step energy operator in these coordinates (vacuum normalized). Then, with an absolute constant and for 1≤M≤b/8,

    ||1_{bH_G≤M} w||₂² ≤ C (1+M)^8 / b.

Moreover for every fixed t>0,

    ||exp(−t b H_G) w||₂² ≤ C_t / b.

The first controls all odd modes in a low mesoscopic window and the second all first-variation modes after any fixed positive mesoscopic time.

## External Hermite estimates, including degree five

Use standard normal coordinates Z_i=X_i/sqrt(s_i) at the input, independently in each color, where s_i=sqrt(λ_i/(λ_i+4)). Any occupied mode in the window has indices of size at most C M, because ω_(k,l)≥c sqrt(k²+l²)/(b+1) from the sine spectrum and the formula for ω. There are at most C(1+M)² spatial modes below the cutoff. Checked this count in 15 growing-rectangle fixtures independently; the estimate itself is analytic.

For any such mode, write κ=sqrt(k²+l²)≥1. The sine profile and its edge difference are bounded by C/b and Cκ/b², respectively. Also s_i≈κ/b, 1−ρ_i≈κ/b and λ_i≈κ²/b² on this range. In scalar covariances against an external standardized Z_i the sizes are:

- X_p,Y_p or a conditional mean increment ζ_e: at most C sqrt(1+M) b^(-3/2). For ζ use sqrt(s_i)(ρ_i−1)(D*φ_i)_e/λ_i.
- A base chord or path sum (O(b) terms): at most C sqrt(1+M) b^(-1/2).
- Q_p, the boundary log-gradient from the Wick formula: at most C b^(-1/2), since its multiplier on Y_i is (1/2+1/(2s_i)).
- Y_1 (the entire scalar amplitude of the unique lowest mode, not a face coordinate): zero except in that spatial mode, and there at most C b^(-1/2).

The mark equation contains a sum over b² faces. Each R_p contains finitely many crosses with at most one long chord/path factor; the pure base cross canceled in the exact compact derivative. Thus pairing three external coordinates with R_p·Q_p costs C(1+M)b^(-5/2) per face, or C(1+M)b^(-1/2) total. The gradient part of f has φ_1(p)/sqrt(λ_1)=O(1) in place of a coefficient multiplying Y_1 and satisfies the same estimate.

For the degree-five part of R_p·Q_p f, all five factors pair to external Hermite legs; the two additional Y_1 factors cost b^(-1), canceled by 1/sqrt(λ_1)=O(b). Those two legs require the external basis element to have **at least two occupations of spatial mode 1**, since all other modal covariances vanish. For a degree-three external term from that product, the centered square cancels a pairing between its own two factors, and internal pairings among the determinant RGB color slots vanish by antisymmetry. Thus precisely one of the two Y_1 factors must pair internally with one slot of the determinant. An internal covariance with Y_1 costs an extra b^(-1/2) relative to the relevant external covariance estimate (use the same mode-1 scalar estimate and multiply by sqrt(s_1)); the remaining external Y_1 costs another b^(-1/2), again canceled by 1/sqrt(λ_1). Pairings within the external Hermite are excluded by normal ordering, and the number and normalization factors of all degree ≤5 Wick pairings are bounded by absolute constants. No other odd degrees occur. This proves the coefficient bound C(1+M)b^(-1/2) for each standard normalized Hermite basis element in the window.

The number of possible degree-three elements is O((1+M)^6), including the three colors. For eligible degree-five elements, allocate two occupations in the fixed three-dimensional lowest spatial mode and distribute only three more; the same count applies. Summing squared coefficients over the full Hermite basis (a bound also for its invariant part) proves the stated window mass bound.

## Entire positively smoothed first response

Globally the crude Gaussian moment bound ||w||₂≤C b⁵ suffices. From the formula differentiating the kinetic conditional expectation, use conditional Jensen and fixed-degree Gaussian moments: any individual conditional mean increment has moments O(b) by ||D*L^(-1)||≤Cb and bounded covariance of Y−X, any chord or path sum can be taken of size O(b²) by direct summation. For the increment and path one can sharpen jointly as needed as follows: the increment vector has covariance operator ≤C because Y−X in each mode has variance 2s_i(1−ρ_i)≤Cλ_i, so each single increment has moments O(1), and the comb path sum moments O(b). Base chords likewise have moments O(b). The R_p crosses have moments O(b²) by these bounds, Q_p moments O(b) using the smallest mode, and the normalized f has bounded fixed moments. Its gradient is also bounded in each face component. Sum over b² faces. These are valid unweighted Gaussian estimates for the derivative coefficient, not bounds on the true compact state.

Divide the spectrum bH_G≤b/8 into unit intervals and sum the window estimate with exp(−2t times the interval lower bound). The numerical series Σ(1+k)^8 exp(−2tk) converges at each fixed t>0. The remaining mass is at most Cb^10 exp(−t b/4). Thus the entire damped norm squared is O_t(1/b).

For a low even spectral parameter a distance c/b above the odd diagonal spectrum, the odd resolvent has norm at most Cb. The **damped** virtual first-variation term q² paired through that resolvent, with exp(−t b H_G) on both odd legs, is consequently O_t(1/β) after summing all intermediate modes. This extends the isolated lowest-channel result. It does **not** bound the undamped virtual term: its short intermediate times include high modes and are not controlled by the present summation. Next isolate that short-time part against the direct even second-order term and the vacuum subtraction, rather than smoothing it away and calling the full error small. No fixed physical width or four-dimensional claim.