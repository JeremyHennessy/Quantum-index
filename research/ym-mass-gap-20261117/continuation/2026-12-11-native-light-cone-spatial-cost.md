# The native near-cone clock has a sharp spatial cost

December 11, 2026 UTC · Track A D1 · exact base 8d545a45852d8e22dc62e4f929c63b739d75e55c · research only.

**Result.** Bounded coefficient gain at fixed momentum in the [one-sided native clock](2026-12-11-native-one-sided-clock-gain.md) cannot be upgraded to bounded gain when it is implemented from spatially located original-source correlations. An exact linear space–time realization costs at least \(c/\delta\) in total variation for tube width \(\delta\) in three spatial dimensions. A smooth fixed plateau realizes that rate and confines each time slice to a rapidly decreasing tail away from its outgoing sphere. This pays the geometry of the physical readout, not the Yang–Mills amplitude. An actual native spatial \(L^2\) estimate of order \(|t|^{-1/2-\eta}\) on a slowly thickening light-front region would pay the original inverse-moment target; global spatial mixing without a compatible real-time bound does not. No vacuum replacement or thermal-energy cutoff is used in this statement.

## 1. Same clock and smooth positive window

Retain the original positive XX measure of the fully normalized energy-density mark, at the same lattice clock, original period and separated anchor, with the positive/negative ordered weights exactly as previously reconstructed. The existing hypotheses on the ordered limit and annular comparison to the trace remain in force. Choose a smooth radial cutoff \(0\le\chi\le1\) supported inside \(q_0<q<q_1\) on which those hypotheses apply. Define \(C(t,x)=\int e^{it\omega-ix\cdot p}\,d\Lambda_0(\omega,p)\), where \(\Lambda_0\) is the original XX measure restricted by a **broader fixed smooth** nonnegative momentum cutoff equal to one on \(\operatorname{supp}\chi\). In particular \(|C|\le H\) for its own original separated positive anchor; no bound on an coincident unsmeared norm is asserted. Infinite positive frequency, if present outside the injective original support, is handled only by the established anchor convention; it is not evaluated as a Fourier phase.

In the earlier clock replace the trapezoid by \(b=\mathbf1_{[1/4,5/4]}*\eta\), where \(\eta\) is a fixed nonnegative smooth probability density supported on \([-1/8,1/8]\). The target plateau \([3/8,9/8]\) and support \([1/8,11/8]\) are unchanged. Set
\[
 a_n(u)=\widehat b(u)e^{-u^2/(512n)}\mathbf1_{\{|u|\le32n\}},\quad
 h_n(x)=\int a_n(u)e^{iux}du,\quad F_n(x)=|e^{ix}-1|^2|h_n(x)|^2 .
\]
With the original fixed small \(\tau\), the new multiplier is
\(J(\omega,p)=\chi(|p|)|e^{i\tau\omega}-1|^2 F_n((\omega-|p|)/\delta)\).
It remains nonnegative, with exact null and zero-frequency notches. The Gaussian and discarded-frequency tail estimates of the original proof hold with fixed constants depending on \(b\), hence the same \(O(e^{-n})\) leakage for \(J\) outside the enlarged forward shell. On the interior of the plateau the core remains bounded below uniformly for sufficiently large \(n\). The robust coefficient total variation at fixed momentum is still \(O(1)\); no use is made of the former numeric constant after smoothing.

Write \(F_n(x)=\int f_n(u)e^{iux}du\). The coefficient of \(|h_n|^2\) is \(a_n*\overline{a_n(-\,\cdot\,)}\); multiplication by \(2-e^{ix}-e^{-ix}\) adds only shifts by one. Since \(\widehat b\) is Schwartz,
\[
 \|f_n\|_\infty+\int(1+|u|)|f_n(u)|du\le C_b,\qquad
 \operatorname{supp} f_n\subset[-64n-1,64n+1].                 \tag{1}
\]
This identifies individual positions and times without shrinking the physical band, and keeps all reflections and thermal occupations.

## 2. Sharp spatial upper and physical front support

With inverse Fourier normalization \((2\pi)^{-3}\), put \(R_t(x)=\mathcal F^{-1}_{p}(\chi(q)e^{-itq})(x)\). For \(r=|x|>0\), the acoustic front comes directly from spherical integration:
\[
 R_t(r)=\frac{G(r-t)-G(-r-t)}{4\pi^2 i r},\qquad
 G(y)=\int_0^\infty q\chi(q)e^{iyq}\,dq .
\]
Here \(G\) is Schwartz. The removable value at zero is bounded by \(G'\) near \(-t\). For \(r>1\), \(|R_t(r)|\le C_M r^{-1}(1+|r-|t||)^{-M}\) at each fixed \(M\). The familiar half-wave annular localization is credited, e.g. [Beltrán–Hickman–Sogge, §5.3](https://arxiv.org/pdf/1812.11616#page=43); the elementary radial identity gives all constants required here. Integrating the radial volume and splitting \(r\approx |t|\) from its complement yields
\[
 \|R_t\|_{L^v}\le C_v(1+|t|)^{2/v-1},\quad 1\le v\le\infty,\quad
 \int_{||x|-|t||>D}|R_t(x)|\,dx
   \le C_M(1+|t|)(1+D)^{-M}.                               \tag{2}
\]
For example the shell where \(r\) is comparable to \(|t|\) has radial density \(r^2\); the remaining region pays arbitrary decay by the Schwartz bound, including the removable origin. In dimension three the \(L^1\) norm is of order \(1+|t|\) for nonzero \(\chi\) (for large \(t>0\), take \(r\) in a fixed-width interval about \(t\) where \(G(r-t)\ne0\) while the other term decays).

On an infinite fine spatial mesh \(a\mathbb Z^3\), the multiplier restricts inside the Brillouin zone, so its inverse coefficient is \(a^3 R_t(am)\) using the ordinary counting sum. Unit radial bins have at most \(C(1+r)^2a^{-3}\) lattice points for \(0<a\le1\), by covering with disjoint cells and slightly fattening the bin, giving the same \(L^1\) estimates on the mesh. On a spatial torus whose mesh is compatible, the actual coefficient is the sum of the infinite-mesh samples over spatial images. Absolute summability gives the original discrete Fourier values, and the total variation upper survives by the triangle inequality. The off-front budget is checked on lifts (or outside the union of their front neighborhoods); it is not a claim that no wrapped images remain at long times on a fixed torus.

With \(b_0=2\), \(b_1=b_{-1}=-1\), the physical readout is exactly
\[
 \int J\,d\Lambda_0
   =\sum_{j=-1}^1 b_j\int f_n(u)\int R_{u/\delta}(x)
                             C(u/\delta+j\tau,x)\,dx\,du .  \tag{3}
\]
The appropriate mesh sum implements it before the ordered limits. Equations (1)–(2) give total spatial-time coefficient variation \(O(1/\delta)\), time support \(O((1+n)/\delta)\), and a quantified rapidly decaying tail away from each spatial sphere \(r=|u|/\delta\). The shifts by \(j\tau\) thicken the comparison sphere by at most \(\tau\). If the time coefficient synthesis is treated only at fixed \(p\), taking its absolute value before undoing the spatial Fourier transform would miss this cost.

## 3. Lower bound for every exact linear space–time synthesis of this multiplier

Take \(\omega_* \in(q_0,q_1)\) with \(\chi(\omega_*)>0\) and \(|e^{i\tau\omega_*}-1|>0\). Let a finite signed or complex measure \(K(dt,dx)\) reproduce this multiplier, in the continuum spatial Fourier convention, for all \(p\) at \(\omega_*\). Its oscillatory time slice \(\int e^{it\omega_*}K(dt,dx)\) has total variation no larger than \(\|K\|_{\mathrm{TV}}\). By Fourier uniqueness it is the spatial inverse transform of \(J(\omega_*,p)\). If agreement is required only inside the original annulus, first multiply by a fixed smooth interior radial mask positive at \(\omega_*\); this is convolution with a fixed \(L^1\) kernel and changes only the constant in the lower bound. No estimate is claimed for interpolation **solely on a discrete or narrower actual spectral support** where that radial interval need not be tested.

Ignore the fixed nonzero \(\omega_*\) factor and set \(F=|e^{ix}-1|^2 b(x)^2\). As \(n\to\infty\), \(h_n\to b\) in \(L^2\) by Plancherel and dominated convergence, giving \(F_n\to F\) in \(L^1\). The same argument also applies to the former trapezoid for this lower bound. In the radial inversion set \(r=s/\delta\), and change variables \(x=(\omega_*-q)/\delta\):
\[
 \mathcal F^{-1}[\,\chi(q)F_n((\omega_*-q)/\delta)\,](r)
  =\frac{\delta}{2\pi^2 r}\Im\!\left\{e^{i\omega_* r}
                     \int G_{\delta,n}(x)e^{-isx}dx\right\},\quad
 G_{\delta,n}(x)=(\omega_*-\delta x)\chi(\omega_*-\delta x)F_n(x).
\]
Here extend \(q\chi(q)\) by zero outside its positive support. For \(n=n(\delta)\to\infty\), \(G_{\delta,n}\to \omega_*\chi(\omega_*)F\) in \(L^1\) and the Fourier convergence is uniform in \(s\). Since \(F\ge0\) is nonzero, this limiting Fourier transform is nonzero and uniformly close to its positive real value at zero on a fixed small interval \([s_1,s_2]\subset(0,\infty)\). On a fixed fraction of that interval the rapid sine of \(\omega_*s/\delta\) has absolute value at least \(1/2\); its leading imaginary part then remains bounded below even after the small uniform error. Radial integration on \(s_1/\delta\le r\le s_2/\delta\) gives at least \(c\,\delta\int r\,dr\) on this fraction, hence \(c/\delta\). In particular no exact bounded-gain representation confined to a fixed physical radius produces this multiplier in the spatial infinite-volume limit. This lower is a property of the specified physical test; no lower on the actual Wilson shell mass follows.

## 4. A source-estimate target that pays this geometry

For any \(1\le p\le\infty\) and fixed \(\vartheta>0\), suppose the **original** broad-anchored \(C\), in the stipulated ordered limit, satisfies
\[
 \|C(t,\cdot)\|_{L^p(||x|-|t||\le (1+|t|)^\vartheta+\tau)}
   \ \le B(1+|t|)^{-\gamma},\qquad \gamma>3/2-2/p .
\]
No such estimate has been proved for the actual four-dimensional Wilson source. The condition may also be applied to the original residual after subtracting the Fourier transforms of the exact null-cone and zero-frequency restrictions, since both restrictions are killed identically by \(J\); the residual remains a positive measure with mass at most \(H\). This is not an argument that those restrictions vanish. Hölder on the indicated front, with (2) and \(1/p+1/v=1\), gives a readout integrand bounded by \(C(1+|u|/\delta)^{-d}\), \(d=\gamma-1+2/p>1/2\). Away from that band the uniform original anchor \(H\) and the \(L^1\) off-front tail with suitably large \(M\) supply the same decay; constants \(\tau\) change only the bounded-time regime. Equation (1), splitting \(|u|\lesssim\delta\) and using the \(L^\infty\) bound for \(\delta\lesssim |u|\lesssim1\) and \(L^1\) past one, bounds (3) by
\(O(\delta^{\min(d,1)})\), with an extra \(\log(1/\delta)\) at \(d=1\). This is summable against \(\delta^{-1/2}\). In particular the \(p=2\) condition requires \(\gamma>1/2\), whereas pointwise front control needs \(\gamma>3/2\). The proof uses originally normalized, separated correlations on an expanding sphere, not staggered link-update distances, and retains all common thermal energies through the actual spectral measure. By the existing [positive energy-density tracing comparison](2026-12-10-native-positive-energy-density-shell.md) it would then pay the trace inverse-5/2 moment under that comparison's continuum assumptions. Absolute null exclusion and a common gap remain separate even under the hypothetical estimate.

The geometry is present already for a free half-wave and does not imply mass generation; the [massless Maxwell coarea benchmark](2026-12-11-lattice-maxwell-positive-shell-coarea.md) meets the target by another mechanism. No guarantee for massless/log-soft spectra, gapped thermal backgrounds, coherent neutral transmission or hidden channels can be deduced from these gains alone. The [independent-form numerical fixture](verify-native-light-cone-spatial-cost.mjs) checked 25 radial/independent angular integrals, four front norm scales, five spatial inverse-width scales and 40 Gaussian-window controls. These are internal Fourier checks, not interacting Wilson data or external verification. The next test must bound the actual normalized front amplitude or directly bound its positive cone mass; another clock alone cannot do so.
