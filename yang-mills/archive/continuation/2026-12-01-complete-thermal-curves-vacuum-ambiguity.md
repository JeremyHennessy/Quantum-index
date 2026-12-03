# Complete thermal curves at finitely many periods can hide whether a source sees the vacuum

**December 1.** Exact positive-transfer counterfixture, not a construction of either source in the Wilson model. It strengthens the [earlier fixed-lag period-moment ambiguity](2026-12-01-source-weighted-vacuum-period-moments.md). This tests what the current T=12/T=24 program could certify even with exact rather than noisy thermal measurements.

Take any finite set of distinct positive integer periods P_1,…,P_m and fixed 0<r<1. Let the same normalized positive transfer U have eigenvalues r^i, i=0,…,m+1, and unique vacuum e_0. Define a real self-adjoint F with zero diagonal and with off-diagonal entries only between states i and i+1. Let a_i be the squared matrix element on that edge, i=0,…,m. The thermal mean of F is zero because the diagonal is zero. Paired contributions of the two orientations of each edge give exactly

    Tr(U^(P−d) F U^d F)
       = (r^d+r^(P−d)) Σ_(i=0)^m a_i (r^P)^i

for every integer d in [0,P], including the coincident and midpoint values. All edge Bohr differences coincide, even though the lower absolute energy of each pair can differ. The actual normalized connected covariance divides this numerator by the same Z_P=Tr U^P for both sources.

Write Q(z)=∏_(j=1)^m (z−r^(P_j))=Σ c_i z^i. Choose the two lists a_i^+=(c_i)_+/D and a_i^−=(−c_i)_+/D, where D=4 max_i |c_i|. Construct the two F operators with adjacent matrix elements sqrt(a_i). Each off-diagonal entry is at most 1/2 and each row has at most two, so ||F||≤1. At each queried P_j, the polynomial identity Q(r^P_j)=0 says the two complete **thermal delay curves** are identical, including their normalization and the ordinary partition functions. The sources are different, and their vacuum covariances are not: the vacuum spectral covariance is a_0 r^d for one and identically zero for the other, since c_0≠0.

Unlike a counterexample at one fixed lag, this does not disappear if all admissible delays, rather than just a few, are measured perfectly at both tested periods. It does not say that the actual Wilson plaquette source has two possible definitions or that calculating its true transfer can never resolve its vacuum overlap. It says these curve data plus abstract positivity and traces are not sufficient to infer a positive lower vacuum covariance. A source-specific bound on excited rows or a directly controlled vacuum-boundary calculation remains necessary. Infinitely many periods at a fixed regulator with justified limit order are not covered by this obstruction.

[Exact integer fixture](2026-12-01-complete-thermal-curves-fixtures.mjs) uses r=1/2, polynomials ∏ (2^P z−1), and checks every delay at each queried period in five cases (22 periods, 283 equalities), including the actual pilot's period schedule as a **synthetic** case. Separate internal review checked thermal and vacuum formulas and the norm bound. No actual thermal artifact was identified in the pilot, and no physical mass gap is claimed.

**Decision:** do not extrapolate a vacuum lower anchor from the few finite-period curves, even if more samples narrow their error bars. Next test a genuine source-specific excited-row bound or open-boundary projection; if its required normalization cannot be controlled, expose that exact blocker rather than adding another unqualified periodic extrapolation.
