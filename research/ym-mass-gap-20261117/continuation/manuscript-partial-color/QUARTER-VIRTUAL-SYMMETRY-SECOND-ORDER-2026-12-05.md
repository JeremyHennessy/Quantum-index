# Second-order symmetry bias in the full quarter-cutoff lower certificate

December 5, 2026 UTC. Track B. The [classical Segre ambient character audit](EQUIVARIANT-SEGRE-AMBIENT-CHARACTER-AUDIT-2026-12-05.md) never accounted for the 25 cut slots or their genuine matching relations. This computes the first symmetry-dependent correction to the **full** lower certificate, not the second-order character of the actual survivor module.

## Result

Let \(H=\operatorname{Inv}(V_n^{\otimes6})\), use inclusive \(K=\lfloor n/4\rfloor\) and \(q=\lfloor n/8\rfloor\), let \(C\) be the formal sum of the 15 pair and 10 unordered triple cut slots, and \(M\) the genuine matching relation module of the [reviewed sum-map theorem](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md). Write \(B=[H]-[C]+[M]\), \(s=(-1)^{n+q}\), and \(\varepsilon=(-1)^n\). The only nonidentity carrier classes with a quadratic character term are \(\tau=(2,1^4)\) and \(\omega=(2^3)\). The following entries multiply \(n^2/256\); each trace has an \(O(n)\) remainder.

| Class | H | C | M | B |
|---|---:|---:|---:|---:|
| \(\tau\) | 64 | \(6+29s\) | \(9s\) | \(58-20s\) |
| \(\omega\) | \(192\varepsilon\) | \(109\varepsilon\) | \(3\varepsilon\) | \(86\varepsilon\) |
| Other nonidentity | 0 | 0 | 0 | 0 |

For any irreducible \(S_6\) carrier character \(\chi_\lambda\), of dimension \(d_\lambda\), the common survivor multiplicity has the explicit lower certificate
\[
[W:\lambda]\ \ge\ [B:\lambda]
 =\frac{d_\lambda}{720}\dim B
 +\frac{n^2}{12288}
 \left((58-20s)\chi_\lambda(\tau)+86\varepsilon\chi_\lambda(\omega)\right)+O(n).
\]
Here \(\dim B\) retains its full exact finite expression. Both classes have size 15; the formula is for **multiplicities**, not isotype dimensions (multiply by \(d_\lambda\) for those). The sign \(s\) depends on \(\lfloor n/8\rfloor\) as well as on \(n\); using the ambient parity alone would give the wrong certificate. The exact structural identity is \([W]=B+[U]\), where \(U\) is the unknown excess relation module and has nonnegative multiplicities. In particular this does not make claims about the actual second-order distribution of \(W\), the exact simultaneous rank, or when the extra relation module vanishes.

## Why the finite calculation proves an all-size coefficient

For \(H\), use the [previously verified](EQUIVARIANT-SEGRE-AMBIENT-CHARACTER-AUDIT-2026-12-05.md) equivariant Segre formula; the fixture also computes all nonidentity values by bounded weight convolution. For \(C\), use the [independently verified character polynomial proof](INDEPENDENT-QUARTER-CHARACTER-AUDIT-2026-12-05.md): geometric-series coefficients on a fixed residue are polynomial, the shifted numerator ranges are stable, and a step of 480 preserves every residue of weights and endpoints. In particular this gives a polynomial for the trace of each class in \(C\), not just the identity or the multiplicities. Nonidentity characters of the ambient, cut and matching modules are all \(O(n^2)\) by the [isotypic proof](FULL-MATCHING-ISOTYPE-REFEREE-2026-12-03.md); these bounds require no claim about the quotient \(U\).

For completeness, the missing polynomial argument for \(M\) is as follows. A matching contributes only if the matching itself is fixed. For its permutation \(\pi\) of the three pair slots, recoupled spins \(j=(a,b,c)\) must be fixed by \(\pi\) and obey the usual singlet triangle rules. Let \(l\) be the number of soft slots \(j_i\le q\), and \(f\) the number of these slots fixed individually. For \(l\ge2\) the augmentation trace is \(f-1\), with the pair-reversal and slot-permutation signs in the [prior exact trace](ALL-SIZE-QUARTER-CUTOFF-CHARACTER-OBSTRUCTION-2026-12-04.md). If \(l<2\) the trace is zero. With \(I_i=\mathbf1_{j_i\le q}\), the indicator of \(l\ge2\) is \(I_1I_2+I_1I_3+I_2I_3-2I_1I_2I_3\). Multiplying that by \(f-1=\sum_{\pi(i)=i} I_i-1\) gives a fixed linear combination of closed coordinate-cut boxes. A triangle with at least two soft slots has all coordinates at most \(2q\le n\), so the original carrier cap is inactive. Parity contributes a character in the \(j_i\), times a factor depending only on \(n\bmod2\).

The terms are therefore signed lattice sums over \(q\)-dilates of fixed polytopes: intersect \([0,2]^3\) with the triangle inequalities, optional caps \(j_i\le1\) in the unit polytope, and equality of permuted slots. With no equality, a vertex from one triangle plane and two coordinate boundaries is integral; two independent triangle planes force one coordinate to vanish and the others equal, also giving integral vertices after an additional boundary. Three independent triangle planes lead to the origin. If two slots are identified, the only remaining nonautomatic triangle inequality is \(b\le2a\) in an integral box, so vertex denominators divide 2; with three identified every vertex is integral. Use the standard [rational-cone lattice generator](https://matthbeck.github.io/ccd.html) on the homogenized cones over a vertex triangulation, with inclusion–exclusion on shared faces. Each simplicial or shared face term uses at most four rays of heights 1 or 2. Weighted lattice counts merely attach the sign character to each ray, replacing a factor by \(1\pm t^d\) with \(d\mid2\). After summing over the fundamental parallelepiped and converting each factor to \(1-t^4\), the numerator degree is at most 16 (the initial maximum exponent is at most the sum of ray heights). The coefficient in \(q\) is therefore polynomial on each residue modulo 4 once \(q\ge16\). Step 480 increments \(q\) by 60 and preserves \(n\)-parity. This establishes a quadratic-or-lower polynomial for each nonidentity matching trace on each of the 480 progressions, using the separate nonidentity \(O(n^2)\) bound.

## Verified arithmetic and manuscript scope

Take starting points \(128,\ldots,607\) with \(q\ge16\), and use three samples per progression. For any quadratic \(a n^2+b n+c\) the second forward difference at step 480 is exactly \(2a\,480^2\). The [fixture](verify-quarter-virtual-symmetry-second-order.mjs) evaluates cut coefficients by sliding weights and computes the matching traces using either the exact alternating interval sum (fixed pair slots), or exact sums after identifying permuted spin slots. It compares against the earlier unoptimized triple enumeration at sizes 4–56 (583 class checks) and checks all 14,400 componentwise leading coefficients. Integral arithmetic stays in exact JavaScript integer range on these pages; the ambient identity uses its closed dimension. Separate internal referee checked the scope, polynomial argument and selected coefficients.

The signed cone machinery and the ambient Segre geometry are prior art. The computed bias is a comparison for this specific cut system and matching correction, not a claim of theorem priority or external review. It shows precisely what the \(O(n^2)\) in the earlier lower certificate was hiding; it does not explain extra rank defects. Manuscript readiness remains B, the frozen paper is unchanged, and this does not alter any physical-spectral conclusion.
