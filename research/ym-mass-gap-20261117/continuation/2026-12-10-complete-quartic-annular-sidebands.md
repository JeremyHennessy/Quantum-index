# All thermal channels of the fixed massive quartic pass the annular sideband test

December 10, 2026 UTC · Track A D1/A2 · exact base 0e5250ac8c76e83b702ec09213a1ea8194d15c19.

**Result.** The [two-sided annular sideband bound](2026-12-10-annular-sideband-thermal-cancellation.md) now holds for the **entire** normalized thermal covariance of the fixed massive Wick quartic comparator, not only its dominant two-in/two-out part. A light-front variable moves the actual three-particle threshold to a fixed integration boundary; the other branch and reverse channel are exponentially flat at the cone. The complete filtered response is \(O(\delta^3)\) at a fixed positive-energy annulus, uniformly for \(B\ge B_0>0\). The cubic power is attained for suitably narrow annuli and sufficiently large *fixed* B for the local comparator. This does not assume or prove the corresponding regularity of the Yang–Mills stress.

## 1. Actual source, clock, and complete channel split

Use the same \(W=:\phi^4:_0/4!\) of a single massive real scalar in three spatial dimensions, with vacuum Wick ordering and the **original** normalized Gibbs state at inverse temperature B. Use forward Wightman density, all spectator occupation numbers summed as in the [original phase-space calculation](2026-12-10-massive-quartic-cone-thermal.md). See [Weldon's thermal emission and absorption factors](https://doi.org/10.1103/PhysRevD.28.2007). This is a source comparator, not an assertion that the Wilson stress is a Wick polynomial. On rewriting in thermal Wick chaoses, the covariance separates into the quartic and a quadratic with B-dependent coefficient. Their cross covariance vanishes by Gaussian Wick orthogonality. The constant is at zero transfer only. The quadratic coefficient is uniformly bounded for \(B\ge B_0\), since the vacuum-to-thermal variance difference is \(\int d^3p\,n_B(E_p)/[(2\pi)^3 E_p]\). This rewrite does **not** change the underlying literal source.

Choose a fixed spatial annulus \(0<q_0\le q\le q_1<m\), \(K_s=(\omega,0,0,q)\), \(\omega=\sqrt{q^2+s}\). All \(|s|\) sufficiently small give positive \(\omega<2m\). Thus pure vacuum creation and annihilation do not contribute; the quadratic also cannot create two particles here. Its remaining elastic contribution is exponentially flat from the spacelike side by the [earlier exact threshold](2026-12-10-native-joint-momentum-cone.md), and absent from the positive timelike side. The quartic two-to-two contribution already has an actual second-order Taylor expansion at the cone (the [earlier remainder proof](2026-12-10-annular-sideband-thermal-cancellation.md) also gives \(o(s^2)\) after subtracting the second coefficient by dominated convergence on each fixed incoming region). We pay the one-to-three and three-to-one terms below. All include their Bose factors; neither a small heat trace nor absence of excitations is imposed.

## 2. One incoming particle: fix the final invariant threshold exactly

Let the incoming \(p=(E,\mathbf k,p_3)\) with two transverse components \(\mathbf k\) and \(M_\perp^2=m^2+|\mathbf k|^2\). Use \(u=E-p_3>0\), and \(A=\omega+q\). Then
\[
 E=\tfrac12(u+M_\perp^2/u),\quad p_3=\tfrac12(M_\perp^2/u-u),\quad
 d\Pi(p)=\frac{d^2\mathbf k\,du}{2(2\pi)^3u},
\]
where the measure follows directly from \(dp_3/du=-E/u\) and reversal of integration limits. The outgoing invariant squared mass is
\[
 S=(p+K_s)^2=m^2+s+A u+\frac{sM_\perp^2}{A u}.
\]
The exact support of the three-particle final phase space is \(S\ge9m^2\); the outgoing energy is always positive. For \(D=S-m^2-s\) the solutions are \(u_\pm=(D\pm\sqrt{D^2-4sM_\perp^2})/(2A)\). For s≤0 the plus branch is the only positive one (at zero the other root is not in the chart). For s>0 the small branch, when real, obeys
\[
 u_-=\frac{2s M_\perp^2}{A(D+\sqrt{D^2-4sM_\perp^2})},\qquad
 E\ge AD/(4s)\ge c/s .
\]
Thus **all** small-branch configurations belong to an exponentially small incoming-energy tail in the original variables. This pays the merging-root singularity without differentiating it.

For \(|s|\le\epsilon\) restrict temporarily to \(|\mathbf k|\le c_*\epsilon^{-1/2}\), with sufficiently small \(c_*>0\) and \(\epsilon\) small. Then \(D\ge 8m^2-\epsilon\) and \(D^2-4sM_\perp^2\ge D^2/2\) throughout the target \(S\ge9m^2\); on the retained plus branch the map in S covers the whole interval monotonically. Use \(S,\mathbf k\) as integration variables. Now the three-body domain is fixed and \(du_+/dS=[A-sM_\perp^2/(A u_+^2)]^{-1}\). The derivative and the first two s-derivatives of \(u_+\) and this Jacobian are polynomially bounded in \(1+S+|\mathbf k|\), directly from the square root and its lower discriminant bound. Uniformly on that positive branch \(u_+\asymp 1+S\) and \(E\gtrsim S+|\mathbf k|\) with constants depending only on m and the fixed annulus. The omitted transverse region has \(E\ge c_*\epsilon^{-1/2}\) in the original coordinates and is paid below.

At fixed S integrate the physical three-body measure in the total outgoing rest frame, with final momenta \(k_i^*\). Its mass is at most \(C S\): disintegrate at the squared mass of a chosen pair and express the result as a single interval integral of products of bounded labeled two-body phase volumes. The distribution of these \(k_i^*\), including its threshold, is independent of s after S is fixed. Their lab energies are exactly
\[
 e_i=\frac{(E+\omega)k_i^{*0}+(\mathbf p+\mathbf q)\cdot\mathbf k_i^*}{\sqrt S}\ge m .
\]
There is no singular division by the lab spatial momentum. Since \(|\mathbf k_i^*|\le\sqrt S\), differentiating this boost and the product \(\prod_i(1+n_B(e_i))\) through two s-derivatives costs at most a polynomial in \(S+|\mathbf k|+1\), uniformly for \(B\ge B_0\). Derivatives of the incoming \(n_B(E)\) still have an exponential energy envelope: factors \(B^k\) are absorbed in an arbitrarily small fraction of \(e^{-BE}\). Thus the retained integrated density (including \(1/(2\omega)\) and any fixed smooth source/clock factors) has an integrable second derivative on this fixed \(S\)-domain, with an envelope independent of \(\epsilon\).

For each omitted high-energy region use the original incoming coordinates: the final Bose factors are bounded and the three-body phase volume is at most polynomial in \(1+E\). Both the discarded contribution and the discarded Taylor coefficients at \(s=0\) are \(O(e^{-c/\sqrt\epsilon})\) after initial Gibbs damping. At \(s=0\) the coefficients' integrations over the discarded \(k\)-tail have the same bound by the nondegenerate chart and polynomial derivative estimates. Taking \(\epsilon\) comparable to \(|s|\) proves uniform Taylor expansion of order two at the cone; for a fixed B its second-order remainder is \(o(s^2)\) after the quadratic term, by dominated convergence along the retained region. This is a Taylor estimate at the cone, not a claim that exotic high-energy thresholds are absent elsewhere.

## 3. Three incoming particles: exact reverse relation

For the reverse \(3\to1\) contribution at transfer \(K_s\), exchange incoming with outgoing in the one-to-three term. Because \(n_B(E)/(1+n_B(E))=e^{-BE}\) and the total energy difference is \(\omega\), the reverse density is \(e^{B\omega}\) times the one-to-three density at \(-K_s\). The two Wick binomial coefficients are equal. The latter term requires \((p-K_s)^2\ge9m^2\) and \(E-\omega>0\). This is impossible for \(s\ge0\) in the declared collar: \(p\cdot K_s\ge0\), so the invariant is ≤\(m^2+s\). For \(s<0\),
\[
 9m^2\le(p-K_s)^2\le m^2+s+2(q-\omega)E,\qquad
 E\ge\frac{8m^2-s}{2(q-\omega)}\ge c/|s|.
\]
Integrate the original incoming Gibbs tail and the final polynomial phase bound as in §2. The factor \(e^{B\omega}\) is absorbed since \(E\) diverges and \(\omega\) is bounded. This gives \(O(e^{-c'/|s|})\) uniformly for \(B\ge B_0\); the reverse channel has zero two-jet there. Combined with §1 and §2, the **full** literal Gibbs collar density has a bounded two-jet with uniform quadratic remainder. The [two moment cancellations](2026-12-10-annular-sideband-thermal-cancellation.md) therefore give \(O(\delta^3)\) for its complete signed response and summable \(\delta_j^{-5/2}\) weighted residual, without growing the physical period in this control.

## 4. The cubic scale can actually be nonzero

Use the unclocked local density relative to \(ds\,d^3q\), retaining the true \(1/(2\omega)\). In the massive two-to-two term \(B^3e^{2mB}\) times its second Taylor coefficient converges, up to a fixed positive factor, to the corresponding coefficient of
\[
 f(s,q)=\frac{1}{2\sqrt{q^2+s}}\sqrt{1-\frac{4m^2}{4m^2+s+4m\sqrt{q^2+s}}}.
\]
To see this, differentiate at s=0 in the actual integrated formula and rescale both incoming momenta by \(B^{-1/2}\) as in the original exact pair asymptotic; all differentiated outgoing Bose factors tend to their vacuum values, and the polynomial derivative bounds plus Gaussian rescaling tails allow dominated convergence. The leading pair momenta tend to zero. The one-to-three Taylor coefficients, including any derivatives of its initial Bose factor, are exponentially smaller: at s=0 the chart has \(E\ge u/2\ge2m^2/q>2m\) uniformly on the annulus. The elastic and three-to-one coefficients are zero. For \(m=1,q=1/2\), direct differentiation gives \(f''(0,1/2)=7\sqrt3/4>0\). By uniformity in q on a narrow annulus, a nonnegative momentum weight there gives a strictly nonzero second coefficient for sufficiently large fixed B. The same is true after the usual \(e^{-\omega}\) clock factor, since here \(f'(0,1/2)<0\) and \(\omega''<0\). Fully arbitrary smears need not preserve a nonzero coefficient. Exact moment cancellation exposes that coefficient times a positive constant times \(\delta^3\); it does not simply improve an unnamed upper bound.

**Decision.** This closes the *comparator's complete* thermal accounting and gives a method to check an actual threshold singularity. None of the free mass shell, exact process decomposition or initial exponential phase-space weights has been derived for the interacting Wilson stress. The [gapped positive-transfer counterexample](2026-12-10-annular-sideband-thermal-cancellation.md) still rules out relying on the vacuum gap plus KMS alone. Log-soft gapless vacuum spectra, massless Maxwell and hidden-state controls remain unchanged. The native two-sided source collar, finite-regulator clock/mesh precision, inverse-5/2 moment and dense physical spectral threshold are open. Do not continue optimizing this now complete Gaussian control; seek a genuine native mechanism for source-weighted absolute continuity or suppressed neutral propagation.

[Fixture](verify-complete-quartic-annular-sidebands.mjs) independently checks 630 incoming root and Jacobian cases each, 270 small-root energy costs, 7 nonempty reverse thresholds, and 6 second-derivative convergence settings. It is not independent scientific peer review and does not turn this comparator into an interacting estimate.
