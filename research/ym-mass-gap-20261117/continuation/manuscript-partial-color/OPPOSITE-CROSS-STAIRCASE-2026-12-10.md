# Two opposite-cross staircase increments in the true nine-cut quotient

December 10, 2026 UTC · Track B · additive, characteristic zero.
At a fixed equal-label spectator grade, the older hard rectangle is **already filled** by one ordinary crossed-pair range. Thus that very projection cannot establish any additional direction for its opposite crossed pair. An asymmetric genuine hard rectangle and a staircase of actual multihomogeneous bracket witnesses overcome this. The construction adds two simultaneous positive leading-order increments beyond the reviewed twelve-cut bound, without adding incompatible ranks or identifying an exact all-cut dimension.

## 1. Scope, notation and the original rectangle obstruction

Let \(n\ge29\), and take even or odd \(n\) with all six highest weights equal to \(n\). Use inclusive cutoff \(K\ge0\) with either \(K\le\lfloor9n/29\rfloor\) or \(n-3K\ge4\). Put
\[
 q=\lfloor K/2\rfloor,\quad
 k=K-((K-n)\bmod 2),\quad U=(n+k)/2,\quad R=n-U-1.
\]
Here \(k=-1\) when the triple has no admitted label; set \(\binom{k+3}{3}=0\) then. Pair spins \(j\) are half the highest-weight label and here are integers. The matching is \(01,23,45\); \(B_9\) is the **actual span** of those three soft pair ranges and the six one-split triple ranges. The reviewed [equal nine-cut theorem](EXACT-NINE-CUT-MATCHING-RANK-2026-12-09.md) and [unequal theorem's equal specialization](UNEQUAL-NINE-CUT-SUFFIX-RANK-2026-12-09.md) give \(\dim B_9=R_M+6\binom{k+3}{3}\), where \(R_M\) is the matching union count. In both admitted ranges \(n-q>U\), \(U\ge q\), and \(R\ge q\).

Fix the spectator spin \(J\) on \(45\) in the ordinary range \(q+1\le J\le n-q-1\), and identify its singlets with the highest weight \(2J\) multiplicity of the other four \(n\)-carriers. The true matched rows with both \(j_{01},j_{23}\ge n-q\) have dimension exactly \((q+1)^2\): each triangle is admissible since the hard spins differ by at most \(q\), their sum is at least \(J\), and there is multiplicity one. By the [reviewed single-cross rectangle](CUBIC-CROSS-SPIN-RECTANGLE-2026-12-09.md), the full soft \(13\) range in this grade projects injectively there and also has dimension \((q+1)^2\). The projected image is the entire rectangle. No opposite-cross increment can be certified there, even if the two source ranges are disjoint upstairs. This is a restriction on the test, not an asserted relation in the physical invariant ring.

## 2. The asymmetric rectangle and a genuine opposite-cross staircase

In the same grade use the actual orthogonal projection onto \(j_{01}\ge n-R=U+1,\ j_{23}\ge n-q\). Keep the full soft \(13\) range. In addition take a specified part of the opposite soft \(02\) range as follows. Use affine variables \(t_i=y_i/x_i\) and set
\[
 v=t_0-t_1,\qquad w=t_2-t_3,\qquad D=t_3-t_1,\qquad
 m=n-q,\qquad d=n+q-J .
\]
Here \(2q+1\le d\le n-1\). A highest vector \(F\) has affine total degree \(2n-J=m+d\) and is invariant under simultaneous translation. The full soft \(13\) range consists of \(D^m G_{13}\) with the correctly reduced degrees at sites 1 and 3; each \(G_{13}\) is translation invariant and homogeneous of degree \(d\). This bracket factor description is multiplicity-one Clebsch–Gordan: the pair \([ij]^{n-q}V_q\otimes V_q\) has exactly the spins \(0,\ldots,q\). Separate homogenization is faithful, as in the [known bracket presentation](https://arxiv.org/pdf/0909.3230#page=3).

Put
\[
 h_b=\max(0,\min(q+1,R-d+b)),\qquad b=0,\ldots,q.
\]
For each \(0\le a<h_b\) take the genuine affine highest polynomial
\[
  (D+w-v)^m v^a w^bD^{\,d-a-b}.                               \tag{1}
\]
Before its leading \(02\) bracket factor, the polynomial has separate degree at most \(q\) at sites 0 and 2, and at most \(d-b\le n\) and \(d-a\le n\) at sites 1 and 3. Also \(d-a-b\ge1\). Hence it homogenizes in the actual \((q,n,q,n)\) degrees, and putting the bracket factor back gives \((n,n,n,n)\). Translation invariance is the raising equation, and the total degree gives the desired highest weight \(2J\). Coupling to the spectator's unique \(V_{2J}\) copy embeds these vectors in the actual six-carrier singlet. These are not unrestricted formal jets. They are independent even in the four-carrier span, since the monomials \(v^aw^bD^{d-a-b}\) are independent and \(D+w-v\ne0\) in the polynomial domain.

**Mixed injectivity in this very rectangle.** Suppose \(F_{13}+F_{02}\) with the declared spans projects to zero. The two *disjoint matched* high projections commute, so the vector is a sum of pieces in the two low complements. By their genuine bracket divisibilities it is zero modulo \((v^{R+1},w^{q+1})\). Dehomogenization and localization on \(D\ne0\) are faithful for this test, with hats \(x=v/D,y=w/D\) and a common factor \(D^{m+d}\) removed. The \(13\) contribution is a polynomial of total degree at most \(d\) in \(x,y\). The \(02\) contribution is
\[
  (1+y-x)^m\sum_{b=0}^{q}\sum_{a=0}^{h_b-1} c_{ab}x^a y^b .
\]
Only use rows \(y^b x^i\) with \(d-b+1\le i\le d-b+h_b\). These are in the exact rectangle and lie above total degree \(d\), where the \(13\) term vanishes. Induct on \(b\). Lower \(y\)-layers of the \(02\) polynomial have already been forced to zero, so the \(b\)-th rows test the ordinary convolution \((1-x)^m\sum_a c_{ab}x^a\). Apart from separate row and column signs their matrix is \(\binom{m}{i-a}\). It is invertible on the chosen rows: divide row \(i\) by \(\binom mi\) and multiply it by \((m-i+1)^{\overline{h_b-1}}\), which is nonzero because \(i\le R\le m\). Column \(a\) becomes the degree-at-most-\(h_b-1\) polynomial
\[
  (i)_{\underline a}(m-i+1+a)^{\overline{h_b-1-a}} .
\]
Evaluating at \(0,\ldots,h_b-1\) gives a triangular matrix with nonzero diagonal, so these polynomials are a basis; evaluation at the actual distinct rows is invertible by Vandermonde. This is the standard binomial-minor mechanism (compare [Gessel–Viennot, Proposition 9 and its dual consequence](https://sites.math.washington.edu/~billey/classes/561.fall.2021/past.articles/Gessel.Viennot.1985.pdf#page=9)); the novelty question is its application to these actual spin-constrained witness spaces. The induction forces every \(c_{ab}=0\). Now \(F_{13}=0\) by the previous injectivity on the smaller rectangle, since \(R\ge q\). This proves the full \(13\) and an additional \(\sum_b h_b\) \(02\)-directions are detected **together**. The proof never needs the converse that the full kernel of the affine jet map equals the physical discarded sum.

## 3. Two increments at once, in one invariant space

Use spectator families \(A=45,\ B=23,\ C=01\). On \(A\) take the full \(13\) and the staircase part of \(02\) above. On \(B\) relabel that construction, taking the full \(15\) and the staircase part of \(04\) with \(01\) the larger-testing-width pair and \(45\) the original-width pair. Both tested families take only ordinary \(q+1\le J<n-q\). For \(C\) take only the original full \(24\) crossing and the one enlarged spectator range \(q+1\le J\le n\), exactly as allowed in the reviewed cubic construction; its smaller rectangles retain both other sides at \(j\ge n-q\).

To verify simultaneous rank, first project onto each of \(C\)'s original rectangles. Both other families, including their new staircase sources, have ordinary fixed spectator labels \(<n-q\) in one of these two tested slots. Thus they are invisible there and \(C\) can be eliminated grade by grade. Now in \(A\)'s asymmetric test the other uneliminated family \(B\) is invisible on the original-width \(23\) side. In \(B\)'s test \(A\) is invisible on the original-width \(45\) side. The weakened thresholds are both on \(01\), **the previously cleared spectator**. In every test \(B_9\) is invisible: no matched slot is \(\le q\) and two matched spins exceed \(U\), whereas any one-split triple range requires two intact matched spins at most \(U\). Distinct spectator grades do not mix. Hence all coefficients in an actual relation vanish after passing through the single common quotient; no previously counted all-high row is reused. This gives an explicit lower bound for the span of the fourteen named cuts (three matched pairs, six one-split triples and the five distinct pairs \(13,02,15,04,24\)):
\[
 \begin{split}
 \operatorname{rank}_{14}&\ \ge\ R_M+6\binom{k+3}{3}+R_{\text{old cross}}+I(n,K),\\
 R_{\text{old cross}}&=3(n-2q-1)(q+1)^2+(q+1)^3-\binom{q+2}{3},\\
 I(n,K)&=2\sum_{J=q+1}^{n-q-1}\sum_{b=0}^{q}
                   [\,J-U-q-1+b\,]_0^{q+1}.
 \end{split}
\]
The bracket denotes clipping to the indicated endpoints. This is a lower certificate, not the full rank of even the selected fourteen. It is distinct from the [older exceptional \(n=12\) fourteen-pair support question](N12-MIXED-SUPPORT-FOURTEEN-CUTS-2026-12-06.md), which counts a different subspace and has a different conclusion.

## 4. Asymptotics and honest comparison

Let \(K/n\to\alpha\in(0,1/3]\) through the allowed finite parameters and \(b_0=\alpha/2\). Divide by the exact singlet dimension \(((n+1)^3+(n+1))/2\). The staircase fraction tends to
\[
 \Delta(\alpha)=4\int_0^{1/2-2b_0}\int_0^{b_0}
                         [\,t-b_0+y\,]_0^{b_0}\,dy\,dt
 =
 \begin{cases}
 \alpha^2/2-3\alpha^3/2,&0<\alpha\le1/4,\\
 \alpha^2/2-3\alpha^3/2+\frac23(2\alpha-\frac12)^3,&1/4\le\alpha\le1/3.
 \end{cases}
\]
The inner integral is \(t^2/2\) for \(0\le t\le b_0\), \(b_0^2-(2b_0-t)^2/2\) for \(b_0\le t\le2b_0\), and \(b_0^2\) after that. This uses the actual rank contributions, not a classical intersection volume. The survivor limsup for all cuts is therefore at most
\[
 1-3\alpha^2+\alpha^3/24-\Delta(\alpha).
\]
At \(\alpha=1/4\) it gives \(1237/1536\), improving \(1249/1536\) from the same twelve-cut geometry but **not** the separate stronger internally reviewed equal-label quarter bound \(101/128-16200/131072000000\). At \(\alpha=1/3\), along the stated finite margin, it gives \(431/648\) instead of \(433/648\). Neither is an exact survivor fraction, a change in the manuscript's frozen bounds or a statement about the energies of these surviving singlets.

## 5. Verification, attribution and what remains

The [exact modular fixture](verify-opposite-cross-staircase.py) builds the other full crossed range using actual four-spinor Clebsch–Gordan highest vectors and independent monomials for (1), and checks their joint rank and the old saturation failure in both prime fields. Separate integer tests cover degrees, genuine observer widths, binomial blocks, finite ranks and rational asymptotics. The characteristic-zero proof is the explicit polynomial/CG construction; the modular tests alone are not a proof uniform in degree. A separate proof referee is pending.

The ambient [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3) gives the invariant ring and relations; it does not by itself evaluate this projected sum with growing soft and hard cutoffs. Classical binomial minors and the spinor model are prior mathematics. The closest project results are the single-cross hard rectangle and one-split private suffix results: neither permits two formerly filling images in the same old rectangle, which is exactly the failed hypothesis identified here. The scoped contribution is the asymmetric staircase and its simultaneous scheduling in the actual common quotient. Treat it as a nontrivial extension with priority unconfirmed, not a literature absence claim. The all-split triple increment, other crossing ranges, exact mixed rank, frozen manuscript/readiness B, full physical stress trace and Yang–Mills mass gap remain unchanged.
