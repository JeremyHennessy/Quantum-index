# Paper I: simultaneous soft scores on incompatible cuts at the original Wilson period

December 21, 2026 UTC · Track B1 · additive scoped extension and attribution, not an independent originality certificate. The frozen paper is unchanged. The estimate tolerates **missing low-cut tests at many separated vertices** and **noncommuting choices at a single vertex**, while preserving the original kinetic midpoint, physical band, and paid signed-source windows.

## 1. Operator and actual Wilson hypotheses

Use A=RR*/Λ, original Z_N=Tr A^N, and native T/Λ=R*R/Λ from [Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion). Keep its isotropic SU(2) action, spacing/coupling, Gauss law, compatible period, thermal clearances, and separated marked vertices v=1,…,m. At each v choose a fixed finite list of the theorem's admissible proper-subset low-color projectors P_(v,j) with the same coupling-relative cutoff bound, and arbitrary deterministic weights b_(v,j)≥0, Σ_j b_(v,j)=1. No choice depends on the fluctuating field. No pair at the same vertex is assumed to commute. Define
    B_v=Σ_j b_(v,j) P_(v,j),    0≤B_v≤I.
These self-adjoint contractions commute across distinct vertices because the ambient marked star link supports are disjoint, and each P_(v,j) preserves the Gauss physical subspace. The spectral observable B_v is an average of projector effects, **not** a simultaneous assignment of the eigenvalues of those incompatible tests.

For deterministic positive w_v, W=Σ_v w_v, and 0<ρ≤1 let
    D=1_[ρW,∞)(Σ_v w_v B_v).
For one projector per vertex this means that the weighted share of successful tests is at least ρ, rather than that every vertex passes. For mixtures it is the same threshold on the commuting collection of soft observables B_v. It is a legitimate gauge-invariant projector, not classical conditioning of the Wilson link variables.

## 2. Exact low-band and same-period threshold bounds

Use any c>0 paid by the original cutoff and geometry and write p=exp(−2c). For θ≥0 set
    r(θ)=exp(−θρW) ∏_v [1+p(exp(θ w_v)−1)],
    r*=inf_(θ≥0) r(θ).
Then for the same Π_u=1_[exp(−u),1](A),
    ||D Π_u||² ≤ (1+exp(u/2))² r*,
    ||D A^ℓ||_(S_(N/ℓ))² / Z_N^(2ℓ/N) ≤ 4 r*,   1≤ℓ≤N/2,
    ||R*D R/Λ||_(S_N) / Z_N^(1/N) ≤ 4 r*.
These can all be capped by one (in the middle bound use the normalized unmarked norm). For equal w and p<ρ≤1, r*=exp(−m KL(Bernoulli(ρ)||Bernoulli(p))), including r*=p^m at ρ=1. A highly concentrated weight vector can make the bound weak; no counting of sites independent of weights is justified. At fixed positive ρ an arbitrarily strong exponent per vertex is still possible by choosing the original small γ for sufficiently large c, before refining. The result does not hold at the original cutoff unchanged for all ρ, since when ρ≤p the certificate is trivial.

**Proof.** For S a nonempty subset of the marked vertices, ∏_(v∈S) B_v is a convex mixture of products P_S of one allowed projector per v in S. Each P_S is an orthogonal projection to a joint event of the frozen theorem; its geometry remains eligible after omitting vertices. In particular:
* ||Π_u P_S Π_u|| ≤ (1+exp(u/2))² p^|S|.
* ||A^ℓ P_S A^ℓ||_(S_(N/(2ℓ))) ≤ 4 Z_N^(2ℓ/N) p^|S|, by squaring the specified blank bound.
* ||R*P_S R/Λ||_(S_N) ≤ 4 Z_N^(1/N) p^|S| by the [single genuine midpoint lemma](BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md), choosing the underlying good and bad exponents sufficiently strong for the same c. This is a genuine half-amplitude result on the one original kinetic step.
All these hold before mixing the effects, with constants independent of the list sizes. The corresponding norms for the empty product have factors 1 instead of (1+exp(u/2))² or 4.

For x∈[0,1], convexity gives exp(θ w x)≤1+(exp(θ w)−1)x. Joint functional calculus on the distinct vertices gives the positive Loewner bound
    D ≤ exp(−θρW) ∏_v [I+(exp(θ w_v)−1)B_v].
Expand the product, using nonnegative coefficients. Apply the congruence from each desired norm: Π_u(·)Π_u, A^ℓ(·)A^ℓ, or R*(·)R/Λ. For positive compact operators order implies the needed Schatten norm order (min–max), and Schatten triangle applies because N/(2ℓ)≥1. Bound each congruence of a mixture by the mixture of bounds. This gives r(θ) exactly, with no commutation of A or Π_u through any local projector. Using ||DΠ_u||²=||Π_u DΠ_u|| and the analogous blank norm identity proves the displayed estimates. Equal weights reduce the infimum to the Bernoulli optimizer with exp θ=ρ(1−p)/(p(1−ρ)) after absorbing the common weight.

For a single edited step, replace R*R/Λ by R*(I−D)R/Λ. It is positive and below the original in operator order; the relative S_N edit cost is at most 4r*. Use the previously qualified signed windows and **their own exact support/placement and Schatten allocations**. The same telescoping proof gives signed trace error relative to original Z_N bounded by the existing product of normalized source norms times Σ_(eligible edited steps)4r*_j. No new positivity in a coordinate kernel or assumption about signs is needed. Exactly the frozen min–max argument with ε²=(1+exp(u/2))²r* likewise preserves the ordered low band up to its existing additive eigenvalue allowance whenever ε is sufficiently small. It gives no new estimate on frequencies, overlaps or vacuum dynamics inside that band.

## 3. Theorem-level priority and limits

* [Panconesi–Srinivasan, Theorem 3.2 and its [0,1] specialization](https://www.cs.umd.edu/~srin/PDF/edgecol-1997.pdf#page=5) already use positive joint subset moments to derive a Chernoff bound without independence. The probabilistic threshold mechanism and scalar exponent are classical; the positive operator congruence and norm extension are direct consequences of known Schatten tools. Do not claim a new concentration principle.
* [Draper–Gupta, §§3.2–3.3, Eqs. (47c)–(54); §4.3 measurement protocol](https://arxiv.org/html/2610.23681v1#S3) construct finite-period link/site projector ratios in the split **magnetic site** slot, and their §4.3 actually averages eight separated link measurements to stabilize fluctuations. Credit both the seam and spatial averaging explicitly. That observable averages marginal readings, not arbitrary joint subset bounds on original kinetic-midpoint positive defects. Even in a commuting model X_v=Y for every v with Y a Bernoulli(p), each marginal and their mean have expectation p, while the event of all m successes still has probability p. Thus mean suppression alone does not imply the new error exponent, and prior literal bare site readouts need not equal kinetic-midpoint ones (see the [finite-period comparison](PAPER-I-FINITE-PERIOD-NATIVE-SEAM-PRIORITY-2026-12-18.md)). Their broader numerical anisotropic SU(3) occupation results are not subsumed by this estimate either.
* [Fang–Tong, Definition 3 and Theorems 1–2, Eqs. (14)–(16), (19)](https://arxiv.org/html/2611.26720v1#S3) already pay a **whole** compact U(1) Hamiltonian spectral window and subsequent evolution for a high-electric cutoff. Do not claim whole-window preservation is new. Their high-electric local weight does not give the non-Abelian low recoupled cutoff or this same-period signed Wilson insertion; this estimate does not give their state-norm real-time approximation. [Tong et al., Theorems 6 and 12](https://arxiv.org/pdf/2110.06942) remain prior high-number/time-evolution and isolated-state results under their different hypotheses.
* [Leme–Oliveira–Krein, §2 and §4.1 Eqs. (17)–(21)](https://link.springer.com/article/10.1140/epjc/s10052-018-6101-9) start from the Wilson action and exact plaquette power-series indices, then approximate link staple contributions for Monte Carlo occupation updates. Those indices are not the spectrum of diagonal rotations of a subset of the six carriers, and the update weight is not an unchanged normalized Wilson kinetic midpoint. Credit the constructive dual calculation without interpreting local power occupation as a bound on D.

**Critical restriction.** One cannot take the local threshold to zero and still get the projector onto the span of any of the soft-cut ranges with a uniform debit. For two almost parallel rank-one projectors with angle α the smaller nonzero eigenvalue of their average is (1−cos α)/2, while the positive-support projection is the entire two-dimensional span. The theorem therefore does not delete a local union of arbitrarily weakly overlapping cutoff subspaces, non-separated vertices, or a cutoff adapted to the Wilson sample. Nor does it rule out dark neutral states, Maxwell behavior, or logarithmic soft spectral weight. The physically normalized scalar inverse moment and continuum gap remain unpaid.

Classification: **direct extension of the project's quantitative interacting Wilson input via classical moment domination**. It substantially enlarges the eligible deletion patterns without choosing a state-dependent basis, but does not independently settle the priority of that interacting input. Readiness B remains.

[Verifier](verify-paper-i-soft-density-2026-12-21.mjs): 3,292 independent finite assertions, including noncommuting local projections, noncommuting positive transfers, direct Schatten-2 compressed defects, arbitrary weights, Bernoulli optimizer and the weak-eigenvalue support obstruction. The exact Wilson argument is analytic, not a simulated source measurement.
