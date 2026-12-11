# The actual Wilson swap law is locally rigid and suppresses long mixed-label contours

December 11, 2026 UTC · Track A C/D1 · actual finite isotropic compact SU(2) Wilson pair · base 019d958773e6e96fdbf3e3bc9e223e295858b83d.

**Result.** After drawing a second orientation from the **original signed Wilson conditional law at the same unordered link pairs**, the relative swap pattern almost always uses a single label around an individual weak-coupling face. The probability of a connected path of mixed faces has a volume-controlled exponential upper bound that survives fixed physical separation during logarithmic refinement. This is a bound on actual mixed-label geometry, not decay of the physical stress: the nonmixing transmission and its signed weight remain. In particular frequent frustrated triangles do not make nearby conditional raw swap signs decorrelate.

## 1. Exact probability space and a single useful Haar identity

Let \(X=(U,V)\sim\mu_\beta\otimes\mu_\beta\) before any unordered-pair conditioning, with the whole stated Wilson period, and \(H=(\{U_e,V_e\})_e\). Given \(H\) draw \(X'=(U',V')\) independently of \(X\) from the **same original conditional law**. Both \(X,X'\) have the original product Wilson marginal. This uses the signed orientations themselves, not the [positive comparison](2026-12-11-wilson-joint-bipartite-charge-witness.md), a Gibbs update bound or a source-dependent replacement. With any fixed measurable representative ordering of each unordered pair, write their swap signs \(\sigma,\sigma'\). The relative labels \(\tau_e=\sigma_e\sigma'_e\) indicate exactly whether the second sample used the first label on link e. They are independent of representative ordering. Ties have zero probability under the compact finite regulator.

For a plaquette p with exactly four distinct links, a mixed \(\tau\) means the \(U'\)-holonomy is one of the **14 nontrivial hybrids** of the two original configurations. Define \(E_p(t;X)\) to mean some such hybrid has \(h=1-\operatorname{Re}U_p\le t\), \(0<t<1\), irrespective of whether that hybrid was sampled. For each nonempty proper subset of \(V\) edges on the plaquette boundary, there is a transition vertex touching exactly one chosen \(V\) edge. Gauge-randomize V alone by independent Haar variables at all vertices. Conditional on X and every gauge variable except that at this vertex, the hybrid group product is \(L g^{\pm1}R\) with fixed group factors \(L,R\); the one chosen vertex enters exactly once. It is therefore exactly Haar. A Haar ball with deficit at most t has mass at most \(C t^{3/2}\), directly from the SU(2) angle density \((2/\pi)\sin^2\theta\) and \(1-\cos\theta\gtrsim\theta^2\). Thus, conditioned on any starting X, the orbit probability of \(E_p\) is bounded by \(14Ct^{3/2}\). For **vertex-disjoint** plaquettes the independent gauge variables for these events are disjoint even though the original Wilson fields are correlated. The actual pair marginal is independently gauge-invariant. Writing \(C_0=14C\) now gives
\[
  P\left(\bigcap_{p\in S}E_p(t;X)\right)\le (C_0t^{3/2})^{|S|}
\tag{1}
\]
for such S. This does not assert independence of faces in the resulting Wilson law. It is also true with a factor \(E W\) for an original-pair nonnegative weight \(W\) invariant under the separate gauge transformations of both configurations. For weights involving \(X'\) as well, apply the actual law estimate below, not an independent gauge rotation on \(X'\).

## 2. Pay the second sample's true roughness, without decoupling samples

Let \(M_p\) mean the relative labels are mixed on p. If \(M_p\) occurs, either \(E_p(t;X)\) occurs or the actual \(h_p(U')>t\). For a vertex-disjoint family S of m faces, if all are mixed then either at least \(\lceil m/2\rceil\) first-sample eligibility events hold or the second sample has \(\sum_{p\in S}h_p(U')\ge mt/2\). If fewer than \(\lceil m/2\rceil\) are eligible, this latter implication holds for both odd and even m. Bound the former by (1) and a union over subsets, and bound the latter by the existing [site-plaquette marked moment on the original compatible Wilson pages](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). Because \(U'\) has the exact original marginal, its exponential moment is \(\le \exp(C_1m)\) at fixed small tilt \(\delta\beta\) when \(\log(2+\beta)/N\) is bounded, with the same geometric conditions as that estimate. It follows that
\[
 P\!\left(\bigcap_{p\in S}M_p\right)\le
    2^m\min(1,C_0t^{3/2})^{m/2}
    +\exp(C_1m-\delta\beta t m/2).
\tag{2}
\]
No event in X is taken independent of \(X'\). For \(\beta\) sufficiently large choose \(t=K\log\beta/\beta\) with \(\delta K/2>2\). Then (2) is at most \(b_\beta^m\), \(b_\beta=C_2(\log\beta/\beta)^{3/4}\to0\), with a fixed \(C_2\). For a **single** face the sharper direct bound is \(P(M_p)\le C_0t^{3/2}+\exp(C_1-\delta\beta t)\). In particular for links e,f of a common face the actual signed correlation satisfies
\[
 E_H[1-\langle\sigma_e\sigma_f\rangle_H^2]
  =2P(\tau_e\ne\tau_f)\le 2P(M_p)=O((\log\beta/\beta)^{3/2}).
\tag{3}
\]
The square follows from the conditionally independent original-law orientations, not a ferromagnetic sign convention. This demonstrates raw local rigidity of the **actual** exchange despite the [ambient frustration](2026-12-11-wilson-ambient-frustration-density.md); it is not a physical two-point function.

## 3. Long mixed contours and precisely what does not follow

Join neighboring elementary faces when they share an actual vertex. In four dimensions a plaquette meets at most 95 others by this rule, since there are at most 24 faces at each vertex. A fixed self-avoiding path of r distinct faces has a vertex-disjoint subfamily of size at least \(\lceil r/96\rceil\) by greedy packing. Thus for paths beginning among at most M given faces,
\[
 P(\exists\ \hbox{self-avoiding mixed-face path of at least }r\hbox{ faces})
 \le M(96\,b_\beta^{1/96})^r
\tag{4}
\]
whenever \(b_\beta<1\), by taking the first r faces and counting paths. At fixed physical separation R a path between the two sets requires at least \(cR/a\) faces (a face has lattice diameter two). In compatible four-dimensional fixed physical boxes with \(\beta\) of logarithmic order, the pure probability upper bound vanishes through this refinement even with a polynomial \(M\) in \(1/a\). Source-weighted exceptional contributions are paid only with the actual \(\|W\|_q P(\cdot)^{1-1/q}\), \(q>1\), for the chosen joint sample weight, or a justified more specific estimate. This keeps the physical normalization explicit; a uniform norm of the full stress source is not asserted. There is no claim of the same estimate for arbitrary all-volume growth or reversed limit order.

It is the **mixed-label** paths that are rare, not the uniform-label channels. A uniform swap on a connected neighborhood preserves or reverses each source sign together; their product need not shrink. Independent gauge variants of one physical configuration are enough to make hybrid stiffness high. A genuinely light neutral physical signal, a hidden source overlap or a gapless comparator are not excluded. Thus the result supplies an original-law physical-distance bound for a previously discarded geometric component and rules out simply assuming signed exchange contracts locally. The next actual target is the connected scalar covariance carried by common labels after taking the gauge-invariant observable and centering; the complete physical normalization, inverse-5/2 moment and mass gap remain open. This is distinct from the [earlier static seam rigidity](2026-12-03-actual-wilson-restored-interface-sign-rigidity.md) and [posterior of shared block outputs](2026-12-02-actual-posterior-relative-cycle-disagreement-tail.md), neither of which conditions on these exact unordered bare pairs.

[Fixture](verify-wilson-quenched-swap-overlap-rigidity.mjs): 2,240 noncommuting hybrid-loop isometries, 350 exact posterior-marginal and sign-square checks, and 19,692 periodic face-degree checks supporting the packing bound. Finite corroboration, no field simulation or separate referee.
