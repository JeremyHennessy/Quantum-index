# Wilson center-lift switching bounds the signed conditional covariance on unfrustrated backgrounds

December 19 UTC · Track A C/D1 · actual four-dimensional compact SU(2) Wilson law at its original finite period

An exact two-replica switch controls the center-sign part of the **original signed plaquette source**, conditional on a specified class of retained SO(3) configurations. It retains the Wilson topological sector and uses no overall partition trace or factor proportional to volume at bounded aspect ratio. The uncovered contribution is the covariance of the background-dependent means together with the weighted bad-background term. There is no physical spectral-moment claim.

## 1. Genuine Wilson conditional and its topology

Let each periodic direction have even length \(L_i\ge4\). Put \(P=6\prod L_i\) and \(L_*=\min L_i\). At positive original plaquette couplings \(\beta_p\), condition all links on their full SO(3) images \(h\), not on Wilson loops or a filtered field. Choose a lift \(\widetilde U_e\) measurably; under product Haar the remaining link signs are independent uniform before the Wilson tilt. With \(w_p=\frac12\operatorname{Tr}\widetilde U_p\), \(r_p=|w_p|\) and \(\eta_p={\bf1}_{\{w_p<0\}}\), the actual negative plaquette sign field is \(d=\eta+\delta z\) mod 2, where \(z\) is the link sign cochain. The multiplicity of each allowable \(d\) is the same. Consequently the conditional Wilson weight is proportional to
\[
 \prod_{p:\,d_p=1}x_p,\qquad x_p=e^{-2\beta_p r_p},\qquad
 d\in\eta+\operatorname{im}\delta .
\]
The observable remains the original fundamental trace \(r_p(1-2d_p)\). This checks the usual center/adjoint decomposition with its **full periodic constraints**; see [Alexandru–Haymaker, §§2–3, equations (1)–(3)](https://arxiv.org/pdf/hep-lat/0009011#page=2). A cube-only constraint would incorrectly add winding sectors.

Call the background unfrustrated when \(\eta\in\operatorname{im}\delta\). This is independent of the choice of lifts and precisely says an all-positive plaquette-sign lift exists. In this case, on the dual four-torus \(d\) ranges over null-homologous closed two-chains, denoted \(\mathcal B\). Let \(\mathcal Z\) be all closed dual two-chains. The auxiliary measure assigning the same weights over \(\mathcal Z\) will be used only for a Peierls upper estimate; the Wilson conditioning is still on \(\mathcal B\). In fact \(\mathbb P_{\mathcal Z}(\mathcal B)\ge2^{-6}\): for every homology character, extend it as a linear functional \(u\) on all plaquette bits. For \(x_p\le1\) the character-weighted numerator equals
\[
  |\mathcal Z^\perp|^{-1}\sum_{a\in\mathcal Z^\perp}
    \prod_p(1+(-1)^{a_p+u_p}x_p)\ \ge0.
\]
This is expansion of a binary subspace indicator, not reflection positivity for an arbitrary frustrated fiber. Averaging the \(2^6\) homology characters for the trivial class gives the stated inequality. Conditioning two replicas on the Wilson sector therefore costs at most \(2^{12}\) in upper bounds for events.

## 2. A sign-preserving switch and its exception

Write \(\sim\) for sharing an edge on the dual lattice, a graph of degree at most \(\Delta=20\). For two independent Wilson replicas \(d,d'\in\mathcal B\), covariance of occupations is half the mean of \((d_p-d'_p)(d_q-d'_q)\). The latter vanishes unless both plaquettes belong to \(D=d\triangle d'\). Every edge-connected component of \(D\) is itself closed. If the component \(C\) containing \(p\) does not contain \(q\), and has trivial homology, toggle \(C\) in both replicas. Both stay in \(\mathcal B\); the replica weight product is exactly unchanged because each changed plaquette is occupied in exactly one replica. The switch changes the sign of the integrand and keeps the component. Thus surviving contributions require \(p,q\) to lie in the same component of \(d\cup d'\), or a component of that union containing \(p\) of size at least \(L_*^2\). In the second event the component of \(D\) had nonzero homology. Its projection onto some coordinate two-torus has nonzero degree mod two and must include all \(L_iL_j\) cells of that projection. This is why winding cannot be silently deleted.

For the union components in two auxiliary all-cycle replicas, fixing an edge-connected set \(C\) as the whole union component of \(p\) permits deletion of the spins in \(C\) in both replicas: each restricted cycle is separately closed because there is no edge contact with the occupied complement. For a prescribed occupied-in-first/second/both labeling of \(C\), deletion is injective and has exact weight cost; summing the labels gives the bound \(\prod_{u\in C}(2x_u+x_u^2)\). There are at most \(\Delta^{2(m-1)}\) connected plaquette sets of size \(m\) through \(p\), by deterministic depth-first traversal of a spanning tree. Any nonempty closed configuration has no component smaller than six: a face has four distinct edges and any other face shares at most one, giving at least five faces; all closed chains on an even torus have even parity, since the homology generators are even coordinate tori and each three-cell boundary has six faces. A union component contains a nonempty closed restriction from at least one replica and inherits the six-face minimum.

Set \(x_*=\max x_p\), \(y=\Delta^2(2x_*+x_*^2)\) and \(R=\operatorname{dist}_\sim(p,q)\). For \(y<1\) the original Wilson conditional covariance obeys
\[
 |\operatorname{Cov}_h(d_p,d_q)|
 \le \frac{2^{11}}{\Delta^2}
 \left(\sum_{m\ge \max(6,R+1)}y^m+\sum_{m\ge L_*^2}y^m\right).
\]
More usefully for summing a rest source, use a **single** union count for all \(q\) in the component. This gives
\[
 \sup_p\sum_q|\operatorname{Cov}_h(d_p,d_q)|
 \le \frac{2^{11}}{\Delta^2}
 \left(\sum_{m\ge6}m y^m+P\sum_{m\ge L_*^2}y^m\right)=:K.
\]
This does not multiply a worst single-entry bound by \(P\), except in the separately displayed winding term. At bounded aspect ratio and \(y\le1/2\), \(K\le C_{\rm aspect}y^6\) uniformly in all sizes. The bound with the explicit winding term is the one valid without any aspect-ratio condition.

## 3. What this pays for the actual signed mark

For any real original space-time packet with coefficients \(a_p\), including mixed electric/magnetic signs, take \(F=\sum_p a_p\beta_p(1-\frac12\operatorname{Tr}U_p)\). Its conditional fluctuating part is \(2\sum_p a_p\beta_p r_p(d_p-\mathbb E_h d_p)\). The symmetric covariance row bound yields
\[
 \operatorname{Var}_h F\le 4 K\sum_p |a_p\beta_p r_p|^2 .
\]
All signs and cross terms are kept in the conditional covariance; no independence of plaquettes or clipping of the stress source is assumed. For \(\beta_pr_p\ge b_*\) and \(y\le1/2\), the bound is \(O(e^{-12b_*})\) times that squared coefficient norm at bounded aspect. Off-diagonal packet bounds follow from the same entry estimate with original supports. This holds on unfrustrated backgrounds satisfying the size requirement; it neither claims those backgrounds dominate nor assumes typical microscopic plaquettes are uniformly favorable. In the full Wilson law, for any two fixed packets \(F,G\),
\[
\operatorname{Cov}(F,G)
 =\mathbb E[\operatorname{Cov}_h(F,G){\bf1}_{\mathrm{good}}]
  +\mathbb E[\operatorname{Cov}_h(F,G){\bf1}_{\mathrm{bad}}]
  +\operatorname{Cov}(\mathbb E_h F,\mathbb E_h G).
\]
The last two terms are simply unpaid. In particular the retained \(r_p\) are actual center-blind curvatures, not constant. Ignoring their covariance would give an immediate false conclusion in a massless Gaussian comparator whose center lift is trivial but scalar fluctuations persist. The proof is an original-period conditional static bound, not a bound on positive physical transfer frequencies, and not a relative bound for attenuated Wilson perimeters. Neither null exclusion, hidden neutral-state coverage, nor the inverse fifth follows. The next test is extending the sign switch to source-weighted bad fibers without global uniformity, or finding suppression of the retained adjoint mean by actual Wilson magnetic dynamics.

[Exact finite diagnostic](verify-wilson-center-switch-2026-12-19.mjs) enumerates a 49-face subcomplex on a \(4^4\) torus, 32 closed chains and eight null-homologous chains. It checks both-replica switching, cycle-component deletion, homology projections and nonnegative sector characters for inhomogeneous rational weights, with 6,293 exact assertions. It supports the proof, does not simulate the SO(3) marginal, and is not external review.
