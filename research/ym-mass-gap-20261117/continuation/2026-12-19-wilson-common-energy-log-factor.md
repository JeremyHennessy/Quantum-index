# Exact common-energy centering of the two Wilson transfer factors

December 19 UTC · Track A C/D1 · actual original-step compact SU(2) transfer at a finite spatial regulator. This is a nonperturbative estimate on the **log-factor contribution** to the retained normalized source, not a bound on the entire stress response. It eliminates the absolute logarithmic energy from one row estimate by replacing it with two specified positive centered fluctuations.

## 1. Exact factor cancellation in the true energy basis

Use the normalized interacting Wilson transfer T=M K M on the physical Gauss space as in the [all-spin score estimate](2026-12-19-wilson-coupling-score-transfer-log.md), with M=exp(−A/2), A=kW the original spatial deficit, and K=exp(−B) the exact convolution. The [positive physical transfer construction](https://bib-pubdb1.desy.de/record/396349) is not being replaced. Denote the polar unitary by U in K^(1/2)M=U T^(1/2). For Tψ_i=exp(−x_i)ψ_i put φ_i=Uψ_i. Both original factor exponential cross-entries are well defined as forms, even though B is unbounded, because

    exp(B/2)φ_i = exp(x_i/2) exp(−A/2)ψ_i,
    exp(A/2)ψ_i = exp(x_i/2) exp(−B/2)φ_i.

With c=(x_i+x_f)/2, these give exact entry identities A_- = e^(−c) B_+ and B_- = e^(−c) A_+, where A_± are entries of exp(±A) between ψ vectors and B_± entries of exp(±B) between φ vectors. Choose any two real centers a,b and set E=a+b. After shifting A to A−a and B to B−b, the sum of the negative exponent entries equals e^(−(c−E)) times the sum of the positive exponent entries. For distinct i,f this proves

    (A+U* B U)_(fi)
      = tanh((c−E)/2) G_(fi) − L_(fi),

where G is the sum of cosh(A−a)−1 and U*[cosh(B−b)−1]U, and L is the sum of u(A−a) and U*u(B−b)U for u(v)=sinh(v)−v. The identity operators subtracted from cosh and the two constant centers have zero offdiagonal entry. In particular, selecting E equal to the pair common energy makes the two centered **sinh** contributions cancel exactly at any coupling and original time step. This is not a cancellation of sinh by simply assuming the link moments are small.

## 2. Joint positive remainder weights on the original Gibbs rows

The scalar inequality

    |sinh v−v| ≤ min(|v|/2,1)(cosh v−1)

is global: for v≥0 use the integral of the convex function cosh t−1, bounded by half the endpoint height times v, and separately use 1−exp(−v)≤v. Odd symmetry handles v<0. Let R be the sum of the two corresponding nonnegative functions of the shifted factors, with the kinetic one conjugated by U. Then −R≤L≤R as forms. No Taylor series is interchanged with the original Gibbs trace.

Let P project onto x in [E−Δ,E+Δ]. For i in that band let f range over any subset of P not including its equal-energy block. Let G_P=P G P, R_P=P R P. Each is a finite-dimensional form matrix because the original transfer is compact and all energies are finite on this band. From the exact identity, the row triangle inequality, and the positive-form factorization of P L P through R_P^(1/2), obtain

    sqrt Σ_f |(A+U*BU)_(fi)|²
     ≤ tanh(Δ/2) sqrt(||G_P|| G_ii) + sqrt(||R_P|| R_ii).

This uses the entrywise bound on the tanh multipliers in one row; it is not an asserted uniform Schur multiplier or an entrywise sign for the source. If the shifted factors happen to be concentrated on |v|≤d, R costs at most (d/2)G there; the exact far tail is bounded separately by its full cosh excess, not thrown away. The free comparison cannot certify a mass because the cancellation also holds for any two positive split factors.

For a complete original-period forward window 0<x_f−x_i≤δ, partition starting absolute energies into J_j=[jδ,(j+1)δ), j≥0. Use P_j on [jδ,(j+2)δ], E_j=(j+1)δ, Δ=δ and a_j+b_j=E_j. Every starting energy has a unique J_j; both of its endpoints lie in P_j. Square the bound (with 2 for the sum of squares), multiply by the true original weight exp(−N x_i)/Tr T^N, and sum, without dropping any common thermal energies or claiming convergence of the resulting upper budget. This gives a concrete sufficient budget using the two centered quadratic and higher-order fluctuation norms; it does not use the previously extensive absolute bound x_i(x_i+δ) for this term. It also permits a locally different split of a_j,b_j for each common-energy band, not for each final entry. The upper RHS can still be large; it is not a substitute for an interacting estimate of those weights. Small **difference** alone is not small width of the factor distributions or a centered cosine moment.

## 3. Exactly which part of the complete source this controls

With the earlier two-step notation, S sharp = U* [K^(−1/2) dot K K^(−1/2)] U, B sharp = U*BU, and hω=x_f−x_i, the normalized plus source satisfies the exact split

    √V F^+ = (A+B sharp) + [cosh(hω/2)−1] B sharp
             + cosh(hω/2)(S sharp−B sharp).

For the opposite orientation sign use √V F^−=2A−√V F^+. Which one represents a physical scalar depends on the already specified Euclidean orientation and calibration; the normalized temporal deficit has the opposite sign to the coupling score, modulo a stationary scalar. Thus one may pay the centered log-factor term without mislabelling F^− or F^+ as the continuum trace. The calibration difference S sharp−B sharp, the exact two-step placement term and any surviving magnetic term keep their original physical normalization. Nothing here bounds the full retained D1 moment, controls long-range exterior means, proves a uniform physical limit, or turns the Wilson response into a free one. Next test the actual centered factor tail and score mismatch against the physical normalization, rather than retuning harmonics or reading absolute x_i as a vacuum-relative energy.

[Exact original-factor matrix replay](verify-wilson-common-energy-log-factor-2026-12-19.mjs): 5,742 rational checks with noncommuting three-dimensional factors, pair-specific centers and fixed mismatched centers. The matrix verification checks the precise exponential identities and factors, not a simulation of the interacting Wilson lattice. The positive form and complete-band inequalities are analytic.
