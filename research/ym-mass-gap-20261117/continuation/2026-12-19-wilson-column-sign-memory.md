# Wilson vacuum sign compression through long dual columns

December 19 UTC · Track A C/D1 · Actual SU(2) compact Wilson transfer, vacuum first at fixed spatial regulator. This is a partial center-sign compression with an error vanishing even on logarithmic refinement paths, not a bound on the size of the surviving scalar signal.

## The retained algebra

Keep every spatial SO(3) link. On the spatial dual three-torus choose an axis of length \(L\), with \(C\) columns in its transverse torus and \(V_s=LC\). Erase the spatial plaquette signs dual to the \(V_s\) axial edges and to \(C-1\) transverse edges as follows: choose a spanning tree in the transverse graph of columns and lift exactly one edge for each tree edge, at any axial offset. Retain *all other* spatial plaquette signs. The projected random variable \(\mathcal K\) bins the original states by these retained data; no flatness, sign conditioning of the marginal law, or new action is assumed.

For two lifts of identical \(\mathcal K\), the difference of their signs is an exact two-cochain, hence dual to an even subgraph supported on the erased graph. Every lifted tree edge is a graph bridge: removing it separates the same column families as removing its projected edge. Such an edge cannot occur in an even subgraph (sum the degrees on one side). On a column cycle all edges must agree in membership. Finally exactness sets the total axial winding parity to zero, since pairing a coboundary with a transverse primal two-torus vanishes. Therefore the two sign fields either agree or differ on an even positive number of complete columns. This statement concerns sign differences; each individual sign field may have defects. The bridge signs are conditionally determined exactly by the retained data. If all plaquette signs agree, the two lifts differ only by site center gauge and spatial winding flips, as in the [previous weighted comparison](2026-12-19-wilson-weighted-center-memory.md). That is enough for the actual winding-neutral signed stress.

## Original-law probability

Given common \(\mathcal K\), sample independent lifts \(U,U'\) in the true vacuum \(\pi=\Omega^2dU\). Each unconditional marginal is \(\pi\). A specified disagreeing column has \(L\) specified plaquettes of one orientation, with axial anchor running through the \(L\) residues, and at least \(\lceil L/2\rceil\) negatives in one replica. Sum over the at most \(2^L\) assignments of negatives to replicas. For each assignment, at least \(\lceil L/8\rceil\) of those negatives are in one replica with one axial anchor residue modulo four. All other anchor coordinates are constant. Hence a shifted side-four reflection tiling puts them in distinct blocks, strictly interior. The [original-law chessboard bound](2026-12-19-wilson-ambient-sign-screening.md) gives \(u_\beta^{\lceil L/8\rceil}\) for that joint event, where \(u_\beta=\min(1,C_0\beta^{1536}e^{-\beta})\). Apply this first on full periods divisible by eight, then pass to the vacuum at fixed spatial regulator (take spatial sides divisible by 16 as in the previous comparison). The replicas need not be independent after \(\mathcal K\) is integrated out. By parity at least two columns disagree if there is any difference, so the expected number of disagreeing columns bounds twice its probability:
\[
 \mathbb P(U,U'\text{ have different sign fields})
 \ \le\ d_{\mathcal K}:=\min(1,(C/2)2^L u_\beta^{\lceil L/8\rceil}).
\]
When \(C=1\), the sign difference is impossible regardless of the displayed bound (the stated spatial torus regime has \(C>1\)).

## Full marked response and quantitative regime

Use the *same* vacuum Markov operator \(P=\lambda_0^{-1}\Omega^{-1}T(\Omega\cdot)\), \(\Pi_{\mathcal K}=\mathbb E_\pi[\cdot\mid\mathcal K]\), and \(R=\Pi_{\mathcal K}P\Pi_{\mathcal K}\) on the retained space. For bounded site-gauge and winding invariant \(F,G\), the conditional replica identity gives
\[
 |\langle F,(1-\Pi_{\mathcal K})G\rangle_\pi|
 \le 2\|F\|_\infty\|G\|_\infty d_{\mathcal K}.
\]
Here the replica difference vanishes off the disagreement event. Markov powers and both conditional projections preserve the invariance class and the supremum bound. Apply the telescoping of the prior weighted comparison: the \(n-1\) insertions separating the projected semigroup from \(\Pi_{\mathcal K}P^n\Pi_{\mathcal K}\) and the two source replacements individually use this signed estimate. Thus for the actual centered two-step source \(s=\lambda_0^{-2}(J\Omega)/\Omega-\pi(\lambda_0^{-2}(J\Omega)/\Omega)\), with \(\|s\|_\infty\le B\), and \(\bar s=\Pi_{\mathcal K}s\),
\[
 |\langle s,P^n s\rangle_\pi-\langle\bar s,R^n\bar s\rangle_\pi|
 \le 2(n+1)B^2 d_{\mathcal K},\qquad n\ge1.
\]
The first term keeps the original \((n+2)h\) spectral clock and the exact signed coefficients, with no ratio against an assumed nonzero signal. For sufficiently large \(\beta\), \(2^L u_\beta^{\lceil L/8\rceil}\le \exp(-\beta L/16)\): use \(\log(C_0)+1536\log\beta=o(\beta)\) and absorb \(L\log 2\). Consequently at fixed nondegenerate physical side lengths with \(L\asymp a^{-1}\), \(C=O(a^{-2})\), and polynomial \(n,B\), the absolute comparison error tends to zero whenever \(\beta\to\infty\), in particular at any positive logarithmic coefficient. This improves the *partial* quotient's approximation regime without changing the earlier bound for erasing every sign. The comparison uses a true vacuum, not heat-trace closeness at increasing volume. Relative errors for a signal smaller than the debit and the separate interpretation of continuum and volume limits are not inferred.

## Falsification boundary and next estimate

Erasing a second entire axis does not inherit this bound: the erased graph then contains four-edge dual squares, and a single primal link sign flip realizes one exact square disagreement. Likewise combining the separate axis bounds as if the conditional expectations commuted is not justified. The retained signs, SO(3) data, and their joint dynamics still transmit neutral and coherent modes. A genuinely gapped extensive model may pass this compression test without exhibiting global thermal convergence; conversely an already center-even Maxwell or hidden/soft sector passes it trivially and retains all its low-energy weight. The unchanged source still requires an interacting signed or correlated exterior estimate beyond the Ward budget. Do not infer the inverse-\(5/2\) moment, scalar threshold, or common gap.

The [exact independent-style fixture](verify-wilson-column-sign-memory-2026-12-19.mjs) exhausts \(2^{19}\) subgraphs on a separate four-column graph with a transverse tree lifted at three distinct offsets, checks the even/zero-flux subset, and exhausts the replica/residue pigeonhole assignments up to length 14. It checks finite geometry and rounding only; the chessboard/vacuum and signed-operator statements are proved above using the prior exact estimates.
