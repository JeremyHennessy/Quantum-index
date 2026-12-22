# The populated Wilson stress window charges time-primitive counterterms

December 22 UTC · A2/D1 · actual uncut compact SU(2) connected Hamiltonian strip, ordered time, fixed spatial regulator. Applies at sufficiently large fixed finite B in the existing bright-window family. This rules out a class of proposed bounded source corrections; it is not a continuum bound.

## 1. Tradeoff on the exact original law

Use \(H=K+gV,\ S=(K-gV)/\sqrt N\) with the original fixed-period physical Gibbs weights and all common energies, as in the [joint bright-window theorem](2026-12-21-wilson-joint-strip-bright-window.md). Let \(I_g=[a_Bg,b_Bg]\), \(\|X\|_{I_g}^2=\sum_{E_j-E_i\in I_g}p_i|X_{ij}|^2\) and \(D X=[H,X]\). The parent theorem gives \(\|S\|_{I_g}\ge\sqrt{h_B}g^2\) uniformly in strip length. For any matrix-element identity \(S=D^k A+R\) on this window, with the right-hand norms finite, the **same** Gibbs measure and triangle inequality give
\[
  \|R\|_{I_g}+(b_B g)^k\|A\|_{I_g}\ \ge\ \sqrt{h_B}g^2.
\]
No operator-domain assumption beyond the indicated matrix elements is needed to obtain this necessary bound. If the residual is at most \(\epsilon\|S\|_{I_g}\), \(0\le\epsilon<1\), the second primitive has window norm at least \((1-\epsilon)\sqrt{h_B}/b_B^2\); the third grows at least as \((1-\epsilon)\sqrt{h_B}/(b_B^3 g)\). Stationary counterterms are entirely invisible to the inequality. A bounded second primitive alone can therefore hide a persistent amount of spectral weight in windows collapsing to zero. In particular, no family of second primitives whose forward norms are uniformly tight **away from zero on positive frequencies** can achieve relative residual below one on this window. The lower-state measure is essential. For the Bogoliubov–Duhamel norm the forward multiplier \((1-e^{-B\omega})/(B\omega)\) stays between \(1/2\) and one for small g, so the same concentration and divergence persist. Merely multiplying by the dissipative factor hides a factor \(g\) in the squared norm and does not refute the obstruction.

The exponents are sharp for unconstrained **window-restricted** primitives: set \(A_{ij}=(E_i-E_j)^{-k}S_{ij}\) on those entries and zero outside. This is a vector in weighted matrix-element completion, not a claimed bounded local operator. The [matching upper bound](2026-12-22-wilson-bright-seam-precision.md) gives \(\|A\|_{I_g}\le C_B a_B^{-k}g^{2-k}\) there. Thus failure is not a poor choice of inverse estimate. The nonvanishing trapped weight, rather than the mere existence of the inverse, must be confronted.

## 2. Resource lower bound for real-time filter correctors

In the more restrictive proposal \(A=\int e^{itH}S e^{-itH}\,\lambda_g(dt)\), the statement is on projected entries, so no integration of the stationary unbounded source is needed. If the real or complex signed filter has total variation \(M_g\), its Fourier multiplier has modulus at most \(M_g\) and
\[
 \|R\|_{I_g}\ \ge\ \bigl(1-(b_Bg)^2 M_g\bigr)_+\|S\|_{I_g}
 \quad(k=2).
\]
If this filter must itself annihilate exact stationary entries (\(\lambda_g(\mathbb R)=0\)) and is supported on \([-T_g,T_g]\), \(|\widehat{\lambda_g}(\omega)|\le M_g T_g|\omega|\) by subtracting one. Thus relative residual at most \(\epsilon\) forces both \(M_g\ge(1-\epsilon)/(b_B^2 g^2)\) and \(M_g T_g\ge(1-\epsilon)/(b_B^3g^3)\). In particular at gain \(O(g^{-2})\) the time horizon cannot be \(o(g^{-1})\).

These joint scalings are attainable to any fixed relative error **on this band only**: choose a real even smooth compactly supported \(\chi\), equal to one on the signed bands \(\pm[a_B,b_B]\) and zero near zero. Let \(f(x)=\chi(x)/x^2\) with its smooth zero extension. Its inverse Fourier transform \(l\) is real integrable with zero total mass. Take the density \(g^{-1}l(gt)\), with multiplier \(g^{-2}f(\omega/g)\). Truncate at \(|t|\le C/g\) and subtract the truncated total mass at the origin. The error in scaled multiplier is at most \(2\int_{|u|>C}|l(u)|du\), which is arbitrarily small with C fixed depending on the requested error. This leaves total variation \(O(g^{-2})\), zero mass and horizon \(O(g^{-1})\). It does not produce a global corrector, a spatial local approximation, or a bound on the unchanged stress.

## 3. Verification and scope

[Kubo's original response and sum-rule treatment](https://staff.ulsu.ru/moliver/ref/kubo/kubo57.pdf#page=14) is prior background for the thermal spectral factors; the contrast between forward/Duhamel and dissipative weight here uses the actual previously verified populated Wilson band, not an auxiliary generator. The lower bound also applies to any comparator satisfying the same band input. It says nothing about vacuum-only or unchanged physical weak-bare limits. Both the bright theorem and its matching upper bound are restricted to this interacting strip, fixed B and electric units. The continuum normalization and full spatial/Bohr tail are unpaid. The [fixture](verify-wilson-bright-primitive-debit-2026-12-22.mjs) checks elementary weighted spectral inequalities; it does not independently reprove the parent bright theorem.
