# Already-certified pure exchange: only the last opposing jet needs a pair certificate

December 7 UTC · Track B · characteristic zero. Extends the single-family classification beyond the [uncertified pure exchange theorem](UNCERTIFIED-PURE-EXCHANGE-TRANSPORT-2026-12-07.md). When the pure exchange is already certified, any remaining single-family counterexample requires three distinct favored pairings and a failure of the **last** opposing jet, not an interior search. The endpoint test is an exact reduction, not a proof that the endpoint always passes.

## Change of scope and precise statement

Use \(a<b<c<d\), \(A=[ac][bd]\), \(B=[ad][bc]\), \(C=[ab][cd]=A-B\), with \(Q\) of residual degree \(\delta=n-m\) on the quartet and n on the two outsiders. Take \(n\ge4\), \(K=\lfloor n/4\rfloor\), \(k=\lfloor K/2\rfloor\), \(T=n-k\), \(h=\delta-k\). Exactly as in the [binomial jet theorem](TWO-TAIL-PLUCKER-EXCHANGE-2026-12-07.md), only the admitted exponents enter the span of \(QA^uB^{m-u}\); if there are D such exponents its distinct leading openings are those of \(QC^r B^{m-r}\) for \(0\le r<D\).

A cut treating A and B alike either admits none or admits all exponents. If one such cut admits all, it certifies every jet product too, since C has crossing count no larger than the common value. In the absence of an admitted neutral cut the exponents are the union of at most two tails. A single tail has direct bracket representatives at every admitted jet order, regardless of how the pure C product is certified: use \(Q A^{m-r}C^r\) for the A tail or \(QB^{m-r}C^r\) for the B tail.

For opposing tails, the [residual-degree exclusions](PAIR-ONLY-OPPOSING-PLUCKER-TAILS-2026-12-07.md) apply independently of the pure exchange: two different favored pairings cannot be witnessed by a pair and a triple at \(2K<n\), or by two triples at \(3K<n\). Thus choose pair witnesses with maximal residual multiplicities \(p=\max(g_{ac},g_{bd})\), \(q=\max(g_{ad},g_{bc})\). The maximizing witnesses still share one quartet vertex; \(p+q\le\delta\) and \(p,q\ge h\) imply \(\delta\le2k\). An admitted pure C cut now necessarily favors C: any other cut would pay at least m exchange crossings, while \(m\ge n-2k>K\). It too is a pair, since a C-favoring triple paired against the A-favoring pair gives the same \(2K\ge n\) contradiction on Q. In particular \(\max(g_{ab},g_{cd})\ge h\). These conclusions distinguish the certified branch from the already closed uncertified one.

The two tails do not overlap (their combined lengths are \(\le 2k-\delta+2<m+1\)), and their exact last jet order is
\[
R=p+q-2h+1,\qquad \delta+R\le2k+1<T .
\]

## Monotonicity of individual pair reservations

For the jet opening \(o(r)\) start from \(QB^m\), then \(o_b(r)=o_b(0)-r\), \(o_c(r)=o_c(0)+r\), with all other entries unchanged. Set \(d_v(r)=n-o_v(r)\) and \(M_v(r)=\sum_{t<v}(2o_t(r)-n)-d_v(r)\). A pair reservation \(i<j\) is possible exactly when \(o_i\ge T,\ d_j\ge T\), and \(M_v\ge T\) for every \(i<v<j\). This is the usual forward matching condition after setting aside T edges; deficits are met before new supply is introduced. At the destination itself its removed demand cancels the loss of reserved supply, and at the source its own demand is unchanged.

As r increases, \(M_v\) has slope −1 at b and c, −2 strictly between, and zero elsewhere. The only increasing endpoints are \(o_c\) and \(d_b\), but each is at most \(\delta+r\le2k+1<T\), since both see zero on the B factors in their respective supply or demand role. They can never participate in those roles. Every other possible reservation endpoint is constant or decreasing. Thus the feasible pair sets form a nested decreasing chain with r; in particular **one pair at R certifies every one of the D leading openings**, not just an existential list of unrelated witnesses at earlier orders. This reduction also holds for the already solved uncertified case. It does not cover three-body direct certificates, which could cover a last jet even when every pair fails.

A separate exact all-grade shortcut is free when the residual outsider edge itself has multiplicity at least T. Writing \(J\) for the total multiplicity of edges internal to the quartet gives \(g_{\rm out}=n-2\delta+J\) by the degree sums. Thus \(2\delta-J\le k\) guarantees the same pair for every r, immediately dispensing with \(\delta\le\lfloor k/2\rfloor\). A possible novel leading opening from this single-family regime must therefore have \(2\delta-J>k\) and every pair unavailable at R. This is a further restriction, not a statement that all such endpoint vectors occur or fail.

## Evidence and limits

The independent fixture uses exact forward matching, not the margin slopes. It enumerates degree-compatible residuals at sizes 4, 7, 8, 16, 24, 28 and 32 with represented A, B and C pairs. It tests the last jet and transports the very same reserved edge through earlier jets, and tests the outsider shortcut separately. It checked 359,760 last jets, 849,000 same-edge transports, and 210,600 outsider cases. No failing last jet was found within these stated grades; this does not establish all-grade closure. The suite intentionally includes any case with the stated three residual pair witnesses even if some other equal-cost cut already gives a shortcut. The unreduced issue is an all-grade certificate for the last jet when the outsider pair is too small, or a counterexample, and cancellation between different residual families. Enclosures 229/384–101/128, the frozen manuscript and readiness B remain unchanged. These leading directions are not physical energies.

[Exact matching fixture](verify-pure-certified-last-jet.mjs).
