# Relative form closeness: a sharp low-band bound for the unchanged signed source

Track A C/D1 · comparison criterion with a positive-transfer falsification test. This states exactly what a proposed relative form comparison to a reference with a source-support threshold would buy. Unmarked eigenvalue or pressure agreement is deliberately not the datum used. Application to the physical Wilson path still requires a source-dark reference and a new quantitative comparison; neither is asserted.

## 1. Relative form transfer of a source-supported threshold

Let A,H be positive self-adjoint operators with common form domain, allowing a common vacuum kernel. Suppose

    H−A=A^(1/2) B A^(1/2) as forms,  ||B||≤ε<1.

Suppose a signed source vector w in the common Hilbert space satisfies w=1_[Δ,∞)(A)w for some Δ>0; A may have arbitrarily small energies in other directions. Put E=1_(0,b](H) with 0<b<Δ and H_E=HE. Then

    ||Ew|| ≤ [ε sqrt(b/(1−ε))/(1−b/Δ)] ||A^(−1/2) w||.

Proof: on the hard A-subspace R=1_[Δ,∞)(A) use the form identity

    E R = H_E E R A_R^−1 − E A^(1/2) B A^(−1/2) R.

This is valid on any hard input u by testing the form equation against a soft H-vector and A_R^−1 u. By the relative lower bound, ||A^(1/2)E||≤sqrt(b/(1−ε)); the adjoint defines bounded E A^(1/2). Iterate the equation. The remaining kth term has norm ≤(b/Δ)^k; the exact series gives ||Ew|| at most the displayed geometric bound since ||A_R^(−j−1/2)w||≤Δ^−j||A_R^−1/2 w||. No cutoff eigenvectors are matched or replaced. The source is the same signed vector on both sides, not a sum of separately estimated pieces. A reference that changes the vacuum or replaces the mark needs an additional comparison before this bound applies.

For a family of physical windows [b/2,b], if the inputs have uniform Δ, ε bounded strictly below 1, and uniform ||A^−1/2 w||, this comparison pays each inverse-fifth contribution by C ε(b)² b^−4. In particular a dyadic family of certified rates ε(b)=O(b^(2+δ)), δ>0, suffices for this part of the inverse moment, or more generally a summable dyadic cost. This is only a conditional sufficient criterion, not an implication from an unquantified ε→0, and not a necessary condition for a particular Wilson law.

## 2. Sharp scaling in a positive native comparator

Consider four equally weighted states. In Euclidean coordinates an orthonormal basis is

    u=(1,1,1,1)/2, g=(1,1,−1,−1)/2,
    f=(1,−1,1,−1)/2, k=(1,−1,−1,1)/2.

The fixed signed multiplication mark diag(1,−1,1,−1) takes the vacuum u to f (this is the Euclidean representation of L²(π) on the uniform probability). For 0<λ<1/4 let A have eigenvalues (0,λ,1,1) in this basis. Let H rotate g,f by θ, leaving u,k unchanged, and keep the identical eigenvalues. The reference source f has exactly unit weight at 1 and zero at λ. The rotated operator has soft weight sin²θ for the same unmodified source.

Both are genuine reversible Markov Hamiltonians when |sinθ|≤λ/8. A has offdiagonal entries −λ/4 across the two g-sign groups and −(2−λ)/4 within a group. The operator norm change is (1−λ)|sinθ|, so all H offdiagonals are negative, its rows sum to zero, and its heat kernel is entrywise positive for every h>0 (check with the continuous-time series after adding a sufficiently large scalar to −H). Their exact original-step positive transfers exp(−hA), exp(−hH) have the same entire spectrum and vacuum for every h, hence the same unmarked period traces. There is no closeness issue from changing the stationary probability or modifying the observed mark.

In the (g,f) block the relative form matrix A^−1/2(H−A)A^−1/2 has diagonal entries (1−λ)sin²θ/λ and −(1−λ)sin²θ and offdiagonal magnitude (1−λ)|sinθ cosθ|/sqrt λ. Its norm is comparable to |sinθ|/sqrt λ uniformly in this small-angle range (lower by the offdiagonal, upper by the row sums). Thus at b=λ the estimate in Section 1 is sharp in its factor ε² b for the squared weight, up to numerical constants. With sinθ proportional to λ² (for example the exact rational rotation from parameter t=λ²/32 with sinθ=2t/(1+t²)), the relative form error is O(λ^(3/2)), the weaker source inverse fourth stays bounded, and the inverse fifth grows as λ^−1. More generally angles of order λ^(α+1/2) with 3/2≤α<2 give relative errors Θ(λ^α), preserve the inverse fourth, and still produce inverse-fifth divergence. This is stronger input than ordinary operator closeness; the difference lies in precisely controlled low-to-high form mixing. No claim is made at the critical exponent without additional summability or geometry.

## 3. Decision

This supplies a quantitative acceptance rule for a real interacting comparison, and rules out promoting even very small relative form errors, exact Hamiltonian spectral agreement and a weaker moment into a Wilson inverse-fifth bound. Distinguish [unweighted thermal shell instability](2026-12-07-isospectral-positive-transfer-thermal-shell-instability.md), which concerns a different data norm and thermal band, and [finite-data vacuum ambiguity](2026-12-18-wilson-readout-inverse-fifth-nonidentification.md), which does not impose this relative form control. This comparator still has genuinely light states in the reference, invisible to its source; the result does not contradict any full operator gap comparison. Maxwell remains a separate necessary control. For the actual Wilson law the missing step is state- and scale-specific comparison of the complete signed rest direction in the original physical units, not another unmarked norm estimate.

[Exact replay](verify-signed-source-relative-form-band-threshold-2026-12-20.mjs) checks (17380 assertions) the reversible generators, preservation of spectra and source, the sharp soft weight, the weaker moment, and the relative form scaling by rational arithmetic. No Wilson simulation or novelty claim.
