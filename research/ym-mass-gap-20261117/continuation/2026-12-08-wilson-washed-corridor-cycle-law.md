# Exact cycle law for washed Wilson corridors, with a full-source consequence

December 8 UTC · Track A C/D1. [Independently washed corridors](2026-12-08-native-adjacent-sheet-rewiring-obstruction.md) do not make all overlaps of their holonomies independent. Here the entire conditional law of relative holonomies is classified by the incidence graph. A long simple cycle of centered class functions has a sharp, degree-independent exponential estimate in its **number of edges**. Conversely a triangle gives a fixed surviving scalar term even when every edge is marginally Haar and every pair independent. Combining this with the [same-period source norm](2026-12-08-native-antipodal-guard-forward-bohr-bound.md) bounds the actual complete normalized **dressed** Wilson source with no common-energy cutoff. This is not an expansion or upper bound for the untouched native trace.

## 1. Actual compact law on a common guarded network

On the same nonaliasing periodic Wilson page use m based thin rectangles with common bottom and distinct top rows of the [adjacent-sheet construction](2026-12-08-native-adjacent-sheet-rewiring-obstruction.md). Place the whole network, including marked links and staple halo, in one open guard quadrant, disjoint from the full source stencil and all cuts. It can accommodate m=O(1/a) in a fixed physical region on the compatible pages of that construction. Keep fixed positive physical spatial length; mark alternate interior top edges at opposite parities on consecutive rows. Each complete word G_i visits its private marked links once; no Wilson plaquette contains two marked links, including across rows. Given the actual retained exterior H, the full joint reference replaces these m words by independent Haar elements without changing the exterior. By the conditional convolution theorem the exact density ratio to that reference lies in [1−epsilon,1+epsilon] with
```
epsilon=(1+delta)^m−1,    delta ≤ C exp[−c/(a(1+beta))].
```
All Wilson interactions governing the pivots are inside the guard. Thus this is also the conditional distribution for a full half insertion tested between arbitrary unaltered endpoint functions. No approximation of the exterior law, replacement of a physical time operator by a link update, or smooth-background restriction is used. At logarithmic coupling with polynomial m, epsilon is smaller than every fixed power of a. The underlying physical transfer is the genuine [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349); the conditional variables in this argument are not energy eigenmodes.

For any abstract finite graph on these based holonomies give an oriented edge i→j the word U_ij=G_i^(−1)G_j. Its gauge law is simultaneous conjugation (the same actual basepoint), so arbitrary real class functions of it are physical scalar marks. Drop edges, loops, or components not used in a particular word product; the bound uses the appropriate remaining graph. Under independent Haar G_i, edge words on any forest are independent Haar. Proof: orient each tree away from a root, retain the root Haar coordinate, and integrate each child variable by translating it by its parent; equivalently remove leaves successively. Inverse orientation preserves Haar. When there is a cycle the product in oriented cyclic order is instead identically the identity, an event of Haar-product probability zero. Conditional on forest edge variables the omitted edge of a cycle is the associated ordered product, not an independent resample. Thus **pairwise independence does not establish joint independence** even for this exactly controlled reference law.

## 2. All degrees, exact cycle eigenchannels and sharp bound

Take an oriented simple cycle of length ell≥3. At a fixed exterior H put a centered real class function f_i=f_i(H,·) on its ith edge, with its normalization supplied by the original marker, not a pointwise envelope. For the physical insertion use gauge-invariant exterior coefficients (or a product whose combined gauge law is invariant). Write f_i=Σ_(n≥1) a_(i,n) chi_n in normalized-Haar orthonormal characters, d_n=n+1. Every proper subset of edges is a forest; its nonempty product expectation is zero. The connected **ell-point cumulant of these edge variables** therefore equals the full product expectation in the reference law. It is exactly
```
c(H)=Σ_(n≥1) d_n^(2−ell) Π_i a_(i,n)(H).
```
Indeed the spanning path leaves ell−1 independent Haar increments and the last increment is their reversed ordered product. Thus the mean is the ell-fold convolution at the identity, and chi_n*chi_k=1_(n=k) chi_n/d_n by Schur orthogonality. Reversing edge orientation has no effect for SU(2) real characters. The finite expansions suffice for polynomial packets; the extension to class L² follows since the absolute cycle integral is ≤Π_i ||f_i||₂: convolve the absolute first two factors in L∞ by Cauchy–Schwarz and use L¹≤L² on the remaining factors. The finite-character expression likewise converges absolutely by Hölder on the coefficient sequences.

If all allowed nontrivial representations have dimension at least d_*, this gives
```
|c(H)| ≤ d_*^(2−ell) Π_i ||f_i(H,·)||₂ .
```
The proof uses Hölder with ell exponents and the inclusion of sequence L² into sequence L^ell. It is sharp when all factors are the same normalized-L² character in the smallest allowed irrep. For arbitrary such SU(2) factors d_*=2; for center-even class functions d_*=3. For a triangle the L²-unit fundamental and adjoint give 1/2 and 1/3, respectively, or 1/16 and 1/81 if every character is divided by its dimension. This is not a vanishing claim about long **physical** corridors arranged in a triangle. For a polygon with ell→∞ it is a degree-independent high-order contraction.

## 3. Forward same-period bound on the complete signed source

Let Q be the product of these ell ring markers and let bar Q be its true conditional mean on the original retained links. Use B(H)=Π_i ||f_i(H,·)||₂. The joint density estimate and the absolute cycle integral above imply the **unweighted, pointwise-in-exterior** estimate
```
|bar Q−c(H)| ≤ epsilon B(H),
|bar Q| ≤ [d_*^(2−ell)+epsilon] B(H).
```
The same error estimate for a proper nonempty subset uses forest independence instead of Young's inequality. The Haar cumulant formula above is not claimed to be the exact cumulant of the finite-beta conditional law. In particular when ell grows no partition-count error for the true cumulant is needed or asserted.

Let F be the actual complete fixed signed native stress packet with its true physical factor and original temporal padding, in the separate source quadrant. Conditional integration of marked links inside the guard gives H_(FQ)=H_(F bar Q) **as the original half kernel**, tested against arbitrary endpoint functions. Their locality preserves the guard hypotheses. For a bounded nonnegative forward filter f supported on 0<omega≤Omega, use the earlier W_f convention, the actual short pad a h, and the same repacked M4 of the complete F without a guard inserted into it. The antipodal-guard estimate, with four-factor Hölder on the replicated error, yields
```
sqrt(W_f(H_(FQ)−H_(Fc)))
 ≤ ||f||_inf^(1/2) exp(a h Omega/2) M4^(1/4) epsilon ||B||_4 ,
sqrt(W_f(H_(FQ)))
 ≤ ||f||_inf^(1/2) exp(a h Omega/2) M4^(1/4)
      [d_*^(2−ell)+epsilon] ||B||_4 .
```
There are no new denominators, independent exterior products, or truncations of physical states. The original period and complete signed source are kept, including pairs at high common energies. This pays a rigorously specified class of graph-indexed guard terms through a physical refinement whenever the displayed source/envelope norms are at most polynomial and the loop edge count grows sufficiently. It includes signed or exterior-dependent character coefficients. For a fixed fundamental triangle c=1/2, the first bound compares the actual dressed source to exactly one half of H_F; sampling its three edge words independently would instead give zero. This conclusion is relative to narrow-window source norm **only as a comparison** and does not assert that the unedited source itself has nonzero spectral weight that survives a limit.

## What remains

The untouched source has not been represented as a sum dominated by high-order cycles; short cycles or other exterior-measurable contributions can remain. The test gives neither a physical lower bound for native F nor an upper bound on its missing inverse moment. A generic short-cycle cancellation based on vanishing one- and two-edge averages is now ruled out even in the admitted Wilson conditional law. Maxwell, log-soft spectra, hidden low states, physical normalizations and the correlated retained marginal remain binding controls. Next seek an actual source-identity constraint on the short-cycle sector, rather than merely a stronger marginal mixing rate.

[Exact fixture](verify-wilson-washed-corridor-cycle-law.mjs): 70 Haar monomial moments, 2,304 central convolution checks, 110,592 explicit three-vertex assignments (eight character patterns), 18 exact cycle traces up to length ten. The binary-tetrahedral coordinates reproduce the required Haar moments through degree four per vertex, which suffices for these fundamental/adjoint cycles; the arbitrary-degree theorem is analytic, not an extrapolation from this finite subgroup. Internal separate mathematical review pending; no physics gate changes.
