# The original Wilson swap labels stay locked across macroscopic planar distances

December 11, 2026 UTC · Track A C/D1 · base 5637b812f5be35ecdf5ccef1894d13cbfa8bdb95 · research only.

**Result.** At two specified links in a common plane, the mean *square* of the actual signed conditional exchange correlation tends to one in logarithmic refinement at fixed physical separation, not merely on nearby plaquettes. This is a quantitative survival of the common-label channel, with no sign-blind approximation. For two literal planar source marks the same argument localizes the conditional two-source Gram determinant to the exceptional disconnected event; it does **not** bound their connected physical covariance or imply a mass gap.

## 1. Get actual endpoint connectivity using only the proved dependence bound

Use the [original two-sample swap overlap](2026-12-11-wilson-quenched-swap-overlap-rigidity.md): \(X=(U,V)\) and \(X'=(U',V')\) are independent conditional on their exact common unordered raw link pairs \(H\), both with the genuine original marginal. The relative label is \(\tau_e=\sigma_e\sigma_e'\). Call a plaquette good if all four relative labels agree, bad otherwise. On a compatible weak-coupling Wilson page, any vertex-disjoint family S of m plaquettes satisfies
\[
 P(\hbox{all of }S\hbox{ bad})\le b_\beta^m,\qquad
 b_\beta=C_0(\log\beta/\beta)^{3/4}\longrightarrow0.
\tag{1}
\]
This is not a hypothesis of independent sites. No change of the genuine period, signed probability law, or original \(H\) is made.

In any common coordinate plane, the face sites form a square lattice. A nearest-neighbor walk on good face sites transmits one common value of \(\tau\), since consecutive faces share an actual link. Allow a bad-face walk to use corner neighbors as well (denoted \(*\)). For any specified k distinct face sites in this plane, select a vertex-disjoint subset of size at least \(\lceil k/9\rceil\) by greedy packing; a site has eight corner-or-edge neighbors in this plane. Consequently the probability that **all** these sites are bad is at most \(b_\beta^{k/9}\) when \(b_\beta\le1\).

Fix an embedded square of face sites \([-2L,2L]^2\), \(L\ge2\), in this plane, without wrap aliasing, and put the two tested faces \(x,y\) strictly inside \([-L,L]^2\). The square can be translated; the assumptions require enough actual plane extent to leave these guards, not arbitrary endpoint geometries on every torus. Two distinct controls give connection from x to y:

1. Form a connected good wall around the inner square by four crossed strips. In the north and south strips use horizontal good crossings, east and west vertical ones. If one is absent, the standard deterministic [matching-lattice crossing alternative](https://publications.mfo.de/bitstream/handle/mfo/3034/OWR_2007_48.pdf?isAllowed=y&sequence=1#page=13) gives a perpendicular bad \(*\)-crossing with at least L sites. Adjacent desired good crossings intersect in their common corner square: take their corresponding subcrossings of that square and use the planar nearest-neighbor intersection. The paths between consecutive corner hits make a connected closed walk of winding one about the inner square: each of the four arcs lies in its own strip and can be deformed there to a straight segment between corners without crossing the inner **interior**. Thus any nearest-neighbor path from the inner interior to the exterior meets the connected good wall. Counting possible bad crossing prefixes (at most \(C L\) start sites and \(8^{L-1}\) paths) bounds wall failure by \(C L(8 b_\beta^{1/9})^L\).
2. Temporarily declare all sites outside the tested square good, as a graph device only, and look for a nearest-neighbor good path from each endpoint to that exterior. A good endpoint isolated from the exterior has a finite good component \(D\). Its external nearest-neighbor vertex boundary is bad and \(*\)-connected: trace the unbounded face of the planar connected graph of the cell edges of D; successive neighboring outside cells of that boundary share at least a vertex. This proof fills the bounded holes and does not require a simple polygon. On the horizontal ray from x to the right, the cell just beyond the last cell of D belongs to that external boundary, since the ray beyond it goes to infinity without touching D. The left ray yields another external boundary cell. If its total size is k, \(*\)-connectivity implies that the right ray anchor is within distance k of x. There are at most k choices for this anchor and \(8^{2(k-1)}\) \(*\)-connected k-sets containing each anchor (encode a spanning tree by its depth-first edge walk). Hence the probability of this obstruction at a specified endpoint is at most \(\sum_{k\ge1}k\,8^{2(k-1)}b_\beta^{k/9}\). When the good wall exists, any path to artificial exterior meets it **before leaving the actual square**. The use of an artificial outside therefore does not turn an invalid detour into a Wilson path.

Include the single-face bad event at the endpoints, paid directly by the adjacent-plaquette bound in the overlap proof. For all sufficiently large \(\beta\),
\[
 P(x\not\leftrightarrow y \text{ by actual nearest-neighbor good faces})
 \le C b_\beta^{1/9} + C L(8 b_\beta^{1/9})^L .
\tag{2}
\]
All probability estimates use only (1) or its single-face refinement; the matching-lattice geometry is deterministic. In particular we have not borrowed an independent percolation critical threshold.

## 2. A long-distance lower bound for the genuine signed conditional exchange

If \(e\subset\partial x,\ f\subset\partial y\) are any chosen endpoint links, connectivity implies \(\tau_e=\tau_f\). Since the two original orientations are independent at fixed \(H\),
\[
 E_H[1-\langle\sigma_e\sigma_f\rangle_H^2]
   =2P(\tau_e\ne\tau_f)
   \le C b_\beta^{1/9}+ C L(8 b_\beta^{1/9})^L .
\tag{3}
\]
The sign of \(\langle\sigma_e\sigma_f\rangle_H\) depends on the ordering of unordered pairs; its square does not. With fixed physical endpoints and nonaliasing physical guards, choose \(L\) of order \(a^{-1}\) in the admitted logarithmic-coupling family. The right side tends to zero through the prescribed finite-box refinement despite the distance growing in lattice units. This is stronger than suppressing a specified bad path: it proves **connection of two specified good endpoints** with high probability for the actual Wilson conditional swap law. It does not assert behavior across a vanishing guard, a completely different limit order, all-volume uniform source norms or propagation of the gauge-invariant center-neutral Hamiltonian.

## 3. What the surviving geometry says about two literal sources

For any real gauge-invariant sources \(F,G\) with their exact coefficients and all their link arguments in \(\partial x\) and \(\partial y\), respectively, put \(f=F(U)-F(V),\ g=G(U)-G(V)\) and define \(f',g'\) in the second sample. Allow a deterministic additive centering of either source; it cancels in its differences. On the good connection, **all** the relevant links have the same relative label and consequently \((f',g')=\pm(f,g)\) with the same sign for both. Conditional source means vanish under the exact global replica swap, even though the original two-field observable need not be centered conditionally except in its difference. Independent sampling at fixed \(H\) gives
\[
  E[(fg'-gf')^2\mid H]
  = 2\{E[f^2\mid H]E[g^2\mid H]-E[fg\mid H]^2\}.
\tag{4}
\]
The left side is exactly zero on the good connection. If its \(L^q\) weight is finite, its annealed value is bounded by that **actual** norm times the upper bound in (2) to the power \(1-1/q\). For bounded finite-support examples this is a source-weighted near-rank-one statement, not an estimate of the rank-one part. Finite sets of such face-supported sources can use the same pairwise determinant argument after connecting their specified full supports; no assumption puts the complete physical path-source stencils in one plane or makes their normalized norms uniform.

In particular the conditional sign is **not** screened by local frustration. The common-label contribution can reproduce both source values without attenuation. Cancellation of its signed, gauge-invariant and fully physically normalized amplitudes is still the physical problem; neither (3) nor (4) controls \(\operatorname{Cov}_\mu(F,G)=\frac12 E_H E[fg\mid H]\). A square or Gram determinant says nothing about suppression of this signed integral. Hidden low-energy modes, transverse Maxwell and logarithmically soft controls therefore still exclude inferring a gap by this mechanism. Pivot from raw exchange-label contraction to actual normalized source dynamics in the surviving channel. First inverse-5/2 moment, null exclusion and common mass gap remain open.

[Fixture](verify-wilson-common-label-macroscopic-lock.mjs): all 65,536 four-by-four crossing patterns checked, 9,488 external boundaries and 11,072 ray anchors, and 60 exact conditional Gram identities. These support the deterministic geometry and conditional algebra; there was no new Wilson field simulation or external referee.
