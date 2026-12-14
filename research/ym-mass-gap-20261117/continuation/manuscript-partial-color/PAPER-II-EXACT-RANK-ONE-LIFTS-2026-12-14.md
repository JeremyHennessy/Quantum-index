# Paper II: the weighted rank-one chart has exactly the stated invariant input

December 14, 2026 UTC · Track B2 internal reconstruction · exact reviewed base 674f3d44294bce61d4a588725a791900c9f89b14. Additive to the existing candidate. No external review or priority determination. Frozen manuscript and readiness B unchanged.

**Result.** In the literal-quarter eleven-cut family, every normal monomial of the exact invariant degree in the powered rank-one chart really is the restriction of a global SU(2) invariant modulo the two bracket powers. The previous central proof only needed an upper envelope on the actual global input. That envelope is exactly attained. The lifting is explicit: impose one binary raising constraint through the collision of the normalized frame, and use the discarded power of **one** normal variable to correct it. This neither replaces the central matrix rank proof nor makes its unrestricted free-coefficient version injective.

## 1. Frame and collision criterion

Work in characteristic zero with anchors \(a,d\) of respective degrees \(A_0,D_0\); use remaining spinors \(Z=(X,Y,b,c)\) of degrees \(d_Z\), total \(N=\sum_Z d_Z\). Let \(Q\) be the restricted polynomial in the normalized frame \(a=e_0,d=e_1\), separately homogeneous in the four remaining spinors. Let \(j_Z\) be its second-coordinate exponents. The invariant torus constraint is
\[
 \nu=\sum_Z j_Z=(N+A_0-D_0)/2,\qquad
 r=N-\nu=(N-A_0+D_0)/2,\quad h=r-D_0=(N-A_0-D_0)/2 .
\]
Use integer degrees; in the application they have the required parity. For each \(Z\) use the two numerator coordinates \(([Zd],[aZ])\). The unique invariant rational lift on the open chart is
\[
  H(a,d,Z)=[ad]^{-h}Q(([Zd],[aZ])_{Z}).
                                                               \tag{1}
\]
The bracket formula is invariant under simultaneous \(\mathrm{SL}_2\). Every term has the required degrees at all six slots since \(\nu-h=A_0,\ r-h=D_0\). Restriction gives \(Q\) itself; invariance and multihomogeneity conversely determine an invariant on that dense full-frame locus. When \(h\le0\) this is already a polynomial, proving exact frame restriction for the entire prescribed weight row in that case.

For \(h>0\), set \(E=\sum_Z Z_1\partial_{Z_0}\) on the four-spinor polynomial space. At the generic \([ad]\) collision, a regular determinant-one change of coordinates and unit rescaling gives \(a=e_0,d=(1,t)\) with \(t\) a local uniformizer. There the numerator in (1) is
\[
 Q((tZ_0-Z_1,Z_1)_Z)=
       \sum_{k=0}^{r}\frac{(-1)^k}{k!}t^{r-k}E^k Q(Z).
\]
The second equality is literal Taylor expansion, homogeneous in the first-coordinate exponents. Because \(Z\) remains independent at the generic collision, a term with a nonzero coefficient has the stated \(t\)-order. Thus the absence of negative powers after division is equivalent to \(E^{r-h+1}Q=0\), since the forbidden derivatives are subsequent powers of \(E\). Here \(r-h+1=D_0+1\). No other denominator appears in (1), and \([ad]\) is a primitive prime in the original polynomial ring, so this tests global polynomiality:
\[
 \operatorname{res}_{a=e_0,d=e_1}(\operatorname{Inv})=
 \ker\left(E^{D_0+1}:\mathcal W_\nu\longrightarrow\mathcal W_{\nu+D_0+1}\right).
                                                               \tag{2}
\]
Here \(\mathcal W_j\) denotes the fixed multidegree row with total second exponent \(j\). When \(h\le0\) the target row is empty, consistent with the direct bracket lift. This is a concrete binary raising form of the familiar two-anchor fusion constraint; \(E\) is algebraic here, not the physical transfer or a cutoff on any state.

## 2. One discarded normal is sufficient to fix the frame pole

Suppose the rank-one chart will truncate \(b_1^{P}\) after putting \(b_0,c_0\) equal to one (other chart truncations can also be present). In the multihomogeneous polynomial presentation this means modding out by \(b_1^{P}\) in the fixed weight row. If \(h>0\), impose just the sufficient conditions
\[
 P\le d_b-h+1,\qquad P\le A_0+1.                              \tag{3}
\]
Write \(s=\nu+D_0+1\). All output monomials in \(\mathcal W_s\) have total first exponent \(h-1\), and therefore \(b_1\)-exponent at least \(d_b-h+1\). Under (3) the **whole** output is divisible by \(b_1^P\). On division, the tensor polynomial \(b\)-degree is \(d_b-P\), the source second degree is \(\nu-P\), the target second degree is \(s-P\), and the target first degree is still \(h-1\). In the resulting four-slot representation the finite \(\mathfrak{sl}_2\) weight strings are symmetric around half the total degree, and on each irreducible string the raise acts by nonzero coefficients between successive weights until the end. Every string containing the target also contains the source: \(\nu-P\le s-P\), and its lower bound by the reflected target holds because \(\nu-P=A_0+h-P\ge h-1\). Hence the actual power \(E^{D_0+1}\) on the divided space is **surjective** onto that output. No complete-intersection rank or positivity assumption is involved.

Given any \(Q\in\mathcal W_\nu\), divide \(E^{D_0+1}Q\) by \(b_1^P\) and choose a preimage \(J\) in the reduced degrees by this surjectivity. The operator \(E\) commutes with multiplication by \(b_1^P\), so \(Q-b_1^P J\) belongs to the kernel in (2). Its image under the designated truncation is unchanged. Therefore every row class modulo the chosen \(b_1^P\), and a fortiori modulo any additional normal cut \(c_1^{Q_0}\), has a genuine global invariant lift. Multiple truncations do not require estimating a cancellation between their corrections. This exact surjection is stronger than a dimension upper bound but is not a new rank claim for a later map out of the chart.

## 3. Apply it to the actual eleven-cut proof

In the [central powered criterion and onset](PAPER-II-POWERED-LOCAL-CLOSURE-2026-12-14.md#2-central-criterion-and-why-the-free-residue-approach-cannot-work), the coefficient \(H\) before multiplying by the original \([XY]^{n-q}\) has \(d_X=d_Y=q,\ d_b=d_c=n,\ A_0=n+2\delta,\ D_0=n+2\varepsilon\). Thus \(N=2n+2q,\ h=q-\delta-\varepsilon\), and the only surviving normal monomials meet
\[
 i+j+k+l=n+q+\delta-\varepsilon,\qquad 0\le k,l<P,\qquad
 P=n-q+\delta.
\]
Here \(i,j\) belong to the centers, and \(k,l\) to \(u,v\) in \(b=(1,u),c=(1,v)\). If \(h>0\), the two margins are immediate:
\[
 n-h+1-P=\varepsilon+1>0,\qquad A_0+1-P=q+\delta+1>0.
\]
In this normalized chart \([ab]^P,[ac]^P\) are unit multiples of \(u^P,v^P\). Ordinary scale factors on \(b_0,c_0,a,d\) are already removed using their fixed multidegrees, so identifying \(b_1,c_1\) with \(u,v\) neither adds terms nor changes the monomial support. The proof above works over the underlying ground field and persists after extension to the residue coefficient field. In particular the earlier degree-constrained finite certificate did not test excess artificial normal monomials within that row: these monomials are all attainable by global invariants (after reduction at this one associated prime). Their lifts need **not** obey an additional simultaneous constraint at the zero-anchor prime. The exact old powered two-prime proof and full-rank checks have not been replaced.

**Explicit first example.** Put \(q=1,n=8,\delta=\varepsilon=0\). The desired normal term for center exponents zero is \(u^4v^5\), with pole order \(h=1\). Correct it by \(-u^7v^2\), invisible modulo \(u^7\). In four-spinor polynomials this is the difference of \(X_0Y_0 b_0^4 b_1^4 c_0^3 c_1^5\) and \(X_0Y_0 b_0 b_1^7 c_0^6 c_1^2\). Its numerator in (1) has the factor \(([bd][ac])^3-([ab][cd])^3\) times a common bracket product, which is divisible by \([ad]\) via \([bd][ac]-[ab][cd]=[ad][bc]\). This is an explicit global lift, not a meromorphic normal vector.

**Scope control.** The cut margin in (3) matters when using this method. For example take degrees \(A_0=0,D_0=2\), two measured degrees \(d_b=d_c=2\) and the other two zero. Then \(h=1,\nu=1\). Truncating both normal exponents at two removes none of the two monomials of that row. The true invariant image is the one-dimensional kernel of \(E^3\), not the entire row. In this example \(P=2\) fails \(P\le A_0+1\). Likewise the unrestricted free normal module in the actual theorem still has the prior socle obstruction: our surjection concerns the **specified** invariant weight row, not all degrees in the powered quotient.

**Verification and attribution.** The [fixture](verify-paper-ii-exact-rank-one-lifts-2026-12-14.mjs) used literal divided-power binomial coefficients in a trial-divided odd prime, not the manuscript's powered center determinant. It checks 164 selected literal-quarter tuples (including the 37 formerly missing \(q=3,4,5\) inputs), 64,398 retained normal monomials counted, and in 75 collision-positive tuples verifies surjectivity on 493 actual output weight rows from 5,141 discarded-side input columns. It also checks the outside-margin obstruction. The proof is the exact frame and ordinary weight-string argument, not an inference from sampled ranks. [Howard–Millson–Snowden–Vakil, Theorems 1.1–1.2](https://arxiv.org/pdf/0909.3230#page=3) give the invariant ring generators/relations problem; [Herzog–Hibi–Hreinsdóttir–Kahle–Rauh, Theorem 3.2](https://arxiv.org/pdf/0909.4717#page=9) describes reduced binomial edge-ideal primes. Neither cited statement concerns this one-sided correction of a prescribed invariant row modulo high powers. The proof uses their classical invariant/bracket and rank-one setting but makes no priority claim. Frozen readiness B, the previous full eleven-cut rank, signed stress and the physical gap are unchanged.
