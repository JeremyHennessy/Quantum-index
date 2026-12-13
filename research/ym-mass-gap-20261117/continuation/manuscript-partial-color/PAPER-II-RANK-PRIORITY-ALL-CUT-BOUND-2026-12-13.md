# Paper II: an all-cut ceiling and two exact limits of the standard power-ideal comparison

December 13, 2026 UTC · research-only mathematical and attribution companion · exact base 39af3e1bb51843dcbd24cf1a00e30a632847aac5. Frozen manuscript preserved; no certified priority or external referee claim.

**Results.** The actual common kernel of all 25 distinct nontrivial proper-subset tests has equal-label limsup at most **\(1117/1536\)** (about 72.72%) at the quarter cutoff; its exact fraction remains unknown. The exact selected eleven-cut quotient cannot be replaced by the ordinary edge-ideal power: the latter kills the entire invariant grade in question. Moreover the integral bracket model contains a genuine three-family rank reduction from \(3D_q\) in characteristic zero to \(2D_q\) at any prime-power exponent \(m=p^e\) in characteristic \(p\). This is an original-degree falsification of treating characteristic-independent graph data as a uniform rank calculation, not a claim of novelty for Frobenius or classical minors.

## 1. Consequence for all 25 actual physical cut subspaces

Let \(n\) be the common highest weight and \(K\) the last included integer highest weight, \(q=\lfloor K/2\rfloor\), \(m=n-q\). Denote the physical six-leg invariant space by \(H_n\), its dimension by \(D_n=((n+1)^3+(n+1))/2\), and the common kernel of all distinct proper-subset projections by \(W_{n,K}\). Relevant tests are fifteen pairs and ten complementary triple splits; singletons are zero at \(K<n\). Let \(G\) be the eleven-pair graph with corners \(X,Y\) joined to every leaf \(a,b,c,d\), center edge \(XY\), and adjacent leaf chords \(ab,ac\). The [original-grade adjacent theorem](PAPER-II-ADJACENT-QUARTER-EXTREMES-2026-12-13.md) states that the sum of these eleven ranges has rank between \(F-h(q+1)^2\) and \(F\), with
\[
 F=11R_2-22J_2+4D_q,\qquad h=(8q+5-n)_+,\qquad n\ge7q+6 .
\]
Because each range in this graph is a literal one of the fifteen pair ranges, the full common kernel is contained in the common kernel of these eleven. Thus the new upper, without adding any overlapping rank certificate, is
\[
 \dim W_{n,K}\le D_n-F+h(q+1)^2 .
\]
No nested source, projector commutativity, equality of the full rank or combination with the older mixed hard-cube certificate is used.

If \(K/n\to\alpha\in(0,2/7)\), use \(q/n\to\alpha/2\) to get
\[
 \limsup \frac{\dim W_{n,K}}{D_n}
 \le 1-\frac{11}{2}\alpha^2+\frac{109}{24}\alpha^3+
       \frac12\,\alpha^2(4\alpha-1)_+ . \tag{1}
\]
Indeed \(F\) has the cubic leading form \(11nq^2-(109/6)q^3\), and the finite rank debit is at most \(h(q+1)^2\). At \(\alpha=2/7\), if needed take \(q'=\min(q,\lfloor(n-6)/7\rfloor)\) and \(K'=2q'\le K\), apply the proved finite inequality there, and use nesting of the cut ranges. This loses only \(o(n)\) in the cutoff and yields the same bound at the endpoint \(682/1029\). At \(\alpha=1/4\), the error is \(o(n^3)\) even for sequences approaching the ratio from above, and (1) is \(1117/1536\). This is 24/1536 below the previous primary [twenty-cut candidate ceiling](TWO-ALL-SPLIT-HARD-CUBE-FILLING-2026-12-10.md), or 1.5625 percentage points. The previous [separately reconstructed sixteen-cut ceiling](THREE-CROSS-EXACT-HARD-RANK-INTERNAL-REVIEW-2026-12-10.md) and the old \(127/216\) one-third candidate have different proof scopes and remain preserved.

The separately reviewed [all-matching relation lower bound](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) gives \(229/384\) as a quarter-cutoff liminf, so the present equal-label enclosure is
\[
 \frac{229}{384}\ \le \liminf\frac{\dim W_{n,K}}{D_n}
 \ \le \limsup\frac{\dim W_{n,K}}{D_n}\ \le \frac{1117}{1536}.
\]
The lower statement has its own unequal-label variant; the present upper is not extended to unequal labels. These are dimension bounds on tested intertwiner spaces, not energy weights.

## 2. Ordinary and edge-by-edge powers give decisively different quotients

Write \(S=k[z_{i0},z_{i1}]_{i=1}^6\) with the six natural degrees, \(f_{ij}=[ij]\), \(J_G=(f_{ij}:ij\in G)\), and \(J_{G,m}^{\rm gen}=(f_{ij}^{m}:ij\in G)\). In characteristic zero, the grade-\((n,\ldots,n)\) invariant part of \(J_{G,m}^{\rm gen}\) is exactly the sum of the actual cut ranges: factor each invariant minor power, then average coefficients in a fixed degree to retain invariant factors. Thus the invariant quotient grade has dimension \(D_n-\operatorname{rank}G\). It is not the invariant part of an ordinary edge ideal with a different chosen exponent.

Every bracket monomial in the original invariant grade has precisely \(n\) incidences at \(X\), and \(X\) is joined in \(G\) to all five other vertices. Each such monomial has at least \(n\) factors that belong to \(J_G\). Consequently for every \(1\le m\le n\),
\[
 H_n\subset (J_G^n)_{(n,\ldots,n)}\subset (J_G^m)_{(n,\ldots,n)} .
\]
The image of \(H_n\) in \(S/J_G^m\) is identically zero, whereas in \(S/J_{G,m}^{\rm gen}\) it has a strictly positive limiting fraction at the original quarter cutoff. This observation holds for any graph with a universal vertex of carrier degree at least \(m\), and for the bracket span over any field. Likewise any symbolic power containing \(J_G^m\) cannot supply the desired nonzero invariant quotient. No hypothesis that ordinary and symbolic powers are equal for this particular \(G\) is needed. This obstruction is about the same unlocalized invariant grade, not the more routine difference between ideals in unrestricted polynomial degrees.

## 3. An integral characteristic test inside the same graph

On the actual four-vertex clique \(X,Y,a,b\), put \(A=[XY][ab]\), \(B=[Xa][Yb]\), \(C=[Xb][Ya]\), so \(B=A+C\). Let \(E=[cd]\). In any field use \(H_q^{\rm br}\) for the bracket polynomial span in all six degrees \(q\). It has dimension \(D_q\): noncrossing monomials straighten integrally and each has a distinct leading monomial with coefficient \(\pm1\) (the ordered numbers of opens and closes uniquely determine last-open-first-closed matching). This is the ordinary [Kempe basis, HMSV §2, Thm. 2.2](https://arxiv.org/pdf/0909.3230#page=6). Define the three **actual original-grade polynomial subspaces**
\[
 E^m A^m H_q^{\rm br},\quad E^m B^m H_q^{\rm br},\quad E^m C^m H_q^{\rm br}.
\]
Each is inside the two corresponding selected edge ranges in \(G\). The \(cd\) bracket is only a common spectator factor, not claimed to be another tested edge.

In characteristic zero, for \(m\ge2q+2\) their combined rank is \(3D_q\). To see this, cancel the spectator, fix the other five spinors generically and vary \(b\). The forms \(A,C\) in \(b\) are independent; \(B\) is their sum. For a relation \(A^m P+(A+C)^m Q+C^m R=0\), take binary monomial rows whose \(C\)-exponents run consecutively from \(q+1\) to \(2q+1\). Neither outside term contributes, because its possible exponents are respectively \(0,\ldots,q\) and \(m,\ldots,n\). The middle term has full-column minor
\(\big(\binom m{q+1+i-j}\big)_{0\le i,j\le q}\).
The [Gessel–Viennot path determinant, §§1–2](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2) is strictly positive by the consecutive paths of equal step pattern shifted by \(q+1\). Thus \(Q=0\) over the coefficient field and hence in the original ring. The two remaining terms have disjoint binary supports since \(m>q\), and also vanish.

If \(m=p^e\) in characteristic \(p\), exact Frobenius gives \(B^m=A^m+C^m\), so the middle subspace is contained in the sum of the other two. Those two remain direct by the same disjoint supports (or coprimeness and the original degree \(m+q<2m\)). The rank is exactly \(2D_q\). This is a geometric degeneration inside the **same integral multigrade**, of size \(D_q\), and occurs in a growing characteristic-\(p\) family on a quarter ray by taking \(q=\lfloor(m-5)/7\rfloor\), \(n=m+q\), \(e\to\infty\). Its debit has fraction \(1/512\) relative to \(D_n\) there **for this three-family test**. It is not licensed to subtract this amount from the whole eleven-cut rank in every characteristic or to interpret the modular bracket spaces as unitary SU(2) projectors.

In characteristic \(p\), \(J_{G,p^e}^{\rm gen}=J_G^{[p^e]}\) is the Frobenius power. Even computing the entire ambient six-graded quotient this way does not give a characteristic-zero invariant rank: over a perfect field, monomial residues smaller than \(p^e\) give the ambient multigraded series \(\prod_i(1+t_i+\cdots+t_i^{p^e-1})^2 H_{S/J_G}(\mathbf t^{p^e})\). This follows by expanding each coordinate exponent modulo \(p^e\); the decomposition is of polynomial modules, not the semisimple physical invariant splitting. The explicit three-family drop above makes the difference testable. A positive-characteristic minor still gives a valid characteristic-zero **lower** rank certificate. A rank that drops at such a prime is not a characteristic-zero upper certificate.

## 4. Whole eleven-cut finite falsification, distinct from the growing subfamily theorem

An independent coefficient calculation compares the **whole** original eleven-edge span in the same finite grade over the prime \(p\) with \(m=p^e\), and the independent prime 65,521. The latter matches the characteristic-zero upper in every displayed case. For clarity, the upper here does not need the strongest central theorem: the previously proved matching relation modules remain independent in the direct sum of all fifteen edge slots for \(n\ge6q+2\), hence also when restricted to this graph. Each selected perfect matching module contributes the ordinary pair-intersection rank \(J_2\), with one \(D_q\) deduction if all three selected edges are present. This graph has 22 disjoint edge pairs and four complete matchings. The associated union upper is \(11R_2-22J_2+4D_q\) for these grades, including \(n=8,q=1\). Achieving it in a large-prime minor determines the characteristic-zero rank exactly even when the central local test has no general theorem at that particular small degree.

| \(n,q\) | \(m,p\) | Exact characteristic-\(p\) bracket rank | Characteristic-zero rank |
|---|---:|---:|---:|
| \(8,1\) | 7, 7 | 232 | 251 |
| \(10,1\) | 9, 3 | 320 | 339 |
| \(12,1\) | 11, 11 | 408 | 427 |
| \(14,1\) | 13, 13 | 496 | 515 |
| \(18,2\) | 16, 2 | 1,320 | 1,391 |
| \(19,2\) | 17, 17 | 1,419 | 1,490 |
| \(21,2\) | 19, 19 | 1,617 | 1,688 |

These are actual finite strikes against characteristic-independent graph-only rank; they are **not** a proof that the whole eleven-cut rank always drops by 19 or 71. Verification expands the standard-bracket columns as sparse polynomial coefficients after fixing one generic projective triple and leaving the other three spinors symbolic. Since the polynomials are multihomogeneous and invariant, vanishing on that chart implies actual vanishing on the open set of distinct projective triples over the algebraic closure, just as in the original proof. No adequacy claim from sampling points of a small finite field is needed. The independently generated columns cover all selected literal ranges. The growing three-family debit in §3 has its own proof and is not obtained by extrapolating this table.

## 5. Theorem-level comparison and manuscript decision

| Prior result checked | Established input | What it does not give here |
|---|---|---|
| [Kumar–Sarkar, Thm. 4.13, pp. 11–12](https://arxiv.org/pdf/1807.07273#page=11) | Computes the ordinary singly graded \(S/J_G\) Hilbert series of graph joins. The exact eleven-edge \(G\) is such a join: \(K_2*(K_{1,2}\sqcup K_1)\). | This is the unpowered edge ideal, not the invariant degree of the separate moving generator powers. The shared universal corner kills the invariant grade for ordinary powers, a direct obstruction to substituting that quotient. |
| [Ene–Herzog, Thm. 3.3 and Cor. 3.4, pp. 5–6](https://arxiv.org/pdf/2009.03156#page=5) | Relates ordinary and symbolic powers under normal torsion-freeness of the lex initial ideal, including closed graphs. | Does not identify the generator powers with either power. Even under a hypothetical applicable equality, both quotients would kill the original grade. Do not assert their graph condition for the actual clique/chord graph. |
| [Ardila–Postnikov, Props. 4.12–4.15, Thm. 4.17, pp. 15–16](https://arxiv.org/pdf/0809.2143#page=15) | Matroid/Tutte control for the designated arrangements and powers of *linear* forms, including the stated reduced generators. The one-direction slice in §3 does reduce to classical binary powers. | The original bracket is bilinear with six coupled degrees. Coefficient localization or one binary slice does not establish recovery in the full multigrade, notably at the shared zero spinor. The powered-component and generic-triple argument is additional. |
| [HMSV, Thm. 2.2 and §2](https://arxiv.org/pdf/0909.3230#page=6); [Bernal Guillén–Maclagan Thm. 1.1 and §2](https://arxiv.org/pdf/1712.08193#page=2) | Integral bracket straightening and explicit Cox presentation (40 generators and 225 relations). The existing exact reduction to their graded algebra is retained. | These provide the defining algebra and hence a route to compute specified ranks, not the moving-grade rank evaluation or associated asymptotic theorem. The Frobenius relation is a direct consequence of classical Plücker in small characteristic; its application here is a scope check, not a claim of originality for the identity. |
| [Alagic–Russell, Thm. 1](https://arxiv.org/pdf/math/0608702#page=2); [Draper–Gupta, Eqs. (38)–(54)](https://arxiv.org/html/2610.23681v1#S3) | For Paper I, compact-group compression/uncertainty and exact irrep/site Wilson seam measurement are established. The compact periodic release proof inherits the ordinary positive transfer, reflection and Schatten tools. | Their seam probabilities are not the repeated low proper-subset deletion bound or the bounded original-path signed comparison with the simultaneous compact twisted action. These statements have separate normalization and geometric hypotheses; neither is claimed to prove the mass gap. The [Paper I consolidated proof](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md) remains the correct separate review object. |

The directly implied counting ingredients, ordinary ideal annihilation, and small-characteristic Plücker/binary calculation are not independently novel techniques. The specific original eleven-cut rank and finite-degree debit remain a nontrivial extension against the named sources; the all-cut bound is a transparent corollary. Originality relative to all prior literature, complete independent mathematical refereeing, and an exact all-cut quarter rank remain unresolved. No frozen manuscript edits, external contact, submission, publication or priority statement.

**Reproducibility.** The companion uses exact sparse coefficient rows on one generic projective triple, not repeated evaluation at a few points. Separate analytic containment, Frobenius and binary determinant proofs do not rely on those finite results. [Executable verification](verify-paper-ii-rank-priority-bound-2026-12-13.mjs).
