# A local real triple-derivation source still fails the fixed-period inverse-seven test

December 3, 2026 • Track A / D1 falsification. Test the strategy that an exact local derivative representation supplying six powers in squared weight, plus locality, a uniform vacuum gap and genuine equilibrium positivity, can pay the missing inverse-seventh positive-Bohr moment on the original fixed period. This is a rigorously soluble local **non-Wilson** control extending the [single-chain control](2026-12-03-local-gapped-bohr-band-uniform-integrability.md) and using the same distinction between [bare-cut response and frequency](2026-12-02-spatial-trace-transfer-commutator.md). It is not a theorem about Wilson's invariant-mass measure.

## Exact source, gap and local identities

Use two independent open XX chains A and B of length L. On each take H=m sum n_x − t sum (σ⁺_x σ⁻_(x+1)+h.c.), m>2t>0. The open-chain Jordan–Wigner transformation (classical, see [Lieb–Schultz–Mattis](https://www.math.ucdavis.edu/~bxn/lieb1961.pdf)) gives one-particle energies e_j=m−2t cos(πj/(L+1)) and site-1 weights w_j=2 sin²(πj/(L+1))/(L+1). Write H_tot for the sum, with vacuum energy zero, unique empty product vacuum, and uniform vacuum gap μ=m−2t. The genuine transfer exp(−aH_tot) is nonnegative entrywise in the spin basis since the offdiagonal entries of −H_tot are nonnegative. It need not be positivity improving across number sectors. For real fixed η≠0 take the strictly local Hermitian C and its derived mark R:
```
C=i(σ⁺_(1,A) σ⁻_(1,B) − σ⁻_(1,A) σ⁺_(1,B)) + η σʸ_(1,A),
R=i³ [H_tot,[H_tot,[H_tot,C]]].
```
C is imaginary and R is real Hermitian under entrywise conjugation in the spin basis, so odd reflection parity is not a way to discard R. The commutators enlarge support by at most one lattice edge per round, leaving the first four rungs and a uniform-in-L operator bound. Between physical energy levels the squared matrix element carries exactly |ω|⁶ times that of C, where ω=E_i−E_j. Degenerate transitions are killed exactly. The second term supplies the nonzero vacuum anchor, with exact vacuum weights η² w_j e_j⁶ at e_j≥μ. The first term annihilates the vacuum. Terms change distinct particle-number pairs, so their thermal weights cannot cancel against one another.

## Same-period thermal response at the critical power

At physical period P=Na the balanced finite-period weight is Z(P)^−1 exp[−P(E_i+E_j)/2]|R_ij|². Site 1 has no Jordan–Wigner parity string on either independent tensor factor. For a transfer from occupied mode k of B to empty mode j of A, each direction has amplitude squared w_j w_k before derivation, and all spectator partition factors cancel in the balanced sum. The resulting ordered weight is
```
|e_j−e_k|⁶ w_j w_k v_P(e_j) v_P(e_k),
v_P(e)=1/(2 cosh(P e/2)).
```
The opposite species orientation contributes equally on positive frequencies. The one-chain boundary density ρ(e) is the pushforward of (2/π)sin²θ dθ under e=m−2t cos θ. It is bounded, continuous and strictly positive in the interior of [m−2t,m+2t]. Consequently the positive-frequency cross-species density at L→∞, fixed P, is
```
ω⁶ g_P(ω),   g_P(ω)=2∫ h_P(e)h_P(e+ω)de,   h_P=ρ v_P.
```
The Riemann-sum convergence is for bounded continuous weights; the exactly equal modes already contribute zero. Translation continuity in L² gives g_P(0)=2||h_P||₂²>0. Thus on any sufficiently small positive interval the inverse-six moment is finite and the inverse-seven moment diverges logarithmically; indeed the latter from ε to a fixed cutoff is asymptotic to g_P(0) log(1/ε). A direct finite-volume lower check groups j,k in an interior momentum band by d=|j−k|: ≥cL pairs for each d≤cL, w_j w_k≥c/L² and ω≤Cd/L, giving c(P) sum_(d≤cL)1/d. Disappearance of low frequencies at the vacuum does not change the result at fixed P. The spin-flip part carries no frequencies below μ.

At fixed P, a dyadic inverse-seven shell cost is bounded above by C exp(−Pμ) uniformly in the shell, but not summable at this fixed period. In this specific model P_j≥(1+κ) log(j+2)/μ along dyadic shells is sufficient. Nothing here justifies such a period selection, or its error rate, for the Yang–Mills limits.

## Consequence for the mechanism

A triple derivation, even with a local uniformly bounded ancestor, exact plateau removal, a real local mark, no small vacuum gap, and a nontrivial gapped vacuum anchor, does not by itself pay the critical fixed-period inverse-seven test. This is stronger than an isolated small-eigenvalue example: the borderline coefficient is actual connected interspecies transitions in a local extended system. Do not buy the missing power by assuming reflection parity, locality, or a bare derivative count; the upper bound must control the actual paired **source density** or justify a source-local vacuum-first limit. The comparator does not prove failure for the Wilson stress mark or establish any physical mass gap. Independent internal referee checked the orientations, support, signs, positivity boundary and logarithmic failure; [fixture](verify-critical-bohr-and-near-equal-isotypes.mjs) verifies 270 actual small-chain mode/period cases with independent thermal state enumeration.
