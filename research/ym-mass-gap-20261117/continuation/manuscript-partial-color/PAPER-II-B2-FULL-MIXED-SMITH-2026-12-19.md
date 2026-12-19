# Adding every triple cut destroys order 49 but preserves named order-seven classes

December 19 UTC · Track B, Paper II B.2 · equal highest weights \(n=8\), soft labels \(0,2\), coefficients \(A=\mathbb Z_{(7)}\). This is a fixed-grade additive result; it does not extend the original frozen characteristic-zero manuscript or address Wilson energies.

Let \(V\) be the 369-dimensional bracket lattice in balanced multidegree \(8^6\). In the [full pair calculation](PAPER-II-B2-FULL-PAIR-SMITH-2026-12-19.md), the sum \(I\) of all fifteen pair cut images gives \(V/I=A^{74}\oplus(A/7)^5\oplus(A/49)^{10}\). Now add the saturated image of each of the ten complementary three-versus-three cuts and call the sum \(J\). Then
\[
 V/J\simeq A^{34}\oplus(A/7)^5.
\]
**All order-49 factors are gone, but the two previously named character-separated generators each survive with exact order seven.** The complex simultaneous kernel of all these soft cuts in this one grade has dimension 34. This dimension is an orthogonal-complement statement over \(\mathbb C\), not a consequence of the torsion or a claim about a continuum of sizes.

## The exact triple-cut image is generated integrally, without a projector denominator

Take a complementary partition \(U|V'\) of the six labels with \(|U|=|V'|=3\); count once by placing label 0 in \(U\). Write \(L_U=\prod_{i<j\in U}[ij]\), and likewise for \(V'\). Rational SU(2) fusion gives multiplicity 1 for output highest weight 0 and multiplicity 3 for output highest weight 2 from each triple of weight-eight carriers. For clarity: fuse the first two carriers, which allow each even highest weight 0 through 16 once; tensor with the third weight-eight carrier. Weight 0 uses only intermediate label 8. Weight 2 uses intermediate labels \(6,8,10\), and each appears once. Pair the complementary equal channels into a singlet; consequently their total low-cut image has dimension \(1^2+3^2=10\).

For spin zero use \(L_U^4L_{V'}^4\). For spin one (highest weight 2) use the three covariants \(L_U^3[jk]^2[iw]^2\) with \(i\in U\) and \(\{j,k\}=U\setminus\{i\}\), \(w\) an auxiliary binary variable; use the analogous covariants on \(V'\). They form a rational basis: at generic \(U\), the three linear forms \([jk][iw]\), \([ik][jw]\), \([ij][kw]\) have one Plücker linear relation with coefficients \(\pm1\); two are independent. The squares of two independent forms and their sum or difference are independent since the cross coefficient is \(\pm2\), which is a unit over \(A\). Contract auxiliary degree two by the classical normalized invariant apolar contraction. Its value on the squares \([iw]^2\) and \([aw]^2\) is \([ia]^2\) (normalization is obtainable by dividing the basic second transvectant by a power of 2, a unit at 7). See [Ottaviani, discussion of apolar pairing and transvectants](https://flore.unifi.it/retrieve/e398c37a-64e6-179a-e053-3705fe0a4cff/ottaviani.pdf#page=51). Thus the nine literal mixed generators are
\[
 L_U^3 L_{V'}^3 [jk]^2 [bc]^2 [ia]^2,
 \quad i\in U,\quad a\in V',\quad
 \{j,k\}=U\setminus\{i\},\quad\{b,c\}=V'\setminus\{a\}.
\]
This uses classical recoupling and invariant contraction, not a new multiplicity theorem. For each literal set of ten columns the rank modulo seven is ten. At least one ten-row minor is therefore a unit in \(A\), and the column image is a saturated rank-ten summand of the ambient lattice, not a nonsaturated covariant approximation. Its rational image is the specified soft triple sector by fusion; hence its image over \(A\) is exactly the intersection of that rational sector with the ambient lattice. This is the intended integral counterpart of the complex orthogonal projector, with no need to reduce a Hilbert-space projector modulo seven. Singleton cuts contribute zero for this cutoff; sizes four and five are complementary repeats.

## Exact replay and order of the named classes

Expand the 495 original pair columns and 100 literal triple columns. The triple expansions have 659,290 nonzero ordinary monomial occurrences across all columns (with multiplicity). Use the same 369 ordered tableau coefficients as the [pair proof](PAPER-II-B2-FULL-PAIR-SMITH-2026-12-19.md), with the ambient unimodularity provided by monic integral straightening. Exact rational rank is 335, also witnessed modulo 101. Modulo seven the rank is 330. Local Smith elimination at precision \(7^4\), independently rerun on the reversed transpose, gives unit-stage counts \((330,5,0,0)\). Since 335 is the independently computed rational rank, there are no unobserved positive higher valuations. Thus the positive elementary divisors are precisely five copies of seven.

For each earlier literal numerator \(R_y=49W_y\) independently expand and divide by 49 coefficientwise; the full expansion again yields 29,012/26,360 nonzero positions. Adjoining the exact \(W_y\) as one more column to \(J\) gives unit-stage counts \((331,4,0,0)\) in either case, with no rational rank change. It decreases the 7-primary length from five to four, so its original class is nonzero of exact order seven. Since all pair and triple cut images are permuted by label permutations, \(J\) is stable under the two involutions distinguishing the two old characters. Their integral idempotents have denominator 4, a unit. The two surviving classes therefore remain independent (and split on their order-seven span), whereas their old bottom elements \(7W_y\) vanish. This is not an assertion that all ten formerly order-49 top generators survive.

## Which torsion remains from the pair quotient?

All five mixed order-seven factors are images of the old pair quotient's subgroup killed by seven. This is stronger than counting the two explicit generators. In a unit-stage pair elimination, the rows selected at stage \(j\), divided by \(7^j\), form a primitive echelon family in the *original* ambient coordinates. Undo each live column permutation when recording that row. This is valid in \(A\): every modular unit pivot lifts to a local unit and all lower Schur blocks agree to the remaining precision; with the exact rational rank exhausted at stage two, the normalized rows of all stages span the saturation of \(I\). Their pivot coordinates make that frame unimodular on its span. Modulo seven, the image of \((I:7)\) is spanned by the stage-zero and stage-one normalized rows: each stage-two row enters \((I:7)\) with one factor of seven and gives zero there. No row reduction modulo seven alone would recover the stage-one rows.

Adjoining the reductions of stage zero to the full mixed matrix adds no rank modulo seven. Adjoining stages zero and one adds exactly five (from 330 to 335), and adding stage two does not increase it. The independently reversed generator order gives the same three increments (0,5,5). Because the torsion in \(V/J\) is killed by seven, it injects into \((V/J)/7(V/J)\). Thus the five independent images of \((I:7)\) account for all of it. This does not preclude former order-49 top classes from landing in that same subspace; the two explicit ones do.

## Status

This result replaces the open triple-cut survival question in one finite grade. Classical invariant theory supplies the channel basis, but neither the previous all-pair Smith result nor the rectangular toric/field-length comparison determines the mixed image or its elementary divisors. No new asymptotic rank bound, full conjecture of the frozen manuscript, scientific priority, or native Wilson transfer statement follows. Independent external review has not occurred. Manuscript readiness remains B.

[Exact expansion, primitivity and Smith replay](../verify-paper-ii-b2-full-mixed-smith-2026-12-19.mjs).
