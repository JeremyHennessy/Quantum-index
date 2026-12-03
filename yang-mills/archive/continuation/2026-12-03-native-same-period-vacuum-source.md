# Same-period vacuum source comparison on the actual Wilson transfer

December 3, 2026. For the complete signed native packet, this gives an original-period vacuum comparison using the cut information and the qualified separated source budget. It isolates the short vacuum term, the long-way vacuum wrap, the both-excited term, and the centering error. It neither assumes that the actual two-cut information is small nor identifies the thermodynamic vacuum with a finite periodic trace.

## Complete packet and original periodic normalization

Fix one finite transverse regulator and the uninterrupted compact Wilson transfer (A=T/Λ) with its simple vacuum (P_0), (Q=1-P_0), and (Z_N=operatorname{Tr} A^N). Let (B) be the entire real signed native source block of d steps, with its actual physical normalization; reflect to get (B^*). Take genuine unmarked gaps (g≤h) with (N=2d+g+h). Use a fixed integer p≥2 such that the [separated (2p)-source norm budget](2026-12-03-native-higher-schatten-arcs.md) fits. Let q be the maximum of the two one-sided padded S_(2p) norms divided by (Z_N^{1/(2p)}), with pad (L=N/(2p)-d). All split paddings have budget no larger than q.

Use the true **periodic** mean and center by the actual blank block:
```
m_N=Tr(B A^(N−d))/Z_N,       X=B−m_N A^d.
```
Writing the mean trace with (B A^L) and the remaining (N-N/(2p)) powers and applying same-period Hölder gives (|m_N|≤q). Since the blank (A^d) itself has unit normalized padded budget, the centered packet budget (q_X≤2q). The diagonal error at the **vacuum** is not silently set to zero. The exact trace identity
```
0=Tr(X A^(N−d))=X₀₀+Tr(Q X A^(N−d))
```
and the same Hölder with the Q restriction give
```
|X₀₀| ≤ q_X Z_N π^(1−1/(2p)),    π=Tr(Q A^N)/Z_N=1−1/Z_N.
```

## The four terms and a cut-information certificate

The original connected reflected correlator is
```
C_N(g,h) = Tr(A^g X A^h X*)/Z_N
         = Tr(A^g B A^h B*)/Z_N − |m_N|².
```
Its squared matrix-element sum has four nonnegative pieces: both indices vacuum, the forward vacuum component with excited index on g, the wrap vacuum component with excited index on h, and both indices excited. The forward vacuum correlation in this orientation is
```
C_vac(g)=Σ_(i>0) λ_i^g |B_(i0)|² .
```
For a non-self-adjoint block the wrap orientation is reversed, and need not have the same amplitudes. Centering does not alter the off-diagonal matrix elements. With (b=1-1/p) and (b_h=min(h/N,b)), the [same-period optimized arc bound](2026-12-03-native-higher-schatten-arcs.md) pays the wrap by (Z_N q_X² π^{b_h}) and the both-excited term by (Z_N q_X² π^b). Therefore
```
0 ≤ Z_N C_N(g,h) − C_vac(g)
  ≤ Z_N q_X² [ Z_N π^(2−1/p) + π^b_h + π^b ] .
```
Both arc exponents use the **original** period and true gap geometry. It would be incorrect to count the short forward vacuum component as part of the removable thermal error.

No absolute partition function or cutoff-uniform coincident source norm is needed to turn this into a numerical sufficient test. The [actual two-cut information inequality](2026-12-03-wilson-cut-information-heat-bound.md) bounds (Z_N≤e^{I_N}), and hence π≤(1-e^{-I_N}), where (I_N) is the mutual information of complete cuts in the same original period. Positivity gives (C_mathrm{vac}(g)≤e^{I_N}C_N(g,h)); the displayed error gives the lower enclosure (C_N(g,h)-	ext{error}≤C_mathrm{vac}(g)) or the sharper (Z_N C_N-	ext{error}) when Z_N is known. A verified independent upper on Z_N, e.g. an actual purity certificate, can of course replace the information bound. This does not declare any numerical I_N at the physical scale verified.

For a bounded nonnegative Bohr test (0≤f≤1, f(0)=0), preserve the same multiplier in every spectral pair and in the forward vacuum term. Then use B itself: all diagonal terms, including the centered vacuum error, vanish. The original-period scaled filtered correlation lies above the matching forward vacuum term with error at most (Z_N q²(π^{b_h}+π^b)). This applies to bounded dyadic/window indicators but does not justify summing a singular inverse-frequency weight through the limit.

## What this can and cannot prove

If a fixed **physical** period (aN) and spatial page did yield the certified information (I_N<log 2), then (Z_N-1≤e^{I_N}-1<1) would directly imply (E_1≥-log(e^{I_N}-1)/(aN)) at that regulator and scope. Keeping this lower bound through the prescribed continuum and growing-volume limits is a separate requirement. For example a Gaussian massless finite box can be purified by letting the time extent grow in proportion to its spatial scale; the associated lower bound can still tend to zero. An unknown or merely bounded cut information does not establish the stated smallness or a common threshold.

This comparison avoids the raw coincidence-norm loss of earlier wrap estimates and is same-period and unfiltered or bounded-filtered, unlike the older shorter-period curvature-only test. It does not control the actual two-cut information, demonstrate the missing stress inverse moment, or prove any Yang–Mills gap. Independent internal review checked the short/wrap orientation, centering and normalization, higher norms, and frequency-filter scope. [378 finite centered and filtered comparisons](verify-native-same-period-vacuum-source.mjs) exercise the coefficient estimates.
