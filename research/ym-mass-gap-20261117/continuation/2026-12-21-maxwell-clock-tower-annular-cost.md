# A whole tower of local clock corrections has an exact Maxwell annular cost

December 21, 2026 UTC · Track A A1/D1 negative control · base 66868e3af1f2fcb2e85f50ec5a1838493ea21633. The [single-clock result](2026-12-19-maxwell-scalar-clock-shell-obstruction.md) allowed one unbounded, shell-adaptive clock coefficient. More local correction orders can do better, so one clock is not a decisive test of that strategy. Here the complete scalar-polynomial correction tower is solved up to uniform multiplicative constants, at growing degree, on the exact isotropic Maxwell clock. This is a falsification of extrapolating finite clock cancellations to the *unmodified* Wilson vacuum, not a new interacting spectral estimate.

## 1. The exact admissible family and physical weight

Use the original noncompact transverse Maxwell transfer and its spatial thermodynamic limit at fixed positive mesh, time step h, and shell. Keep the exact physical two-photon clock Ω(w)=4 h^(-1) asinh(h w/2), with lattice curl frequency w. In the centered insertion convention of the previous theorem the actual scalar and clock rest amplitudes are S=(2+(h w)²/2) M and C=−(h w)² M/2 on each positive pair, where M is the magnetic insertion. The common exact Gibbs or vacuum occupation factor is that of the original pair, not a separate independent factor per correction. Define y=(h w)².

Allow all marks whose two-photon multiplier relative to S adds an arbitrary real linear combination of y M,...,y^n M (n≥1). This includes finitely many scalar higher-spatial-derivative corrections to the clock in the free comparator, and freely permits their coefficients to vary with the shell. There is no assumption that these marks form a uniformly local or norm-bounded family as n grows. Their pair residual is exactly 2 P(y)M on the original spectrum, with P(0)=1, deg P≤n. Additional Wick grades are not used to infer cancellation of this vacuum pair sector; in vacuum their particle numbers are orthogonal. No corresponding claim about removing a full interacting or thermal higher-grade source is made. No subtraction of the missing constant order is permitted, which would change the normalization.

For a physical shell Ω∈[η,2η] write y_- and y_+ for the two endpoint values, 0<y_-<y_+, and set

    x(y) = [2y−(y_-+y_+)]/(y_+−y_-),
    x(0) = −A_η < −1,
    R_η = A_η + sqrt(A_η²−1) = (sqrt(y_+)+sqrt(y_-))/(sqrt(y_+)−sqrt(y_-)).

Exactly y_- = 4 sinh²(hη/4), y_+ = 4 sinh²(hη/2). In particular R_η→3 and R_η=3+O((hη)²), with a sign not needed in the estimates. Work at η sufficiently small relative to a fixed spatial and temporal regulator; the range of A_η lies in a compact separated subset of (1,∞).

Let P_η^mag denote the positive magnetic-pair measure on this shell divided by its total mass, in one specified convention: vacuum, forward at finite original period B, or dissipative at that period. The pushforward density in x is bounded above and below by constant multiples of the uniform probability density dx/2, with constants uniform in small η and B. Indeed the spatial measure approaches w² dw times a smooth positive angular Jacobian; the magnetic squared pair amplitude contributes w² times a uniformly comparable smooth positive residue, with nonzero transverse trace at rest. Changing from w to y therefore gives a density comparable to y^(3/2) dy times smoothly bounded chart factors. The exact thermal forward factor is (1−exp(−BΩ/2))^(-2), and the dissipative factor is coth(BΩ/4). Each varies by at most an absolute factor 4 across the shell for every B>0, since 1−e^(−2u)=(1+e^(−u))(1−e^(−u)). The remaining positive smooth terms and y_+/y_- are likewise uniformly comparable across the annulus. Removing total mass gives the asserted normalized density bounds. Finite periodic spatial boxes with too few distinct frequencies do **not** obey this continuum probability comparison.

## 2. Optimal suppression for any degree

Let λ_n be the minimum of ∫ |P(y)|² dP_η^mag subject to P(0)=1, deg P≤n. There exist absolute-in-n constants c,C>0, depending on the fixed comparator/scoped regulator only, for which

    c R_η^(-2n) ≤ λ_n ≤ C R_η^(-2n).

In particular all fixed finite correction towers retain a fixed fractional lower bound as η→0 even when their coefficients diverge. The optimum amplitude squared divided by the original S shell mass is comparable to λ_n: S/M=2+y/2 lies between fixed positive constants. The comparison works at every original B in the enumerated conventions without inferring that physical positive masses share the same B-dependence.

Proof: the density comparison in Section 1 allows minimization for dx/2 instead. By orthonormal expansion in Legendre polynomials and a single sharp Cauchy–Schwarz evaluation, the minimum exactly equals

    [ Σ_(k=0)^n (2k+1) P_k(A_η)^2 ]^(-1).

For any exterior point A in the admitted compact range, set R=A+sqrt(A²−1). The classical [Laplace integral](https://dlmf.nist.gov/18.10.E5) for P_k(A) gives P_k(A) comparable to R^k/sqrt(k+1) uniformly in A and k: divide the integrand by R^k, note its base is 1−c_A(1−cosθ) with c_A bounded away from both zero and one-half, and bound above by a Gaussian in sqrt(k) θ. The interval 0≤θ≤1/sqrt(k+1) supplies the matching lower bound. The resulting terms (2k+1)P_k(A)² are comparable to R^(2k), so the geometric sum is comparable to its last term. The Legendre kernel attaining equality for uniform density is normalized by its value at x(0); for the magnetic density the same polynomial gives an upper bound within the density comparison constant. The lower bound is over *every* coefficient choice, not just a least-squares approximation after truncating higher angular modes.

## 3. Consequence for a proposed repair of the inverse fifth

For the **vacuum** scalar the unmodified physical shell has positive weight comparable to η⁵. On dyadic shells η_j=2^(-j), the best inverse-fifth contribution after independent order-n_j corrections is therefore comparable to R_(η_j)^(-2 n_j). For n_j=O(log j), this is uniformly comparable to 3^(-2 n_j) since log(R_(η_j)/3)=O(4^(-j)). In particular if n_j=ceil(κ log j), the optimized shell sum converges exactly when κ>1/(2 log 3); at equality it is harmonic, and other subleading degree changes at that order can be judged by the actual series. No such power counting was used for the thermal mass, whose unnormalized shell differs from the vacuum mass.

There is also a norm cost even before degree growth. Write P(y)=1+Σ a_k y^k. For y_+≤1, |P(y)−1|≤y_+Σ|a_k| over the shell; a fixed suppression of the normalized L² amplitude below one therefore requires Σ|a_k|≥const/y_+=Ω((hη)^(-2)). This is a lower bound on a specified monomial-coefficient norm, not an operator norm or an optimal spatial range. It complements the [finite-range primitive norm bounds](2026-12-20-maxwell-finite-range-stress-primitive.md), which concern a different class.

This is why arbitrarily good shell-fitting cannot qualify the unchanged scalar. The growing tower modifies the operator separately on each annulus, with coefficients diverging in a fixed regulator description; its success is demonstrated even in a gapless comparator. Conversely no finite order, however tuned on every annulus, hides the calibrated leading pair spectrum within this class. Do not use the result to exclude truly interacting destructive interference in the **unchanged** native source. The equal-time Maxwell comparator, logarithmically improved gapless spectra, hidden low states, coherent curvature and full physical normalization remain independent checks. Next test a new Wilson-specific mechanism for the unmodified ordinary-field signed term rather than add a clock direction.

[Exact rational polynomial controls](verify-maxwell-clock-tower-annular-cost-2026-12-21.mjs) test the reproducing-kernel witness and the nonzero chart endpoint relation for rational intervals. The uniform asymptotic comparison is analytic, not empirical.
