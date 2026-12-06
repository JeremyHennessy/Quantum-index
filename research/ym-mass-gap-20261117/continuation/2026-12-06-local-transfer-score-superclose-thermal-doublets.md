# A gapped local interacting transfer score with divergent low-Bohr inverse moments

2026-12-06 UTC · Track A, C/D1 · base `c2aaa6a56c5a2d9564f269cb9e5bff83ccf952ac`. The earlier [open XX comparison](2026-12-03-local-gapped-bohr-band-uniform-integrability.md) uses a bare mark with nonzero thermal density at zero. Here the mark is the **actual differentiated transfer**, with two explicit powers of the transition gap, a uniformly bounded double-commutator primitive, and every fixed active-energy exponential moment. Even these improvements do not buy an inverse fifth moment of positive thermal Bohr differences at any fixed period. The transition detunings live at increasingly high common local energies.

## Actual interacting reference and source

At each graph site take a vacuum and M doublets with on-site energies (E_{n,±}=n+1±\delta_n/2), `1<=n<=M`, `delta_n=2^(-n²)`. The Hamiltonian H_0 is the sum of these energies plus (J\sum_{ij}(u_i-u_j)^2) on edges, where u_i is excited occupation, (J>0), and maximum degree (d) satisfies (dJ\le 1/2). The positive transfer is (T(g)=\exp(-a(H_0+gV))), (0<a\le1). The unique vacuum and gap `>=7/4` at g=0 are uniform in graph and M. The interaction is nonzero, so the occupation Gibbs law is not generally a product. This is a bounded-degree quantum lattice comparator with a diagonal interacting base, not Yang–Mills.

As an actual local linear perturbation, V at one marked site swaps the two flavors in doublet n with matrix element `delta_n^r`, for r=1 or 2. For any two distinct eigenvalues with difference Δ, Duhamel's identity gives
```
B = -(1/a) T(0)^(-1/2) T'(0) T(0)^(-1/2),
B_xy = V_xy sinhc(aΔ/2),   sinhc(z)=sinh(z)/z.
```
This identity is first asserted at finite graph and M, with all bounds uniform. The gap at a flavor swap is exactly δ_n, since the nonzero spatial interaction depends only on occupation. Thus B is local, centered, and has no zero Bohr atom. For r=2 it is exactly `[H_0,[H_0,C]]` with the uniformly bounded local swap C of matrix element `sinhc(aδ_n/2)`. If a nonzero vacuum source is required, add to V a fixed local matrix element joining vacuum to the first flavor. These transitions are disjoint and have `|Δ|>=7/4−dJ>1`. The normalized transfer mark then uses a one-neighbor halo and has the same low-gap measure; its added double-commutator primitive has entries B_xy/Δ² and is uniformly bounded. No assumption of entrywise strict positivity or Wilson source identification is intended.

## Original-period measure, not a vacuum extrapolation

For fixed original period P, take balanced ordered weights `Z(P)^(-1) exp(−P(E_x+E_y)/2)|B_xy|²`. For a fixed exterior η, excited occupancy shifts the marked site's energy relative to its empty state by `h_η=J sum_neighbors(1−2u_j)` with absolute value at most dJ. Its exact conditional local partition is
```
Z_i(P,η) = 1 + 2 exp(−P h_η) sum_(k=1)^M exp(−P(k+1)) cosh(P δ_k/2).
```
The positive-frequency weight at δ_n, `n<=M`, is the average over the actual exterior marginal of
```
δ_n^(2r) sinhc(aδ_n/2)^2 exp(−P(n+1+h_η)) / Z_i(P,η).
```
This follows by gathering all exterior configurations exactly, not capping the full eigenstate energies. For each positive fixed P and all cutoffs and sizes, the weight is comparable to `exp(−Pn) δ_n^(2r)`, with constants depending only on P and dJ, uniformly in a. Local common endpoint energy (n+1+h_η) has source-weighted exponential moments of every fixed order uniformly as M and graph size grow; `2^(−2r n²)` dominates any such fixed exponential. The unregulated inverse-q moment on the positive gaps is, nevertheless, comparable to
```
sum_(n=1)^M exp(−Pn + (q−2r)(log 2)n²).
```
It stays bounded as M grows if and only if `q<=2r`. In particular, r=2 and q=5 fail despite the exact double-commutator and source-specific high-common-energy control. The result is a quantitative example of what those two estimates do not imply when combined.

For a tested resolution δ_n, one can instead assign period `P_n=c n`, c>0. At q>2r the inverse-weighted shell then has a sharp strict-change threshold `c*=(q−2r) log 2`. If c<c*, the lower comparison has quadratic growth in n up to a linear error; the conditional partition is uniformly bounded once P_n>=1. If c>c*, the upper comparison decays quadratically. At c=c*, the positive offset `1−dJ>=1/2` makes the upper sum convergent. This statement compares sequence-dependent periods in this explicit model only. At fixed regulator the vacuum limit is well behaved; taking a vacuum limit first is not equivalent to integrating singular test functions against every finite-period measure.

## Scientific use and limits

This extends the earlier gapped control from a bare local mark to a genuine coupling derivative, including when a vacuum source anchor is present. It rules out deducing the needed low-Bohr scale power from locality, bounded double-commutator control and arbitrary **fixed** exponential tails in active common energy. It does not rule out an energy-dependent joint detuning estimate for the actual Wilson source, a genuinely higher-order dynamically controlled cancellation, or a justified vacuum-first ordering. The unscaled analog `s=Δ²` sends `s^(-5/2)` to `|Δ|^(-5)`; no identification of this toy Bohr measure with the physical Wilson σ is made. The interacting source-weighted physical-scale estimate remains open. Pivot: pay low frequencies conditional on active common energy (or prove a Wilson vacuum remainder already summable at the prescribed resolution), instead of separately bounding a local high-energy tail and a twice-cancelled score.

Separate internal referee checked Duhamel normalization, exact exterior cancellation and the fixed-period divergence. The endpoint period bound uses the additional explicit offset condition. [Reproducible fixture](verify-local-transfer-score-superclose-thermal-doublets.mjs) passed 289,684 checks combining finite interacting-state enumeration, divided-difference/conditional normalization numerical checks and exact integer exponent checks. The proof uses the analytic formulas, not numerical extrapolation. No physical mass gap, D1 closure, external review or production change.
