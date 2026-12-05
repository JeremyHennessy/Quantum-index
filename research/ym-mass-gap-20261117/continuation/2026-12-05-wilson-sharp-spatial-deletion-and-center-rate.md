# Full-strength spatial deletions and the leading bare-center exponent

December 5, 2026 UTC. Track A (C/D1), continuation of the [isotropic interposed center-flip estimate](2026-12-05-wilson-isotropic-bare-center-insertion-screening.md). This adds an actual original-law rare-mark estimate by removing the previous fractional-tilt loss. The diagonal center-even source is still unpaid.

## Full-strength marked estimate on the original period

Use the nonaliasing rectangular SU(2) isotropic periodic Wilson pages of [M1](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), with \(N\) time sites, \(V_s\) spatial sites, probability Haar, \(h_p=1-\operatorname{Re}U_p\), and \(\beta\ge 1\). Let \(D\) be any deterministic set of distinct **spatial** plaquettes at any times, including touching plaquettes. Then an absolute constant \(C\) works in
\[
0\le\log\frac{Z_{\rm del(D)}}{Z_W}
 =\log\mathbb E_W e^{\beta\sum_{p\in D} h_p}
 \le C |D|\,[1+\log(2+\beta)/N].
\]
The resulting joint event bound for any individual thresholds \(r_p\in[0,2]\) is
\[
\mathbb P_W(h_p\ge r_p\ \forall p\in D)
 \le \exp\{-\beta\sum_{p\in D}r_p+C|D|[1+\log(2+\beta)/N]\}.
\]
No independence, ensemble replacement, or temporal deletion is used.

**Boundary-share proof.** Tile by closed elementary four-cubes, reflecting through coordinate site planes. Every face belongs to exactly four cubes (one interval in each of its two spanning directions, two choices in each transverse direction). Assign its mark, if any, in four quarter weights. Relative to an axis, this is a half share in a slab on either side precisely if the plaquette lies in its boundary; the entire geometric face otherwise lies in a single closed slab. Use the original Wilson kernel with its usual half-action on boundary faces, times the allocated source weights. An even number \(q\) of slabs with these kernels \(A_i\) gives the original marked integral as \(\operatorname{Tr}\prod_i A_i\), and Schatten Hölder bounds it by \(\prod_i[\operatorname{Tr}(A_iA_i^*)^{q/2}]^{1/q}\); the notation means \(\operatorname{Tr}[(A_iA_i^*)^{q/2}]\). Each factor reflects and repeats the entire marked slab, including its assigned shares, so transposition does not require positivity of a modified-coupling operator. Slab representation can retain all slice link variables and integrate normal links; trace closes the original periodic law, with probability Haar normalization. Gauge fixing is not needed in this step. Apply the same bound separately to each factor along the other axes. The independent axis reflections preserve the elementary tile labels and direction pairs. At each seam different shares are multiplied as separate source factors; taking a new slab kernel distributes the still-existing boundary shares in the unreflected coordinate. Thus the total weight of a fully disseminated face is at most four times a quarter, not enhanced by reflecting a mark already counted on both sides. This is the original [reflection chessboard argument of Fröhlich–Israel–Lieb–Simon](https://projecteuclid.org/journalArticle/Download?urlid=cmp%2F1103904299), with the full deletion allowed by this choice of local factors.

There are \(V_s N\) elementary tiles and at most \(4|D|\) occupied ones. In any fully disseminated single-tile pattern every coefficient of a spatial action is in \([0,\beta]\) and every temporal coefficient is exactly \(\beta\). The normalized partition ratio for an empty tile is 1; any occupied tile ratio is bounded above by deleting **all** spatial terms. Indeed M1's temporal forest bound for this latter partition gives \((C\beta^{-3/2})^{3V_s(N-1)}\), and M1's tree-restricted lower bound on the original partition is \(e^{-CV_s N}\beta^{-3(3V_s N+1)/2}\). Their ratio has logarithm at most \(C V_s[N+\log(2+\beta)]\). Raise each occupied factor to \(1/(V_s N)\) to get the stated estimate. This argument would not justify deleting a mixture that included temporal faces: the retained forest is essential to the proof. It also does not bound the deletion free energy below by a term linear in the number of deleted faces.

## Leading logarithmic rate for the physical bare twist

Let \(U\) flip fixed spatial link centers, changing \(m>0\) spatial face signs per slice; repeat at every time when forming \(D\). With \(T=MKM\), \(A=T/\|T\|\), \(Z=\operatorname{Tr}A^N\), the [exact polar identity](2026-12-05-wilson-isotropic-bare-center-insertion-screening.md) gives
\[
 e^{-\beta m}
 \le \frac{\|A^{1/2}UA^{1/2}\|_N}{Z^{1/N}}
 \le e^{-\{\beta-C[1+\log(2+\beta)/N]\}m}.
\]
The lower bound is \(Z_{\rm del(D)}\ge Z_W\). The upper bound costs only a factor \(\|F\|_\infty\) with a bounded gauge-invariant spatial multiplication \(F\) before \(U\); no matching lower bound is claimed for arbitrary \(F\). Taking compatible \(N\to\infty\) at fixed spatial box and coupling gives the analogous vacuum-normalized operator bound with error \(Cm\); restricting to physical spectral bands then costs only the original inverse half-step factors. In particular the bare twist has log rate \(-\beta m+O(m)\) in vacuum-relative operator norm. Flat twists \(m=0\) are not suppressed. This is not a statement about long-range decay of a Wilson loop.

## Where sign erasure stops

For a bounded space-time scalar \(P\) depending on finitely many specified spatial real plaquette traces and optionally other variables, let \(P^\flat\) replace just those trace arguments by their absolute values (hold other arguments fixed). If there are \(u\) substituted arguments, then
\[
 \|P-P^\flat\|_{L^p(W)}
 \le 2\sup |P|\min\{1,u e^{-\beta+C[1+\log(2+\beta)/N]}\}^{1/p}
 \quad(1\le p<\infty).
\]
This follows because the two values agree whenever all specified traces are nonnegative. It gives no change at all for an even-in-each-argument scalar. For the genuinely odd part of a physically amplified packet the displayed rate must first beat the actual normalization and mark count; with \(\beta\) logarithmic this is not automatic. A multiplication observable and a padded group pullback are different operators; the low-band estimate on the latter is not a Fourier bound on the former. None of these statements bounds the full normalized connected source, the surviving neutral propagation, or the missing inverse moment. In particular the adjacent questions about coherent curvature and neutral gapless comparators are not resolved by a sharp local action event bound.

The independent internal referee checked the site-reflection shares, retained forest, axis dissemination and original normalization. [Fixture](verify-wilson-sharp-spatial-deletion.mjs) checks 761,856 exact reflected boundary-weight configurations (including wraparound and unchanged temporal terms). This is a combinatorial fixture, not a simulation of the physical spectrum. No external review or priority claim.

**Decision.** Close the bare sign-rate subtask. Do not spend the next batch on a stronger local sign tail. Test the center-even, continuous retained operator instead, where deleting center defects cannot establish the scalar covariance bound.
