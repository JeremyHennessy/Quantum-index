# Exact mixed rank for two pair cuts and eight triple cuts by jet bootstrap

December 6, 2026 UTC · Track B · base 88250a73ffd48d10f3e39f62b8da8db292344f4b. The exact-divisor idea in the [two-pair, five-triple result](EXACT-TWO-PAIR-FIVE-TRIPLE-NODE-JETS-2026-12-06.md) extends to **all eight triple cuts other than the two common pair-plane nodes**. Both removed ruling directions now take part in a coupled induction. This is a selected-family theorem, not the full 25-cut rank or a claim that any surviving state has low physical energy.

## Statement

Let n be the common integer SU(2) highest weight on six carriers. Fix closed pair cutoff \(K_2<n\), put \(q=\lfloor K_2/2\rfloor\), and let k be the maximal nonnegative triple weight of parity n at most the closed cutoff \(K_3<n\). If the triple parity class is empty its ranges are zero; below assume k exists. Set
\[
A=n-q,\qquad b=(n-k)/2.
\]
Take the pair cuts 01 and 45 and the triple splits \(014,015,023,024,025,034,035,045\), each modulo its complement. Assume
\[
b\ge k+2,\qquad A-b\ge k+1.
\]
Then the rank of the sum of their ten ranges is
\[
2R_2-J_2+8R_3,\quad
R_2=(n+1)(q+1)^2-\frac{q(q+1)(q+2)}2,\quad
J_2=(q+1)^2+\frac{q(q+1)(2q+1)}3,\quad
R_3=\binom{k+3}3 .
\]
Only the two-pair sum has its existing internal intersection \(J_2\). The triple sum is direct and disjoint from the pair sum. The theorem is invariant under simultaneous permutation of the carriers. For \(K_2=K_3=\lfloor n/4\rfloor\), the conditions hold for every n≥16: \(b-k\ge n/8\), and \(A-b=n/2-q+k/2\ge3n/8\), which is at least k+1 in this range. The common kernel fraction **for these ten cuts** tends to 231/256 at quarter scaling, using \(D_n=((n+1)^3+n+1)/2\). This does not improve the known stronger upper bound on the common kernel for all 25 cuts.

## Initial orders and why the rim coefficients gain exact divisors

Use the [common cubic presentation](COMMON-QUADRATIC-NODE-PRESENTATION-2026-12-03.md). At anchors \(p=012\) and \(p'=013\) the pair ranges vanish to balanced order at least A because both pair collision planes are incident. On each tangent quadric the eight selected nodes form the full 3×3 ruling grid minus the corner of the other anchor, as determined by the two common internal pairs for each split. The rim consists of the two other nodes on plane 01 (014,015) and the two other nodes on plane 45 (023,045); each lies on only one of those planes. This holds at either anchor. Each term for a triple node \(s\) is \(Q_s^b g_s\), with a degree-k polynomial \(g_s\) on the projective 3-space of projection from s. Its lowest coefficient order at either anchor is the ordinary order at that anchor's projection, by the [ordinary-jet comparison](ALL-TEN-TRIPLE-NODE-JET-DIRECTNESS-2026-12-06.md). Independent binary Hermite spaces of orders below \(m_0=\min(\lfloor b/2\rfloor,A-b)\) on each ruling imply that every \(g_s\) in a relation starts at order at least \(m_0\) at **both** projected anchors.

Suppose the simultaneous ordinary order is at least m. For a rim node s, project its common collision plane through s to a line L. The projected anchors on L are distinct: a line between two distinct sign nodes contains no third sign node. In fact, after scaling a candidate third node to signs, a linear combination of the two sign vectors has entries ±(α+β) and ±(α−β), with both kinds realized because the original nodes are neither equal nor opposite. Requiring both to have values ±1 forces α=0 or β=0. Choose two transverse linear coordinates generating the ideal of L; a term of total transverse degree j has a binary coefficient of degree \(k-j\) along L. The assigned orders at the two points force respective binary orders at least \(m-j\). If \(j<2m-k\), then the total required binary order is greater than \(k-j\), forcing that coefficient to vanish. Thus
\[
g_s\in I(L)^d,\qquad d=\max(0,2m-k).
\]
This is an ambient polynomial statement, not only an assertion on the projected quadric. Pull back via projection: generators of the line ideal vanish on the exact collision plane in the original cubic. In the balanced torus chart this plane is a literal linear coordinate divisor, not merely tangent to one, as in the five-triple proof. Pullback therefore adds divisibility by the d-th power of the exact row or column coordinate for each rim coefficient. In bidegree \((\ell,\ell)\) its leading coefficient is divisible by that same power in the specified ruling variable. The common nonvanishing trivialization does not affect it.

## Bootstrap simultaneously at both anchors

At one anchor take a putative least coefficient degree \(\ell\ge m\), below \(A-b\) and b. The pair sum is invisible at degree \(b+\ell\). Each ordinary row, respectively column, ranges in \(L_i^b\operatorname{Sym}^\ell\). In each ruling the distinguished rim row or column instead ranges in \(L_*^{b+d}\operatorname{Sym}^{\ell-d}\), with that last space zero for \(\ell<d\). These are spaces of binary forms of common degree \(b+\ell\). In dual Hermite interpolation they prescribe independent jets of lengths \(\ell+1,\ell+1,\max(0,\ell-d+1)\) at three distinct points whenever their total is at most \(b+\ell+1\). For \(\ell\ge d\), the condition is \(2\ell+2\le b+d\); below d it is \(\ell<b\). The tensor product of the two direct sums is direct and removing the vacant corner preserves that independence. The extra power is assigned exactly to each occupied rim point on the distinguished ruling, so no coefficient is placed in the wrong tensor component. Multiplying a nonzero coefficient by a polar power does not kill it in the integral quadric ring.

The same argument at both anchors raises every order to
\[
m_{\rm new}=\min\!\left(A-b,\ b,\ \left\lfloor\frac{b+d}{2}\right\rfloor\right).
\]
If \(m_0>k\) we are done immediately. Otherwise \(m_0\ge \lceil k/2\rceil\), since both limits in its definition satisfy this. For any subsequent m≤k we then have \(d=2m-k\) and the uncapped update is \(m+\lfloor(b-k)/2\rfloor\ge m+1\). Both caps exceed k. After finitely many steps the order exceeds k, forcing each homogeneous degree-k coefficient to be zero. This proof needs neither independence of the omitted two corner triples nor a noncommuting inclusion–exclusion assumption. With only the disjoint pairs left, sum two ranks and subtract their established intersection; the common orthogonal kernel is the annihilator of the total range.

## Separate verification and limits

A separate internal referee checked distinctness of the projected anchors, exact rather than tangent pullback, and both ruling capacities. The [modular bracket fixture](verify-exact-two-pair-eight-triple-jet-bootstrap.mjs) uses actual degree-n invariants at n=16 and both cutoffs 4. Its 1,210 witnesses give successive ranks 263, 298, 333, 368, 403, 438, 473, 508 and **543** modulo 65519. The last is a characteristic-zero lower certificate that meets the exact formula; there are 1,922 surviving dimensions in this case. Its separate arithmetic checks cover 21,189 qualifying cutoff instances (including the recorded quarter-cutoff sweep), with 19,909 strict recurrence steps. The algebraic proof supplies all admitted n.

The balanced local invariant chart is classical [Howard–Millson–Snowden–Vakil, §4 and Lemma 4.3](https://math.umd.edu/~millson/papers/hmsvfinalversion.pdf#page=18); [Dolgachev, §2](https://arxiv.org/abs/1501.06432) gives classical Segre geometry. Neither those classical inputs nor binary Hermite interpolation are claimed new. The supported internal extension is the specific simultaneous mixed-family bootstrap. No claim of scientific priority is made; readiness remains B and the frozen manuscript is unchanged. The two absent anchor cuts (and the remaining pairs) still need new arguments; a third anchor cannot simply be assumed to pay their corner terms.
