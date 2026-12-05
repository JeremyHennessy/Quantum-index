# Exact n=11 mixed rank closes the final exact-even critical jet grade

December 5, 2026 UTC · Track B · base dfa7fca9d721f7b61cad5d8c5b1a1991e51e1023.

At \(n=11\), inclusive \(K=2\), and depth \(r=2\), the prior [two-point criterion](ODD-CRITICAL-PLANE-JET-TWO-POINT-2026-12-05.md) was genuinely inconclusive. This finite certificate proves that the image U of the full 25-cut sum has rank **520**, leaving **350** of the 870 six-carrier singlet dimensions, and that \(U\cap E^2R_1=0\). Thus every positive grade at the exact even critical equality \(6r=n+\lfloor n/8\rfloor\) now has injective common plane-jet tests on U. This does not compute the rank at general grades.

## An upper bound in characteristic zero

The admitted pair labels are 0 and 2. Their equal-weight ranks are respectively 12 and 33, so \(R_2=45\). The triple parity is odd; label 1 is the only allowed one and the two triple multiplicities are 2 each, hence \(R_3=4\). A disjoint pair intersection has rank \(J_2=6\), obtained by coupling the pair labels 0,2 in the four possibilities then using the remaining two \(V_{11}\)'s. The three-pair intersection has \(J_3=5\): the triples of labels are \((0,0,0)\), permutations of \((0,2,2)\), and \((2,2,2)\). The [independent matching-relation bound](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) applies at \(q=\lfloor K/2\rfloor=1\) since \(n\ge6q+2\); it does not require even n. It gives
\[
 \operatorname{rank}_{\mathbb Q}U
 \le15R_2-45J_2+15J_3+10R_3
 =675-270+75+40=520.
\]
It is essential to use a characteristic-zero upper bound, since agreement of modular ranks at two primes would not by itself prove equality.

## A rank-increase certificate

The integral matrix uses the [complete noncrossing Clebsch–Gordan cut construction](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md). In the order that puts a cut first, enumerate all six-carrier paths from the empty stack back to empty, matching closing strands by a last-in-first-out stack. Select precisely the paths with prefix highest weight \(\le K\) at the selected cut. Their bracket products lie in the actual cut subspace because at most K fundamental strands cross, and their number equals its exact coupling multiplicity. Distinct leading monomials in the cut-first order prove independence. Relabel to the original order and discard duplicates; changes of bracket sign are immaterial to a column span. The program checks all 870 paths and 45 or 4 columns per respective cut, leaving 663 distinct integral bracket columns over all cuts.

Use the injective affine chart with carriers 5 and 6 \((1,0),(0,1)\) and the first four \((1,z_i)\). It represents a dense open set of projective six-point configurations after a common determinant-one frame transport and individual nonzero carrier scalings; separate homogeneity then extends a vanishing identity. The chart has total \(z\)-degree 22 and each exponent at most 11. Encode the first three exponents in base 32; the fourth is recovered from total degree. Intermediate expansions do not carry digits because no exponent can exceed the degree in that carrier. The section E is the product of the 15 elementary bracket factors, up to nonzero scalar, by the [common plane divisor criterion](COMMON-PLANE-JET-KERNEL-2026-12-05.md) and the collision identification; the underlying invariant geometry and generation by matching sections are classical [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230). Append E² times each of the 15 perfect-matching bracket sections. Their span has dimension 5 in characteristic zero because degree one has dimension 5, the matching sections generate it, and multiplication by nonzero E² is injective.

The [reproducible exact fixture](verify-critical-n11-mixed-cut-rank.mjs) uses two primes and gives:
\[
\begin{array}{c|cc}
p & \text{cut columns alone}&\text{with 15 appended columns}\\ \hline
1009&520&525\\
1013&520&525
\end{array}
\]
A nonzero determinant mod either prime is a nonzero integer determinant. Therefore in characteristic zero the two ranks are bounded below by 520 and 525. They are bounded above by 520 and \(520+5\) respectively. Both equalities follow; in particular the intersection is zero. The dimension 350 of the simultaneous kernel follows by taking the orthogonal complement of the span of the projector ranges in the finite singlet Hilbert space, with no need for the projectors to commute.

The earlier even-family and odd-family arguments now cover all exact-positive-even-critical-grade cases when this finite test is included. Nothing here shows that shallower tests suffice, determines large-grade ranks, changes the frozen manuscript or readiness B, or establishes originality or a physical-energy conclusion. A separate internal referee checked the cut dimensions, upper bound applicability, chart, and modular-to-characteristic-zero implication; the two computations were executed for this note but were not separately rerun by the referee.
