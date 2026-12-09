# A cubic cross-pair increment and a stronger full-family survivor upper bound

December 9, 2026 UTC · Track B, characteristic zero, additive. The [quadratic prefix result](CROSS-SPIN-QUADRATIC-NINE-CUT-INCREMENT-2026-12-09.md) used one companion spin for each retained cross spin. A rectangle of two genuine hard matched projections now detects the **entire** soft cross-pair range in each eligible spectator grade. Three selected cross pairs give a simultaneous cubic increment after the same nine-cut base. This improves the asymptotic upper bound for the surviving fraction of **all** cuts at the quarter cutoff. It is a bound, not the exact survivor fraction, and has no physical spectral implication.

## 1. The actual complete rectangular projection

Let \(n\ge29\), \(0\le K\le\lfloor9n/29\rfloor\), \(q=\lfloor K/2\rfloor\), and \(k\ge0\) be the largest integer at most \(K\) of parity \(n\). Work in the invariant part of \(V_n^{\otimes 6}\) in the multihomogeneous spinor model. The three fixed matched pairs are \(01,23,45\); spins \(j\) are integers \(0,\ldots,n\), with highest weights \(2j\).

For two \(n\)-carriers the exact spin range \(j\le d\) is multiplication by the invariant bracket power \([ij]^{n-d}\) of the two degree-\(d\) carriers. The image is injective since the polynomial ring is a domain, contains exactly the desired irreducibles by Clebsch–Gordan, and retains the exact other degrees. This is standard \(\mathrm{SU}(2)\) invariant mathematics, not claimed as new; see [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/math/0505096) for the bracket model.

Let \(H_{01},H_{23}\) project the corresponding matched pair onto \(j\ge n-q\). Their product is the actual hard rectangle. Suppose a vector \(F\) in the soft crossed \(02\) range is annihilated by this product. By commuting the two **disjoint matched** projections, not the crossed projection, one has
\[
 F=(I-H_{01})F+H_{01}(I-H_{23})F.
\]
The left summand is divisible by \([01]^{q+1}\) and the right by \([23]^{q+1}\). Indeed the upper label in either removed range is \(n-q-1\), and the independent matched projection cannot change the bracket factor on the other two sites. No inverse statement about arbitrary ideals in the multidegree is needed.

Write \(F=[02]^{n-q}G\), where \(G\) has separate degree \(q\) at 0 and 2 and the unchanged exact degrees at all other sites. Dehomogenize all spinors by \(z_i=(1,t_i)\); this is faithful for these separately homogeneous polynomials. Use
\[
  v=t_0-t_1,\qquad w=t_2-t_3,\qquad D=t_3-t_1
\]
and keep \(t_1,t_3,t_4,t_5\) as independent base coordinates. The two discarded matchings imply
\[
 0=(D+w-v)^{n-q}G
  \pmod{(v^{q+1},\,w^{q+1})}
\]
over the integral domain \(\mathbb C[t_1,t_3,t_4,t_5]\). The constant coefficient \(D^{n-q}\) is a nonzero element of that domain. The smallest nonzero total jet degree of \(G\) in the rectangle would survive, with all its coefficients multiplied by \(D^{n-q}\); no higher term can cancel it. Thus the residue of \(G\) is zero. But \(G\) itself has degree at most \(q\) separately in \(v\) and \(w\), because the shifted sites are exactly the two reduced-degree sites. Therefore the genuine \(G\), and hence \(F\), is zero. No assumption of \(D\) being everywhere invertible, localization of the actual source spaces, or change of multidegree is used. Collapsing the two distinct base points would invalidate the test.

This gives injectivity of the actual simultaneous rectangle on the entire soft \(02\) range, and remains injective on every fixed spectator grade \(J=j_{45}\), since \(45\) is untouched. Relabel to obtain one crossing choice per spectator.

## 2. Simultaneous increment in the same nine-cut quotient

Let \(B_9\) be the exact rank sum from the three matching pairs and six one-split triples, as in the [nine-cut theorem](EXACT-NINE-CUT-MATCHING-RANK-2026-12-09.md). On any selected above-rectangle row with spectator \(J>q\), all matched spins are hard, and \(n-q>U=(n+k)/2\). A one-split triple requires **two** intact matched spins in \([(n-k)/2,U]\). There is at most one here, even when the spectator itself is in that interval. Hence the whole \(B_9\) is invisible. These rows are allowed triangles since the difference of the two high spins is \(\le q<J\) and their sum is \(\ge n\ge J\).

For each of three spectator choices retain \(q+1\le J<n-q\): the two other spin slots in the tested rectangle are high, so all vectors from the other ordinary spectator groups are invisible there. In one family only also admit \(n-q,\ldots,n\); the other families still vanish in its entire rectangle, so eliminate the enlarged family first and then the other two. Separate grades of the same family have distinct spectator support. This is one simultaneous rank proof in the real quotient, not addition of unrelated marginal ranks. For instance choose \(02\) with spectator \(45\), \(04\) with spectator \(23\), and \(24\) with spectator \(01\); these are three different actual soft cross-pair cuts.

At fixed \(J\), the cross spins \(r\) and \(s\) are the spins on the two nonspectator cross pairs, with \(0\le r\le q\) and \(J-r\le s\le\min(J+r,n)\). Coupling to \(J\) and then to the spectator singlet has multiplicity one. At ordinary \(J\) this gives \((q+1)^2\) directions, and at \(J=n-t\), \(0\le t\le q\), it gives \((q+1)^2-\binom{q-t+1}{2}\). Thus if \(P\) is the sum of just the three selected crossed ranges,
\[
 \dim((B_9+P)/B_9)\ \ge\ R_{\mathrm{cross}}=
 3(n-2q-1)(q+1)^2+(q+1)^3-\binom{q+2}{3}.
\]
The duplicate all-high part is counted for one family only. Add \(R_{\mathrm{cross}}\) to the **exact** nine-cut rank, not to the earlier linear, quadratic, 17-cut or 19-cut lower bounds. At \((n,K)=(29,9),(32,9),(58,18)\) this contributes \(1605,1830,12535\), giving combined rank at least \(4805,4925,35225\).

## 3. Consequence for all cuts at fixed positive cutoff ratio

Let \(K/n\to\alpha\in(0,9/29]\) within the closed scope, so \(q/n\to\beta=\alpha/2\). The matched triple-spin coordinates live in the triangle region of the unit cube, volume \(1/2\); independently the exact singlet dimension is \(((n+1)^3+(n+1))/2\). One soft coordinate has volume \(\beta^2-\beta^3/2\): for fixed \(x\le\beta\), remove the triangle \(y+z<x\) from the strip \(|y-z|\le x\). Two soft coordinates have volume \(2\beta^3/3\), integrating \(2\min(x,y)\); all three have \(\beta^3/2\). Inclusion–exclusion gives volume \(3\beta^2-3\beta^3\) for the matching sum. Thus its rank fraction tends to \(6\beta^2-6\beta^3\). The exact six triple increments give \(2\alpha^3\) in the same normalization, and \(R_{\mathrm{cross}}\) contributes \(3\alpha^2/2-31\alpha^3/24\). Together they yield
\[
 \limsup_{n\to\infty}
 \frac{\dim\bigcap_{\text{all tested cuts}}\ker P_{\rm cut}}{\dim\operatorname{Inv}(V_n^{\otimes6})}
 \ \le\ 1-3\alpha^2+\alpha^3/24 .
\]
The operator kernel is the orthogonal complement of the sum of cut ranges, even for noncommuting projectors. The full family contains this specified twelve-cut subfamily. At \(\alpha=1/4\), the upper bound \(1249/1536=0.81315104\ldots\) improves the frozen manuscript's \(53/64=0.828125\). This is strictly an asymptotic **upper bound** at that cutoff and does not alter the established lower bound. At \(9/29\) it is about \(0.712304\), a different cutoff and not directly comparable to the quarter numerical bound.

## 4. Independent calculations and scientific limits

The [verification](verify-cubic-cross-spin-rectangle.mjs) builds explicit highest weight vectors by separate polarization of a crossed transvectant, then checks 72 polarized jet matrix ranks over two primes, 276 spectator counts, 96,993 projected row/support checks and 8,853 cutoff cases. The duplicate-column control computes rank loss; the collapsed-base control verifies the degree condition making all such jets vanish. The argument in Sections 1–3 is characteristic-zero algebra; the finite fixtures do not replace it. The [separate internal referee](CUBIC-CROSS-SPIN-INTERNAL-REFEREE-2026-12-09.md) upheld the result; proof-level nearest literature comparison remains open. The result removes the stretched-spin restriction in the nine-cut quotient and supplies a leading-size rank gain with its coefficient; it neither determines the full 25-cut rank nor implies any low physical energy or mass gap. Frozen manuscript bytes and readiness B remain unchanged.
