# Separate internal review of the opposite-cross hard rank

2026-12-10 UTC · Track B · ref `4191334ec2c3d12feb52bff17d4b107f510d2482`, [exact theorem under review](OPPOSITE-CROSS-FULL-HARD-RANK-2026-12-10.md). **PASS for the stated characteristic-zero equal-label hard projection and simultaneous fourteen-cut lower certificate.** This is a separate analytical reconstruction and direct coupling-basis test, not human external peer review. No change to the frozen manuscript, its readiness B, the mass gap, or scientific-priority status.

## 1. Reconstruct the physical projection, including the nonrectangular triangle

Let six carriers have equal highest weight n. Use the inclusive cutoffs and notation q,k,U,R,m,J,d of the tested paper: n≥29, K≥0, either K≤floor(9n/29) or n−3K≥4, q=floor(K/2), k=K−((K−n) mod 2), U=(n+k)/2, R=n−U−1, m=n−q, q+1≤J≤n−q−1 and d=n+q−J. Here all spins on matched pairs are integers; the empty triple cutoff k=−1 is a literal zero contribution. Both stated finite regimes give R≥q, U≥q, n−q>U and 2q+1≤d≤n−1.

In spectator spin J on 45, the multiplicity of four carriers coupled to spin J identifies with the singlet sector by the unique invariant pairing against this V_{2J}. In the affine chart v=t_0−t_1, w=t_2−t_3, D=t_3−t_1, a matched row with pair spins i,j is divisible by v^{n−i}w^{n−j} and has a nonzero corresponding lowest bidegree term. For the nonzero lead, after removing both bracket powers set each pair diagonal. The maximal coupling embeddings V_{2i}→V_i⊗V_i and V_{2j}→V_j⊗V_j are inverted, up to a nonzero scalar, by evaluating their homogeneous variables on the pair diagonal. Their Cartan maps are nonzero on the highest monomials, hence are isomorphisms on these irreducible images. The fused vector then becomes the nonzero highest polynomial with bracket power i+j−J between the two remaining effective spinors. Its coefficient in D is nonzero. No positivity assumption on recoupling entries is needed.

Setting x=v/D and y=w/D, all actual matched representation rows outside r=n−i≤R, s=n−j≤q vanish in the jet quotient by (x^{R+1},y^{q+1}); those inside have distinct exact componentwise leading monomials. An induction over an increasing order of the total bidegree shows independence: any remaining nonzero coefficient of minimum r+s cannot be canceled by a term of higher total degree, or by a distinct term of the same degree. Thus the kernel on actual highest vectors is exactly the rejected matched subspace, and the chart is equivalent to hard orthogonal projection for the rank computation. It need not be onto the *formal* jet rectangle. In these parameters the only deleted physical rows obey r−s>J: s−r≤q<J and i+j≥2n−R−q≥n+1>J. The resulting genuine hard capacity is
\[
 (R+1)(q+1)-\sum_{s=0}^q(R-J-s)_+ .
\]
Using full rectangular capacity instead would be a real error at small J.

## 2. Independent rank proof using vanishing at X=1

For soft 02, factor the bracket [02]^m. On the residual degree-d polynomial the separate caps q at sites 0 and 2 bound the powers of v and w independently in the v,w,D coordinates (only one of these three coordinates varies with either low site). Conversely all v^a w^bD^{d-a-b} with a,b≤q satisfy the other site caps because their degrees there are at most d−a and d−b. For soft 13, the same argument uses the coordinate D'=t_2−t_0=D+w−v, independent of the two low sites 1 and 3. This proves both directions of the two residual spanning descriptions; these are actual highest vectors, not free-jet assumptions.

The simultaneous change \((x,y)=(X/(1-Y), Y/(1-Y))\) with unit multiplier \((1-Y)^d\) is invertible in the truncated jet ideal. It sends \(1+y-x\) to \((1-X)/(1-Y)\) and preserves each independent monomial column's leading Y degree with unit diagonal. The 13 block in Y grade b is \((1-X)^{d-b-q}P_q\) using the \(q+1\) Bernstein polynomials \(X^a(1-X)^{q-a}\); the 02 block is \((1-X)^mP_q\). After a grade-dependent common unit division, their joint range is
\[
 P_q+(1-X)^hP_q \ \pmod{X^{R+1}},\qquad h=J-q+b\ge1 .
\]
This last finite problem has an independent elementary solution that does not use the determinant in the tested paper. The second summand maps injectively into the jet ring, since 1−X is a unit and q≤R. In the untruncated polynomial ring, a member \(f=(1-X)^h g\), \(\deg g\le q\), projects into the first P_q precisely when it is supported in the exponent set
\[
 {\cal E}=\{0,\ldots,q\}\cup\{R+1,\ldots,q+h\}.
\]
The second interval is empty if its lower bound exceeds its upper bound. The condition of divisibility by \((1-X)^h\) imposes the first h vanishing derivatives at X=1. In the monomials with exponents in \(\mathcal E\) its matrix is \((e)_{\underline j}\), \(e\in\mathcal E,0\le j<h\). Use the first \(\min(h,|\mathcal E|)\) rows and the same number of any distinct exponent columns. Since the falling factorials are monic in successive degrees, the square evaluated matrix has ordinary nonzero Vandermonde determinant. Thus the derivative rank is exactly \(\min(h,|\mathcal E|)\) over characteristic zero, including h=1 and exact boundary cases. Therefore the joint increment in that grade is
\[
 (q+1)-\big(|\mathcal E|-h\big)_+ = \min(q+1,R-q,h).
\]
It follows that
\[
 \mathrm{rank}_{\rm hard}(P_{02}^{\rm soft}+P_{13}^{\rm soft})
   =(q+1)^2+\sum_{b=0}^{q}\min(q+1,R-q,J-q+b).
\]
The notation here is the rank of the projected span, not equality of projectors. The triangle capacity above minus this formula is strictly positive exactly if \(R>2q+1\) **and** \(J>q+1\): write the capacity as \((q+1)^2+\sum_b\min(R-q,J-q+b)\). No inference from a finite-field minor is used for either the exact lower or upper bound.

## 3. Recheck actual simultaneous isolation and both endpoints

For the two ordinary spectator families (45 and 23), leave the 01 side with weaker threshold \(U+1\) and the other side with threshold \(n-q\). The third family (spectator 01, one crossing) has both original-width thresholds \(n-q\), so its projection kills the other two families entirely before any enlarged projection is applied. In each subsequent ordinary projection the uneliminated ordinary spectator has spin \(<n-q\) in the untouched hard slot. Thus there is no cyclic reuse of witnesses. The nine-cut base vanishes in every test: all three matched spins tested are \(>q\), and two are \(>U\), so in any one-split triple at least one intact spin exceeds the maximal allowance U (the two intact spins must each be ≤U). The first step uses the reviewed single-cross injection. Orthogonality of distinct J within the same spectator is genuine; no orthogonality across different spectator families is assumed. The increment is a lower bound in the simultaneous fourteen-cut span and hence an upper bound for *all*-cut survivors, not an exact fourteen-cut rank.

Put L=n−2q−1, C=min(q+1,R−q), and j=J−q. Since L≥C and q+1≥C, the missing part below C is
\[
 \sum_{j=1}^{L}\sum_{b=0}^{q}(C-j-b)_+
  =\sum_{\ell=1}^{C-1}\ell(C-\ell)=\binom{C+1}{3}.
\]
The extra rank is therefore \(2[C L(q+1)-\binom{C+1}{3}]\). In the scope \(K/n\to\alpha\in(0,1/3]\), at \(\alpha=1/3\) the two limits inside the minimum agree; the finite margin is still required to use the theorem. Dividing by the exact cubic dimension gives the stated increment \(\alpha^2(1-\alpha)-\alpha^3/12\). The new survivor ceilings are therefore \(393/512\) at one quarter and \(43/72\) at one third under the recorded scope. In the finite reference \(n=29,K=9\), a direct matched-spin enumeration gives 13,515 singlets, 1,880 in the matched soft union, 3,200 after the six reviewed one-split increments, and the new additive piece 960. With the earlier crossing certificate 1,605 the total detected rank is 5,765; the survivors number **at most** 7,750.

## 4. Direct coupling check and priority scope

The [separate script](verify-opposite-cross-direct-overlaps.mjs) constructs actual tensor monomials for the pair carrier embeds by binomial polarization and a pair-singlet bracket. It fuses the two pair carriers by their exact highest bracket to produce full four-site highest vectors. It does not evaluate a jet, use the coordinate change, or read the first fixture. Its rectangular matrices are the genuine change-of-coupling overlaps between the matched hard rows and the 02 or 13 soft columns, with norm weights \( \prod_{a=0}^3 \binom{n}{u_a}^{-1}\) on a basis monomial \(\prod_a x_a^{n-u_a}y_a^{u_a}\). Orthogonality of the adjacent hard vectors and nonzero hard norms are checked before comparing both ranks in each field. Rank does not require computing square roots of normalization factors. The 12 actual carrier/cutoff/spectator cases in two prime fields gave 24 matrices, 71,872 overlap entries and 1,166 adjacent orthogonality checks. In the strict-deficit case (29,4,12) the true hard capacity is 39 and the joint rank is 18; at the same n and K but J=3 both are 15. Separate integer checks covered 9,369 valid cutoff pairs and 1,273,192 spectator grades, including both finite parameter branches. These are finite modular corroboration; the proof in §§1–3 is characteristic zero and does not rely on a conclusion from modular misses.

The strongest precise comparator newly checked here is [Fuchs, Jarvis, Rudolph & Schmidt, §4.1, reduction (4.9) and pp. 25–26](https://arxiv.org/pdf/1803.11077#page=26): the full unitary four-spin change of intermediate coupling and its 9j coefficients in an SU(2) lattice-gauge setting. This is exactly the type of **matrix entries** used by the direct verification (with standard row/column normalizations); it does not state the rank of a moving, oriented hard projection applied simultaneously to the two low-cut row families or the resulting fourteen-cut certificate. Full-matrix unitarity does not imply those ranks: the positive deficit in §2 is an immediate example of the missing restriction. [Howard–Millson–Snowden–Vakil, §1.2 and Thm. 1.2](https://arxiv.org/pdf/0909.3230#page=2) supplies established bracket and ambient ring relations, not a theorem for these particular growing projected-plus-soft dimensions. [Gessel–Viennot, Proposition 9 and its dual consequence](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=8) covers the binomial minors in the original proof; the separate vanishing argument here is ordinary characteristic-zero interpolation, not an original general determinant result. This targeted comparison supports treating the scoped calculation as a nontrivial extension with **scientific priority unresolved**. It does not certify originality of the frozen manuscript or of every related projection rank.

**Adjudication:** the exact finite two-cut projection and its stated simultaneous survivor ceiling are internally supported. General unequal labels, all-cut exact rank, physical energy of surviving states, originality beyond the checked sources, and the Yang–Mills mass gap remain unresolved. Next mathematical test for this candidate: determine whether one of the other actual cross-pair ranges contributes to the explicitly identified hard deficit, without using those directions again in a second spectator family.
