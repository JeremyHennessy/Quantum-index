# A genuine all-split triple outside the eighteen-cut certificate

December 10, 2026 UTC · Track B · equal SU(2) highest weights, characteristic zero · exact pre-change branch e4f8ffe45468bf48693094ccdc06f76bd0c36256. Additive companion; frozen manuscript unchanged.

**Result.** A separate direct reconstruction supports the [four-cross hard-jet result](FOUR-CROSS-OPPOSED-STAIRCASES-2026-12-10.md) in its stated matched projections. More importantly, the cut-rank certificate advances by a different mechanism: one all-split triple \(024\mid135\) supplies a new independent rank certificate against the **chosen eighteen-cut witnesses**. With \(q=\lfloor K/2\rfloor\), \(v=3q-K\), and ordinary zero-binomial conventions, its valid new lower increment is
\[
 D_{\rm new}(n,K)=(q+1)^3-\binom{v+2}{3}
       -\mathbf1_{\{K\not\equiv n\pmod2\}}\binom{v+2}{2}.
 \tag{1}
\]
It is 181 at \((n,K)=(40,10)\). The equal-label upper bounds on the all-cut survivor fraction improve to \(571/768\) (74.349%) at the quarter cutoff and \(191/324\) (58.951%) at one third with the original finite margins. No upper bound on the rank of the full nineteen-cut span, exact full-family rank, unequal-label result, energy estimate or mass-gap claim follows.

## 1. Audit the four-cross part of the eighteen-cut lower certificate

Retain \(n\ge29\) and the admissible \(K\ge0\) with \(K\le\lfloor9n/29\rfloor\) or \(n-3K\ge4\). Use the actual hard-jet identification and the definitions \(k=K-((K-n)\bmod2)\), \(U=(n+k)/2\), \(R=n-U-1\), \(m=n-q\), \(d=n+q-J\). In the chart \(x=X/(1-Y),\,y=Y/(1-Y),\,u=1-X\), the **same** normalization of full bracket degree \(m+d\) gives
\[
 G_{03}=X^aY^j u^{-m}(u-Y)^m,\qquad
 G_{12}=X^aY^j u^{-m}(u-Y)^{d-a-j},\quad 0\le a,j\le q.
\]
These are the actual soft spaces: after removing the forced cross bracket, choose the complementary high-to-high difference and the two separate low-site shift coordinates; degree in each of the latter is at most \(q\). Conversely each of the displayed monomials satisfies the other site caps because \(2q+1\le d\le n-1\). No independent rows are assumed beyond the Cartan-leading jet of the physical matched space.

Under the transposition of both matched pairs, the transformed coordinates satisfy
\[
 u'=(1-Y)/(u-Y), \quad X'=-X/(u-Y), \quad Y'=-Y/(u-Y).
\]
In particular \((u'-Y')/u'=1/(1-Y)\). Multiplying the transformed \(G_{03}\) by the full homogeneous multiplier \(u^{-m}(u-Y)^d(1-Y)^m\) cancels the denominator in this last ratio and gives **exactly** \((-1)^{a+j}G_{12}\) before \(X\) truncation. Using residual degree alone fails this cancellation. The same involution exchanges 02 and 13 and preserves the whole old span, as well as the monomial jet ideal.

To recheck the upper support, let \(e=t-j<0\) be any genuine residual 03 exponent at grade \(j>t\), with \(t\ge T_0=\max(0,2q-J+1)\) as in the [verified third staircase](THREE-CROSS-EXACT-HARD-RANK-INTERNAL-REVIEW-2026-12-10.md). The transformed term is
\[
 (-1)^jY^j u^{d-m-e-j}(1-Y/u)^{d-e-j}(1-Y)^{m+e}.
\]
At grade \(b\ge j\) a term from degree \(s\) in the last factor has exponent \(d-m-b-e+s\), \(0\le s\le b-j\). It lies between \(2q-J-b+1\) and \(2q-J-t\le-1\): the **whole tail** is inside the same grade hole, not just the first pivot. The binomial-minor reconstruction of the third staircase gives \(L_b=\min(\lfloor(b+1)/2\rfloor,(b-T_0)_+)\) and pivots at the upper end of the hole. Reflection gives the same number at the lower end. For \(J\le2q+1\) the two lists already fill the whole hole, so the cap is exactly the Vandermonde rank of that filled hole after the old grade is removed. For \(J\ge2q+2\) the lists are disjoint in the Laurent ring and their counts \(2L_b\) are nondecreasing. At any split grade \(s\) the rank is bounded above by the number of basis vectors born before \(s\), plus the dimension of the remaining jet tail, at most \(C(q+1-s)\) with \(C=(R-2q-1)_+\). Choosing the first saturated grade (or \(s=q+1\) if none) gives the summed rank upper bound \(\sum_b\min(2L_b,C)\), avoiding any assumption that arbitrary omitted tails are independent. The distinct complex leading exponents give the matching lower bound by consecutive-derivative Vandermonde. This confirms the same exact projected sum and the eighteen-cut **lower certificate**. It does not assert equality for the corresponding unprojected sums.

## 2. A new common projection annihilates every earlier chosen witness

Order the matching as \((01),(23),(45)\). Denote its three pair spins by \(j_i\), integers. Let \(Q_{\rm cube}\) be the **actual simultaneous orthogonal projection** onto all
\[
                         j_i\ge n-q\quad(i=0,1,2).
\]
The three pair Casimirs commute. This projection kills the full nine-cut base used previously: its three pair cuts have one \(j_i\le q\), and for each of the six one-split triples an intact matched pair has \(j_i\le U<n-q\) by the elementary SU(2) triangle rule. This includes the empty soft triple case (when \(k=-1\)) trivially.

Every witness added in the same fourteen-, sixteen- and eighteen-cut counting method can be taken in one of the **actual fixed spectator subspaces** with \(q+1\le J\le n-q-1\). Indeed the witness vectors can be chosen as preimages of the independent projected columns within their sum of actual cross spaces at that \(J\); the disjoint spectator pair Casimir preserves every such cut. Thus \(Q_{\rm cube}\) kills these witnesses regardless of their other matched spins. We are not asserting it kills the complete eighteen-cut span, only the specific previously counted lower-certificate subspace. This directional separation neither repeats a grade from the two ordinary spectator families nor requires a new simultaneous quotient assumption.

## 3. An all-split cut reaches many of the untouched hard rows

Use homogeneous spinor variables \(A_i=z_{2i}\), \(B_i=z_{2i+1}\), \(i=0,1,2\), and \([UV]=\det(U,V)\). The \(A\)-sites are \(024\), the \(B\)-sites \(135\). For a triple of integers
\[
 0\le r_i\le q,\quad \ell=r_0+r_1+r_2,\quad
 \epsilon=(n-\ell)\bmod 2\in\{0,1\},\quad \ell+\epsilon\le K ,
\]
construct
\[
 P_r=\prod_i [A_iB_i]^{r_i}\,[A_0B_1]^\epsilon\,
       T_A(a_0,a_1,a_2)\,T_B(b_0,b_1,b_2),
 \quad
 a_i=n-r_i-\epsilon{\bf1}_{i=0},\quad
 b_i=n-r_i-\epsilon{\bf1}_{i=1}.
\]
For a degree triple \(c\), set \(T_Z(c)=\prod_{i<j}[Z_iZ_j]^{(c_i+c_j-c_k)/2}\) with \(k\) the remaining index. Its degrees are exactly \(c_i\). Both residual triples have even total degree \(3n-\ell-\epsilon\) and each entry is in \([n-q-1,n]\). The ordinary triangle inequalities follow from \(2(n-q-1)\ge n\) in the stated regimes. Consequently these are ordinary invariant polynomials, and \(P_r\) is of degree \(n\) at all six sites.

**Actual all-split soft membership:** under the group acting only on the A variables the factors \(T_A,T_B\) are invariant, while the cross-bracket part is of total A degree \(\ell+\epsilon\). That homogeneous part is a tensor product of symmetric powers of total highest-weight sum \(\ell+\epsilon\); it cannot contain a higher highest weight. Multiplication by these invariants is equivariant for the A action, so \(P_r\) belongs to the actual soft \(024\mid135\) range. It is a diagonal singlet since all factors are determinants. In the opposite parity case, the extra cross bracket **must connect different matched pairs**; a diagonal cross would vanish and erase the desired lead.

**Triangular physical rank:** for each matched pair, the representation subspace divisible by \([A_iB_i]^{r_i}\) consists exactly of deficits \(s_i=n-j_i\ge r_i\). Division is an equivariant inverse on that bracket-divisible image, using the multiplicity-free pair decomposition of the residual carrier; applying it to the three disjoint pairs gives the statement simultaneously. After division by these three powers, setting \(A_i=B_i=W_i\) kills all \(s\ne r\), since any extra determinant power then vanishes. On \(s=r\) it is the nonzero Cartan evaluation on each maximally coupled component. The evaluated product is nonzero because it is a product of ordinary triangle determinants of the three independent \(W_i\), and possibly \([W_0 W_1]\), all nonzero for generic distinct spinors. Thus the actual \(r\) component is nonzero. Each such matched spin triple has exactly one physical invariant, by the ordinary three-carrier triangle rule, and is in \(Q_{\rm cube}\). Order rows by total deficit and break ties arbitrarily. The leading diagonal entries are nonzero and no distinct \(r\) of the same total degree can mix in those entries. This proves that the \(Q_{\rm cube}P_r\)'s are independent. Because §2 kills every previous *selected* witness, adjoining these original soft \(P_r\)'s gives a valid simultaneous nineteen-cut lower certificate.

## 4. Integer boundary, scale and scope

The complement in the \([0,q]^3\) cube of \(\ell\le K\) is, after substituting \(q-r_i\), the simplex of total degree \(\le v-1\). Its coordinate caps are redundant because \(v\le q\); its cardinality is \(\binom{v+2}{3}\). If \(K\not\equiv n\pmod2\), the sole further excluded layer is \(\ell=K\), cardinality \(\binom{v+2}{2}\). Conventions \(\binom{u}{b}=0\) for integer \(u<b\) handle \(q=0\), including empty odd \(K=0\) and the case \(v=-1\). Examples: 115 at \((29,9)\), 90 at \((31,8)\), 181 at \((40,10)\) and 287 at \((48,12)\).

If \(K/n\to\alpha>0\), the new increment is \(5q^3/6+O(q^2)\). With \(D_n=((n+1)^3+(n+1))/2\), the normalized gain is \(5\alpha^3/24\). At quarter cutoff it subtracts \(5/1536\) from \(1147/1536\); at one third under the same finite admissibility margin it subtracts \(5/648\) from \(43/72\). The proof only counts these actual leading directions. Rotating the all-split cut produces no automatic new rank on the same rows. The next decisive Track B question is whether the uncharged high-cube grades \(\sum_i r_i>K\) are reached independently, or whether a different common projection isolates later cuts.

**Checks and novelty.** [Fixture](verify-all-split-hard-cube-certificate.mjs) verifies 4,906 finite counting cases, both parity boundaries, 3,670 nonzero raw leading coefficients and 2,265,240 raw polynomial coefficients/checks in two primes, and 19,668 full raw reflection evaluations. The proof is characteristic zero; the field computations are corroboration, not an exact upper bound or external referee. [Howard–Millson–Snowden–Vakil §1.2 and Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=2) establish standard bracket-invariant geometry and relations. [Fuchs–Jarvis–Rudolph–Schmidt §4.1](https://arxiv.org/pdf/1803.11077#page=26) gives the ambient recoupling framework. Those ingredients are established, not the candidate contribution. Here the specific additional assertion is a constructive simultaneous lower certificate in a common physical hard cube that annihilates every prior selected witness; the cited results do not state that cut-rank bound as such. Scientific priority and separate referee review remain unresolved; readiness B unchanged.
