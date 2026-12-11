# A guard-free balanced two-cut bound for actual Wilson hard deletion

December 11, 2026 UTC · Track B theorem-level priority audit and additive comparison, with Track A C use · base 9a2817abb1b587b1d465764343ed4bc7a7f981d6. Frozen manuscript unchanged.

**Result.** The original Wilson law on two antipodal site cuts and the law from an actual hard midpoint deletion obey a source-weighted Hellinger comparison. It prices **both correlated endpoints at their original period**, from the discarded thermal weight, without asking that the full heat trace be small. The compressed half-kernel may change sign, yet its balanced two-cut law is positive. The abstract inequality is a direct synthesis of ordered positive powers and classical affinity, not a new mathematical priority claim. The Wilson-specific estimate that actually makes the proper-color projection rare is a separate input.

## 1. Exact original and compressed site laws

Use the genuine original Wilson half-step \(X=R/\sqrt{\Lambda}\); \(A=XX^*\) is the midpoint transfer, \(B=X^*X\) its site counterpart. Let \(P\) be an orthogonal gauge-invariant midpoint projector and \(Q=I-P\). The hard-deleted site transfer is \(C=X^*QX\), **not** \(Q B Q\) in a site chart. The prior [literal site compression](../2026-12-11-native-site-compressed-regular-magnetic.md) relates C by polar products to \(Q A Q\). Write \(D=B-C=X^*PX\ge0\). No gap, commutation, or inverse heat is needed. Let \(N=2b\) be the complete original even integer period and assume \(Z=\operatorname{Tr}B^N>0,\ Z_Q=\operatorname{Tr}C^N>0\). Both b-th powers are Hilbert–Schmidt and have \(L^2\) kernels on the physical site configuration chart, with its original Haar reference. Zero support of a compression is allowed.

At the two antipodal cuts, the **original** Wilson joint law has density \(|B^b(x,y)|^2/Z\), by exact transfer gluing, not by assuming the endpoints independent. Define the hard counterpart with density \(|C^b(x,y)|^2/Z_Q\). It agrees with balanced gluing because both half-kernels are adjoints, even when either compressed kernel is not pointwise nonnegative. Call these laws \(\nu,\nu_Q\). This paragraph does not define an arbitrary-length compressed path law by positive densities.

Put \(z=Z_Q/Z\) and \(p=\operatorname{Tr}(P A^N)/Z\). Then
\[
 \boxed{\begin{aligned}
 1-z&\le Np,\\
 \int \sqrt{d\nu\,d\nu_Q}&\ge \sqrt z,\\
 \left|\nu(W)-\nu_Q(W)\right|
 &\le \sqrt{2(1-\sqrt z)}\big(\|W\|_{2,\nu}+\|W\|_{2,\nu_Q}\big).
 \end{aligned}}                                                    \tag{1}
\]
Here W is any one fixed, possibly signed, function of the two site configurations with the two indicated finite second moments. The coefficient is at most \(\sqrt{2Np}\). The test can depend on the full pair and need not be written as a product of single-cut observables.

## 2. Ordered-power proof and physical use

The partition inequality follows from the same affine calculation used in the [frequency deletion companion](EQUIVARIANT-WILSON-FREQUENCY-DELETION-2026-12-11.md#1-the-exact-thermal-cost-of-an-arbitrary-noncommuting-penalty). The trace \(f(s)=\operatorname{Tr}(B-sD)^N\) is convex on \([0,1]\), by the positive Schatten norm and its Nth power. At zero its derivative is \(-N\operatorname{Tr}(DB^{N-1})\); all terms are finite by the Schatten ideal since \(0\le D\le B\). By cyclicity and the exact half-step identity this trace is \(\operatorname{Tr}(P A^N)\). Therefore \(Z_Q\ge Z(1-Np)\). The actual quotient z, rather than that possibly nonpositive lower bound, is used in (1).

The new comparison step uses **scalar Jensen on the eigenvectors of C**, not an invalid assertion \(B^b\ge C^b\). If \(C e_i=c_i e_i\) with \(c_i>0\), then for b≥1,
\[
 \langle e_i,B^b e_i\rangle\ge
 \langle e_i,B e_i\rangle^b\ge c_i^b.
\]
Multiply by \(c_i^b\) and sum, using nonnegative terms and Hilbert–Schmidt Cauchy–Schwarz to get
\(\operatorname{Tr}(B^b C^b)\ge Z_Q\). Thus the inner product of the **normalized kernel amplitudes** is at least \(\sqrt z\). Taking absolute values pointwise can only increase its real overlap. For any common density reference,
\[
 \big\|\sqrt{d\nu}-\sqrt{d\nu_Q}\big\|_2^2
    = 2\big(1-\text{affinity}(\nu,\nu_Q)\big)
    \le 2(1-\sqrt z).
\]
Factoring the signed difference against the sum of the two square roots proves the last assertion of (1) by ordinary Cauchy–Schwarz. Equivalently, the original same-period kernel is a fixed purification amplitude, and the two site positions are a fixed measurement of that amplitude. There is no optimization over a different measurement or transport of the site coordinate frames. A commuting deletion of a spectral subspace can saturate the amplitude bound, so replacing its right-hand constant \(\sqrt z\) by a larger universal function of z is not justified by this argument.

In the actual isotropic Wilson application with the [rank-sensitive marked half-step bound](RANK-SENSITIVE-WILSON-MIDPOINT-2026-12-11.md), \(p\le\|X^*PX\|_{S_N}/Z^{1/N}\) by Hölder. This makes the comparison quantitative whenever the original rare bound pays Np (and the actual mark norms). For the previously qualified translation threshold, \(P_{\rm th}\le b_0^{-1}\bar P\) gives the expected \(p_{\rm th}\le p_{\rm original}/b_0\) by positivity, cyclic trace, and exact translation invariance of A. No new assertion that any color event is rare is made here.

For the actual retained exterior test take W equal to the product of the two **fixed original** centered endpoint predictors, including their physical source normalization on each leg. The difference between its values in the two cut laws is bounded using \(\|W\|_2\le \|h_F\|_4\|h_G\|_4\) in each law; all known centering and actual reference moments are to be paid, not assigned artificial values. This is a guard-free comparison of the *change of the joint cut law*. It is not a proof of a small connected covariance in that law, a comparison of the two recalculated conditional means, or a positive bound on the conditional connected contribution. If only an original \(L^2\) or reflected moment was paid, the second-law source envelopes remain a real obligation. A susceptibility claim would also need the original overlap for the differentiated source, which (1) does not assert. An uneven split would multiply two distinct signed compressed kernels and need not be positive.

## 3. Sharp scope checks

**A linear rarity price cannot be inferred.** Work in the two real site coordinates. Let \(e_0=(1,1)/\sqrt2,\ e_1=(1,-1)/\sqrt2\), \(B=\lvert e_0\rangle\langle e_0\rvert+r\lvert e_1\rangle\langle e_1\rvert\), \(r=1/2\). Then B is strictly entrywise positive and has a vacuum-relative gap. Read the same gauge-singlet chart at midpoint with \(X=B^{1/2}\); choose \(P\) onto \(\sin\alpha\,e_0+\cos\alpha\,e_1\). Its complement yields \(C=ww^*\) for \(w=\cos\alpha\,e_0-\sqrt r\sin\alpha\,e_1\), also entrywise positive for small α. The original first-cut marginal is symmetric, while the other is the squared normalized w in the site basis. For \(W(x,y)=+1\) on the first site coordinate of x and −1 on the second, the exact expectation difference in absolute value is
\[
 2\sqrt r\,\sin\alpha\cos\alpha/(\cos^2\alpha+r\sin^2\alpha),\qquad
 p=(\sin^2\alpha+r^N\cos^2\alpha)/(1+r^N).
\]
As even \(N\to\infty\), choose \(\alpha=N^{-2}\). The expectation error is of order \(N^{-2}\), whereas \(Np\) and \(1-z\) are of order \(N^{-3}\). Thus there is no uniform \(O(Np)\) law for bounded signed endpoint tests if one knows only the thermal rarity; this is not a claim that the square-root upper bound is attained in that particular family. This exact control already has a gap and does not need a negative-kernel or non-normalizable input.

**Gapped extensive spectator.** Tensor any independent positive site transfer S, leaving the actual projector \(P\otimes I\), and use a test on the original factors. The original and hard endpoint laws have the identical true S spectator law as a tensor factor. Both p and z remain precisely unchanged, including if \((\operatorname{Tr}S^N)^m\) grows exponentially with m gapped spectators. Thus (1) does not impose small total heat trace. On the other hand it does not imply decay for \(P=0\), including massless transverse Maxwell and logarithmically softened gapless spectra. A rare-field envelope cannot be dropped just because the Hellinger distance is small: for classical measures \((1-\epsilon^2,\epsilon^2)\), \((1-\epsilon,\epsilon)\) and test \((0,1/\epsilon)\), the original second moment equals 1 and the expectation difference tends to 1; the compressed-side second moment diverges. This latter example tests the general use of affinity, not a construction of those laws from an actual Wilson deletion.

## 4. Theorem-level originality decision

| Primary precedent | Identical mathematics, distinction, and implication |
|---|---|
| [Fuchs–Caves, §2, (5)–(6), (8)](https://arxiv.org/pdf/quant-ph/9604001#page=3) | Classical Bhattacharyya overlap and its optimization for quantum statistical measurements are established. We use a fixed kernel measurement and do not optimize. Their input states are arbitrary; deriving \(\operatorname{Tr}(B^b C^b)\ge Z_Q\) for ordered powers and then paying \(1-z\) is the specific elementary application here. Measurement affinity is not original. |
| [Winter, Lemma 9](https://arxiv.org/pdf/1409.2536#page=4) and [Gao, Theorem 1(a,b), (3)](https://arxiv.org/pdf/1410.5688#page=3) | Their maps postselect an existing density by positive operations or a product of projectors, with a square-root norm price and probability/success estimates. Re-summing the positive transfer after a deletion, with the **same N**, is not that map. With \(A_{11}=3,A_{22}=2,A_{33}=2,A_{13}=A_{31}=1\) and other entries zero and \(Q=\operatorname{diag}(1,1,0)\), \((Q A Q)^2\) gives \(9:4\), while \(Q A^2 Q\) gives \(10:4\). Repeating a single postselection cannot furnish the balanced same-period kernel closeness. Conversely (1) controls just that matched pair law, not an arbitrary postselection sequence. |
| [Draper–Gupta, §§3.2–3.3, (42)–(48), (49)–(54)](https://arxiv.org/html/2610.23681v1#S3) | Single-link and site-singlet projector seams and their thermal normalized insertion already exist. Their probability expression is a relevant precedent for p as a normalized projector insertion, but evaluating that insertion does not compare a reperiodized noncommuting hard transfer with the original antipodal joint law or establish a uniform proper-color rare cost. Our comparison does not provide their measurement method, general representation extraction, or extension to all gauge groups. |
| [Liang–Qian, Theorem 1 (8)–(9)](https://arxiv.org/html/2611.14188v3) and [Ciavarella et al., §§2.1–2.3, (18)–(25)](https://arxiv.org/html/2508.00061v4) | The former already gives quantitative high-electric-label whole-band approximation in a compact U(1) Hamiltonian setting; the latter gives high-shell truncation dynamical error controls. See the [whole-window audit](WHOLE-WINDOW-SIGNED-PERIOD-PRIORITY-2026-12-09.md) for an exact separation from signed original-period response. Neither the preservation of an ordered window nor a real-time truncation bound supplies the original noncommuting two-cut probability comparison for actual **low** proper-color deletion. Our two-cut result also does not imply their spectral or dynamical conclusions. |

**Classification.** (1) is a **direct synthesis of established operator and probability methods** applied to the exact Wilson site/polar pair. It does not warrant standalone scientific priority for an abstract gentle comparison. The independently justified rare-half-step estimate on actual isotropic SU(2) marked geometry remains the **nontrivial candidate, priority unresolved**. The surviving dimensions \(871/1536,53/64\) and symmetry-isotype result are not changed or authenticated by this separate operator audit. Keep readiness B; no external review or release.

[Internal verification](verify-balanced-wilson-cut-affinity.mjs) checks 240 exact matrix trace inequalities, 240 signed weighted endpoint comparisons, 191 signed compressed-kernel cases, nine commuting saturation checks, and the explicit postselection and linear-price countercontrols. Exact traces use integer arithmetic; normalized real diagnostics are subordinate to the analytic proof. No separate referee.
