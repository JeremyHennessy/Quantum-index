# Exact capped far-endpoint rank in the scalar narrow shift family

December 9 UTC · Track B · additive. The [parameter-field calculation](EXTREME-PAIR-GAP-OBSTRUCTION-2026-12-09.md) detects zero contribution when the endpoints are very far apart, but misses actual polynomial restrictions in the intermediate range. For the scalar-gap family `q=w≥2,\ s=0`, the two **original** parameter caps are now exact. A new necessary divisibility factor appears as soon as the outer assignment fails; a literal primitive lift attains every seed with that factor. No application to the separate large-margin positive-volume or full 25-cut family is asserted.

## 1. Result with both original caps

Use the [all-shift polynomial chart](JOINT-RANK-ALL-CONSECUTIVE-SHIFTS-ALL-JETS-AND-WIDTHS-2026-12-08.md), with \(a=q+d+I,\ c=q+K,\ I+K=q\) and \(I,K\ge1\). Let \(u=T-q,\ v=J-2q-d\), and write \(\mathcal P_{i,j}\) for the polynomials in the external \(A,b\) parameters of separate degree at most \(i,j\), zero if either cap is negative. The full gap seeds are \(W=b^d X^IY^K f(A,b)\) with \(f\in\mathcal P_{u,v}\). Set \(D=A(1+b)^2\). For \(2\le d\le2q+1\) the exact far-endpoint seed image in the original caps is
\[
 D^\ell \mathcal P_{u-\ell,\,v-2\ell},\qquad \ell=(d-q-1)_+ . \tag{1}
\]
For \(d\ge2q+2\) it is zero. All other pair relations have zero homogeneous-gap image by the [exact proper-interval formula](PROPER-INTERVAL-GAP-QUOTIENT-2026-12-09.md); every gap-free relation already comes from neighboring pairs. Hence the dimension of the true relation space modulo the span of **all** pairs is exactly full gap dimension \((u+1)_+(v+1)_+\) minus the dimension in (1), or full dimension in the very far case. This conclusion needs no commutation assumption.

## 2. Necessity: homogeneous truncation before parameter localization

Let \(\alpha=A(1+b)+b,\gamma=b[A(1+b)-1],\gamma_0=\gamma/b,\ Z=\alpha X+\gamma Y,\ H=X-Y,\ G=D-Z\). As in the previous reduction, the two high endpoint triangles have factors \(X^IY^K X^d\) and \(X^IY^K Y^d\). Their remaining factors \(R_0,R_d\) have separate spatial degrees \(\le q\) and homogeneous degrees from \(q\) to \(2q\). Decompose \(R_{i,t}\) in degree \(q+t\), \(0\le t\le q\). On \(G=0\), divide the actual cleared high relation by the common factors \(H^d X^IY^K b^d /D^d\). The exact required expression is
\[
 \alpha^d X^d R_0+(-\gamma_0)^d Y^d R_d=-D^{d+q}f .
\]
Homogenize this equality to degree \(d+2q\) by powers of \(Z/D\) and clear \(D^q\), giving the literal polynomial equality
\[
 \sum_{t=0}^{q}D^t Z^{q-t}
 [\,\alpha^d X^d R_{0,t}+(-\gamma_0)^d Y^d R_{d,t}\,]
 = -Z^{d+2q}f.                                             \tag{2}
\]
This is an equality, not a residue used in the wrong coefficient ring: its two homogeneous sides agree on \(Z=D\) over \(\mathbb Q(A,b)\), and every point with \(Z\ne0\) can be scaled onto that affine line. The resulting identity holds over \(\mathbb Q[A,b]\).

For any \(1\le j\le\min(q+1,d-q-1)\), reduce (2) modulo \(D^j\) first, removing terms with \(t\ge j\). Only now cancel the common factor \(Z^{q-j+1}\): this cancellation is legitimate in the quotient because \(D=A(1+b)^2\) and \(Z\) is divisible by neither \(A\) nor \(1+b\). Thus \(Z^{d+q+j-1}f\) must be in the ideal \((X^d,Y^d,D^j)\). Its coefficient of \(X^{d-1}Y^{q+j}\) is \(\binom{d+q+j-1}{d-1}\alpha^{d-1}\gamma^{q+j}f\); both spatial exponents are below \(d\). Neither \(\alpha\) nor \(\gamma\) has a common irreducible factor with \(D\): at \(A=0\) the two values are \(b,-b\), and at \(b=-1\) they are \(-1,1\). The indicated coefficient must therefore carry all \(D^j\) factors in \(f\) itself. Taking \(j=\ell\) proves the required divisibility when \(d\le2q+1\), and gives precisely the additional losses \(\ell,2\ell\) in the separate degree caps. When \(d\ge2q+2\), even the parameter field cannot produce a nonzero constant with multipliers of degree \(\le2q\): the \((1-t)^{-d}\) residue modulo \(t^d\) has nonzero degree \(d-1\). These are distinct obstructions.

## 3. Sufficiency: pay every literal spatial and parameter slot

Let \(f=D^\ell f_0\) with \(f_0\) in the space in (1). On \(G=0\) put \(x=\alpha X,\ y=\gamma Y\), so \(x+y=D\). Expand \(-f_0(x+y)^{d+q+\ell}\). Since \(d+q+\ell\ge2d-1\), each term contains \(x^d\) or \(y^d\); assign terms containing both to either endpoint once. After taking out that endpoint power a monomial has total degree \(q+\ell\) in \(x,y\). If its \(x\)-exponent \(p\) exceeds \(q\), write \(x^p=x^q(D-y)^{p-q}\). If its \(y\)-exponent exceeds \(q\), use \(y^q(D-x)^{p-q}\) instead. They cannot both exceed \(q\), since \(\ell\le q\). The resulting powers in both \(x,y\) are at most \(q\), and their combined spatial degree is at least \(q\), with a possible extra power of \(D\). These are exactly the reflected triangle coordinates rather than arbitrary polynomials on the affine line.

The first endpoint \(x^d=\alpha^d X^d\) needs no further factor. The second \(y^d=\gamma^dY^d\) is \((-b)^d(-\gamma_0)^dY^d\), so its remaining factor can pay an extra \(b^d\) and fixed sign. Every residual product in \(x,y,D\) is homogeneous of degree \(q+\ell\) before substituting their parameter coefficients. Each factor contributes at most one A degree and two b degrees. Multiplying by \(f_0\) and the specified endpoint \(b^d\) gives the original \(T=q+u\), \(J=2q+d+v\) bounds exactly. Multiplying back the spatial factors gives the actual high halves, not rescaled replacement triangles. Subtract each high half's own Taylor polynomial through \(q\) at \((1,1)\). On the graph line, the high cleared expression after dividing by \(H^d\) is proportional to the desired \(W\) of degree \(q\) in its affine variable, so its entire restriction cancels. Since \(G\) is primitive, Gauss's lemma gives a polynomial quotient in the original ring. As in the [complete lift](JOINT-RANK-ALL-CONSECUTIVE-SHIFTS-ALL-JETS-AND-WIDTHS-2026-12-08.md#5-literal-general-lift-with-separate-taylor-jets), adding \(Z^q H^d W\) to the high product gives a divisible high piece starting at degree \(d+2q\). Removing that quotient and the prescribed gap leaves only quotient degrees \(\le q+d-1\) by degree addition. This certifies the claimed seed, not just the vanishing of the combined relation.

For example \(q=2,d=4,I=K=1,T=2,J=8\) is the **first** unsupported far width: a field calculation admits a constant but the actual caps forbid \(D\). Exactly one relation direction therefore cannot be generated by pairs, and the earlier sparse lift supplies it using three positions. At \(T=3,J=10\) in the same spatial example there are six gap directions, exactly one outer-pair direction, and five genuinely non-pair directions. Both assertions are analytic; no modular extrapolation is involved.

The ordinary inverse-jet obstruction is classical, e.g. Fricain, Hartmann, Ross and Timotin, [Lemma 2.12 and Corollary 2.13](https://arxiv.org/pdf/2205.00740#page=8). The program-specific result is the exact two-parameter divisibility filtration induced by the original support triangles and the literal capped reverse lift. This is not a certification of novelty; the full graph embedding, positive Taylor depths with nonconstant gap seed, large-margin outside-cut rank and separate referee remain open. Frozen manuscript and readiness B unchanged.

[Executed fixture](verify-capped-scalar-outer-gap.mjs): 896 literal lifts checked, 30,184 high-support and parameter-cap checks, 22,848 exact integer graph/Taylor coefficients, 249 forbidden coefficients and 7,722 finite cap dimension checks. These substantiate the all-scale algebra; they do not replace it or establish physical energy bounds.
