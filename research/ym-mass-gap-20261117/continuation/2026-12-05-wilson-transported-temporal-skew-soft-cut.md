# A literal transported Wilson color pairing along a fixed earlier-slice path

December 5, 2026 UTC. Base 532c599fbca1a403b317e5bfd8597853d1b004b6. Research only. Generalizes [the shared-origin temporal pair](2026-12-05-wilson-common-origin-temporal-skew-soft-cut.md) to different origins x,y joined by a declared spatial path on the earlier slice of the same step. The derivative links e,f must be distinct underlying links, with one outward choice at each origin. The path may revisit links but its length and support are fixed in lattice units. No physical-length-uniform estimate follows.

## Exact signed insertion and gauge averaging

As before let \(G_e=U_e\widetilde V_e^{-1}\) after pulling back the later links along the original temporal links. If \(\gamma:x\to y\) is an earlier-slice path with ordered transporter \(U_\gamma\), use the literal mark
\[
\beta\operatorname{Im}G_e\cdot \operatorname{Ad}(U_\gamma)\operatorname{Im}G_f .
\]
It is gauge invariant at both origins. Let \(X_{e,a}\) be the outward unit left-output field and put
\[
B_\gamma=\beta^{-1}\sum_{a,b} [\operatorname{Ad}(U_\gamma)]_{ab}X_{e,a}X_{f,b}.
\]
Multiplication by the path coefficient is on the **left in operator order**: apply derivatives only to the pure kinetic factors, not to the connector, even when it traverses e or f. The factor \(-\beta\operatorname{Im}_aG\,k_\beta(G)\) from the derivative of each genuine temporal weight gives exactly the kinetic kernel \(B_\gamma C\) before the unchanged gauge average. The spatial endpoint multipliers M are untouched. The full contracted \(B_\gamma\) commutes with gauge transformations, but its uncontracted generator products do not; independently projecting either separated color index onto Gauss singlets would not be the same calculation.

Set \(R=C^{1/2}\Pi M\). On finite local edge-type blocks the kinetic midpoint insertion is \(R^*D_\gamma R/\Lambda\), where \(D_\gamma=C^{-1/2}B_\gamma C^{1/2}\). This is first an algebraic identity on local Peter–Weyl blocks: \(C^{1/2}D_\gamma C^{1/2}=B_\gamma C\) there. C commutes with the gauge action, and \(D_\gamma\) preserves its invariant space. The displayed inverse is not an everywhere bounded operator; the weighted extension below makes the normalized sandwich well defined. It is not generally self-adjoint.

## Bounded shifts and weighted extension

Write \(\ell=|\gamma|\), and take W to be the sum of the [actual marked-link costs](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md), \(W_n=n(n+2)/(\beta+n+1)\), on the fixed support of the two derivative links and the connector. On an individual edge the connector coefficients are products of adjoint matrix coefficients, and differentiation here preserves the individual edge type. If the connector visits an edge d times its shift in individual highest weight is at most 2d. At a cut star, conjugating \(B_\gamma\) by its partial group rotates only the selected occurrences and generators, so every term belongs to a tensor family of degree at most \(\Delta=2(\ell+2)\) in highest-weight units. This includes turns, inversions and repeat visits. Since C commutes with the independent left/right rotations and the partial group acts by them, the conjugation does not increase this tensor degree. For a compatible product Q of deleted low proper-subset cutoffs, let \(Q^+\) enlarge the potentially affected cutoffs by Δ. Then \(QD_\gamma=QD_\gamma Q^+\) and \(D_\gamma Q=Q^+ D_\gamma Q\) on the common algebraic domain, with the same two-term defect decomposition as for the shared-origin pair. This requires the enlarged cutoffs still qualify; no assertion about arbitrary overlapping noncommuting stars.

In a local input tuple \(\mathbf n\), derivative divided by \(\beta\) for the pair costs at most \(C(1+W_{\mathbf n})^2\) by the generator Casimir estimate. Multiplication by an adjoint matrix coefficient is bounded by one. A prescribed shift \(\mathbf s\) has kinetic dressing \(\sqrt{c_{\mathbf n}/c_{\mathbf n+\mathbf s}}\). The [ratio bound for a single increment](2026-12-05-native-temporal-plaquette-soft-cut-log-quadratic.md) gives \((c_n/c_{n+1})\le C(1+n/\beta)\); downward shifts do not increase the ratio. Along a bounded shift this is at most \(C_\ell(1+W_{\mathbf n})\) per increment before taking the square root. Across a fixed shift the weights \(1+W_{\mathbf n}\) and \(1+W_{\mathbf n+\mathbf s}\) are comparable: directly \(W_n=n+1-\beta+(\beta^2-1)/(\beta+n+1)\) is increasing with slope at most one for β≥1. For each shift vector, distinct input tuples go to distinct output tuples, so the operator norm is the supremum of its block norms, not multiplied by a thermal rank. There are finitely many shift vectors. Since the sum of absolute shifts is at most 2ℓ, these bounds show that
\[
D_\gamma=G(W)\,\mathcal B\,G(W),\qquad G(W)=(1+W)^{(\ell+2)/2},\qquad \|\mathcal B\|\le C_\gamma .
\]
Norms of spectator edge operators are unchanged. These statements apply uniformly in β≥1 and volume for the declared path. A sharper exponent might be possible; none is needed here.

## Original-period comparison

Use \(Z=\operatorname{Tr}(T/\Lambda)^N\), \(z=Z^{1/N}\) and \(u_J=\|JR/\sqrt\Lambda\|_{2N}/Z^{1/(2N)}\). Let \(E=1_{W\le H}\), which commutes with Q and \(Q^+\). The low-low \(E D_\gamma E\) retains the partial bandwidth and has norm at most \(C_\gamma(1+H)^{\ell+2}\). The exact two-term decomposition therefore pays \(C_\gamma(1+H)^{\ell+2}u_Q u_{Q^+}\). For the residual use \(D_\gamma-E D_\gamma E=(I-E)D_\gamma+E D_\gamma(I-E)\). In each term one G factor is high; the other may be unrestricted. Both are on the original slot. Since the cutoff projectors commute with G and E, they can only decrease the positive half-norm comparisons. Coefficient strengthening on the fixed support W gives \(\|G(W)(I-E)R/\sqrt\Lambda\|_{2N}/Z^{1/(2N)}\le C_\gamma e^{-cH}\) and \(\|G(W)R/\sqrt\Lambda\|_{2N}/Z^{1/(2N)}\le C_\gamma\): square both, dominate by the truly strengthened T+ in form, and use **pointwise** kernel T+≤T in the original integer trace. This extends all sandwiched forms by continuity, preserving the declared period and partition. The signed high defect is \(O(e^{-cH})\) by Hölder, including when D itself is not self-adjoint. Optimize H to get
\[
\frac{\|R^*(D_\gamma-(I-Q)D_\gamma(I-Q))R/\Lambda\|_N}{z}
\le C_\gamma v[1+\log(1/v)]^{\ell+2},\qquad v=u_Q u_{Q^+},
\]
with zero at v=0 by the high estimate. Both u factors satisfy the existing compatible geometric estimates when the chosen enlargement remains soft.

This is an actual transported noncentral elementary mark, not a normalized stress correlator. It does not cover connector paths with temporal segments or growing lattice length, coincident underlying derivative links, or a claim the literal selected native scalar is a sum of these qualified words. Above all it is a deletion *error* bound, not a bound on retained neutral propagation or the inverse-five-halves moment. The manuscript and scientific status are unchanged.

**Verification:** a separate internal referee checked the native connector, operator ordering, local finite-block inverse, partial bandwidth and original-period estimates. [Fixtures](verify-wilson-transported-temporal-skew.mjs) ran 441,000 exact band algebra checks and 76,992 fixed-shift coefficient envelope checks. They are not evidence for the physical limit or external peer review.
