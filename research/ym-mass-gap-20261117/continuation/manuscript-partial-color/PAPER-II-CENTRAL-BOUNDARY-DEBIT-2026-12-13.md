# Paper II: the remaining quarter-cut debit is at most fourteen dimensions

December 13, 2026 UTC · additive internal Track B2 proof · examined last verified research HEAD 259bb528d58c035a63d693506d6a7147e97b5df4. Builds on the [two-raised-leaf proof](PAPER-II-TWO-RAISED-LEAVES-2026-12-13.md). No physical estimate or priority claim.

**Result.** Keep that proof's admissible \(n,q,\delta,\varepsilon\), actual eleven-edge graph, and literal powered multigrades. Put
\[
 h=(8q+5-n-4\delta)_+,\qquad
 k_\ell=\min(\ell,h+1-\ell)\quad(1\le\ell\le h).
\]
The central deficit \(r\) above the Euler count now satisfies
\[
 0\le r\le \sum_{\ell=1}^h \binom{k_\ell+1}{2}.
\]
In a fixed center-swap parity \(u\in\{+1,-1\}\), summing both leaf-swap signs, the deficit satisfies the stronger bound
\[
  0\le \sum_{v=\pm1}r_{uv}\le
 \frac12\sum_{\ell=1}^h\left[\binom{k_\ell+1}{2}+u(-1)^m\left\lceil\tfrac{k_\ell}{2}\right\rceil\right],\qquad m=n-q .
\]
At the literal quarter \(q=\lfloor n/8\rfloor\) the respective total caps for \(h=0,1,2,3,4,5\) are \(0,1,2,5,8,14\), in place of \(h(q+1)^2\). The worst parity caps are 10 and 4. The opposite-to-\((-1)^m\) center sector is **exact** whenever \(h\le 2\), including the remaining nonzero-debit \(\delta=1\) quarter residue. No equality is claimed for the other sectors. The fraction and cubic wall from the prior proof are unchanged.

## 1. The previously missed propagation inside a central weight

Reuse only the established reduction of the extra original central classes to the \(P_0\) powered coefficient kernel; the \(P_1\) and noncentral relations are not re-estimated here. In the \(b,c\) frame write \(s=q+1,A=s-\delta,B=s-\varepsilon,P=n-q+\delta\), and put \(b=d=e_0,c=e_1\) for the original rank test. The invariant input \(H\) has center degrees \((q,q)\), and the input coordinates in one specialized weight \(w\) are
\[
 [a_0^{D-r}a_1^r X_0^{q-i}X_1^i Y_0^{q-j}Y_1^j],\quad
 0\le i,j\le q,\quad r=w-i-j,\quad s+\delta\le r<P.
\]
The overall \(a\)-degree \(D=n+2\delta\) is unchanged. The allowed \(a_1\) exponent on output is \(3s-\delta\le r'<P\). We evaluate the actual two-center differential operator, with each center factor \(\partial_0^{s+B}\partial_1^s(a\cdot\partial)^A\), on \([XY]^mH\), keeping the surviving coefficients in the powered ring. If \(\ell_1,\ell_2\) moving factors choose their \(a_1\) terms, \(r'=r+\ell_1+\ell_2\). Let \(z=i+j\) be the input center total. For fixed \(z\) the valid \(i\) form a consecutive interval whenever \(r\) is allowed.

If \(z\ge a_w:=w+2A-P+1\), select output \(r'=r+2A\). It lies inside the output truncation because \(r\ge s+\delta\). In that output, any contributing input has total at most \(z\). At the same total all moving factors use \(\partial_1\). Choose rows with pre-differentiation second exponents \(i+t,j+m-t\), \(t=\max(s+A,s+B)\). The original row rectangle is \([s+A,n-s-B]\). Both choices fit since \(m\ge2t\), \(0\le i,j\le q\). At that fixed total the square coefficient block is a consecutive binomial minor \(\binom{m}{t+i-i'}\) up to nonzero row factors and factorizable signs. Its determinant is positive before these signs: the ordered paths have matching endpoints with common translation \(t\), a disjoint family exists by taking the same sequence of \(t\) steps for each translate, and the usual sign-reversing tail swap cancels the crossing families. Hence this block is invertible. If a kernel vector vanishes at all \(z<a_w\), the chosen equations force all other totals to vanish in increasing order. **Their values below \(a_w\), rather than every input on the weight, determine the vector.**

Conversely, if \(z\le 2q-b_w\), \(b_w=2q+3s-\delta-w\), select output \(r'=r\). Only contributions of total at least \(z\) occur. At the same total all moving factors use \(\partial_0\); take \(t=A+s+B\) in the original \([s,n-(A+s+B)]\) rectangle and the same binomial proof. Thus the coordinates at \(z>2q-b_w\) likewise determine a kernel vector, by decreasing induction. This argument does not make either half-triangular matrix invertible by assuming the other half has already vanished.

Only \(P-2A\le w<2q+3s-\delta\) have both excluded regions. Here \(a_w,b_w\ge1\), \(a_w+b_w=h+1\). At \(\ell=w-(P-2A)+1\), use the shorter of the two determining tails, with width \(k_\ell\). The upper tail is identified with a lower tail by \((i,j)\mapsto(q-i,q-j)\). Admissibility gives \(h\le(q-1-2\delta)_+\le q-1\). The triangular tail therefore has exactly \(\binom{k_\ell+1}{2}\) potential positions before dropping any inputs fixed to zero by the actual \(a\)-range. Restriction to these positions is injective on the kernel. This proves the full bound via the existing \(P_0/P_1\) detection on original invariants. For \(h=2j\) the sum is \(2\binom{j+2}{3}\); for \(h=2j+1\) it is \(2\binom{j+2}{3}+\binom{j+2}{2}\).

## 2. Parity and a fixed-size residual test

The input restriction and the determining tails commute with interchange of the \(X,Y\) center variables; there are \(\lceil k_\ell/2\rceil\) diagonal positions in the tail. Converting \(H\) back to the actual central element adds the factor \((-1)^m\). Counting the symmetric and skew coordinates proves the displayed parity bound. The \(b,c\) leaf reflection need not preserve this one degenerate specialization; the statement intentionally sums over its signs. Ranks in each center sector can be tested separately at specialization and lifted by nonzero minors. No separate partition of the bound by \(b,c\) has been inferred.

This also supplies a small exact algebraic target beyond the inequality. At \(d=b\), after dropping the at most fourteen designated corner columns at quarter, collect the independent rows supplied by the triangular minors, one weight at a time. Their union is a square pivot at the actual specialized matrix. Work back in the \(b,c\) frame over the real rational function field of the remaining leaf; the same pivot is invertible because its nonzero determinant specializes. The generic map's nullity is exactly that of its remaining Schur complement with at most fourteen columns, or the appropriate smaller parity cap. If desired, use \(D^\top D\) to reduce the remaining rows to a square of the same dimension over that formally real field: a sum of squares vanishes only when every term does, and the real and complex rational ranks agree. A zero nullity here closes the original deficit; a nonzero coefficient fiber nullity would not by itself prove there is an original invariant relation.

In the specialized columns, normalized by multiplying each output coefficient back by its output factorials, the dependence on the opposite lift \(\varepsilon\) is even simpler. The actual input column range, the \(r'\) range, the total relation \(x+y=w+m-2s-r'\), and entries are all unchanged. Only the rectangle upper bound \(x,y\le n-4s+\delta+\varepsilon\) increases. Hence the \(\varepsilon=0\) specialized matrix is an exact literal row submatrix at every larger allowed \(\varepsilon\). Proving full column rank there for fixed \(n,q,\delta\) would pay all opposite lifts at once. This is not a claim about row nesting for generic \(d\) or about decreasing the shared lift.

## 3. Independent finite controls and limitations

The accompanying [checker](verify-paper-ii-central-boundary-2026-12-13.mjs) validates 140,515 admitted quarter parameter cases and 11,028 central weight margins, including the separate two induction directions and both parity counts. For 70 actual central weight blocks the independent original multinomial coefficient computation checks full rank after dropping each prescribed tail separately and equality of common row entries between the zero and largest opposite lifts. All 70 complete sampled central blocks also had full modular rank; this is finite evidence only. The uniform result proved here is the small cap and the exactness of specified center sectors, not uniform vanishing.

This refinement applies the already credited binomial-path principle to the quotiented powered center and independently corrects the count of undetermined inputs. It does not establish global scientific priority; see the prior [invariant presentation](https://arxiv.org/pdf/0909.3230#page=3) and [binomial path method](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2). Exact dimension accounting is blind to changes in the underlying Hamiltonian and cannot infer physical energy, source overlap or a mass gap. The frozen manuscript stays unchanged and at readiness B. Next try explicit nonvanishing of the at-most-fourteen-column complement, focusing on \(\varepsilon=0\) and the original \(n\bmod8\) residues, not more label families.
