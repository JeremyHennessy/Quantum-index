# Exact four-cross hard rank from two opposed Laurent staircases

December 10, 2026 UTC · Track B · equal highest weights, characteristic zero · exact research base c8f6e625bb68e182a2ab1b98b73adb956e9bade9. Additive companion; frozen manuscript unchanged.

**Result.** The last ordinary cross pair really adds independent directions. In every previously admitted **actual hard projection**, the full projected four-range increment over the two opposite old cross ranges is exactly
\[
 \sum_{b=0}^q \min\!\bigl(2\lfloor(b+1)/2\rfloor,\ (J-2q+b-1)_+,\ (R-2q-1)_+\bigr).
 \tag{1}
\]
In the same noncyclic two-spectator elimination it gives an eighteen-cut **lower rank certificate**, raising the former sixteen-cut lower rank by 192 at \((n,K)=(40,10)\). The equal-label all-cut survivor limsup ceiling at quarter cutoff improves from \(775/1024\) (75.684%) to \(1147/1536\) (74.674%). This is not an exact eighteen- or all-cut unprojected rank. The one-third ceiling, unequal labels, and physical energies are unchanged.

## 1. All four actual source images in a common jet

Use the [previous exact three-cut reconstruction](THREE-CROSS-EXACT-HARD-RANK-INTERNAL-REVIEW-2026-12-10.md) and its same conventions: six equal weights \(n\ge29\), inclusive cutoff \(K\ge0\) with \(K\le\lfloor9n/29\rfloor\) or \(n-3K\ge4\), \(q=\lfloor K/2\rfloor\), \(k=K-((K-n)\bmod2)\), \(U=(n+k)/2\), \(R=n-U-1\), \(m=n-q\). The residue for \(k\) is in \(\{0,1\}\), including \(k=-1\) when the soft triple range is empty. Fix spectator spin \(J\in[q+1,n-q-1]\) on 45 and \(d=n+q-J\). Use the hard pair thresholds \(j_{01}\ge U+1,\ j_{23}\ge n-q\). The [actual Cartan-leading identification](OPPOSITE-CROSS-FULL-HARD-RANK-INTERNAL-REVIEW-2026-12-10.md) gives precisely the kernel of the jet in \(x=v/D,\ y=w/D\) modulo \((x^{R+1},y^{q+1})\), with \(v=t_0-t_1,\ w=t_2-t_3,\ D=t_3-t_1\). The formal rectangle is not assumed to be filled by physical states.

For clarity keep a single normalization for all four images, including the common \(Y\)-unit implicitly present if only the degree \(d\) is homogenized. Set \(x=X/(1-Y),\ y=Y/(1-Y),\ u=1-X\). To an actual homogeneous affine source of full degree \(m+d\) assign
\[
  G(u,Y)=u^{-m}(1-Y)^{m+d} f\!\left(\frac X{1-Y},\frac Y{1-Y}\right).
\]
This is an invertible change for the jet quotient (and a normalized expansion in \(Y\) over Laurent polynomials in \(u\) before \(X\) truncation for the four source ranges in use). In the raw chart, up to harmless fixed signs, their spanning columns for \(0\le a,j\le q\) are
\[
\begin{array}{c|l}
02 & (1+y-x)^m x^a y^j\\
13 & (1+y-x)^{d-a-j}x^a y^j\\
03 & (1-x)^m(1+y)^{d-a-j}x^a y^j\\
12 & (1+y)^m(1-x)^{d-a-j}x^a y^j .
\end{array}
\]
The last form is a direct repeat of the Clebsch–Gordan divisibility check, not a replacement of the spectator sector: extract \([12]^m=(D+w)^m\). The complementary difference \(t_3-t_0=D-v\) avoids both low sites. Its monomials \(v^a w^j(D-v)^{d-a-j}\) have low-site degrees exactly at most \(q\); their two high-site degrees are at most \(d-j,d-a\le n\), and \(d\ge2q+1\). Conversely in these linear difference coordinates the separate shifts of each low site force the degrees in \(v,w\) to be at most \(q\). Thus the displayed columns are the actual fourth physical soft range on the declared spectator, with no ad hoc extra states.

The joint normalized old \(02+13\) range at \(Y\)-grade \(b\) is the linear span of \(u^e\) with
\[
 e\in[0,q]\cup[-h_b,q-h_b],\qquad h_b=J-q+b.
\]
For 02 the factors \((1-Y)^{-a-j}\) are a triangular change in \(Y\) for each \(X^a\). For 13 the common normalization gives \(u^{d-m-a-j}X^aY^j\), whose \(j=b\) powers span the stated interval. This establishes the two full grade blocks already **before** the \(X\) truncation, working modulo \(Y^{q+1}\). The joint old span here and below is a linear subspace, not an ideal.

## 2. The reflection transports all tails, not just pivots

Permute \((01)(23)\). This interchanges the two old ranges and 03 with 12, fixes spectator 45 exactly, and preserves each of the two hard gates (it only switches the members within each matched pair). In the raw chart the new denominator is \(D+w-v\). In the normalized chart its coordinate substitution is
\[
 u'=\frac{1-Y}{u-Y},\qquad Y'=-\frac{Y}{u-Y}.
\]
The homogeneous factor from changing \(D\) has the **full** degree \(m+d\), not the residual degree alone. The exact action on the normalized function is
\[
 (\mathcal R G)(u,Y)=u^{-m}(u-Y)^d(1-Y)^m\,G(u',Y').
 \tag{2}
\]
This follows by substitution into the displayed normalization, using \(1-Y'=u/(u-Y)\). It preserves each monomial jet ideal: \(X'=-X/(u-Y)\) and \(Y'=-Y/(u-Y)\), with unit denominators at the jet origin. Before the \(X\)-jet, (2) is also a well-defined involution on Laurent polynomials in \(u\) modulo \(Y^{q+1}\), by the finite expansions of units there. It preserves the whole old linear span because it permutes the two actual source spaces just computed.

For 03 the verified pre-jet staircase works in \(\mathbb C[u,u^{-1},Y]/Y^{q+1}\) modulo that old span. Its representatives retain only terms \(u^{t-j}Y^j\) with
\[
 T_0=\max(0,2q-J+1),\quad T_0\le t<q,\quad j>t .
\]
All these exponents are negative and outside the old intervals. The complete leading exponents at grade \(b\) are \(-1,\ldots,-L_b\), where \(L_b=\min(\lfloor(b+1)/2\rfloor,(b-T_0)_+)\); higher-grade terms are present. This is precisely the previous total-degree elimination and invertible binomial pivot, not a new assumption about the rest of a 03 column.

Formula (2) sends a leading \(u^eY^b\) to \((-1)^b u^{q-h_b-e}Y^b\) plus higher grades. It sends the full above-hole representative into the hole, too. For any accepted 03 monomial \(e=t-j<0\), its terms at grade \(b\ge j\) have exponents
\[
 e'=q-h_b-e+\ell,\qquad 0\le\ell\le b-j.
\]
Indeed (2) reads \((-1)^jY^j u^{-m}(u-Y)^{d-e-j}(1-Y)^{m+e}\); \(\ell\) counts the power taken from the last factor. The smallest possible \(e'\) is at least \(q-h_b+1\), while its largest is \(d-m-t=2q-J-t\le-1\). Thus **all** fourth-range residual terms, not only their leading terms, lie in the genuine grade hole. Working modulo the old source span is legitimate because (2) preserves it. This upper support is essential; counting reflected leading weights alone would only give a lower bound.

## 3. Exact rank: full-hole and separated-front regimes

Let \(g_b=(J-2q+b-1)_+\) be the number of Laurent exponents in the hole, and \(C=(R-2q-1)_+\) the spare \(X\)-jet capacity when it is nonempty. The reflected leading exponents approach the same hole from the other end. Hence the combined leading distinct exponents cover exactly \(\min(2L_b,g_b)=\min(2\lfloor(b+1)/2\rfloor,g_b)\) choices, regardless of overlap. For the equality, if \(J\le2q+1\) then \(g_b=(b-T_0)_+\) (including equality at \(2q+1\)); above that threshold \(L_b=\lfloor(b+1)/2\rfloor\) and \(g_b\ge b+1\). Whenever the hole is nonempty, both old intervals are disjoint and total \(2(q+1)\). Jet vectors in distinct powers of \(u\) have rank given by the consecutive derivative Vandermonde; applied modulo those two full old blocks it caps the joint leading gain at C and attains that cap whenever enough exponents are present. Grade-by-grade elimination gives the lower bound (1) simultaneously.

For the upper, there are two cases, both before taking any new physical limit:

- \(J\le2q+1\). One has \(g_b\le b\le2\lfloor(b+1)/2\rfloor\). All residual terms lie in the grade holes as shown in §2. After the \(X\)-jet the image of the whole direct sum of holes has dimension exactly \(\sum_b\min(g_b,C)\) by the same Vandermonde applied separately in each grade. The two fronts already attain this bound.
- \(J\ge2q+2\). Here \(g_b\ge b+1\) and the fronts are disjoint, including the endpoint \(g_b=2\lfloor(b+1)/2\rfloor\) when it occurs. The combined source is generated before truncation by exactly two copies of the previously accounted 03 staircase basis, with \(2\lfloor(b+1)/2\rfloor\) leading vectors at each grade. Its rank cannot exceed that count when the \(X\)-cap is never met. Otherwise at the first saturated grade and every later grade the joint pivots already span the full C-dimensional formal quotient grade. Descending induction from \(b=q\) subtracts leading coordinates using the already spanned later grades, so omitted tails cannot add directions. Earlier grades use at most their original number of basis vectors. This gives the sum with the cap in (1) even in a narrow hard rectangle.

This proves exactness of the joint four-range projected increment in all admitted cases. More explicitly, subtracting the independently exact third projected rank gives the exact *fourth* increment in each stated projection; it is positive whenever the two fronts together occupy more usable hole positions than one. Overlap at low \(J\) reduces it. Neither statement bounds the rank of the unprojected union from above.

## 4. A compatible eighteen-cut certificate and its scale

Use the same ordering as in the [verified three-cut lift](THREE-CROSS-EXACT-HARD-RANK-INTERNAL-REVIEW-2026-12-10.md#4-check-simultaneous-use-numerical-endpoints-and-scope): first clear the enlarged spectator family 01 (soft cross 24) at the old two intact hard thresholds \(n-q\). The two ordinary spectator spins are below that threshold, including all their new vectors on 45 and 23; hence they do not change the first elimination. Next use the ordinary families with the asymmetric \(U+1\) threshold only on the already cleared 01 side and the intact threshold on the opposite spectator's pair. The old nine-cut space and the other ordinary family continue to vanish in the respective projections. The genuinely new cross is 12 in family 45 and 14 in family 23 under \((0,1,2,3)\mapsto(0,1,4,5)\). These are distinct additional cuts. Count both copies in their actual orthogonal spectator grades rather than independently choosing incompatible projected quotients.

Writing \(t_b=\min(2\lfloor(b+1)/2\rfloor,C)\), the simultaneous addition to the old fourteen-cut lower certificate is exactly the certificate value
\[
 \Delta^{\rm cert}_{18\mid14}
 =2\sum_{b=0}^q
     \left[t_b(n-3q+b-2)-\frac{t_b(t_b-1)}2\right].
\]
This sums the exact projection (1) over compatible \(J\), with the usual rising ramp until the cap and the stated maximal hole length. It is the **lower rank certificate** on the full cut system. The fourth alone adds the difference from the old corresponding sixteen-cut certificate, at \((40,10)\) \(660-468=192\); at the saturated \((29,9)\) no increment is claimed. In an actual narrow sector \((n,K,J)=(31,8,26)\), the two/three/four ranks are \(50,56,58\); in a low-spectator sector \((30,5,5)\) they are \(18,20,21\).

If \(K/n\to\alpha\le1/3\), put \(z=\alpha/2\), \(D_c=(1-3\alpha)/2\), \(t(x)=\min(x,D_c)\). Divide by \(D_n=((n+1)^3+(n+1))/2\) to get the leading increment (above 14)
\[
 4\int_0^z [t(x)(1-3z+x)-t(x)^2/2]\,dx .
\]
At the quarter cutoff \(z=D_c=1/8\) this equals \(2z^2-(16/3)z^3=1/48\). The old fourteen-cut ceiling \(393/512\) thus becomes \(393/512-1/48=1147/1536\); the improvement over the sixteen-cut ceiling is \(31/3072\). At one third \(D_c=0\), so the former \(43/72\) ceiling is unchanged. No claim about unequal labels, the four still-unpaid all-split triple families or remaining cuts, or any low physical transfer energy follows.

**Verification and attribution.** [Driver](verify-four-cross-opposed-staircases.mjs) constructs all raw columns in the original \(x,y\) chart and eliminates them in two prime fields, independently of the reflection and filtered proof. It checked 20,929,720 matrix entries, 609 systematic cases plus two explicit cases, 300 strict fourth gains (136 in the low-gap regime and 92 in narrow rectangles), and 571,591 grade checks of the finite ramp formula. Modular checks furnish lower certificates and stress tests, not characteristic-zero upper proofs; the exact conclusions use the analytic hole and saturation argument. [Fuchs–Jarvis–Rudolph–Schmidt, §4.1](https://arxiv.org/pdf/1803.11077#page=26) gives full recoupling with 9j coefficients, while [quasicharacter recoupling](https://arxiv.org/abs/2007.04855) gives primitive 9j-based couplings for the broader invariant ring. These standard full change-of-basis constructions do not assert the capped four-range union rank in this actual hard quotient. The binomial minors and character calculus were separately credited in the [three-range priority audit](THREE-CROSS-PROJECTED-RANK-PRIORITY-2026-12-10.md). The new claim is the two opposed Laurent families in the same capped projection; no established scientific-priority claim, separate referee acceptance, or manuscript release. Readiness remains B.
