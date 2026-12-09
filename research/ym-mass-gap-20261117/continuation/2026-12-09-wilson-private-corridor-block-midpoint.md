# Private holonomy inside a Wilson time block, and the low-order obstruction

December 9 UTC · Track A C/D1. The preceding [single-slice bound](2026-12-09-wilson-staggered-original-period-bohr.md) did not cover a signed block observable that depends on intervening times and on its retained local environment. We obtain an original-period forward spectral bound for a private-corridor subspace of such **multi-time** observables. We also prove that low active-link-order block sources cannot be brought into that subspace with a small relative error just by changing their exterior-dependent coefficients. Both claims use the actual conditional compact Wilson law. Neither shows that the native stress belongs to this subspace or pays its low-order remainder.

## 1. Original-period block insertion

Fix the finite spatial regulator, positive physical Wilson transfer \(A=T/\|T\|\), time step \(a_t\), and \(Z_N=\mathrm{Tr} A^N\). See [Lüscher's Wilson construction](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf). For a bounded gauge-invariant function \(G\) of the native Wilson links in a whole time block of \(\ell\ge 2\) steps, let \(B_G\) be its path-weighted kernel from initial to final slice. It inserts \(G\) once into the original product of the \(\ell\) one-step Wilson factors (including the same projection/gauge integration at interfaces). \(B_1=A^\ell\); complex conjugation and time reversal give \(B_G^*\). All boundary links of a block that it uses are accounted for by the corresponding original path kernel. No altered vacuum or altered partition occurs.

In the positive transfer support \(\lambda_m=e^{-a_t E_m}\), write the midpoint-normalized **matrix array**
\[
 b_G(n,m)=(\lambda_n\lambda_m)^{-\ell/2}(B_G)_{nm}.
\]
This does not assert that the conjugated matrix defines a bounded operator. For \(s\ge0\) and \(N\ge 2\ell+s\), the ordinary sewn two-block expression is
\[
 C_{\ell,s}(G)=Z_N^{-1}\mathrm{Tr}\big(A^{N-2\ell-s}B_G^*A^s B_G\big).
\]
It is the original cyclic expectation of one copy and a reflected conjugate copy (with the \(s\)-gap between the blocks). Its spectral terms on the positive support are nonnegative and equal
\[
 Z_N^{-1}\lambda_m^{N-\ell-s}\lambda_n^{\ell+s}|b_G(n,m)|^2.
\]
If either exponent in the raw trace is zero, interpret \(A^0=I\). Extra null-space terms of the raw trace, if present, are nonnegative and are not divided by \(\lambda=0\). Bounded path factors and the finite-volume Wilson kernels give the finite two-block expectation directly. Thus for any bounded nonnegative \(w\) supported in \(0<\omega\le\Omega\),
\[
 {\cal W}_w(b_G):=Z_N^{-1}\!\sum_{0<E_n-E_m\le\Omega}
 w(E_n-E_m)\lambda_m^N |b_G(n,m)|^2
 \ \le\ \|w\|_\infty e^{(\ell+s)a_t\Omega} C_{\ell,s}(G). \tag{1}
\]
This comparison keeps every common energy. It depends on the forward difference, not on an imposed bound on either energy individually.

## 2. Arbitrary retained block dependence with one private holonomy

At an interior time \(r\in\{1,\dots,\ell-1\}\) of the first block, take \(k\) marked links on a simple straight segment of a spatial loop. No spatial plaquette uses two such marks; each link is used once in the oriented loop. The conjugate copy can use the reflected slice \(2\ell+s-r\). Separation between these marked slices is \(2(\ell-r)+s\ge2\); wrap separation is \(N-2\ell-s+2r\ge2\). Thus there is no temporal plaquette containing a mark from each copy, **even with \(s=0\) and \(N=2\ell\)**. Both copies may use the same spatial segment.

Condition on their full shared exterior. The actual compact Wilson conditional law of all marked variables factors into one-link laws with staple length at most \(6\beta\). This doesn't make the exteriors independent. In each copy let \(U\) be its private holonomy and \(\eta\) its own unmarked block variables. The observable may depend arbitrarily on \(\eta\) and \(U\) jointly; it must have no other dependence on marked variables (or on the other copy's marks). Define pointwise Haar centering and its norm
\[
 G_c(\eta,U)=G(\eta,U)-\int G(\eta,V)\,dV,\qquad
 h(\eta)=\|G_c(\eta,\cdot)\|_{L^2(dV)}.
\]
Haar centering preserves the assumed joint gauge invariance. The [Wilson corridor bound](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md#1-actual-conditional-holonomy-law), using the [SU(2) Bessel identity](https://dlmf.nist.gov/10.32.E2), bounds the conditional relative density error of each such holonomy by \(\epsilon_i\) from its number of marks. Thus the two conditional means have absolute values at most \(\epsilon_i h_i\); their product is averaged over the *one correlated exterior*. By reflection/translation invariance of the original measure and Cauchy–Schwarz,
\[
 0\le C_{\ell,s}(G_c)\le
 \epsilon_0\epsilon_1\mathbb E_{\rm Wilson}(h_0h_1)
 \le \epsilon_0\epsilon_1\mathbb E_{\rm Wilson}(h^2).
\]
The one-block marginal has the same uniform private conditional density estimate \(\epsilon_{\mathrm{one}}\). Hence \((1-\epsilon_{\mathrm{one}})\mathbb E_{\rm Wilson}(h^2)\le\mathbb E_{\rm Wilson}|G_c|^2\), and (1) gives
\[
 {\cal W}_w(b_{G_c})\le
 \frac{\|w\|_\infty e^{(\ell+s)a_t\Omega}\epsilon_0\epsilon_1}
      {1-\epsilon_{\mathrm{one}}}\,
 \mathbb E_{\rm Wilson}|G_c|^2,\qquad \epsilon_{\mathrm{one}}<1. \tag{2}
\]
The norm in (2) is the original **one-block path norm**, not an unjustified trace norm of an inverse-power-conjugated operator. It can accommodate arbitrary signed retained-block coefficients, no fixed scalar filler needed. \(\ell a_t\) can stay bounded in physical units, \(s=0\), and \(k\) can grow with one genuinely private spatial segment at one interior slice. For fixed \(\Omega\) and logarithmic coupling, the relative corridor factor is smaller than any spatial-mesh power in that case. The entire exterior-dependent Haar mean is retained as its own generally high-rank block insertion. No norm estimate on its low-frequency array follows.

## 3. The low-active-order obstruction under the actual conditional law

The regular-block theorem does not imply that an ordinary local signed source is well approximated by this family. Fix \(\eta\), let \(P_\eta\) be the product of the actual one-link conditional laws, and let \(L_{\le q}\) be the span of all \(L^2(P_\eta)\) functions depending on at most \(q<k\) of the \(k\) marked variables, allowing arbitrary coefficients in \(\eta\). A sum of many local terms can be in this subspace; no sum of term norms is needed below.

First, in product Haar measure, integrating out any active link that enters the loop product once induces exact Haar for \(U\), regardless of the pinned other links. Therefore the Haar-centered function of the whole holonomy is orthogonal to every strict-subset function, and to any signed sum of them. In particular changing coefficients or regrouping a sum of bounded local insertions cannot by itself turn such a nonconstant source into one centered long holonomy in that chart.

More strongly, condition on any subset \(S\) of the marks as well as on \(\eta\) in \(P_\eta\). The remaining \(k-|S|\) one-link laws still have the same uniform staple bound. Deterministic intervening factors rotate/translate the independent group kernels and do not change the harmonic contraction estimates. The same corridor inequality gives, for Haar-centered \(f\),
\[
 \|\mathbb E_{P_\eta}[f(U)\mid U_S]\|_2
 \le \epsilon_{k-|S|}\|f\|_{L^2(dU)}.
\]
The product-measure interaction projectors \(D_S=\prod_{j\in S}(I-E_j)\prod_{j\notin S}E_j\), with \(E_j\) integration of coordinate \(j\), are orthogonal contractions. \(D_S\) factors through conditioning on that \(S\). Subtracting the actual fiber mean removes \(D_\varnothing\). For \(h_f=f(U)-\mathbb E_{P_\eta} f(U)\) this proves
\[
 \|\Pi_{\le q}h_f\|_2
 \le \sqrt{\sum_{j=1}^q {k\choose j}}\,\epsilon_{k-q}\|f\|_{L^2(dU)},\qquad
 \|h_f\|_2^2\ge(1-\epsilon_k-\epsilon_k^2)\|f\|_{L^2(dU)}^2. \tag{3}
\]
The second inequality keeps the error in the mean explicitly. With \(\delta_{k,q}\) the ratio of the first coefficient to the square root of the second (where that root is positive), every conditionally centered low-order source \(L\) satisfies \(|\langle L,h_f\rangle|\le\delta_{k,q}\|L\|_2\|h_f\|_2\). Minimizing the norm of the difference gives a lower bound \(\sqrt{1-\delta_{k,q}^2}\|L\|_2\) on the approximation error when \(\delta_{k,q}<1\). The estimate holds uniformly in the exterior and therefore also in the physical path-law direct integral for arbitrary exterior-dependent choices of \(f\). Adding arbitrary exterior-only terms doesn't help the conditionally centered low-order part. For fixed \(q\) the polynomial counting factor cannot offset the long-segment contraction at logarithmic coupling. Transfer and path-law conclusions are kept distinct: this is an obstruction to a **norm-controlled private-corridor reduction**, not a lower bound on the physical stress spectral density.

## 4. What remains

A single local plaquette character misses all but a bounded number of links on a long marked segment. This is an exact low-order control for (3), not a claim that the complete nonlinear normalized native block is low-order. A proposed physical reduction now has to pay the actual low-order projection or prove it is absent/small **for that native block**. Shared loop marks and exterior-only components still carry genuine neutral information. An untouched neutral tensor spectator cancels from normalized comparisons for an identity factor but can carry arbitrarily small nonzero transitions in its own probe. This and the logarithmically soft spectral control prevent inference of an inverse moment or a common mass gap from (2); nothing here eliminates the normalized near-zero remainder. Keep the earlier nonabelian sign, relative source-perimeter and rare-field controls. No changes to manuscript readiness, continuum limits, or publication scope.

The [reproducible check](verify-wilson-private-corridor-block-midpoint.mjs) verifies strict interior and wrapped geometry, exact dyadic midpoint and forward algebra, finite-product low-order controls including the Haar-zero limit and biased interactions, and a hidden spectator. These are algebraic and geometric diagnostics, not independent physical referee review or Monte Carlo evidence.

Exact fixture output: 1815 periodic pages and 69139818 face incidences, 2100 dyadic trace identities, 5250 forward pair comparisons, 4050 Haar and 4050 biased low-order components, 100 spectator checks.
