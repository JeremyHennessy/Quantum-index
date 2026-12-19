# Positive-characteristic cycles survive all eleven literal cuts

December 19 UTC · Track B, additive scope check. We close the [triangle result's](PAPER-II-B2-FROBENIUS-TRIANGLE-2026-12-18.md) explicit caveat about extra boundaries in the full eleven-cut family. For every prime \(\ell\) there are infinitely many literal equal-label grades where its polynomial intersection complex has at least \(\binom{q+2}{3}\) independent degree-one homology classes. This is not a statement about modular SU(2) projectors, the characteristic-zero theorem, or physical energies.

## Setup and boundary detector

Work over any field of characteristic \(\ell\). Set \(m=\ell^k\ge7\), \(q=\lfloor m/7\rfloor\), \(n=m+q\); it follows that \(q=\lfloor n/8\rfloor\) and \(m=n-q\). At equal labels the eleven edges are \(XY\), \(Xi,Yi\) for \(i=a,b,c,d\), and \(ab,ac\). Define \(U_e\) as the degree-\((n,\ldots,n)\) invariant polynomials divisible by \([e]^m\). In degree one use the direct sum of the \(U_e\) with differential given by summation. The degree-two differential sends each pair intersection to its two coordinates with opposite signs. This is the literal polynomial complex, not a semisimple reinterpretation.

Project to the \(XY\) coordinate, divide by the prescribed \([XY]^m\), and evaluate \(a=(1,0)\), \(d=(0,1)\), \(b=(1,u)\), \(c=(1,u+w)\), leaving \(X,Y\) formal. Finally reduce modulo \((u^m,w^m)\). This sends **every** full-graph degree-two boundary to zero. Any pair involving \(XY\) and a spoke has zero intersection because the two distinct prime brackets would require degree at least \(2m>n\) in a shared center. The only disjoint edges present are \(ab,ac\); quotienting the \(XY\)-coordinate by \([XY]^m\) preserves their divisibility by primality. Their powers specialize to \(u^m,(u+w)^m=u^m+w^m\) and hence vanish. Every pair not involving \(XY\) projects to zero from the outset. Division occurs in the original polynomial ring before evaluation; no evaluation denominator is used.

## Independent classes

Use the original signed Frobenius cycle in coordinates \(XY,Xa,Ya\),
\[
 ([XY]^m[ad]^m,\ -[Xa]^m[Yd]^m,\ [Ya]^m[Xd]^m).
\]
It sums to zero by Plücker and remains a cycle when embedded in all eleven coordinate slots. For \(0\le l<q\), \(i,j\ge0\), \(i+j\le l\), multiply it by
\[
 H_{l i j}=[bc]^{m-q+l}[Xd]^i[Yd]^j[Xb]^{q-i}[Yc]^{q-j}
 [ab]^i[ac]^{q-l+j}[bd]^{q-l}[ad]^{l-i-j}.
\]
All exponents are nonnegative and the carrier degrees in order \(X,Y,a,b,c,d\) are \(q,q,q,n,n,q\); multiplication exactly restores the common final degree n. Each cycle therefore lies in the original unaltered full complex.

Let \(\xi=X_1-uX_0,\ \upsilon=Y_1-uY_0\). This is a triangular polynomial change of variables, also after truncation. In the detector, the first nonzero possible \(w\)-degree of the cycle indexed by \(l,i,j\) is \(m-q+l<m\), with coefficient, up to a unit sign,
\[
 u^{q-l+i+j}\,X_0^i\xi^{q-i}Y_0^j\upsilon^{q-j}.
\]
Indeed \([bc]=w,\ [ad]=[bd]=1,\ [ac]=u+w,\ [Xb]=-\xi,\ [Yc]=-\upsilon+wY_0\). The \(u\)-exponent is at most \(q<m\), so this is a nonzero coefficient in the quotient. At fixed l these coefficients are distinct monomials. Taking the least l in any nontrivial linear combination proves independence in the detector and hence in full degree-one homology. The count is \(\sum_{l=0}^{q-1}\binom{l+2}{2}=\binom{q+2}{3}\). Its ratio to the characteristic-zero six-carrier reference dimension tends to \(1/1536\) on each prime-power sequence. This is a lower bound, not a proposed exact modular dimension.

## Scope, attribution and next consequence

The bracket relations are classical; compare [Howard–Millson–Snowden–Vakil §1.2–1.4](https://arxiv.org/pdf/0909.3230#page=2). The ordinary Frobenius ideal-power mechanism is already in [Hernández–Teixeira–Witt §2.1](https://arxiv.org/pdf/1802.02705#page=5). The additional check is the actual eleven-edge boundary detector and explicit cubic family on the literal admissible degrees, not a claim of priority for general Frobenius syzygies. [Exact fixture](verify-paper-ii-b2-eleven-cut-frobenius-homology-2026-12-19.mjs): 22030 tests signs, carrier degrees, nilpotent pivots and the independent count. The proof uses leading coefficients in the quotient, not a numerical rank extrapolation.

Full-complex exactness in positive characteristic is false, not merely unproved for a triangle. This still does **not** identify a rank loss in the summation map alone: homology can reflect a change in either differential. A sharp rank attribution would also need to bound the change of the pair-boundary map. The frozen characteristic-zero manuscript and reading of physical Gauss singlets remain unchanged; readiness B. Track A's actual marked Wilson transport remains separately open.
