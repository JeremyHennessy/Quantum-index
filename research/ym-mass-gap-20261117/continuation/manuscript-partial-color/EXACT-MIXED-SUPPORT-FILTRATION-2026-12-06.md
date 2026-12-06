# Exact support filtration of the mixed pair–triple intersection at (n,K)=(8,2)

Research-only finite certificate. Parent checkpoint: a58338c2ec36a6f4c849b782dda02a980d54b4c7. The frozen manuscript and its originality assessment are unchanged.

Let P be the sum of the 15 soft pair ranges and W the sum of the 10 distinct soft complementary triple ranges. Put M=P∩W. For an edge set E of the complete graph on six carriers let U_E be the sum of its pair ranges, and let M_k be the sum of U_E∩W over all |E|≤k. These are spans of localizable relations; membership in M_k does not mean an individual vector is supported on one graph of size k.

**Result:** dim M_3=40, dim M_4=dim M_5=45, dim M_6=dim M_7=dim M_8=55, and M_9=M, dim M=60. The ten dimensions at size six are [3,1,1,1] and the last five at size nine are [2,2,2].

## Exact census

Set L=M_4, of dimension 45 by the [prior exact four-edge certificate](FOUR-EDGE-MIXED-SUPPORT-2026-12-06.md). For U=U_E, since L⊂W, the image of U∩W modulo L has dimension

    (dim W - dim L) + dim(U+L) - dim(U+W).

In particular this calculation is not a sum of pairwise intersection estimates. The attached exact fixture visits all unlabeled edge orbits and verifies coverage of every labeled edge subset, with these totals:

| Edges | Graph types | Labeled supports | Graph types with nonzero image modulo L |
|---:|---:|---:|---:|
| 5 | 15 | 3003 | 0 |
| 6 | 21 | 5005 | 1 |
| 7 | 24 | 6435 | 2 |
| 8 | 24 | 6435 | 4 |

Each nonzero graph in that census contains a K4 and has one-dimensional image. If it contains a K4, monotonicity forces its image to equal the image of that K4. For the K4 witness the ranks (dim(U+L), dim(U+W)) are (210,264). A nine-edge K3,3 witness has ranks (255,309), also giving one dimension modulo L.

## Identify the two orbits

The prior exact calculation gives M/L = [3,1,1,1] ⊕ [2,2,2], each once. Both tested lines are stable under permutations of their graph. Tagged elimination constructs a witness in U∩W outside L and verifies that modulo L, all three adjacent transpositions within the K4 act as minus one. The sign restriction to S4 is supported only in [3,1,1,1], by the ordinary branching rule: [2,2,2] has fewer than four rows. One nonzero line spans the ten-dimensional irreducible under S6.

For the K3,3 witness, the two adjacent transpositions in each part likewise act as minus one modulo L. By the sign⊗sign Pieri rule (adding a vertical strip of size three to a column of size three), an eligible partition has at most two columns, excluding [3,1,1,1]. Thus this line spans the five-dimensional residual [2,2,2]. The exhaustive eight-edge upper bound and this nine-edge witness establish the claimed span filtration.

## Verification and classification

The fixture uses fraction-free sparse integer elimination, not a tolerance rank estimate. It starts from the unchanged four-edge verifier and enforces the exact orbit counts, labeled counts, every line increment, both designated witness rank pairs, and seven signed action tests. Polynomials are computed on the three-variable chart obtained by fixing three ordered points to 1, 0, and infinity. The fixed multihomogeneous invariant space injects into this generic chart, and base-64 exponent encoding is collision-free at n=8 (each remaining variable has degree at most eight). General-spinor evaluations in the prerequisite code cross-check the rank of L via an independent representation. The argument also uses ordinary characteristic-zero semisimplicity and restriction.

Howard–Millson–Snowden–Vakil, [arXiv:0909.3230](https://arxiv.org/abs/0909.3230), supplies the classical invariant-ring and Segre-cubic context, not this edge-support census. The branching and [Pieri rules](https://sites.math.washington.edu/~billey/colombia/references/QuasiSchurBook.pdf) are classical. Treat the finite localization as a separately recorded consequence of exact rank plus classical symmetry, not certified priority, a growing-label theorem, or evidence about physical energies. Next Track B question: do the larger support thresholds survive in another already-certified degree, or is this exceptional low-degree overlap best excluded from the paper's main claims?

Run `node verify-exact-mixed-support-filtration.mjs` in this directory. The full integer-rank output for the added census and stabilizer tests is saved in [exact-mixed-support-filtration-ranks.json](exact-mixed-support-filtration-ranks.json). An independent execution of the prior exact character fixture confirms the residual isotypes; hook lengths give dimensions 10 and 5.
