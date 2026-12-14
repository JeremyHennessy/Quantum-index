# Paper II: exact divided-power onset audit and the mixed-divisor obstruction

December 14, 2026 UTC · Track B2 · exact reviewed base 0d469e02e1f074ab82919b07883e0c333806ed19. This is an independent internal mathematical reconstruction of two proof dependencies, not an external referee or mathematical priority ruling. It concerns the actual eleven-cut theorem with the stated two raised labels, not the all-25 problem.

**Internal decision.** The \([bd]\) cancellation in the noncentral argument is valid in all literal-quarter grades where it is used. Its exact possible defect is a quotient of syzygies after specialization \(b=d\), not a generic tensor-rank statement. Away from the central divisor \([XY]=0\) the general defect has a closed-form kernel; it is zero throughout the stated shifted literal-quarter window. Outside the guarded degrees there are explicit **invariant** counterexamples to automatic cancellation. For the independent central test, two finite powers give sharp global detection of the genuine powered ideal, and the remaining weighted onset ranks were reconstructed by literal divided-power derivatives rather than the original closed factorial formula.

## 1. Identify exactly what can prevent cancellation of \([bd]\)

Work over characteristic zero, with all six binary spinors and actual multihomogeneous polynomial spaces (later take \(SU(2)\) invariants). Let \(R\) denote the original polynomial ring and
\[
 J=([Xc]^m,[Yc]^m,[Xd]^p,[Yd]^p),\qquad z=[bd],
\]
where powers \(m,p>0\) fit both center degrees. Everything cancelled below is tied to the original powers, not the radical. Fix the other four degrees and call the two \(b,d\) degrees \((B,D)\). Specialization \(b=d\) on such a bidegree is binary multiplication \(\operatorname{Sym}^B\otimes\operatorname{Sym}^D\to\operatorname{Sym}^{B+D}\). It is onto (split the second exponent across the two factors). Its kernel is \(z R_{B-1,D-1}\), either by separate homogeneity and the proportional-spinor determinant ideal, or by divisibility and the matching dimension \(BD\). All coefficient/spectator degrees are unchanged.

Let \(E_{B,D}\) be the **external direct sum** of the four genuine bracket-power subspaces and \(\pi:E_{B,D}\to R_{B,D}\) their summation. Restricted sums at \(b=d\) are written \(E'\to R'\), with \(K'=\ker(E'\to R')\). For each summand, first divide its literal bracket power, which is independent of \(b\); the reduced \(d\)-degree is \(D-p\) for the two \(d\)-spokes, and \(D\) for the two \(c\)-spokes. Hence when \(D\ge p\), restriction onto each corresponding summand is surjective separately, and its kernel is again multiplication by \(z\) on that reduced summand, by coprimeness of \(z\) and the four spokes. The commutative two-row exact diagram, or the following explicit map, now yields
\[
 \ker\!\bigl(z:(R/J)_{B-1,D-1}\longrightarrow(R/J)_{B,D}\bigr)
   \cong K'/\operatorname{res}(\ker\pi).                  \tag{1}
\]
Lift a relation in \(K'\) summandwise to \(E_{B,D}\); its sum vanishes on the diagonal, so divide that sum by \(z\) and take its class. Different lifts change the result by \(J\). Conversely an element killed by \(z\) gives a representation of \(zF\) in \(J\), whose restriction is a relation in \(K'\). The class is zero exactly when subtracting \(z\) times an actual summandwise representative of \(F\) produces an original syzygy restricting to the chosen one. Invariants can be imposed at the end because each map and all chosen degrees are \(SU(2)\)-equivariant and Haar averaging is exact. Formula (1) isolates the actual obstruction; the fact that all four spokes are individually coprime to \(z\) is insufficient by itself.

## 2. Why all specialized syzygies lift in the actual grade

At the collapsed spinor \(d\) there are two center stars, each with two binary jet lengths
\[
 s=n+1-m=q+1,\qquad t=n+1-p=q+1-\varepsilon
\]
at \(c,d\), respectively. (This section uses the two-raised family; \(p=n-q+\varepsilon\) is the **interior d-spoke** exponent.) Over the fraction field of the leaves the two families in each center are direct, since \(s+t\le n+1\); this follows from the perfect binary differential pairing and the product of distinct linear powers. In a specialized four-term relation, reduce modulo the \(Y\)-star and use uniqueness in the \(X\)-star: each genuine \(X_i\) summand lies in the opposite full \(Y\)-star. The same reasoning applies to genuine columns. 

Divide the actual row by its original \(X_i\) bracket power. Apply the \(Y\)-directional derivative of order equal to the **other** jet's length. It kills that other jet; the image from the diagonal has the **primitive** bracket \([Yi]^{n+1-s-t}\). It has not increased the leaf-\(i\) degree of the actual divided polynomial. Thus \(h_c<2m-t\), \(h_d<2p-s\) kill the respective diagonal cells. On its own remaining \(i\)-jet the derivative is injective as seen in a frame where the two distinct leaves are axes (there are at least as many complementary exponents as the derivative order). Therefore the diagonal components themselves are absent. The only two cells left are \(([Xc]^m,[Yd]^p)\) and \(([Xd]^p,[Yc]^m)\), with opposite signs between row and column. Each row is itself an actual polynomial in its one surviving cell; no meromorphic projector is needed for this step. Primitivity in the original UFD gives divisibility by the whole opposite bracket product.

Each of these opposite syzygies contains exactly one \(d\)-spoke power. After dividing the product, its coefficient lifts under binary multiplication in degrees \(B,D-p\). Multiplying the common lifted coefficient by the opposite bracket product in both summands, with opposite signs, gives an *original* syzygy. Both specialized syzygies therefore lie in the image on the right of (1). This is the needed saturation on the stated strand, not a claim about all grades of \(R/J\).

In the actual shifted chord proof, for \(1\le j\le q-\varepsilon\) the target \(z^jU\) has \(B=q-\delta+j,\ D=n+2\varepsilon+j\). Hence \(h_c=n,\ h_d=n+2\varepsilon+q-\delta+2j\), and the required inequalities become
\[
 n>3q+1-\varepsilon,\qquad n>4q+1-\delta+2j .
\]
Both hold for every \(n\ge8q,\ q\ge1,\ j\le q-\varepsilon\). The summandwise restriction has \(D-p=q+\varepsilon+j\ge0\). Apply (1) one step at a time down to \(j=0\). This replaces the final cancellation in the [two-star/two-chord packet](PAPER-II-EXACT-ELEVEN-CUT-THEOREM-PACKET-2026-12-14.md) by a separate explicit lifting lemma. The prior [weighted height-one reassignment](PAPER-II-MERGED-JET-DESCENT-REFEREE-2026-12-14.md) before this step remains a different requirement and is not replaced by localizing.

## 3. Exact localization and a genuine counterexample beyond the margins

For the general version use interior powers \(m_X,m_Y,p_X,p_Y\), possibly different. Invert only \(x=[XY]\ne0\). On this open set the coordinates \(c_X=[Xc],c_Y=[Yc]\), \(u=[Xd],v=[Yd]\) and \(a_1=[Xb],b_1=[Yb]\) are invertible linear changes in the three leaf spinors, over the center coefficient ring. (Here \(a_1,b_1\) are just coordinates of the **one** spinor \(b\), not the original outer spinor \(a\).) Thus \(J\) is the four-power monomial ideal in the \(c,d\) factors and
\[
 xz=a_1v-b_1u.
\]
Since \(x\) is a unit, compute multiplication by \(a_1v-b_1u\) in the \(b,d\) components of the quotient, tensored with the independent truncated \(c\)-sector.

At input degrees \((b_*,d_*)\), write each vector as \(\sum_i a_1^{b_*-i}b_1^if_i(u,v)\). A null sequence satisfies \(vf_0=0,\ vf_i=uf_{i-1},\ uf_{b_*}=0\) in \(\mathbb C[u,v]/(u^{p_X},v^{p_Y})\). At fixed \(d_*\), repeated coefficient matching decomposes this into disjoint paths whose \(u\)-exponent increases by one with \(i\). A nonzero path must start at \(v^{p_Y-1}\) in the \(v\)-exponent and end at \(u^{p_X-1}\) in the \(u\)-exponent; otherwise multiplication exposes the noncancelled boundary coefficient. Put \(\ell=p_X+p_Y-2-d_*\). There are no paths unless \(\max(p_X-1,p_Y-1)\le d_*\le p_X+p_Y-2\). In that interval they have length \(\ell+1\), with starting indices \(0,\ldots,b_*-\ell\), all components constant along each path. The exact free rank of the localized kernel in these \(b,d\) degrees, per surviving \(c\)-monomial, is
\[
                    \max(0,b_*-\ell+1).
\]
It is a result over the localized coefficient ring, and makes no claim about additional constraints from fixing the individual center degrees. In the actual shifted grades \(b_*=q-\delta+j-1,\ d_*=n+2\varepsilon+j-1\), the open-center inequality is \(\ell-b_*=n-3q-2j+\delta\ge3q\). Thus any hypothetical failed global cancellation in those grades would be supported purely at the **central collision**. This is new diagnostic information, not permission to remove that divisor.

Outside the margins the obstruction is not merely formal. Take \(m_X=m_Y=p_X=p_Y=p\ge2\), \(0\le\ell\le p-1\), and the actual invariant
\[
 F=[ac]^p[XY]\,
      u^{p-1-\ell}v^{p-1-\ell}
          \sum_{i=0}^{\ell}(b_1 u)^i(a_1 v)^{\ell-i}.
\]
It has \((X,Y,a,b,c,d)\) degrees \((p,p,p,\ell,p,2p-2-\ell)\). Multiplication by \(z\) telescopes by the genuine Plücker identity into terms divisible by \(u^p\) or \(v^p\), so \(zF\in J\). But with \(X=e_0,Y=e_1,a=(1,1)\), \([ac]^p=(c_1-c_0)^p\) retains a nonzero mixed term modulo \((c_0^p,c_1^p)\) in characteristic zero, and the different \(b\) monomials in the remaining sum survive the \(d\) powers. Hence \(F\notin J\) in the actual polynomial ring. This is a falsifier for unconditional coprime cancellation in the same geometry; the degrees are **not** inputs to the literal-quarter theorem.

## 4. Sharp global detection of the powered central ideal

For this section let \(u=[ab],v=[ac],y=[bc]\) (new roles), and \(I=(u^{P},v^{Q})\) for general positive exponents \(P,Q\). Use \(P_0=(a_0,a_1)\) and \(P_1=(u,v,y)\) for the two primes, with exponents not to be confused with their labels. The bracket powers are coprime in the polynomial UFD and form a regular sequence. Their complete intersection is unmixed. The set-theoretic decomposition (rank-one locus off \(a=0\)) gives precisely these two minimal primes; the generic charts show both have codimension two. Thus \(\operatorname{Ass}(R/I)=\{P_0,P_1\}\). Vanishing at both localizations detects global zero because the cyclic submodule of a nonzero class has an associated prime of \(R/I\), at which its generator remains nonzero.

There is also an exact uniform finite clearing exponent. From the original identity \(a_0 y=b_0 v-c_0 u\), with \(M=P+Q-1\), one has \(a_0^M y^M\in I\) by the pigeonhole rule on the two bracket powers. At \(P_0\), \(y\) is a unit and \(a_0=(b_0v-c_0u)/y\); at \(P_1\), \(a_0\) is a unit and \(y=(b_0v-c_0u)/a_0\). In their respective actual normal rings \(k[u,v]/(u^P,v^Q)\), \(b_0,c_0\) are generic units. Each displayed linear form has nilpotence order exactly \(M\): its \(M-1\) power contains the surviving socle monomial \(u^{P-1}v^{Q-1}\) with nonzero coefficient. It follows by the global detection just proved that
\[
 I:a_0^M= I R_{P_1}\cap R,\qquad
 I:y^M= I R_{P_0}\cap R,\qquad
 I=(I:a_0^M)\cap(I:y^M).
\]
Both exponents are sharp for these colon descriptions: for a smaller exponent use \(y^M\) and \(a_0^M\), respectively, and observe the other multiplier remains a unit at the opposite prime. This is an independent concrete check on both powered normal schemes; it explicitly does not allow a replacement by the reduced residue test. The sharpness uses characteristic zero (or a characteristic preserving the indicated binomial coefficient).

## 5. Independent weighted rank reconstruction for the remaining onset

For the actual central problem set \(P=Q=n-q+\delta\). A genuine central coefficient \(H\) has degrees \(q,q,n+2\delta,n,n,n+2\varepsilon\). In the rank-one chart normalize \(a=e_0,d=e_1,b=(1,u),c=(1,v)\) with unit rescalings. The \(SL_2\) torus equality fixes the sum of second-coordinate exponents at \(q+2n+\delta+\varepsilon\). For chosen center exponents \(i,j\), the retained monomials in normal variables therefore have total \(n+q+\delta-\varepsilon-i-j\), and each power is \(<P\). The degree follows before truncation; no assumption that every retained monomial lifts to a global invariant. The complete rank test on this larger space implies the needed rank test on the actual coefficient image. Its maximum total lies strictly below the socle degree (difference \(n-3q+\delta+\varepsilon-2>0\)). That fact rules out copying a free-module socle counterexample into the actual input, but does not itself prove injectivity. At \(P_0\) use the actual \(b,c\) coordinate frame and full \(a\)-degree \(n+2\delta\), modulo \((a_0^P,a_1^P)\).

The independent verification engine takes divided-power monomials in each center: one differentiation is one literal degree step, and one multiplication by \(X_0Y_1-X_1Y_0\) is two signed term updates with the appropriate coordinate powers. It keeps the two normal powers as separate indices through the derivatives and discards only the two genuine truncation boundaries at the end. In the rank-one chart the two exchange symmetries split the input and output; the center output sign is multiplied by \((-1)^{n-q}\) and the normal exchange sign is unchanged. Each canonical row sums its literal orbit columns with the induced signs; inactive stabilizers contribute zero. This is the exact equivariant compression in an odd field, not column selection from the source estimate. For the \(a=0\) chart it uses the full unsplit matrix with a genuine \(d=(1,2)\) or \(d=(1,1)\) specialization of the coefficients. A full rank at one valid specialization proves a generic nonzero minor; a failure of one specialization alone proves nothing. The checks recompute every one of the 37 original missing tuples from the admission inequalities. No truncation-by-radical rank or heuristic full-space zero is used.

The [literal divided-power checker](verify-paper-ii-divided-power-onset-2026-12-14.mjs) used independently trial-divided prime **32,749**. It reached full rank on all **18,043** columns of the (a=0) maps (all 37 pass at (d=(1,2))), and all **19,711** columns of the degree-constrained rank-one maps. All 37 tuple-level counts agree with the prior checked packet, including 1,044/1,044 columns on the (q=5,n=40,delta=arepsilon=0) witness and 1,044/1,184 on (q=5,n=40,delta=0,arepsilon=5). Because the divided-power scaling is invertible at this prime (all center degrees are <32,749), a full-column modular rank gives characteristic-zero full-column rank of the original rational coefficient map. The [tuple receipt](paper-ii-divided-power-onset-confirmation-2026-12-14.json) preserves the actual inventory. This is an independent reconstruction of the finite weighted onset, not of the earlier (q=1,2) full chain calculations.

The [complementary noncentral fixture](verify-paper-ii-mixed-divisor-torsion-2026-12-14.mjs) independently passed 10240 literal finite-field multiplication matrices, 441 diagonal multiplication counts, 14 exact integer invariant torsion examples, 316160 literal-quarter guard checks, 1024 sharp powered socle tests and 16 original clearing identities. These support, but do not replace, the exact algebra above.

**Precedence and scope.** The reduced rank-one decomposition is consistent with [Herzog–Hibi–Hreinsdóttir–Kahle–Rauh, Theorem 3.2](https://arxiv.org/pdf/0909.4717#page=9). Ordinary binary multiplication/Clebsch–Gordan, the determinant identity, and associated-prime detection are classical. The comparable two-variable complete-intersection Lefschetz literature, e.g. [Nicklasson, Propositions 2.3–2.4](https://link.springer.com/article/10.1007/s13348-017-0209-3), concerns powers of a fixed linear form; the present mixed-coefficient bidegree chain, original divisor shift and actual invariant counterexample have different assumptions and conclusion. This review does not establish worldwide precedence for the eleven-cut result. The earlier \(q=1,2\) whole-chain calculations, central analytic range and hereditary link proof remain distinct records. No all-25 assertion, physical energy, source overlap or mass-gap consequence, external referee, public priority claim, or submission. Readiness remains B.
