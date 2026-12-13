# Paper II: exact original eleven-cut rank in a linearly growing window

December 13, 2026 UTC · Track B2 · exact base 0b8912507634993e96ee9722c10e9afd82226e28. Additive internal proof; the frozen manuscript and readiness B are unchanged.

**Theorem.** For six equal integer highest weights \(n\) and inclusive pair cutoff \(K\), let \(q=\lfloor K/2\rfloor\), \(s=q+1,\ m=n-q\). Take the actual eight center–leaf cuts, the two disjoint leaf chords \(ab,cd\), and the central cut \(XY\). For every \(q\ge0\) and
\[
                         n\ge10q+7
\]
their span in the original \(SU(2)\) invariant space has exact rank
\[
 11R_2-23J_2+5D_q,\quad
 R_2=(n+1)(q+1)^2-\tfrac12q(q+1)(q+2),\quad
 J_2=(q+1)^2+\tfrac13q(q+1)(2q+1),\quad
 D_q=\tfrac12((q+1)^3+q+1).
\]
The degree-specific two-image debit is zero. This is not a claim that the chart module vanishes: its nonzero local classes at the correct torus weight, and all their checks, still stand. The proof first pays an intersection of two reverse differential images at their *original four leaf degrees*, then independently descends the remaining bounded poles. It reaches every limiting \(K/n<1/5\) for this eleven-edge graph, not the full family or the quarter-cutoff problem.

## 1. Two actual chord representatives and individual degree constraints

Let \(S\) denote the sum of the eight original subspaces divisible by the spoke powers \([Zi]^m\) for \(Z=X,Y\), \(i=a,b,c,d\), and write \(x=[ab],y=[cd]\). All polynomial operations below are on genuine binary spinors over characteristic zero. In particular \(A=U_{ab}\), \(B=U_{cd}\) are the original invariant spaces divisible by \(x^m,y^m\), respectively, by multiplicity-free pair fusion. Suppose a common class modulo \(S\) has actual representatives \(x^mP,y^mQ\). Then \(P\) has leaf degrees \((q,q,n,n)\), \(Q\) has \((n,n,q,q)\), and both center degrees are \(n\).

For a pair \(I\) of leaves put
\[
 L_I=\prod_{u\in I,Z\in\{X,Y\}}(u\cdot\partial_Z)^s.
\]
It decreases each center degree by \(2s\) and increases each indicated leaf degree by \(2s\). The two maps commute and their product kills every actual spoke, including its arbitrary coefficient polynomials in the declared original degrees: the \(s\)-th directional derivative annihilates that binary slot's exact degree-\(n\) power range. These maps differentiate only centers, so
\[
 x^m L_{ab} L_{cd}P=y^m L_{cd}L_{ab}Q.
\]
The determinant powers are coprime in the original polynomial ring. Moreover \(L_{ab}\) is injective on degrees \((q,q,n-2s,n-2s)\) in \(a,b,X,Y\). Indeed each of four slot-raising arrows is injective when donor degree minus recipient degree is at least \(s\), by the finite \(\mathfrak{sl}_2\) string decomposition; in the order \(aX,bX,aY,bY\) the worst difference is \(n-4s-q\ge s\). The identical claim holds for \(L_{cd}\) on the other block. This is injectivity of a complex-linear map of the four designated slots, not a generic-leaf claim. Extend scalars in the other two leaves and reduce modulo their bracket power: the left inverse of the finite matrix still works over the quotient ring. Therefore
\[
 L_{cd}P=y^mP_0,\qquad L_{ab}Q=x^mQ_0
\]
in the original polynomial ring, with \(P_0\) of leaf degrees \((q,q,d,d)\), \(Q_0\) of \((d,d,q,q)\), where \(d=q+2s\) and center degrees \(n-2s\). There is a common vector \(H=L_{ab}P_0=L_{cd}Q_0\), of leaf degrees \((d,d,d,d)\) and center degrees \(k=n-4s\). The next step proves outside any local leaf chart that
\[
 \operatorname{im}L_{ab}\cap\operatorname{im}L_{cd}=\operatorname{im}(L_{ab}L_{cd})
 \tag{1}
\]
in precisely these input/output degrees, the latter with both input center degrees \(n\) and all input leaf degrees \(q\).

## 2. Reverse arrows on the center base: the global image intersection

Use the full multihomogeneous spaces first, not just their invariant parts. In the monomial factorial/Fischer pairing the adjoint of \(u\cdot\partial_Z\) is \(Z\cdot\partial_u\). The adjoints now change leaf degrees by differentiation and treat the centers as coefficients. Work on \(T=\mathbb P^1_X\times\mathbb P^1_Y\). For each leaf define a bundle map
\[
 \alpha_u:E_u=V_d\otimes\mathcal O_T
   \longrightarrow F_u=V_q\otimes\mathcal O_T(s,s),
 \quad (X\cdot\partial_u)^s(Y\cdot\partial_u)^s .
\]
At every point, even \(X=Y\) projectively, this is onto: its fiber transpose multiplies by the product of two nonzero linear forms to power \(s\) in a binary polynomial ring. Let \(\mathcal K=\ker\alpha_u\), of rank \(2s\).

Here is a uniform filtration of \(\mathcal K\), including coincident centers. In the product of \(T\) with the dual leaf line, the two linear equations in the transposed multiplication define degree-one graph divisors \(D_X,D_Y\). Using the nonzero linear-form pairing rather than the determinant just changes the opposite graph convention by a fixed invertible linear map. Let \(D=sD_X+sD_Y\). The multiplication sequence for \(\mathcal O_D(d)\) has left term \(\mathcal O_T(-s,-s)\boxtimes\mathcal O_{\mathbb P^1}(q)\). Push down to \(T\); this left term has zero higher fiber cohomology and the divisor is finite over \(T\). Hence \(\mathcal K\) is the dual of \(\pi_*\mathcal O_D(d)\). The exact divisor sequence
\[
 0\to\mathcal O_{sD_Y}(d)(-sD_X)
  \to\mathcal O_D(d)\to\mathcal O_{sD_X}(d)\to0
\]
holds also where the graphs meet (cancel the local Cartier generator in the ambient ring). Filter the two thick graphs by successive powers of their single defining equation. Their pushed-down filtrands, before duality, are \(\mathcal O_T(d-2j,0)\) and \(\mathcal O_T(-s,d-s-2j)\), \(0\le j<s\): restricting the graph equation lowers the base-direction and leaf-direction degree simultaneously. Thus every line in the dual filtration of \(\mathcal K\) has both degrees at least \(-d\). No decomposition into disjoint fibers was used at \(X=Y\).

For a pair, set \(E_{ab}=E_a\otimes E_b\), \(F_{ab}=F_a\otimes F_b\), and \(\mathcal K_{ab}=\ker(\alpha_a\otimes\alpha_b)\). The two-step filtration has pieces \(\mathcal K_a\otimes E_b\) and \(F_a\otimes\mathcal K_b\), so its line filtrands still have bidegrees at least \((-d,-d)\). The same applies to \(cd\). On bundles the kernel of the full product map is the sum
\[
 \mathcal K_{ab}\otimes E_{cd}+E_{ab}\otimes\mathcal K_{cd};
\]
the intersection is exactly \(\mathcal K_{ab}\otimes\mathcal K_{cd}\). This follows in a local splitting of the two bundle surjections, or by right exactness for the tensor quotient. The latter intersection twisted by \(\mathcal O_T(k,k)\) has a filtration by line bundles with both degrees at least \(k-2d=n-10q-8\ge-1\). Every such line has zero \(H^1\) by the cohomology of \(\mathbb P^1\) and Künneth. Filtration exactness gives \(H^1=0\) for the intersection. The bundle kernel-sum sequence therefore remains surjective on sections of that sum after twisting. Sections of the three kernels are the literal reverse differential kernels on binary polynomials of the exact degrees. Taking perpendiculars in the finite pairing proves (1), including its precise domain for the product. Since the primal arrows are equivariant, an invariant \(H\) has an invariant product preimage by compact averaging.

Choose that actual \(R\) of leaf degrees all \(q\) and center degrees \(n\). Replace the original two representatives by
\[
 A'=x^m(P-y^mR),\qquad B'=y^m(Q-x^mR).
\]
The difference is unchanged and lies in \(S\). The left inverses just proved in §1 give \(L_{cd}(P-y^mR)=0\), \(L_{ab}(Q-x^mR)=0\). Thus the first divided polynomial is over the generic leaf field in the four-spoke span using *only* \(c,d\); the other is generically in the span using *only* \(a,b\). This conclusion uses the ordinary binary kernel of two directional powers and the tensor product of the resulting maps, not homogeneous saturation of the spoke module.

## 3. Two-corner lifting, bounded denominator and actual reassignment

The generic conclusion alone is insufficient. The prior [opposing-jet example](TWO-CENTER-TEN-PAIR-PHYSICAL-DESCENT-2026-12-11.md#7-falsification-provenance-and-limits) supplies a genuinely polynomial divided chord that is outside the original spoke sum. We need both chord representatives to remove that problem.

First record the rational corner calculation in the orientation of \(A'\). Couple the two external \(V_q\)'s \(a,b\) into \(V_{2j}\), \(0\le j\le q\), as is permitted since the remaining generic kernel acts only on centers and \(c,d\). For each auxiliary slot \(z\) of degree \(2j\) specialize \(c=(1,0), d=(0,1)\); the two center degrees n and invariance force the exponent sum of first coordinates in \(X,Y,z\) to equal \(n+j\). The admitted generic strips (first-coordinate powers \(\alpha,\beta\) of the centers) separate into disjoint corners
\[
  \{\alpha\le q\ \text{or }\beta\ge m\},\qquad
  \{\alpha\ge m\ \text{or }\beta\le q\}.
\]
Indeed same-end extremes would violate the exponent-sum range \([n-j,n+j]\), since \(n>3q\); the other overlaps would require \(m\le q\). Lift each corner separately by \(([L d],[cL])\) for \(L=X,Y,z\), dividing by \(y^j\). The determinant weights yield exactly this denominator: the inverse frame costs \(y^{2n+2j}\), and the \(GL_2\) relative-invariant degree gives \(y^{2n+j}\). Each monomial numerator is in an indicated literal spoke, because an exponent \(\le q\) on the first coordinate leaves the second coordinate exponent \(\ge m\), and vice versa. Expand back from the auxiliary slot via the fixed equivariant finite coupling. Multiplying by \(y^q\) clears the whole denominator with the ordinary bracket powers still present. To track poles, in an integral frame at the generic \(y\)-prime write \(c=(1,0)\), \(d=(1,t)\) up to units. Expanding the numerator in \(t\), a term with transverse exponents \(u,v,w\) for the binomial expansions has factor \(t^{u+v+w}\). Each polar term has \(u,v<j\le q\), hence remains in the fixed \(Xc\) and \(Yc\) power families over the local ring after multiplication by its scalar Laurent factor. Any integral projector annihilating \(B_c^X\) (or respectively \(B_c^Y\)) kills these polar terms. This argument does not require the two separate corners to have zero poles. It also applies when multiplied by an extra external bracket power, which is a unit at the \(y\)-prime.

The same construction with the pairs reversed for \(B'\) shows \(x^q B'\in S_{ab}\) as polynomial spoke membership. It follows that \(F'=x^q A'\) lies in the actual \(S\), now in exterior leaf degrees \(n+q\), interior degrees \(n\), center degrees \(n\), and the *same* prescribed spoke powers \(m\) (not substituted equal-cut projectors at those changed degrees). It has the form \(x^{m+q}F_0\) with reduced exterior degrees \(q\), and the generic four-spoke condition for \(F_0\). We show \(F'\in S_{cd}\) in these actual degrees. More generally this reassignment works with \(q\) extra external degrees replaced by \(t\) provided \(n\ge5q+4+t\).

Write \(F'=\sum_i R_i+\sum_j C_j\) using actual polynomial rows in \(B_i^X\) and columns in \(B_j^Y\), where \(B_i^Z=[Zi]^m V_q(Z)\) over leaf coefficients. Over the generic leaf field the four families in each center are independent by dual multiplication, since \(4s\le n+1\); use their direct projections. At a height-one collision of two leaf directions the saturated pair has the length-\(2s\) osculating range as its reduction, and directness with the unaffected families follows from the same binary apolar calculation. Integral projectors onto the merged pair and unaffected families therefore exist over that DVR. This is the [consecutive-binomial cluster calculation](PAPER-II-TWO-CHORD-PHYSICAL-DEFECT-2026-12-13.md#3-normal-form-on-the-honest-two-cluster-chart); it does not claim the two individual colliding projectors are integral. At other primes every family is distinct, so projections are integral. Zero spinors have codimension two, not an omitted height-one prime.

For external \(i=a,b\), projecting the X rows shows \(R_i\) lies generically in the full Y spoke sum, and analogously \(C_i\) in the full X sum. In external–external cells, \(R_{ij}+C_{ij}=0\), since \(F'\) itself is generically in only interior families. Divide \(R_i\) by its actual \([Xi]^m\). Its remaining \(i\)-degree is \(q+t\); the directional derivatives in Y for the other three leaves reduce the Y degree to \(n-3s\) without touching the \(i\)-degree. Since the result comes from the \(i\)-family only, its kernel condition forces divisibility by \([Yi]^{n-3s-q}\). That exponent exceeds \(q+t\) by hypothesis, so its same-leaf component \(R_{ii}\) is zero. The kernel implication lifts from the leaf field by Gauss's lemma because the determinant is primitive. The column same-leaf component is zero as well.

For each external \(i\) and interior \(j\), the component \(R_{ij}\) is polynomial:
- If the collision does not involve \(j\), its Y projection is integral.
- At collision \(ij\), the integral merged projection gives \(R_{ii}+R_{ij}=R_{ij}\).
- At collision \(jk\) with other external \(k\), the unaffected X projection is integral. Its value on \(F'\) lies in the two still distinct interior Y families, so take their integral Y decomposition and subtract the integral X projection of \(C_j\).
- At the \(cd\) collision, use the same X projection and the two opposite corners of \(F_0\) above. It kills every pole of each corner. The projected corners lie in *individual* Yd and Yc families respectively; subtract the integral X projection of \(C_j\).

These cover all height-one primes, so the entries are polynomials by the intersection property of a polynomial UFD, including at the zero-spinor strata. Each such term is an actual Yj spoke (primitivity of its raw determinant power). Exchange X and Y to recover the corresponding \(C_{ij}\) terms. Reassign the mixed cells to the interior spokes; the external–external terms cancel as shown. Thus \(F'\in S_{cd}\). For the application \(t=q\), the bound \(n\ge6q+4\) is automatic. The coefficient quotient by \(S_{cd}\) is extended freely over \(\mathbb C[a,b]\), since these four generators are independent of \(a,b\). Multiplication by the nonzero bracket power \(x^q\) is injective there, hence \(A'\in S_{cd}\subset S\). Averaging if needed retains actual invariant memberships. The original common class was therefore represented by \(x^my^mR\). This closes the exact original image intersection, not merely the generic quotient.

## 4. Rank, checks and remaining scope

The [previous literal common-chord injection](PAPER-II-TWO-CHORD-PHYSICAL-DEFECT-2026-12-13.md#1-the-actual-joint-chord-range-survives-quotienting-by-the-eight-spokes) holds at \(n\ge6q+4\), so this common image has dimension \(J_2\). The known eight-spoke rank is \(8R_2-12J_2\); adjoining either chord gives \(9R_2-16J_2+2D_q\). Subtracting the actual common image gives \(10R_2-21J_2+4D_q\) before the central edge. The [exact simultaneous central marginal](PAPER-II-SIMULTANEOUS-CENTRAL-SPLIT-2026-12-13.md) adds \(R_2-2J_2+D_q\). These dependencies hold in the entire stated range. In particular the limit for this graph's survivor fraction at \(K/n\to \rho<1/5\) is \(1-11\rho^2/2+55\rho^3/12\); it is not the all-cut survivor fraction.

The [verification fixture](verify-paper-ii-eleven-cut-global-descent.mjs) checks the reverse differential kernel identity directly in true bounded-degree monomial spaces and reproduces 29 weight slices (4,887 original multihomogeneous columns). A separate original-bracket evaluation in eight sign sectors under the three independent slot swaps reaches ranks **70, 646 and 2,278** at \((n,q)=(7,0),(17,1),(27,2)\), respectively. Its lower ranks over prime 32749 become characteristic-zero equalities by the analytic upper above; the first two are independently reproduced by the unsplit evaluation code. No modular rank subtraction is used to certify the physical count. There is also a direct failure of a tempting stronger differential statement below the admitted range. At \(q=0,n=4\), the weight-one reverse-arrow source has four monomials, one transverse exponent among the four leaves. The separate reverse maps have kernels respectively spanned by the \(a-b\) and \(c-d\) differences of those monomials, so their ranks are \(3,3\) and the stacked rank is \(4\). The product maps all four monomials to the same nonzero polynomial and has rank \(1\). Hence the image intersection has dimension \(2\), not \(1\), in that original degree. This is an exact small obstruction to replacing the cohomology step by a formal commuting-map argument; it is not a physical eleven-cut debit. The retained three-class local counterexample at \((n,q)=(5,0)\) and the retained generic pole-bearing direction are adverse controls against skipping either global step. There is no claim at the cohomological boundary \(n=10q+6\) by extrapolation, or at \(\rho=1/4\); the preceding thin finite grades keep their separate status. Adjacent chords require a different argument, as do arbitrary unequal weights, uniform angles, the full 25-cut rank and any physical energy conclusion.

**Precedence.** Classical inverse systems are credited to Emsalem–Iarrobino, Theorem I, as stated in [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-p.pdf) and original bracket relations to [Howard–Millson–Snowden–Vakil, Theorems 1.1–1.2](https://arxiv.org/pdf/0909.3230#page=3). The cohomological input is the standard [projective-line line-bundle calculation](https://stacks.math.columbia.edu/tag/01XS), not a new vanishing theorem. No theorem in those comparisons computes this marked two-chord total at these simultaneous moving powers; the new content here is the global degree-respecting reverse-arrow intersection and its application with bounded-pole reassignment. This is a nontrivial scoped extension with scientific priority and distinct full referee review still unresolved. Readiness B. No mass-gap or publication claim.
