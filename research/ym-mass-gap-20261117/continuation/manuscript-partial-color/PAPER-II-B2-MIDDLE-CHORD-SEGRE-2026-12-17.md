# Paper II B.2: the actual middle mixed chord by diagonal multiplication

Track B · December 17 UTC · base 559508841f715db7f2003a31c0418e798047b809. This closes the middle-degree chord **on the nonzero rank-one center charts**, including arbitrary first-leaf torsion thickness; the middle cannot in general be treated as injective. A global cokernel identity also avoids gluing local charts for that part of the calculation. It reduces the remaining equivariant question to three actual four-spoke characters; it does not evaluate them globally or change the manuscript's readiness.

## 1. The cokernel without a localization or genericity assumption

Let \(A\) be any commutative ring and let \(b=(b_0,b_1)\), \(d=(x,t)\). In the fixed bidegree \((u,v)\), diagonal multiplication is the map sending a divided pair of binary monomials to their product. Its target is the binary forms of total degree \(u+v\). Monomials with the same total number of second coordinates are joined by the exchanges \(b_0t\leftrightarrow b_1x\), and different totals are linearly independent. The kernel is exactly the image of literal multiplication by \([bd]=b_0t-b_1x\) from bidegree \((u-1,v-1)\). This is the classical rank-one/Segre straightening (cf. [Haiman, Lecture 16](https://web.ma.utexas.edu/users/vandyke/notes/256b_notes/lecture16.pdf#page=1)); the argument applies to each coefficient separately, including over any nonreduced base.

Now impose the two actual powered spoke generators in \(d\), \([Xd]^p,[Yd]^p\), with \(v\ge p\), and also any independent \(c\)-relations. The images of the powered generators are their literal copies in a single identified binary variable \(s\), times **all** binary forms of degree \(u+v-p\). Surjectivity here uses \(v-p\ge0\) and the same monomial splitting, not a flatness assumption. Thus the cokernel of \([bd]\) on the quotient retains exactly the two powered spokes in \(s\) at degree \(u+v\), and the same \(c\)-relations. This holds before localizing the center ring, including when \(X=0\) or \(Y=0\). It does not say that the respective kernel or source modules glue as free bundles.

## 2. Full length and graded Hilbert function in the nonzero rank-one charts

Use the exact common basis of the [center-divisor calculation](PAPER-II-B2-CENTER-DIVISOR-SMITH-2026-12-17.md). Its binary leaf quotient of degree \(j\) is \(M_j=(k[z][x,t]/(t^p,(t-zx)^p))_j\). Put
\[
 p\le v\le 2p-1,\quad u\ge1,\quad m=v-p+1,\quad r=p-m .
\]
A spectator length \(e<\infty\) denotes the coefficient ring \(A_e=k[z]/(z^e)\); \(A_\infty=k[z]\). All other localized center variables only extend scalars. The map is
\[
 A_e[b]_{u-1}\otimes M_{v-1}\xrightarrow{[bd]}
 A_e[b]_u\otimes M_v\longrightarrow M_{u+v}\otimes A_e\longrightarrow0,
\]
with each tensor over the coefficient ring in the evident way. No kernel base change is used. Let \(w\) track auxiliary weight \(1\) for each of \(z,b_1,t\) and weight zero for \(b_0,x\). The diagonal relation lifts preserve this weight. In the simultaneous triangular elimination the row indexed \(j\) has generator weight \(p-1-j\), and the pivots cut off at \(z^{2j+1}\). The weight follows directly because the initial monomial row \(x^{q-(p-1-j)}t^{p-1-j}\) has that weight and each row elimination couples rows by \(z\) to the power of their weight difference.

Write \([n]_w=\sum_{k=0}^{n-1}w^k\), with \([n]_w=0\) for \(n\le0\). Replacing a free row by the \(2j+1\) truncation removes precisely \(B_j=w^{p+j}[e-(2j+1)]_w\) on \(A_e\). The exact sequence gives the kernel Hilbert function **in output weights** (the input weights are lower by one):
\[
 \operatorname{Hilb} K_e(w)
 =w[u]_w H_{v-1}(w)-[u+1]_w H_v(w)+H_{u+v}(w)
 =w^{p+m-1}\sum_{i=1}^{u}w^i
 \left([d_e]_w-\mathbf1_{\{i\le r\}}[d_e-2i]_w\right),
 \qquad d_e=(e-(2m-1))_+ .
\]
For the second equality, \([u+1]_w=1+w[u]_w\), so all common rows cancel. The newly lost row \(m-1\) contributes \(w[u]_wB_{m-1}\), while the further losses in the cokernel run from \(m\) to \(\min(p,m+u)-1\). This derives the formula from the actual map, not from independent Smith choices in its domain and range.

In particular,
\[
 \dim_k K_e
 =u d_e-\sum_{i=1}^{\min(u,r)}(d_e-2i)_+
 =\sum_{i=1}^{\min(u,r)}\min(d_e,2i)+(u-r)_+d_e.
\]
For \(u\ge1\) this vanishes **if and only if** \(e\le2m-1\). For a free spectator, replacing the truncated ranges by infinite ones gives free rank \((u-r)_+\), with graded output generator weights \(2p,2p+1,\ldots,2p+(u-r)-1\) when nonempty. To see freeness, a torsion vector in the domain has coefficients in the initial \(m-1\) torsion rows. Multiplication by \(x\) is injective on those rows because the degree step adds only the next formerly free row relation. The highest nonzero \(b_1\) coefficient of such a vector cannot cancel in \((b_0t-b_1x)f\). Hence the kernel has no \(z\)-torsion, is free over \(k[z]\), and its graded generator weights are read from the Hilbert function. Equivalently, lift a homogeneous basis modulo \(z\) in this nonnegatively weighted PID module.

A first leaf \(c\) supplies the finite and free lengths already computed for its prescribed degree. Take the direct sum of these tests for each of its lengths, rather than pretending the coefficient is free. The chart is injective exactly when every finite length is at most \(2m-1\) and, if any free summand is present, \(u\le r\). These conditions are for this localized chart only.

**Explicit counterexample.** At \(p=3\), \(v=3\), \(u=1\), \(e=3\), the kernel has dimension two, in output weights 4 and 5, although the free-base map is injective (\(r=2\)). The class \(zt^2-z^2xt\) in degree two and its \(z\)-multiple are nonzero and killed by the chord modulo \(t^3,(t-zx)^3,z^3\). Indeed multiplication by \(x\) gives the cubic relation up to \(-3\), and multiplication by \(t\) is killed by \(t^3\) and the \(z\)-multiple of that cubic relation. This also separates the true intermediate torsion from calculations after either inverting \(z\) or setting \(z=0\). No conclusion about common kernels of global spin cuts follows solely from this local witness.

## 3. A usable global reduction; what is still unpaid

In the original binary variables define \(C_{h,j}\) to be the four-powered-spoke quotient with fixed \(c,d\) degrees \((h,j)\), retaining the two center gradings; its \(d\) pair uses power \(p\). The cokernel above, now with combined b/d coordinate \(s\), is exactly \(C_{h,u+v}\). The diagonal product, the ideal, and the chord are equivariant under simultaneous \(\mathrm{SL}_2\); the center degrees do not move. At each prescribed bidegree of the centers, use reductivity in characteristic zero (or simply take the unitary compact group and average in each finite homogeneous complex). Thus in the actual invariant problem the kernel dimension is precisely
\[
 \dim\operatorname{Inv}\bigl(V_{u-1}\otimes C_{h,v-1}\bigr)
 -\dim\operatorname{Inv}\bigl(V_u\otimes C_{h,v}\bigr)
 +\dim\operatorname{Inv} C_{h,u+v},
\]
at those same prescribed center degrees. This is a global character reduction including the zero-center strata, not three independent chart substitutions. It does **not** yet provide the three global multigraded characters of the nonreduced four-spoke ideal. The chart formula cannot determine their zero-center contributions, the necessary invariant center-degree handling in a moving family, or the all-cut publication claims. Priority: the Segre step and single-leaf determinant are classical; the chart threshold, thickness calculation and scope are explicit applications to the actual mixed powered map, not a standalone originality verdict.

[Raw homogeneous rank fixture](verify-paper-ii-middle-chord-segre-2026-12-17.mjs): 1,120 distinct ranks over the good prime 1009 from raw monomial multiplication and raw relations, measured by weight; 2,241 checks and 52 deliberate discrepancies upon applying the characteristic-zero formula in characteristic two. The arithmetic is an independent diagnostic, not a substitute for the proof. Frozen Paper I, assembled B.2 and readiness B remain unchanged. Next Track B calculation: evaluate the missing global four-spoke character difference at the prescribed center bidegrees, then compare exact global ranks before proposing a manuscript amendment.
