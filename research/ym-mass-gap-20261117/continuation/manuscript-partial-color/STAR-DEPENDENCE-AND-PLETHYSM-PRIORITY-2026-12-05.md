# Pairwise disjoint star cuts can have exact many-cut dependencies

December 5, 2026 UTC. Additive Track B. Base 4806528f514df1c60a9dd76e3db10deff49a5af4. This complements the [sufficient star surjectivity regime](EXACT-OVERLAPPING-STAR-PAIR-RANK-2026-12-04.md) and [classical intersection comparison](SHARED-LEG-RANK-CLASSICAL-FAT-POINT-COMPARISON-2026-12-03.md) with two exact examples beyond the simple pair-surjectivity condition. It does not change the frozen manuscript or close the equal-quarter asymptotics.

## What is classical, and what it answers

The individual shared-leg fat-point dimensions use [Brambilla–Dumitrescu–Postinghel, Lemma 2.2 and Corollary 4.8](https://arxiv.org/pdf/1210.5175), already attributed on the branch. Likewise the inverse-system language uses [Emsalem–Iarrobino, Theorems I and IIA](https://staff.math.su.se/shapiro/ProblemSolving/IarrobinoI.pdf) and the invariants use the classical bracket ring. These results quantify vanishing conditions and their intersections. They alone do not allow the dimensions of several pairwise disjoint low-range subspaces to be added. The multiplicities in the proof below are ordinary symmetric-power torus weight differences, in the classical Cayley–Sylvester framework; compare [Paget–Wildon, §1](https://arxiv.org/abs/1907.07616). None of those ingredients is asserted new here.

## Many relations with all pairwise intersections zero

Put equal highest weight \(n\) on six carriers, let \(D_n=((n+1)^3+(n+1))/2\), and select all five pairs using carrier 6. With inclusive \(K<n\), \(s=\lfloor K/2\rfloor\), the range of any cut is divisible by \([i6]^{n-s}\). Two different bracket factors are coprime irreducibles and \(2(n-s)>n\), so any pairwise intersection is zero. Each separate rank is
\[
R=(n+1)(s+1)^2-\tfrac12s(s+1)(s+2).
\]
This follows by adding the exact multiplicities \((n+1)(2j+1)-3j(j+1)/2\) for \(j=0,\ldots,s\). The dimension of the kernel of the addition map from the external sum of the five ranges to the common invariant space is nevertheless at least \((5R-D_n)_+\). For \(K/n\to\alpha\in[0,1)\), the lower coefficient after dividing by \(n^3\) is the positive part of \(5\alpha^2/4-5\alpha^3/16-1/2\). The root of \(20\alpha^2-5\alpha^3=8\) in \((0,1)\) is about \(0.69587594\). Above it, the forced relation count grows as a positive multiple of \(n^3\) even though no two ranges intersect. This is a sufficient obstruction, **not** a theorem on the exact onset, and gives no relation conclusion at \(\alpha=1/4\).

## Exact equal-label certificate and a mixed-parity witness

For \(n=4,K=3\), all five ranks are 17 and the ambient dimension is 65. A reproducible integer bracket matrix minor is nonzero modulo 1009 in rank 64, implying rank at least 64 over \(\mathbb C\) (no characteristic-zero upper is inferred from residues).

For the matching upper, restrict the domain to the \(S_5\)-invariant subspace of the five leaf carriers: \(\operatorname{Inv}(\operatorname{Sym}^5 V_4\otimes V_4)\). The weight multiplicity of weight \(4a-2d\) in \(\operatorname{Sym}^a V_4\) counts partitions of \(d\) in an \(a\times4\) rectangle (weakly increasing lists of \(a\) integers from zero to four). A highest-weight multiplicity is the difference of counts for that weight and the next higher weight. Here the leaf-invariant dimension is \(11-9=2\), using degrees 8 and 7 with \(a=5\). A specified pair projection commutes with permutations of the other four leaves. Its possible images of leaf-invariant vectors are contained in
\[
\operatorname{Inv}\big((V_0\oplus V_2)\otimes\operatorname{Sym}^4 V_4\big).
\]
Only \(V_0,V_2\) are allowed by \(K=3\); their multiplicities in the symmetric fourth power are \(8-7=1\) and \(7-7=0\), using degrees 8,7,6. Thus some nonzero leaf-symmetric vector lies in the kernel of that cut, hence in the kernels of all its conjugates under \(S_5\). Rank is **exactly 64**, the common kernel has dimension **one**, and the addition-map relation space has dimension \(85-64=21\). Counting only pairwise intersections fails both to detect relations and to identify the actual common-kernel line. For the same carriers with \(K=1\) (the finite quarter example), the fixture instead certifies rank 25, reaching the sum of the five ranks 5; this single small case is not an asymptotic statement.

The unequal tuple \((3,5,0,1,4,3)\) with only leaves \(1,2,5\) active at cutoffs \(0,4,4\) gives bracket powers \(3,2,2\) whose pairwise sums exceed central degree 3. The three separate ranks are \(1,4,3\) by Clebsch–Gordan. The ambient rank is seven (for instance couple the \(3,5\) and \(1,4\) pairs before matching the remaining \(4,3\)). For pair totals \(2,4,6,8\) of the first pair, the two choices \(3,5\) of the second give respectively \(2,2,2,1\) admissible matches to the total labels of the last pair. A modular rank-seven minor thus proves exact rank seven and exactly one relation, despite zero pairwise intersections. This check treats \(K=4\) for the final pair with odd accessible weights as inclusive, allowing 1 and 3, not 4.

## Contribution status

The obstruction by dimension alone and the classical multiplicity formulas need no novelty claim. The exact range-closure certificates are independently checked finite benchmarks for competing rank formulas; they do **not** establish the originality of the equal-quarter theorem or the transfer statement. The growing full-family rank remains unresolved. Readiness stays **B: mathematically promising but originality unresolved**.

The [fixture](verify-star-dependence-and-plethysm.mjs) reuses the branch's integer bracket expansion and modular elimination, verifies the two partition counts, 22,650 closed-form rank sums, and the finite examples via exact minors. The separate internal referee checked the analytic bounds, parity, group symmetry and the lifting from modular lower bound to exact characteristic-zero rank.
