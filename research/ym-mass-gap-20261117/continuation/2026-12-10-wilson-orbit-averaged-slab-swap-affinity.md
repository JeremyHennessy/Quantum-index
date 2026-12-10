# Averaging over gauge orbits does not repair an unaligned Wilson slab swap

December 10 UTC · Track A C/D1 · base 1e80e5882fe9d1b9387eeb6648d62e36368a1459.

**Result.** Swap one complete raw slab between two independent actual Wilson fields, then forget every gauge frame. Even on that full independent-gauge quotient, the original and swapped laws have exponentially small Hellinger affinity, with an exponent proportional to \(\log\beta\) times the rank of the interface graph. The bound also holds under specified invariant source envelopes, with an explicit relative moment cost. The earlier single-plaquette gauge-invariant test already implied qualitative quotient distinguishability; the upgrade here is the full-interface rank exponent and explicit relative source budget. It does **not** measure a gauge-aligned swap, actual covariance, or spectral weight.

## 1. Original probability, gauge quotient, and signed swap

Use two independent copies of the same [compact isotropic SU(2) Wilson law](https://bib-pubdb1.desy.de/record/396349) on a finite compatible periodic four-dimensional box, with bare factor \(\exp[-\beta\sum_p(1-W_p)]\), \(W_p=\operatorname{Re} U_p\). Each positive stored link is assigned to the spatial slice of its base point in a chosen normal direction \(\mu\). Let \(S\) exchange the two replicas on all links based in one contiguous periodic slab, not the whole period and with both sides at least two slices thick. It is an involution preserving raw product Haar. A plaquette with sites in one slab sector is exchanged as a whole or untouched, hence its pair action is unchanged. In each normal-transverse plaquette crossing either interface exactly one stored transverse edge, on the upper plane of that face, is in the other sector from its three companions. This is an exact original-link rule, not a swap of blocked values.

Let \(P\) be the paired original probability and \(P_S=S_*P\). Let \(G\) act by independent site gauges in both replicas. Projecting \(P_S\) to the two gauge orbits is equivalent to first averaging \(P_S\) over \(G\) then projecting. With \(E_o\) the original positive pair action of the crossing faces only and \(E_s\) its value on the link-mixed pair, the quotient density relative to the original quotient is the invariant function
\[
 R(U,V)=e^{E_o(U,V)}\,Z_s(U,V),\qquad
 Z_s(U,V)=\int_G e^{-E_s(g\cdot(U,V))}\,dg,\qquad E_P R=1 .
\]
This follows by taking the density of \(S_*P\) relative to product Haar and then using exact original gauge invariance. Use a compact measurable orbit quotient, or the conditional expectation onto the invariant sigma algebra, with the same formula. No new alignment rule or source low-band probability is assumed.

For local real gauge-invariant \(F,G_0\) with complete link supports on opposite sides, their original replica contrast \(D_0=(F(U)-F(V))(G_0(U)-G_0(V))\) is gauge-invariant and changes sign under \(S\). Thus the exact orbit-average change evaluates the **same signed** contrast with the opposite mean, \(E_{P_S}D_0=-E_PD_0\). A bound by closeness of the two quotient laws would have been a sufficient mechanism for small covariance after controlling the source norm. The estimate below explains why this particular mechanism cannot pay the ambient neutral term.

## 2. Exact compact gauge integration: the interface forest charge

Fix arbitrary original fields \(U,V\). Write \(h_x=g_{U,x}^{-1}g_{V,x}\); these are independent Haar site variables before any integration. On an upper-plane transverse bond \(y\to z\) the two mixed plaquette traces are of the form
\[
 \operatorname{Re}(h_y B h_z^{-1}A),\qquad
 \operatorname{Re}(h_y^{-1}C h_zD),
\]
with \(A,B,C,D\) fixed original unit products (and no equality or closeness assumption on them). To check the first formula, the foreign link transforms as \(g_{V,y}B g_{V,z}^{-1}\) and the path of the three native links as \(g_{U,z}A g_{U,y}^{-1}\); cycle the trace to the displayed product. Interchanging the replicas gives the second formula. Orientation reversal or exchanging which replica supplies the foreign link just interchanges these two terms. The only integration variables at this face are \(h_y,h_z\), even if original fields on other faces have arbitrary long correlations.

The interface graph has the two upper-plane site sets as disjoint vertex sets, and all tangential nearest-neighbor bonds belonging to the crossing faces. Let \(m\) be its edge count and \(r=|V_{\rm int}|-c\) its spanning forest rank. On the nonaliasing standard two-plane geometry it is a pair of connected three-dimensional tori with \(m=3|V_{\rm int}|\le4r\). It suffices that \(m/r\) be bounded. In particular this is a genuine extensive cost, not one independent gauge per selected disjoint face. Keep a spanning forest and drop only the other **normalized** factors \(\exp[-\beta(2-W_1-W_2)]\le1\) for this positive upper bound. At a forest leaf, with parent fixed, each real trace is a unit linear functional of the unit quaternion at the leaf, whether it appears inverted or not. Their sum has Euclidean coefficient norm at most 2. For \(z(t)=\int_{S^3}e^{tq_0}\,dq\) with probability Haar, \(z(t)\) is increasing on \(t\ge0\). Integrate each leaf successively, and get uniformly for the **entire** compact interface,
\[
 Z_s(U,V)\le z_{2\beta}^{\,r},\qquad
 z_{2\beta}:=e^{-2\beta}z(2\beta)\le C\beta^{-3/2}.
\]
The cap estimate follows directly from the \(S^3\) scalar-coordinate density proportional to \(\sqrt{1-q_0^2}\); equivalently use the [usual Bessel integral](https://dlmf.nist.gov/10.32.E2). No removed original face appears in the measured law; the forest is just an upper bound on a gauge integral. This is an all-orders resummation of the two hybrid traces, not a product of independently drawn positive swap constraints.

**Check the power.** For two identity fields the exact gauge integral is \(\int\exp[-2\beta\sum_{yz}(1-\operatorname{Re}h_yh_z^{-1})]\prod_y dh_y\). Gauge one common \(h\) to identity per component by a common left translation. At fixed interface graph, only the identity point in these rooted coordinates has zero action. The Taylor quadratic is the reduced unit-weight graph Laplacian \(L_*\otimes I_3\); the geodesic chord bound with tree paths provides a uniform integrable Gaussian majorant after scaling in this fixed dimension. Haar density there is \((2\pi^2)^{-1}\) in unit-quaternion exponential coordinates. Thus the exact leading flat gauge integral is
\[
 (2\sqrt\pi)^{-r}\,(\det L_*)^{-3/2}\,\beta^{-3r/2}(1+o(1)).
\]
The reduced determinant counts product spanning trees: take the rooted incidence matrix, apply Cauchy–Binet to its product with its transpose, and count the square minors equal to 1, precisely the rooted forests with one spanning tree per component. The \(o(1)\) here is fixed geometry only. This control checks the leaf exponent, even when many short neutral circuits overlap. It neither selects flat configurations in the original law nor asserts uniformity of that prefactor on growing volumes.

## 3. Source-relative quotient affinity in the actual law

Use the [uniform original marked Wilson action estimate](manuscript-partial-color/MANUSCRIPT.md#appendix-a-compact-wilson-marked-midpoint-action-bound), specifically its **site** version for distinct crossing faces, including overlaps, on the compatible tiled pages and bounded log-period ratio. It gives \(E_P e^{tE_o}\le e^{C t m}\) for \(0\le t\le t_0\) with numerical C (include the two original replicas in C). This estimate is applied to the true original **unshifted** action, not to the gauge-averaged hybrid. No coupling expansion or global heat-trace smallness is required.

More generally let \(w\ge0\), \(0<E_P w<\infty\), be gauge invariant and \(S\)-invariant. For example a product of squares of two true replica differences, each supported entirely on its respective side, has those symmetries. Let \(P_w=wP/E_Pw\), and compare its actual orbit quotient to the quotient of \(S_*P_w\). The density remains R and \(E_{P_w}R=1\). For fixed \(p>1\), \(p'=p/(p-1)\), choose \(0<\alpha<1/2\) with \(\alpha p'\le t_0\). Hölder gives
\[
 E_{P_w} R^\alpha
 \le \frac{\|w\|_{L^p(P)}}{E_P w}\ z_{2\beta}^{\alpha r}e^{C\alpha m}.
\]
Interpolation of moments between \(\alpha\) and 1, keeping the exact normalization at 1, now yields the genuine **quotient** affinity:
\[
 \mathcal A(P_w^G,(S_*P_w)^G)=E_{P_w}\sqrt R
 \le
 \left[\frac{\|w\|_{L^p(P)}}{E_P w}\ z_{2\beta}^{\alpha r}e^{C\alpha m}\right]^{1/[2(1-\alpha)]}.
\]
Superscript G denotes projection to the independent gauge orbits, **not** the earlier cut-bit orbit with fixed relative raw links. This step avoids unjustified use of a half-action moment beyond \(t_0\). With \(w=1\) the bound is \(\exp[-c r\log\beta+O(r)]\). With an independently bounded polynomial source ratio it has the same leading log exponent on growing physical cross sections at logarithmic coupling. For arbitrary normalized native sources no bound on this ratio is given for free; in particular a divergent coincident moment or an unverified tiny denominator cannot be dropped. The inequality remains valid with the actual cost displayed. Since \(\int\min(dP_w^G,d(S_*P_w)^G)\le\mathcal A\), the quotient total variation tends to one in these regimes.

This extends the [one-plaquette raw-coordinate test](2026-12-02-actual-raw-swap-affinity-collapse-and-seam-chart.md). The earlier gauge-invariant plaquette test already detected mismatch after forgetting both frames. Here the whole quotient density is controlled quantitatively with its exact extensive rank, all Wilson correlations and a declared invariant source weight. This does not contradict the separate exact *aligned* normal-link gauge chart in that report; selecting the gauge before the swap is a different map with a different law. A physically useful paired move must resample the crossing correlations or use alignment together with a normalized source-weighted comparison. Replacing that step by unrestricted independent gauge averaging cannot work.

**What this rules out.** Close-quotient raw exchange is not a nonperturbative decay mechanism for the signed ambient covariance; absolute positive-row connectivity and gauge averaging alone do not decide the sign. Conversely large total variation does not lower-bound the selected covariance; neutral transmissions or cancellations remain possible. The prefactor calculation has a massless spin-wave comparator and entails no gap. No conclusion on the stopped-source exterior covariance, physical spectral weight, or weighted inverse moment. Next pursue a source-preserving aligned interface construction with a real interacting bound, or a direct physical spectral inequality; do not optimize the forest exponent.

[Fixture](verify-wilson-orbit-averaged-slab-swap-affinity.mjs): 112,245 exact checks of both raw plaquette gauge actions, compact subgroup orbit sums, every interface orientation in the test box, and independent rooted-Laplacian tree counts. The analytic Haar step and original Wilson moment are the proof; the fixture is not a simulation or external referee.
