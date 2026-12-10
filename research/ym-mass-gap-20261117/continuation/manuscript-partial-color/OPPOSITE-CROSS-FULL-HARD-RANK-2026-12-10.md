# Exact joint hard-projection rank for opposite SU(2) cuts

December 10 UTC · Track B · equal carriers, characteristic zero, additive research companion. The earlier high-total-degree detector deliberately discarded the entire low-total subspace. The true opposite soft-pair image is much smaller than that subspace. A **single** coordinate change now puts both complete crossed ranges into independent one-variable blocks. The truncated chart is proved faithful on the actual hard matched subspace, not just a test that may miss some of it. The result gives the exact two-cut projected rank at each specified spectator grade and a stronger simultaneous fourteen-cut lower certificate. It neither determines the full rank of fourteen/all cuts nor makes a claim about the energies of the remaining singlets.

## 1. Statement and parameter conventions

Use [the actual staircase geometry](OPPOSITE-CROSS-STAIRCASE-2026-12-10.md): six equal highest weights n≥29, matching 01,23,45, inclusive soft cutoff K satisfying either K≤floor(9n/29) or n−3K≥4. Put q=floor(K/2), k=K−((K−n) mod 2), U=(n+k)/2, R=n−U−1, and m=n−q. The remainder mod 2 is in {0,1}; the empty triple label k=−1 contributes zero. Spins in what follows are half the highest-weight labels. Keep an ordinary spectator spin J on 45, q+1≤J≤n−q−1. Write d=n+q−J; d≥2q+1, d≤n−1, and R≥q. In that grade project the sum of the **full** soft 02 and 13 ranges onto the actual simultaneous orthogonal hard space j_01≥n−R, j_23≥n−q.

**The exact rank is**
\[
 H_{\rm cross}(n,K,J)
 =(q+1)^2+\sum_{b=0}^{q}\min\{q+1,R-q,J-q+b\}.       \tag{1}
\]
On this common hard space, the exact increment over the already tested full 13 span is the second term. A simple rank upper bound on the diameter of the whole intertwiner space is not used.

## 2. Faithfulness of the genuine matched quotient

The spectator's unique V_{2J} copy identifies these singlets with the highest weight 2J multiplicity of the other four carriers. Let t_i=y_i/x_i and use v=t_0−t_1, w=t_2−t_3 and D=t_3−t_1. The highest affine polynomials are translation invariant and homogeneous in the differences of degree 2n−J. Thus put x=v/D, y=w/D after extracting the common power of D; this is an algebraic chart, not a limit dropping a portion of the Hilbert space. Let A=ℂ[x,y]/(x^{R+1},y^{q+1}).

For a matched Clebsch–Gordan row with spins i and j on 01 and 23, set r=n−i, s=n−j. The polynomial carries factors [01]^r[23]^s, with bracket [ab]=x_a y_b−x_b y_a in homogeneous variables. Its residual has equal degrees i,i on 01 and j,j on 23 and belongs to the maximal-spin component on each pair. Pair-diagonal evaluation on those components is the nonzero Cartan multiplication intertwiner: it sends the highest monomial to the corresponding highest monomial. Since each component is irreducible and has dimension 2i+1 or 2j+1, the intertwiners are isomorphisms. The residual upon setting the two pairs diagonal is consequently the nonzero polarized highest vector of weight 2J for V_{2i}⊗V_{2j}. In affine coordinates this is a nonzero constant times D^{i+j−J}, by the binomial bracket description of two-carrier fusion. The required triangle is exactly |i−j|≤J≤i+j.

It follows that each nonzero matched row has, in the chart, leading x^r y^s with nonzero coefficient, and all other terms have exponents componentwise at least (r,s) and strictly greater in one coordinate. When r≤R,s≤q these leading monomials survive and are distinct. Lexicographic induction makes the hard row images independent. When r>R or s>q, the original bracket factors make that row vanish. The row decomposition has multiplicity one, so the kernel of the chart map is **exactly** the sum of the two low matched complements. This justifies (1) as a rank of the original orthogonal hard projection, not merely as a residue lower bound. We do not assert that every element of A is a physical row: the triangle exclusions remain, and matter at the smallest J.

## 3. The two complete soft ranges, in a single coordinate change

For the soft 02 range, factor [02]^m. The residual degrees at 0,2 are q, and those at 1,3 are n. The differences v,w have their respective independent low-site degree caps a,b≤q, while D is independent of those two sites. A genuine residual monomial is v^a w^b D^{d-a-b}; its other two site degrees are bounded by d-b,d-a≤n. Since d≥2q+1 all rectangle monomials occur. In the chart, the full image is therefore
\[
  (1+y-x)^m\,\mathrm{span}\{x^a y^b:0\le a,b\le q\}.
\]
For the soft 13 range, factor [13]^m instead. The other difference independent of its reduced-degree sites 1,3 is D'=t_2−t_0=D+w−v. In the variables v,w,D' the caps are again exactly a,b≤q. The same high-site degree bound and homogeneity show the **full** second image is
\[
  \mathrm{span}\{x^a y^b(1+y-x)^{d-a-b}:0\le a,b\le q\}.
\]
Signs of oriented brackets only rescale columns. These are genuine multihomogeneous highest polynomials, not unrestricted formal jets.

Use \(T f(X,Y)=(1-Y)^d f(X/(1-Y),Y/(1-Y))\), the truncated invertible linear transform from the [earlier exact high-total detector](OPPOSITE-CROSS-EXACT-DETECTOR-2026-12-10.md). Both substitution and unit multiplication preserve the defining truncation and act invertibly there. It sends the full 13 image to the span of \(X^aY^b(1-X)^{d-a-b}\). At its Y-grade b, the polynomials \(X^a(1-X)^{q-a}\), 0≤a≤q, are the triangular Bernstein basis of P_q, the space of polynomials of degree at most q. Thus the reduced 13 space in that grade is \((1-X)^{d-b-q}P_q\). The transformed 02 image is \((1-X)^m\) times the full rectangular polynomial space again. Indeed the Y-transform at each fixed X^a is triangular with unit diagonal, even when the factor \((1-Y)^{d-m}\) is interpreted by its truncated unit inverse. At grade b both spaces now live in \(\mathbb C[X]/X^{R+1}\).

Divide by the common unit \((1-X)^{d-b-q}\) in this last ring. The exact joint problem in the grade is
\[
       P_q +(1-X)^{h_b}P_q\pmod{X^{R+1}},\qquad
       h_b=m-d+b+q=J-q+b\ge 1 .                       \tag{2}
\]
The scalar unconstrained high-total quotient has been **replaced**, not reused. No physical rank is lost in this simultaneous change.

Beyond the first P_q, the second summand can have rank at most \(t=\min(q+1,R-q,h_b)\), since its highest power is q+h_b. For t>0 select the first t output rows q+1,...,q+t and last t source columns q−t+1,...,q of its coefficient matrix. The signed minor has absolute determinant
\[
 \det_{0\le i,j<t}\binom{h_b}{t+i-j}
 =\prod_{\ell=0}^{t-1}
 \frac{\ell!(h_b+\ell)!}{(t+\ell)!(h_b-t+\ell)!}>0.     \tag{3}
\]
This is the standard binomial determinant, including when some below-diagonal entries are zero. To see it without an extra h_b≥2t−1 restriction, multiply row x=t+i by \(x!(h_b-x+t-1)!/h_b!\). The columns become \((x)_{\underline{j}}(h_b-x+j+1)^{\overline{t-1-j}}\). If an original binomial is zero due to x−j>h_b, the displayed rising product contains a zero. The row factor is well defined since x≤t+t−1≤h_b+t−1. The resulting degree-(t−1) polynomial basis is triangular on x=0,...,t−1; the two consecutive evaluation sets have the same Vandermonde. Dividing back gives (3). This proves exact rank t after quotienting P_q, even for h_b=t. Adding all Y-grades proves (1).

The true hard row count is \((R+1)(q+1)-\sum_{b=0}^{q}(R-J-b)_+\): only the triangle r−s>J can exclude rows in this rectangle. Comparing it with (1), the two images fill this projection exactly if \(R\le 2q+1\) or \(J=q+1\). In the other cases the deficit is exactly \(\sum_b (\min\{R-q,J-q+b\}-(q+1))_+\). One still must prove another actual cut contributes to any such deficit.

## 4. One simultaneous fourteen-cut certificate

Use exactly the [three-family isolation order already verified](OPPOSITE-CROSS-STAIRCASE-2026-12-10.md#3-two-increments-at-once-in-one-invariant-space). First the enlarged 01 spectator family with soft 24 only is isolated on the two original hard slots. Then in the two ordinary spectator families 45 and 23, use (1) on the asymmetric hard rows, with the widened slot 01 already cleared. In each family the other ordinary family's smaller spectator is invisible in the remaining *original-width* slot. The true nine-cut sum is invisible in every test since no matched pair is soft and two matched spins exceed U; each one-split triple needs its two intact matched spins at most U. Distinct J are orthogonal. Choose a complement to the 13 projected image from the actual 02 source in every grade, and make the relabeled choice for 15 and 04. No double counting or incompatible alternating quotients are used. The full projected rank per grade now pays that whole complement, not only the earlier high-total witnesses.

Write \(L=n-2q-1\) and \(C=\min(q+1,R-q)\). The extra rank over the reviewed twelve-cut construction is
\[
 I_{\rm full}=2\!\!\sum_{j=1}^{L}\sum_{b=0}^{q}\min(C,j+b)
      =2\left[C L(q+1)-\binom{C+1}{3}\right].         \tag{4}
\]
The finite parameter range gives L≥C and q+1≥C; subtract the deficit \((C-j-b)_+\) and count the triangle, with the zero convention if C=0. Thus the rank of the fourteen selected cuts is at least the *actual* nine-cut rank plus \(3L(q+1)^2+(q+1)^3-\binom{q+2}{3}+I_{\rm full}\). The exact nine-cut dependency is [the reviewed equal theorem](EXACT-NINE-CUT-MATCHING-RANK-2026-12-09.md) or [the unequal theorem specialized to equal labels](UNEQUAL-NINE-CUT-SUFFIX-RANK-2026-12-09.md), according to the stated finite scope.

With K/n→α∈(0,1/3] in that scope, \(C/n→α/2\), \(L/n→1−α\), and the full singlet dimension is \(((n+1)^3+(n+1))/2\). The new increment divided by ambient dimension tends to \(α^2(1-α)-α^3/12\). Subtracting this from the existing twelve-cut survivor limsup \(1-3α^2+α^3/24\) gives the stronger **all-cut survivor upper bound**
\[
        \limsup\frac{\dim\bigcap_{\rm all\ tested\ cuts}\ker P}{D_n}
            \le 1-4α^2+\frac98α^3.
\]
The resulting equal-label quarter ceiling is 393/512 = 76.7578125%, improving the previous strongest recorded equal-label ceiling just below 78.90625%. The one-third ceiling is 43/72 ≈59.7222%, along the finite margin, improving 431/648 for the staircase construction. These are limsup inequalities, not exact survivor fractions, not statements for unequal labels and not changes to the frozen manuscript. At (n,K)=(29,9), for example, the exact extra certificate is 960 and the total rank lower certificate is 5,765, leaving at most 7,750 of 13,515 singlets. The earlier union/lower estimates and physical cautions remain intact.

## 5. Attribution, verification and readiness

- [Howard–Millson–Snowden–Vakil, §1.2 and Theorem 1.2, pp. 2–3](https://arxiv.org/pdf/0909.3230#page=2) give the bracket graph encoding and the defining invariant-ring relations, including the six-point cubic. That determines the ambient graded algebra. It does not directly evaluate the present increasing **paired** degree-and-projection truncations. The precise new step relative to the archived project is that both actual soft images are diagonalized in the same truncated chart, with demonstrated faithfulness of hard Clebsch–Gordan rows.
- The existing [three-pairing binary saturation](UNEQUAL-FIVE-CUT-EXACT-RANK-2026-12-04.md) works in a four-carrier singlet with one free recoupling index. The present fixed output V_{2J} multiplicity has two matched indices, both truncated. A separate saturation on either index does not tell the rank of the simultaneous rectangle: (1) gives a positive deficit for R>2q+1 and J>q+1. This is why the new paired rank is not an application of the older one-variable theorem.
- [Gessel–Viennot, Prop. 9 and its dual consequence, pp. 307–308](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=8) supplies established binomial-minor mathematics. The polarized Cartan factors and truncated coordinate change are proof ingredients, not claimed original technologies. The paired finite formula and its simultaneous rank application are a nontrivial candidate extension; broader priority and independent proof referee remain open.
- The [reproducible exact arithmetic](verify-opposite-cross-full-hard-rank.mjs) checks both full chart matrices in two fields, independently assembles actual polarized soft and hard CG bases for small genuine carrier grades, and checks the binomial minors, sum, strict small-J gain, triangle capacity and exact asymptotic fractions. Finite modular checks support the characteristic-zero proof and do not replace it.

Readiness remains B. The smallest credible standalone object is (1) plus the explicit simultaneous lower certificate (4); the current manuscript should not be enlarged into an exact 25-cut claim. Next distinguish the true four all-split projected ranks and any overlap with the now-computed joint images; give this proof a separate internal referee before considering incorporation. The physical normalized stress-response and Yang–Mills mass gap are unaffected.
