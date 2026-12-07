# Every opposing single-exchange jet with uncertified pure exchange has a direct pair certificate

December 7 UTC · Track B. The previous [base-pair obstruction](BASE-PAIR-TRANSPORT-SHORTCUT-2026-12-07.md) showed that the two base pairs alone can miss linearly many leading jets. The missing all-grade transport argument is obtained here: for an uncertified pure exchange, whichever two pairs witness the opposing tails, every jet already lies in the **global direct pair opening region**. The proof does not assert closure across different residual factors, nor solve the distinct case in which the pure exchange is already certified but intermediate jets may not be.

## Definitions and uniform cutoff

Use the ordered quartet a<b<c<d and A=[ac][bd], B=[ad][bc], C=[ab][cd]=A−B, with the standard oriented convention (background: [HMSV](https://arxiv.org/html/0909.3230v1)). In a fixed family QA^u B^(m−u), the residual graph Q has degree δ=n−m on the quartet and degree n on the two outsiders. Let K=floor(n/4), k=floor(K/2), T=n−k and h=δ−k. Assume QC^m is not directly crossing-certified by any cut. The [pair-only argument](PAIR-ONLY-OPPOSING-PLUCKER-TAILS-2026-12-07.md) then says that two opposite tails must be witnessed by pairs. In particular an A witness is ac or bd, a B witness is ad or bc. If p,q are their residual multiplicities, p,q≥h and p+q≤δ by the shared vertex. Because the pure exchange is uncertified, both residual multiplicities g_ab,g_cd are <h; otherwise the pure exchange makes at least T copies of that C edge and satisfies the pair bound. Hence k+1≤δ≤2k and n≥8k. If k=0 there is no opposing case under these hypotheses.

Reversing the six-label order and exchanging openings with demands preserves the forward-reservation condition, interchanges ac and bd, and preserves the roles of B and C. It is therefore enough to take A witness ac. For either B witness the jet order obeys
```
0 ≤ r ≤ p+q−2h+1,     h+r≤p+q−h+1≤k+1 .
```
Indeed the A and B tail lengths minus one are p−h and q−h, and the [binomial jet theorem](TWO-TAIL-PLUCKER-EXCHANGE-2026-12-07.md) gives their sum plus one as the maximal order. Also m−r≥n−2k−1, so 2(m−r)≥T.

Use the actual graph X=QC^r B^(m−r) just to compute its opening vector. To reserve T copies of an edge ij preserving that opening, source supply at i and destination demand at j must each be at least T, and every strict intermediate vertex needs a margin at least T before its source supply enters. This margin equals the number of edges in X that strictly span the vertex. Necessity follows by subtracting the reserved supply and demand; sufficiency follows by greedy forward matching each demand before adding source at that vertex. The remaining demands and supplies have equal totals. A reservation of T gives at least T internal edges between the two size-n carriers, hence cross cost ≤2(n−T)=2k≤K.

## Outer B witness ad, multiplicity q

The natural certificate is ad. Its endpoints and gaps outside the interval [b,c] have margin at least m+q≥T using B and C on those gaps. Gaps strictly between b,c have at least 2(m−r)≥T. At b, A and B residual edges ac and ad both strictly span that corner, so the available margin is ≥m−r+p+q≥T. Only c needs checking. At c the base strict-span contribution is m−r, so it suffices to find k+1 extra residual edges, by h+r≤k+1.

* **Outsiders straddle c.** Their mutual edge has multiplicity ≥n−2δ≥4k≥k+1, as the two outside vertices can send at most 4δ edges to the quartet in total.
* **Both outsiders left of c.** Only d lies to the right; its residual edges to vertices strictly left of c have weight δ−g_cd≥k+1.
* **Both outsiders right of c.** The residual strict-span count at c is 2δ−2g_ab−p−g_bc by summing degrees at a,b. If p+g_bc≤k this is ≥k+2. Otherwise reserve **ac** instead of ad: a has ≥m+p+q supply and c has ≥m−r+p+g_bc demand. Only b is strictly between a and c in this ordering; its margin ≥m−r+p+q was already paid. Thus this alternate edge is feasible.

## Inner B witness bc, multiplicity q

Take **ac** initially. Its endpoints have supply ≥m+p and demand ≥m−r+p+q, and the noncorner gaps are handled by m+p or by 2(m−r). The only unpaid vertex is b, where the base contributes m−r.

* **Outsiders straddle b.** Their mutual edge pays k+1 as above.
* **Both outsiders right of b.** Only a lies to the left; its residual edges reaching strictly past b have weight δ−g_ab≥k+1.
* **Both outsiders left of b.** The residual strict-span count at b is 2δ−2g_cd−q−g_bd. If q+g_bd≤k this is ≥k+2. Otherwise reserve the adjacent pair **bc**: b now has supply ≥m−r+q+g_bd≥T and c has demand ≥m−r+p+q≥T; no strict intermediate slot is needed.

The reversed-order argument completes the bd choice. In a one-tail family the previous explicit bracket representatives already work, and no additional single-exchange leading opening is gained in the stated uncertified-pure-C regime. The proof depends on that regime through the strict low residual multiplicities on ab and cd; do not use it unchanged when one of them certifies the pure exchange. Even in the covered regime, equality of available leading monomials does not imply linear dependence after combining different families and cancelling shared leading terms. It is the case split, not just a finite search, that closes this route.

## Evidence and next target

[Independent forward reconstruction](verify-uncertified-pure-exchange-transport.mjs) reserves the stated edge then tests forward demand matching directly, rather than evaluating the proof's margin formula. It enumerated 306,420 residual/witness instances at nine grades and checked 800,580 jets and their reversed reservations, 1,601,160 exact checks. Both alternate cases were exercised 17,124 times apiece. Enclosures 229/384–101/128, the frozen manuscript and readiness B are unchanged. Pivot to multiple-family cancellation or the already-certified pure exchange case; do not add more finite grades to the resolved case. These are dimensions and leading monomials, not physical energies.
