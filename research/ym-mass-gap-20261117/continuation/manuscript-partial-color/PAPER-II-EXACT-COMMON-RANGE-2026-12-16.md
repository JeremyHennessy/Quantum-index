# Exact common-range threshold versus the asymptotic eleven-cut spectrum

December 16 UTC · Track B additive companion · base 159c52b9f2bc8835a595f4f59e142fa585ecc13f. Readiness B; classical invariant-theoretic ingredients, no priority or physical transfer claim.

Let \(n\ge1\), \(0\le q\le n\) be integers and \(P_{ij}\) be the actual pair-spin projection \(J_{ij}\le q\) on the six-carrier singlet of \(V_n^{\otimes6}\), where \(V_n\) has highest weight \(n\) and spin \(n/2\). Use precisely the eleven-edge graph \(E=\{Xi,Yi:i=a,b,c,d\}\cup\{ab,ac,XY\}\). Denote \(B=\sum_{ij\in E}P_{ij}\).

**Results.**

1. \(\|B\|=11\) if and only if \(q\ge\lceil4n/5\rceil\). When \(n=5k,q=4k\) the eigenvalue 11 has exact multiplicity \(k+1\).
2. The first possible exact ten-fold common range among this graph's ten-edge subfamilies occurs at \(q=\lceil3n/4\rceil\), by omitting \(XY\). For \(q<\lceil4n/5\rceil\) this is the only ten-edge subfamily with nonzero common range, when its own threshold is met. At \(n=4k,q=3k\) it has dimension one. This does **not** assert that the corresponding vector has eigenvalue 10 for the full sum.
3. At the open-regime boundary \(\alpha_*=\sqrt{2/5}\), \(q=\lfloor\alpha_* n\rfloor\), there is a finite-size upper bound
\[
 \|B\|\le 11-
 \frac{2n(n+2)-5q(q+1)}{n(n+1)-q(q+1)}
 \ \le\ 11-\frac{4-\sqrt{10}}{n+1}.
\]
The previously proved strictly slack trine lower bound \(10-O(e^{-c n})\) remains true here. Neither bound determines the limiting norm exactly at the critical ratio.

Consequently throughout the nonempty interval \(\sqrt{2/5}<\alpha<4/5\), all eleven tests can pass with exponentially small *total rejection* on one state as \(n\to\infty\) ([prior upper-edge proof](PAPER-II-CLOSED-ELEVEN-EDGE-THRESHOLD-2026-12-16.md)), yet no nonzero singlet passes all eleven exactly at any \(n\) with \(q=\lfloor\alpha n\rfloor\). These are genuinely different thresholds. No joint diagonalization is assumed.

### 1. Exact common-range formula on the actual singlet

Realize \(V_n\) by binary forms in a spinor \(z_i=(x_i,y_i)\), multihomogeneous of degree \(n\) in each slot. Let \(b_{ij}=x_i y_j-y_i x_j\). Multiplication by \(b_{ij}^{n-q}\) injects \(V_q\otimes V_q\) into \(V_n\otimes V_n\) and is \(SU(2)\)-equivariant. The two-fold Clebsch–Gordan decomposition contains one each of the spins \(0,1,\ldots,q\) in the domain and \(0,1,\ldots,n\) in the codomain. Thus the image is exactly the sum of the retained pair-spin spaces: an equality of linear subspaces independent of normalization of the polynomial inner product. Tensoring by the untouched factors and restricting to singlets preserves this characterization.

For any edge subset \(F\), a polynomial belongs to every retained range precisely when each \(b_{ij}^{n-q}\) divides it. The brackets for distinct unordered pairs are irreducible, nonassociate elements of the polynomial UFD. Irreducibility follows by regarding \(x_i y_j-y_i x_j\) as a primitive linear polynomial in \(y_j\) over the ring on the other variables; the coefficients have no nonconstant common factor. Consequently their product divides the vector, even when the brackets share a vertex. Since the product itself is invariant, the quotient of an invariant vector is invariant by cancellation in the polynomial domain. Conversely multiplying an invariant quotient gives an invariant in every selected range. Hence, writing \(d_i(F)\) for the graph degree, one obtains the exact isomorphism
\[
 \bigcap_{ij\in F}\operatorname{Ran}(P_{ij})
 \cong \operatorname{Inv}\!\left(\bigotimes_i V_{r_i}\right),
 \qquad r_i=n-(n-q)d_i(F).
\]
A negative residual degree means zero. This is an intersection of retained ranges, **not** the simultaneous kernel or the rank of a sum of powered ideals. The two questions must not be conflated. The exact dimension when all \(r_i\ge0\) is
\[
 [t^{R/2}](1-t)\prod_i(1+t+\cdots+t^{r_i}),\qquad R=\sum_i r_i .
\]
Indeed \(R=6n-2(n-q)|F|\) is even, and the trivial multiplicity is weight-zero dimension minus weight-two dimension since every positive integral spin contributes once to both. It is nonzero if and only if \(\max r_i\le R/2\). Necessity follows from the angular momentum triangle inequality applied to the largest carrier and its complement. Sufficiency is constructive: pair one residual socket on each of the two largest nonzero slots, inductively preserving the half-total bound, and multiply the corresponding brackets. If a slot attains half the total, it is among the selected top two; if two attain half, they are the only nonzero slots. Thus after subtracting the pair every slot remains at most the new half-total. The resulting product of brackets is nonzero.

### 2. Application to the graph, and the critical Casimir deficit

For \(F=E\) the residual degrees in order \(X,Y,a,b,c,d\) are
\[
 (5q-4n,5q-4n,4q-3n,3q-2n,3q-2n,2q-n).
\]
At \(q\ge4n/5\) the largest \(2q-n\) obeys the polygon condition since \(2(2q-n)\le22q-16n\) already holds at \(q\ge7n/9\). If \(q<4n/5\) either hub is an immediate obstruction. At \(n=5k,q=4k\) the remaining four labels are \(k,2k,2k,3k\); pair the first two and last two. Their common doubled-spin labels run from \(k\) to \(3k\) in steps of two, giving \(k+1\). Since
\(\langle v,(11I-B)v\rangle=\sum_e\|(I-P_e)v\|^2\),
exact norm 11 is equivalent to a nonzero common range. At a fixed \(n\) the space is finite dimensional.

For \(F=E\setminus\{XY\}\), both hubs now have degree four, as does \(a\). The residual total is \(20q-14n\) and the largest degree is again \(2q-n\), so the polygon bound and degree nonnegativity are both satisfied at \(q\ge3n/4\). Every other deletion leaves a degree-five hub. At the onset with \(n=4k,q=3k\), only the labels \(k,k,2k\) are nonzero, giving the unique maximal pair-coupling singlet.

To obtain a positive deficit even when the semiclassical margin disappears, let the spin generators at \(X\) be \(\mathbf J_X\), with \(j=n/2\). On the true singlet, \(\mathbf J_{\rm total}\) annihilates every vector; hence
\[
 \sum_{i\ne X}(\mathbf J_X+\mathbf J_i)^2
 =10j(j+1)I+2\mathbf J_X\cdot\!\sum_{i\ne X}\mathbf J_i
 =8j(j+1)I=2n(n+2)I.
\]
By spectral calculus each summand is at most \(q(q+1)I+[n(n+1)-q(q+1)](I-P_{Xi})\). This yields the displayed lower bound on \(11I-B\), since the deficits of all additional edges are positive. At the floor cutoff use \(q(q+1)\le (2/5)n^2+\sqrt{2/5}\,n\), divide the resulting positive numerator by the upper bound \(n(n+1)\) on the denominator, and use \(5\sqrt{2/5}=\sqrt{10}\). No independence of star edges or conditional concentration is assumed. Compare to the interval strictly above \(\alpha_*\), where this particular Casimir lower bound is eventually nonpositive, consistent with the exponential approach from below.

### 3. Verification and priority

[Howard–Millson–Snowden–Vakil, §2–3 and Thm. 3.7](https://virtualmath1.stanford.edu/~vakil/files/HMSVIfinal0228.pdf) use classical bracket multigraph invariants for weighted ordered points and prove generator and relation results; the socket condition and bracket arithmetic are standard, not new invariant theory. The exact subspace identification follows directly from ordinary two-spin decomposition and polynomial divisibility. The graph-specific finite-size conclusions are best classified as **direct consequences of established mathematics**, complementary to the separate operator-norm onset. [Livine–Speziale §3.2](https://arxiv.org/abs/0705.0674) treats closure and asymptotics of coherent intertwiners, not a common-range equality. Neither source is claimed to prove or not prove every related upper-edge statement; no comprehensive priority conclusion.

The [independent exact fixtures](verify-paper-II-exact-common-range-2026-12-16.mjs) compare polygon condition with greedy socket pairing over every subgraph at small labels, cross-check the eleven choices of one-edge deletion using direct integer weight convolution, verify the two onset multiplicities, and independently check the star identity on all fifteen product-bond states at \(n=1\). They do not prove convergence at the critical ratio. The latter requires control of the threshold-width noncommuting spectral window; this note supplies an algebraic constraint rather than another strict-regime coherent margin. The frozen manuscript, lower positive edge, physical stress moment, and mass gap are unchanged.
