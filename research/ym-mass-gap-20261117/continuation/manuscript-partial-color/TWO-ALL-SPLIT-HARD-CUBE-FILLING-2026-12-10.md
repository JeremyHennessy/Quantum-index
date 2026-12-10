# Two actual all-split triples fill the common hard cube

December 10, 2026 UTC · Track B · equal SU(2) highest weights, characteristic zero · exact research base be85c90a94ebe761e0cea52fef9ab778db82bac5. Additive companion; frozen manuscript unchanged.

**Result.** Two actual all-split cut spaces, \(024\mid135\) and its swap of the first matched pair, project onto **the entire physical hard cube** of the previous eighteen-cut certificate, except possibly \(q+1\) rows when \(n\) is odd and \(K\) is even, with \(q=\lfloor K/2\rfloor\). In that exceptional parity there is a simultaneous lower certificate missing only those \(q+1\) leading cells. The proof reaches high rows beyond the earlier sum-deficit cap rather than reusing the same leading witnesses. It adds 35 independent directions at \((n,K)=(40,10)\) over the one-all-split certificate. The equal-label survivor limsup ceilings become \(1141/1536\) (74.284%) at a quarter and \(127/216\) (58.796%) at one third, within the prior finite margins. This is a lower rank certificate in the unprojected twenty-cut problem, not its exact general rank and not an assertion about physical energies.

## 1. Common projection and a fixed layer order

Keep the [verified eighteen-cut and first all-split construction](ALL-SPLIT-HARD-CUBE-CERTIFICATE-2026-12-10.md), with \(n\ge29\), \(K\ge0\) and either \(K\le\lfloor9n/29\rfloor\) or \(n-3K\ge4\). Set \(q=\lfloor K/2\rfloor\), \(k=K-((K-n)\bmod2)\); in particular \(k\ge2q-1\). Write the matched pairs as \((A_0,B_0),(A_1,B_1),(A_2,B_2)=(01),(23),(45)\) and \(d_i=[A_i B_i]\). In the common physical projection \(Q_{\rm cube}\), the deficits \(r_i=n-j_i\) of the three matched pair spins obey \(0\le r_i\le q\). Every such triple supports one physical singlet by the three-spin triangle rule. This same projection kills every previously selected eighteen-cut witness: the nine base spaces have an intact low pair as already noted, and the extra cross witnesses each have an actual spectator of spin \(<n-q\). It need not kill the full eighteen-cut span.

Filter the cube first by the third deficit \(c=r_2\). Witnesses constructed at \(c\) are all divisible by \(d_2^c\). In the associated physical layer divide by that factor and set \(A_2=B_2=W\). This kills every higher third deficit and is the Cartan identification on the exact layer, leaving degrees \(2(n-c)\) at \(W\). For the other two deficits we use the same bracket-divisibility filtration: divisibility by \(d_i^u\) equivalently restricts the pair to deficits at least \(u\), by the multiplicity-free pair decomposition. After division, collapse the pair to identify its exact Cartan leading component. This procedure respects the orthogonal hard projection; higher or out-of-cube deficits are removed, not counted as additional rows. Throughout the argument the third pair used for this order is fixed; different ways to pick a spectator are not summed.

At fixed \(c\), partition the two remaining indices into chains of signed difference \(d=r_0-r_1\in[-q,q]\), with root
\[
 r=(d_+,(-d)_+,c),\qquad \ell_0=c+|d|,\qquad T=q-|d|.
\]
Moving along a chain adds \(t\) to both first deficits, \(0\le t\le T\). Set \(\epsilon=(n-\ell_0)\bmod2\). The actual low-cut range on this chain permits the chosen generators up to
\[
 s=\min\{T,(k-\epsilon-\ell_0)/2\}.
\]
The upper argument is an integer, and if \(s<0\) the chain has no such generators. The permitted weight is \(\ell_0+2t+\epsilon\), not just the sum of diagonal bracket powers.

## 2. Parity repair without sacrificing a matched deficit

Put \(X_{ij}=[A_i A_j][B_i B_j]\), for \(i<j\). For the root at fixed \(c,d\), introduce
\[
 a_{ij}=\frac{(n-r_i)+(n-r_j)-(n-r_\ell)-\epsilon}{2},
 \qquad \ell\notin\{i,j\}.
\]
All are nonnegative integers in the stated regime, since \(n\ge6q\) and \(n\ge29\). For \(t\ge0\), only \(a_{01}\) decreases, by \(t\); the other exponents are unchanged. Below \(a=a_{01}=(n+c-|d|-\epsilon)/2\).

When \(\epsilon=0\) use \(G_0=1\). When \(\epsilon=1\) use the **same four-term bracket polynomial in every chain**
\[
\begin{split}
G_1={}&[A_0 A_1][B_0 B_2][B_1 A_2]
 +[B_0 A_1][A_0 A_2][B_1 B_2]\\
 &+[A_0 B_1][B_0 B_2][A_1 A_2]
 +[B_0 B_1][A_0 A_2][A_1 B_2].
\end{split}                                                        \tag{1}
\]
Every term has degree one at each of the six sites, one crossing bracket between the A and B triples, and one internal bracket on each side. Hence \(G_1\) lies in the actual \(A\mid B\) soft highest weight-one range. In the **fixed layer** \(A_2=B_2=W\), swapping \(A_0,B_0\) exchanges the specialized first and second terms, and the third and fourth. Thus \(G_1\) is invariant under this swap in the associated layer. It is also nonzero at the other two matched diagonals: it becomes \(4[U_0 U_1][U_0 W][U_1 W]\), with \(A_i=B_i=U_i\). An extra diagonal crossing bracket would instead raise a matched deficit; a generic off-diagonal monomial would not give the needed swap invariance. Formula (1) is the parity repair that avoids both failures.

For \(0\le t\le s\) choose the actual invariant source
\[
 P_t=d_0^{r_0+t}d_1^{r_1+t}d_2^c\,
       X_{01}^{a-t}X_{02}^{a_{02}}X_{12}^{a_{12}}G_\epsilon .
\]
Each site has degree \(n\). Its diagonal-cross factors and \(G_\epsilon\) have total A degree \(\ell_0+2t+\epsilon\), while the inside-triple factors are invariant under the separate A action. Thus the A highest weights cannot exceed that degree, proving soft membership in the actual cut. Let \(R_0\) swap \(A_0,B_0\). Each \(R_0P_t\) is in the genuine second all-split soft cut \(124\mid035\); those are two distinct unoriented 3+3 partitions. No mixed-product assertion relies on making the two soft projectors commute.

## 3. Physical leads from both actual source ranges

The classical Plücker relation gives, exactly,
\[
 R_0 X_{01}=X_{01}-d_0d_1,\qquad R_0X_{02}=X_{02}-d_0d_2,
 \qquad R_0X_{12}=X_{12}.
\]
In the exact third layer \(d_2=0\), the last two factors are unchanged, and \(G_\epsilon\) is fixed by (1). Ignoring the known overall sign \((-1)^{r_0+t}\) of the reflected bracket powers, the two normalized families with \(\xi=d_0d_1/X_{01}\) are therefore exactly
\[
 \xi^t,\qquad \xi^t(1-\xi)^{a-t},\quad 0\le t\le s.                  \tag{2}
\]
Here \(X_{01}\) is a unit at a generic direction of the two matched diagonals, and every polynomial identity obtained after restoring the common \(X_{01}^a\) is genuine: these polynomials in \(\xi\) have degree at most \(a\), so all its denominators cancel. This is not the union of two formal jet spaces assumed independent. Both ranges are obtained from the actual soft invariants above.

The second span in (2) is \((1-\xi)^{a-s}\mathbb C[\xi]_{\le s}\) since \(\{\xi^t(1-\xi)^{s-t}\}\) is a basis of polynomials of degree at most \(s\) (its first nonzero degrees are distinct). Put \(H=a-s\). In this scope \(a>2q\), so \(H>s\). The Taylor map on \(\mathbb C[\xi]_{\le s}+(1-\xi)^H\mathbb C[\xi]_{\le s}\) is an isomorphism to the first \(2s+2\) coefficients. To see injectivity, if the coefficients vanish apply \(s+1\) derivatives, killing the first term. The remainder is \((1-\xi)^{H-s-1}C(\xi)\) with \(\deg C\le s\) and a zero of order at least \(s+1\) at zero. Thus \(C=0\); the original second term has degree at most \(s\), so is zero by its divisibility by \((1-\xi)^H\). This elementary one-pencil lemma was already used in the **different** [December 6 opening problem](ONE-PLUCKER-PENCIL-OPENING-OBSTRUCTION-2026-12-06.md). What changes here is the parity-repaired triple source and the simultaneous Cartan layer decomposition, not the generic jet lemma.

It follows that the chain supplies physical leading rows at \(u=0,\ldots,\min(T,2s+1)\), since one may choose the Taylor lead exactly \(\xi^u\). After restoring common factors the leading term is divisible by \(d_0^{r_0+u}d_1^{r_1+u}\) and has nonzero evaluation after dividing by these powers and collapsing the pairs. All lower first-two-deficit terms vanish in the exact layer \(c\). The projected witnesses for different targets are jointly independent: choose the smallest \(c\) in a putative relation, then smallest sum of the other two deficits at that \(c\). Distinct target rows of that sum cannot cancel because any other term dominates each of its own leading deficits componentwise. This argument pays all higher-third-deficit tails without treating them as separate independent columns.

## 4. Full cube count and the limited parity exception

If \(s<T\) and \(s\ge0\), \(2s+1-T=k-\epsilon-c+1-q\). Therefore all rows are filled when \(k\ge2q\). When \(k=2q-1\) (equivalently odd \(n\) and even \(K\)), the only shortage occurs at \(c=q,\epsilon=1\), with one final row per such chain not supplied by (2). A negative \(s\) in that case occurs only at \(T=0\), where the same one-row exception applies. The signed differences of the required parity in \([-q,q]\) number \(q+1\). Including \(q=0\), the two actual all-split projected spaces thus have rank at least
\[
          (q+1)^3-{\bf1}_{\{n\ {\rm odd},\,K\ {\rm even}\}}(q+1).
 \tag{3}
\]
When there is no exception this is the dimension of the **whole** physical cube, proving exact surjectivity there. In the exceptional parity (3) is a lower bound, not an upper bound on everything the two cut spaces might supply. No extra grade is booked by rotating the spectator. Compared with the one-cut cube certificate, increments include 35 at \((40,10)\), 30 at \((31,8)\), and 56 at \((48,12)\). The previous one-cut rank is not added again: the twenty-cut certificate replaces its cube contribution and uses the same independent eighteen-cut witnesses.

The normalized cube addition over eighteen tends to \(\alpha^3/4\) when \(K/n\to\alpha>0\) within the finite margins, because \((q+1)^3/D_n\to\alpha^3/4\) and the exception is only \(O(q)\). This improves the preceding nineteen-cut normalized gain by \(\alpha^3/24\). At the quarter cutoff \(1147/1536-1/256=1141/1536\); at one third \(43/72-1/108=127/216\). The upper bound is for the common survivors under **all** tested cuts because each counted vector belongs to an actual chosen soft range. It does not compute the unprojected twenty- or all-cut rank, give an unequal-label result, or constrain physical excitation energies.

**Independent arithmetic reconstruction and known ingredients.** [Fixture](verify-two-all-split-hard-cube-filling.js) verifies 10,181 finite cutoff cases, 6,027,926 chain counts, and 1,728 exact Plücker identities. It separately expands and eliminates 7,792 raw two-variable bracket columns (516,236 coefficients, 104 fixed-third-deficit layers, two prime fields) with the original parity matchings and a direct coordinate swap, not the pencil formula. The modular counts corroborate the characteristic-zero argument and do not prove an unprojected upper bound. [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/math/0505096) supplies classical bracket invariant geometry; [Fuchs–Jarvis–Rudolph–Schmidt §4.1](https://arxiv.org/pdf/1803.11077#page=26) supplies the ambient recoupling setting. These precedents do not by themselves give the parity-repaired, same-projection surjectivity proved here. Scientific priority and a separate referee review remain open; readiness B and the frozen manuscript are unchanged.

**Next test:** close the small exceptional parity by a single common ordering, or seek additional physical directions **outside** the already filled cube using other actual projected sectors. Another high-jet certificate in the same nonexceptional cube cannot add rank.
