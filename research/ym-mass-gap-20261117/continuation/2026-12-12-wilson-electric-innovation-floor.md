# A native ultraviolet lower bound for the conditional electric-clock variance

2026-12-12 UTC · Track A C/D1 · base c2cecc634c87bac6cd6bc550924af11fb8106546 · intact isotropic compact SU(2) Wilson measure.

**Result.** For a bare real signed combination of temporal plaquette prices, the genuine half-slab innovation obeys a **lower** bound by the sum of the squared temporal weights, in the \(\beta h\) normalization. This holds even when the six incident weights cancel exactly at each link, and even after adding an arbitrary spatial-link functional with opposite sign. In a fixed physical four-dimensional support the lower bound for a nonzero smooth bare clock is \(c\,a^{-4}\). Thus removing the common exterior mean, as in the [magnetic site sine test](2026-12-12-wilson-original-period-magnetic-sine.md), does not furnish a uniformly bounded positive variance when the electric time-edge source is added. This is a result for the literal plaquette mark in the original Wilson law, not a divergence claim for the separated, renormalized native stress.

## 1. The local variance and the noncommuting angular term

Use the genuine four-dimensional nonaliasing periodic SU(2) regulator and its [original bare joint plaquette moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). We need only \(\sup_p E_\beta h_p\le C/\beta\) at the original isotropic coupling. Define \(h_p=1-\tfrac12\Re\operatorname{Tr}U_p\). For a positive temporal link \(e\), write its six ordinary incident plaquette traces as \(u\cdot a_i\) in unit quaternion coordinates, where \(u=U_e\) and each \(a_i\in S^3\) depends on the other three links of its face. The orientations only change left/right multiplication and inversion; each is an orthogonal map of a single variable on \(S^3\) when the others are fixed. In these coordinates
\[
 A=\sum_{i=1}^6 a_i,\qquad B=\sum_{i=1}^6w_i a_i,\qquad
 d\mu(U_e\mid\text{other links})\ \propto\ e^{\beta u\cdot A}\,d\mathrm{Haar}(u).
\]
Here \(w_i\) are arbitrary real temporal face weights. Spatial plaquettes do not contain \(e\). The use of this single-link law is classical (see [Kennedy–Pendleton, SU(2) heat bath](https://www.sciencedirect.com/science/article/pii/0370269385916326)); the estimate below uses two such conditional laws and a weighted angular test, not any algorithmic mixing claim.

For density proportional to \(e^{\kappa u\cdot v}\) on \(S^3\) let \(R=u\cdot v\), \(L=1+\kappa\). The density of \(r=1-R\) is proportional to \(e^{-\kappa r}\sqrt{r(2-r)}\) on \([0,2]\). Its integral is \(\le C L^{-3/2}\) (split \(\kappa\le1\) from the elementary gamma integral bound for \(\kappa\ge1\)). Each of \([1/(4L),1/(2L)]\) and \([3/(4L),1/L]\) has probability at least an absolute \(c>0\) by a direct lower integral. Their distance gives \(\operatorname{Var}R\ge c/L^2\) using two independent draws of this one radial law. Symmetry gives the covariance on each of the three tangent coordinates \(\tfrac13 E(1-R^2)\ge c/L\), with no cross terms. At \(\kappa=0\) choose any axis. Since \(|A|\le6\), uniformly at \(\beta\ge1\) we therefore have
\[
 \operatorname{Var}(u\cdot B\mid\text{other links})
 \ge c\big(\beta^{-2}|B_\parallel|^2+\beta^{-1}|B_\perp|^2\big)
 \ge c'\big(\beta^{-2}|B|^2+\beta^{-1}|A\wedge B|^2\big).
 \tag{1}
\]
Here \(\parallel,\perp\) refer to the actual \(A\); the wedge term is zero if it vanishes. The bound follows from \(|A\wedge B|^2\le36|B_\perp|^2\). It is an ordinary Euclidean-quaternion bound, not a replacement of the nonabelian measure by an abelian or Gaussian law.

## 2. No weight cancellation escapes both terms

Let \(M=\max_i|w_i|\) and \(S=\sum_iw_i\); zero weights need no estimate. Fix an absolute \(\epsilon>0\) sufficiently small that \(\sqrt{2\epsilon}\le1/48\). With probability at least \(1-6C/(\epsilon\beta)\), all six actual plaquettes at \(e\) obey \(h_i\le\epsilon\), and then \(|a_i-u|\le\sqrt{2\epsilon}\). This event is **not** imposed on the heat bath nor assumed probable for every exterior; it is used only under the actual full Wilson probability to bound an exterior-dependent quantity.

* If \(|S|\ge M/2\), on the just specified event
\[
 |B|\ge |S|-6M\sqrt{2\epsilon}\ge M/4 .
\]
Consequently \(E_\beta|B|^2\ge c M^2\) for all sufficiently large \(\beta\). The first term of (1) pays this case.
* If \(|S|<M/2\), choose a maximal \(|w_i|=M\), and pick one spatial side link \(e'\) of that face. Among the six incident faces of \(e\), only this face contains \(e'\) on the nonaliasing grid. Write \(A=C+a_i\), \(B=D+w_i a_i\), where \(C=\sum_{j\ne i}a_j,\ D=\sum_{j\ne i}w_j a_j\). The exact angular identity
\[
        A\wedge B=C\wedge D+a_i\wedge W,\qquad W=D-w_i C
\]
keeps \(C,D,W\) fixed when \(e'\) varies. On the event that the other five \(h_j\le\epsilon\), the scalar sum of weights in \(W\) is \(S-6w_i\), so \(|W|\ge 5M\) by the same alignment estimate. Hence \(E_\beta |W|^2\ge c M^2\), without conditioning on that event for any angular integral. Conditional on every link except \(e'\), the variable \(a_i\) is an orthogonal image of an actual one-link SU(2) heat bath of concentration at most \(6\beta\). The preceding tangent covariance lower bound implies
\[
 E_{e'}|A\wedge B|^2
 \ge E_{e'}|(a_i-E_{e'}a_i)\wedge W|^2
 = |W|^2\operatorname{Tr}(P_{W^\perp}\operatorname{Cov}_{e'}a_i)
 \ge c |W|^2/\beta .
\]
In the last inequality the three-dimensional tangent space has overlap trace at least 2 with \(W^\perp\), also a rank-three subspace of \(\mathbb R^4\). The bound is trivial when \(W=0\). Averaging yields \(E_\beta |A\wedge B|^2\ge cM^2/\beta\), so the second term of (1) pays the sign-balanced case.

This proves a **uniform-in-weight** averaged link bound
\[
 \beta^2 E_\beta\operatorname{Var}(u\cdot B\mid\text{other links})
                  \ge c\max_{p\ni e}|w_p|^2.                    \tag{2}
\]
The two applications of the heat bath are not assumed independent. The second one is a legitimate successive conditional expectation of the gauge-invariant wedge norm; the mean terms from that heat bath were dropped only by positivity. This covers even exact cancellation of \(\sum_{p\ni e} w_p\) and does not rely on all ancestral links being pointwise small.

## 3. Sum the lower bound inside the true half bridge

Let the two opposite time-site seams have a full retained field \(\mathcal E\). Take a time-reflection-even interior plaquette rule, with arbitrary real weights supported strictly in the positive half and \(w_p=0\) outside. Define the literal half score
\[
     Y_+=\beta\sum_{p\ {\rm temporal}}w_p h_p + G,
\]
where \(G\) is any square-integrable function of spatial links in that half, with optional constants or seam-measurable terms. This permits arbitrary signed bare magnetic weights and nonlinear magnetic-only additions. Each supported temporal plaquette has two genuine temporal side links strictly in the half. Join two temporal links by an edge of a graph if they share a plaquette. The graph has degree at most six. Choose one of seven independent color classes with at least one seventh of \(\sum_e M_e^2\), \(M_e=\max_{p\ni e}|w_p|\), among the available interior links. No selected links now share a plaquette. Condition on **all other links**, a sigma-field \(\mathcal G\) containing both seams and all spatial links. The heat baths on this set exactly factor by the Wilson product, and each marked face has at most one selected edge. Under this conditional law the term \(G\) is constant; the conditional variance of the temporal sum is the sum of the individual variances, with no discarded cross term. The law of total variance and (2) give
\[
 E_\beta\operatorname{Var}(Y_+\mid\mathcal E)
 \ge E_\beta\operatorname{Var}(Y_+\mid\mathcal G)
 \ge c\sum_{\text{selected }e} M_e^2
 \ge c'\sum_{p\ {\rm temporal}} w_p^2 .
 \tag{3}
\]
For the last implication use \(\sum_{p\ni e}w_p^2\le6M_e^2\) and count both temporal sides of each supported face. The constants are independent of the actual time period, volume and signed weights in the admissible geometry once \(\beta\) is large enough. We did not infer a tensor-product law for the whole half.

The actual signed difference \(Y_+-\theta Y_+\) has mean zero and variance \(2 E_\beta\operatorname{Var}(Y_+\mid\mathcal E)\) by the original conditional reflection split. A sine wave with an interior symmetric time cutoff is an example of such an odd clock (its weights on the reflected half are the opposite reflection). A deterministic subtraction or a choice of seam prediction cannot reduce the right side of (3): \(\mathcal G\) sees that prediction as a constant. With fixed physical spacing \(a\) tending to zero and weights given by a nonzero fixed smooth spacetime smearing of one or more temporal face families, \(a^4\sum w_p^2\) tends to their positive squared integral. Thus the **positive** raw variance pays at least order \(a^{-4}\) in this normalization. Equivalently, for a physical bare action density \(\beta h_p/a^4\) integrated against smooth tests with the site volume \(a^4\), the lower bound is unaffected by keeping the physical period and support fixed. A different physical prefactor rescales both sides by its square; it is not silently set to this bare coefficient in the full native stress.

## What this falsifies

The site sine band estimate used an **instantaneous** multiplication mark; adding an electric edge mark does not turn its positive variance into a controlled norm of the separated spectral weight. Equation (3) pays a local ultraviolet contribution separated from the common boundary mean, even after real physical temporal smoothing and both kinds of literal bare plaquettes with arbitrary signs. This complements, rather than contradicts, the [signed Maxwell endpoint control](2026-12-11-signed-maxwell-endpoint-fourth-moment.md): that construction bounds a separated physical-state norm, not this coincident native path variance. The [actual 2D Wilson static test](2026-12-12-wilson-fixed-area-neutral-plateau.md) already shows why diagonal transfer for a time-edge mark does not identify its coincident variance with propagating states. Neither comparator nor (3) says that a positive dynamic shell persists in the true four-dimensional continuum. Pure compact gauge coordinates and actual interactions were retained throughout the lower bound. A full nonlocal time-dependent reconstruction is not necessarily a raw temporal sum plus a magnetic-only term, so it is not covered by (3).

**Decision:** retire the proposed extension by a positive variance of the raw electric+magnetic clock. The next mechanism must control a **contact-free mixed** comparison with the genuine finite-span normalized pair, and pay relative exterior correlations there; don't turn an absolute small cutoff error into a small physical source. Neither a better predictor of the shared seam nor another orientation cancellation within these bare weights can cure (3). The inverse-5/2 moment, null exclusion and common mass gap remain open.

[Independent checks](verify-wilson-electric-innovation-floor.mjs): 66,024 actual lattice face uniqueness checks (including odd spatial lengths), 33,012 independent-set edge checks, 4,096 exact wedge identities, 16,384 exact tangent-trace identities, and 17 radial quadratures. These support the contact mechanism and geometry; the analytical estimates apply to the actual Wilson conditional laws, not to values guessed by numerical quadrature. No external referee review.
