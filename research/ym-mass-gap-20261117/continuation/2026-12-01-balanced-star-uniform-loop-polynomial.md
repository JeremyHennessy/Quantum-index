# Replace the balanced Wilson exterior source by a local loop polynomial with an arbitrarily small cutoff error

**Scope.** This changes the representation of a separated scalar correlation, not its long-distance value. It follows the [balanced star variance result](./2026-12-01-balanced-star-projected-variance.md): neither angular cancellation nor one-link projection makes the actual scalar small. The aim here is to remove the conditional Bessel nonlinearity globally without expanding the support or relying on high-field rarity.

## Exact scalar and loop coordinate

For a six-face star from which the common link X has been integrated, the scalar is M=6β−κ m(κ), with κ=β|Σ B_i| and m the mean axis coordinate under the spherical tilt. Let s=|Σ B_i|²/36∈[0,1]. Precisely

    s = (6 + 2 Σ_{i<j} Re(B_i B_j⁻¹))/36.

The fifteen traces are gauge invariant neighboring staple-pair loops, each of length at most six, none through the eliminated link. A polynomial in s is therefore an exact local loop polynomial; increasing degree does not enlarge the support. It can increase multiplicities and the number of words.

## Degree bound valid on every exterior

Write j_l for the lth positive J₁ zero; use the [NIST Bessel product](https://dlmf.nist.gov/10.21.E15) with imaginary argument in the spherical normalization Z(κ)=2I₁(κ)/κ. Its logarithmic derivative yields

    κ m(κ) = Σ_{l≥1} 2κ²/(j_l²+κ²) = Σ_{l≥1} 2s/(a_l+s),
    a_l = j_l²/(36β²).

The differentiated series converges locally uniformly for real κ, by the product or the summability of j_l⁻². The constant baseline series at s=1 is absolutely convergent and sums to 6β m(6β)≤6β.

For one positive a, set y=2s−1, λ=1+2a, w=sqrt(λ²−1), and q=λ−w=(sqrt(1+a)−sqrt(a))². Summing the cosine geometric series gives

    2s/(a+s) = 2−4a/w − (8a/w) Σ_{n≥1} (−q)^n T_n(y).

Here T_n is the Chebyshev polynomial. The entire absolute nonconstant coefficient mass is (8a/w)q/(1−q)=2 sqrt(q)/sqrt(1+a)≤2/(1+a). The constant coefficient is also summable over l: it lies between 0 and max_{0≤s≤1} 2s/(a+s)=2/(1+a), since it is the cosine mean. Truncate at degree d, then sum over l and subtract from 6β to get a degree-d real polynomial P_d(s). Uniformly over the full interval, including zero staple sum,

    sup |M−P_d| ≤ 6β q_1^d = 6β exp[−2d asinh(j_1/(6β))].

Thus a degree of order β log(β/ε) suffices for error ε at large β, with no exceptional event, normalization of exterior probabilities or typical-configuration hypothesis. Also the nonconstant Chebyshev coefficient ℓ¹ norm is at most 6β. This does **not** assert that the same norm bound holds in a loop-word or spin-network basis.

## Use and limit for separated covariances

For weighted stars in two disjoint subsets of any mask with no plaquette containing two selected links, their weighted scalar sums F_A,F_B have exact Cov(F_A,F_B)=Cov(M_A,M_B) by conditional independence. Replacing each M by its polynomial gives covariance error at most C β² L_A L_B q_1^d, where L_A,L_B are the ℓ¹ norms of the deterministic weights, including all cutoff-dependent physical normalization factors. Indeed each uncentered projected scalar is bounded by 12β per unit weight, each approximation error is bounded by 6β q_1^d per unit weight, and |Cov(f,g)|≤2||f||∞||g||∞. Measures of centering and covariance here are under the actual Wilson law. For β=O(log(1/a)) tending to infinity and L_A,L_B no worse than powers of 1/a, d of order β log(1/a) with a sufficiently large constant makes the error o(a^p) for any fixed p. This is only an error bound between two finite-cutoff representations; it does not identify the properly calibrated physical stress source or prove convergence.

## Reproducible algebraic check

For a in {.0001,.003,.03,.25,1,4,64,4096}, d in {0,2,8,32,128}, and the 129 equispaced y points on [−1,1], the 5,160 rational-versus-cosine evaluations satisfied the tail bound 2 q^d/(1+a) within 3×10⁻¹³ floating-point tolerance. The largest observed error/bound for bounds above 10⁻¹⁰ was .99010. This checks the formula implementation, not the analytic uniform proof.

## Next interface

A rigorous local, finite-degree source survives the projection and has negligible representation error even if one later multiplies by a fixed power of the cutoff. To advance, one needs a separation estimate that controls the growing multiplicity of these overlapping loop words without an exponentially costly basis conversion, or a signed direct bound on the sum. The local variance floor and the earlier exact prism endpoint identity still apply; changing basis alone supplies no decay.