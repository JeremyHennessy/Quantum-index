# Two coupled Plücker quartets produce an opening no single cut monomial can certify

December 7 UTC · Track B · characteristic zero. The [single fixed-residual-family closure](ALL-GRADE-LAST-JET-CERTIFICATE-2026-12-07.md) does not extend to all leading cancellations. A difference of two actual pair-soft monomials at $n=4,K=1$ produces a leading opening outside the exact direct region. Its exchanged edge support uses five vertices. At the same grade 25 of the 55 removed directions have nondirect leading openings. Nothing here disproves the stated single-family theorem or establishes an asymptotic rank.

## Explicit witness

Use $[ij]=t_i-t_j$ on the injective dehomogenized chart, ordered $t_0>\cdots>t_5$ lexicographically. Write
\[
 A=[02]^4[13][15]^3[34]^3[45],\qquad
 B=[03][05]^3[12]^4[34]^3[45].
\]
Both have degree four separately at every vertex. $A$ is pair-soft at $02$ and $B$ at $12$, with zero crossing edges; all factors at the pair are internal. Both leading openings are $(4,4,0,3,1,0)$ with leading coefficient one. Their difference has leading opening $(4,3,1,3,1,0)$ and coefficient $+4$. To see this, first keep $t_0^4$ in both. The shared factor $[34]^3[45]$ multiplies a difference of $[13][15]^3$ and $[12]^4$. The $t_1^4$ terms cancel; at $t_1^3$ the dominant remaining term is $4t_2$ from the second expression. The degree-four difference is nonzero and belongs to the actual removed span.

After canceling the common edge powers, the changed edge support uses vertices $0,1,2,3,5$. It cannot lie inside one fixed-residual quartet as in the single-family proof. More concretely the path from $A$ to $B$ uses the exchanges $[02][13]\leftrightarrow[03][12]$ and $[02][15]\leftrightarrow[05][12]$ (the latter three times). Before the path endpoints, membership in the original two pair cuts need not be preserved. This does not assert that every possible path or identity requires the same route.

## Why no single soft bracket graph gives the new opening

For the displayed opening any pair or triple has even crossing count, since the total vertex degree inside is even and an internal edge counts twice. Thus admission at $K=1$ requires zero crossings. For a pair this requires four copies of the pair edge. Only vertex 0 can supply four openings, and only 5 can meet four demands. Reserving edge $05$ is impossible: vertex 1 already needs one of the four openings from vertex 0. For a triple with zero crossings, the two complementary subgraphs each have an earliest vertex; each earliest vertex must supply all four of its strands as openings. Only vertex 0 does so. This excludes all ten triple representatives. An independent recursion enumerates all 60 actual graphs in that opening fiber and yields minimum crossing count two across all 25 cuts (minimum four among the triples). The obstruction is not a failure of just the simplified pair test.

## Counting the size of the defect, without extrapolation

The direct column count uses exact opening feasibility and a two-color dynamic program for each triple; colors mean membership in the prescribed cut. At any vertex track the count of remaining earlier openings of one color, the known total inventory of earlier openings, and the minimum cost for that inventory. Allocate the demand among the two available colors and charge one per different-color edge; introduce the vertex's own supply only after meeting demand. Counts suffice because **every** earlier supply vertex can send a bracket to the current demand. Therefore the transitions capture every actual graph, and retaining only the minimum cost for each inventory loses no future option. Pair certificates use exact reserve-and-match. The ordinal-free cut complement is counted once.

| n | Ambient | Direct pivot openings | Prior exact removed rank | Additional leading directions |
|---:|---:|---:|---:|---:|
| 4 | 65 | 30 | 55 | 25 |
| 8 | 369 | 208 | 335 | 127 |
| 12 | 1,105 | 336 | 635 | 299 |
| 16 | 2,465 | 954 | 1,835 | 881 |
| 20 | 4,641 | 1,242 | 2,375 | 1,133 |

Here every directly admitted opening is a true leading pivot of the combined polynomial space. For a finite polynomial span the number of distinct possible leading monomials is its rank, by ordinary echelon form in the specified order, so the last column is exactly the difference. The combined ranks come from the [existing finite full-cut result](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md); the fixture additionally regenerates all 85 cut columns at grade four and gets 55 exact prime-field pivots, including 25 outside the direct set. This provides a second finite-grade check, not a claim that the same modular test supplies all the rational ranks in the table.

The explicit witness falsifies a global shortcut based only on separate certified quartet families or the direct graph volume. It leaves open whether such coupled openings occupy a positive limiting volume at the growing quarter cutoff. No manuscript originality certification, rank-enclosure change, physical-energy inference or frozen manuscript edit. Next search for a grade-uniform coupled construction whose missing-direct region stays macroscopically wide rather than just a finite-grade gap.

[Exact arithmetic and fiber verifier](verify-coupled-quartets-new-opening.mjs).
