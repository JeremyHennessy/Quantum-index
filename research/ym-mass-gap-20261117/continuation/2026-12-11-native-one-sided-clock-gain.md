# A one-sided original-period clock with bounded real-time gain and an exponential Euclidean cost

December 11, 2026 UTC · Track A D1 · base 38cb04ed6a612d29d40cae8699d03a33e529cd28 · research only.

**Result.** An exact finite-volume real-time readout of the **original native positive energy-density mark** has bounded coefficient gain, an exact notch at both zero Bohr energy and the null cone, and exponentially small leakage from *all* spacelike and backward-period weight. It costs real time \(O(\delta^{-1}(1+\log(1/\epsilon)))\) for frequency-tube width \(\delta\) and leakage \(\epsilon\). Conversely, without first proving one-sided support, any bounded-contrast **linear** readout from nonnegative Euclidean lags has exponentially large coefficient total variation in \(1/\delta\), even with arbitrary continuous lag locations and no degree cap. The two conclusions separate an actual readout interface from the interacting estimate that still has to be proved.

## 1. Retain the original measure including high common energies

Use the [original native two-mark clock](2026-12-10-native-mixed-annular-wrap.md#1-identify-the-two-complete-physical-marks-before-filtering) and its normalized, self-adjoint energy-density endpoint \(X=P(v_0)\), at physical lattice time \(a\), mark length \(h\) with \(ah=1\), period \(N=Mh>2h\), positive transfer \(A\), and \(Z_N=\operatorname{Tr}A^N\). Work on joint physical transfer/spatial momentum fibers and on the padded supports where that positive readout was already qualified. For all ordered pairs put the original weight \(Z_N^{-1}\lambda_i^{N-2h}|X_{ij}|^2\) at \((\omega,p)=(E_j-E_i,p_j-p_i)\), with \(E_j-E_i=-a^{-1}\log(\lambda_j/\lambda_i)\). Denote this positive measure by \(\Lambda\), retaining the spatial evenization, phase and blank/zero-transfer conventions as before. Formulas on the positive thermal support hold without truncating the common initial energies; if a genuine zero-transfer component survives at infinite positive frequency in the separated anchor, include it only in the existing anchor budget, not as a real-time phase at infinity. Equivalently one can state the theorem on the injective physical support (the original compact Wilson transfer), with the same finite bound.

On \(\omega>0\), \(\Lambda\) is the original forward measure \(\mu^+\). The \(\omega<0\) part is its reversed ordered pair with the actual factor \(r^{M-2}\), \(r=e^{-|\omega|}\), and \(\omega=0\) is the full equal-energy spectrum. The total on the qualified support is at most \(H=C_1^{XX}(0)\), the same finite separated anchor, not a coincident point norm. Let \(\chi(p)\in[0,1]\) be a fixed smooth, even bump on \(q_0\le |p|\le q_1\), \(q_0>0\). All bounds below are for the actual \(\chi(p)\Lambda\); there is no finite-period cone assumption, vacuum replacement, signed cancellation, or change of source normalization.

## 2. Construct a flat positive one-sided shell with exact double notches

Let \(x=(\omega-|p|)/\delta\), with \(0<\delta\le\delta_0\). Take the trapezoid \(\varphi=\boldsymbol1_{[1/4,\,5/4]} * (4\boldsymbol1_{[-1/8,\,1/8]})\). It lies in [0,1], has support [1/8,11/8] and equals one on [3/8,9/8]. With \(\varphi(x)=\int\widehat\varphi(u)e^{iux}du\), its transform is
\[
 \widehat\varphi(u)=\frac{e^{-3iu/4}}{2\pi}\,\operatorname{sinc}(u/2)\operatorname{sinc}(u/8).
\]
Absolute integration, using \(\min(1,16/u^2)\), gives L1 norm at most \(8/\pi<3\). (Ordinary convolution and Gaussian Fourier conventions, cf. [NIST DLMF §1.14(i)](https://dlmf.nist.gov/1.14.i).) For integer \(n\ge2\) set
\[
 h_n(x)=\int_{|u|\le32n} \widehat\varphi(u)e^{-u^2/(512n)}e^{iux}\,du.
\]
The uncut transform is \(\varphi\) convolved with a Gaussian of variance \(1/(256n)\); the truncated tail is uniformly at most \(3e^{-2n}\). On \(1/2\le x\le1\), the distance to the edge of the plateau is at least 1/8, so \(h_n(x)\ge1-5e^{-2n}\). Outside \([1/16,3/2]\) the distance to its support is at least 1/16, so \(|h_n(x)|\le5 e^{-n/2}\) by the elementary Gaussian tail. It is real by conjugation symmetry and bounded absolutely by \(1+3e^{-2n}\) everywhere. Define a fixed \(\tau>0\) so \(\tau(q_1+2\delta_0)\le1\). The actual multiplier is
\[
 J_{\delta,n}(\omega,p)=
       |(e^{ix}-1)(e^{i\tau\omega}-1)h_n(x)|^2 .
\]
Both notches are exact, at \(\omega=|p|\) and at \(\omega=0\), independent of the sizes of these two atoms. On the core \(x\in[1/2,1]\) and momenta of interest it is at least \(c(q_0,\tau)>0\). It is globally bounded by an absolute constant, nonnegative, and outside \(x\in[1/16,3/2]\) it is at most \(400 e^{-n}\). In particular all spacelike and backward ordered weights are in the **small uniform** portion of the test; no Chebyshev growth there. The result also controls any signed cross-measure's leakage in absolute value by its own anchored Cauchy–Schwarz total variation, but positivity for comparisons below is only used for \(XX\).

At fixed \(p\) the amplitude is a finite signed complex real-time synthesis: the demodulating factors \(e^{-it|p|}\) have modulus one; the two difference factors shift time by \(1/\delta\) and \(\tau\), with a doubling of the coefficient norm for each. Taking the squared amplitude convolves it with the reflected conjugate measure in time. Thus the final multiplier has a real-valued Fourier test with time support \(|t|\le(64n+2)/\delta+2\tau\), and coefficient total variation at most \(12^2=144\). Including \(\chi\) does not change that bound in spatial multiplier sup norm. This is a statement about evaluating the actual real-time separated correlations with momentum-dependent multipliers, not a spatial support/locality claim for the half-wave phase \(e^{-it|p|}\). Fubini is legitimate at finite regulator under the finite \(H\) anchor.

Consequently with \(\mathfrak M_{\delta,n}=\int\chi J_{\delta,n}\,d\Lambda\),
\[
 c\,\mu^+_\chi\{\delta/2\le \omega-|p|\le\delta\}
 \le \mathfrak M_{\delta,n}
 \le C\,\mu^+_\chi\{\delta/16\le \omega-|p|\le3\delta/2\}
       +400e^{-n} H.                                             \tag{1}
\]
The right-hand side does not absorb an exact null atom into a timelike mass window. Taking \(n_j=\max(2,\lceil(\tfrac12+\eta)\log(1/\delta_j)\rceil)\) on \(\delta_j=2^{-j}\) makes the complete spurious tail of (1) summable with the energy-density weight \(\delta_j^{-1/2}\) whenever the **original** \(H\) anchors are uniformly bounded. In the previously assessed [rest-spin/energy-density upper comparison](2026-12-10-native-positive-energy-density-shell.md), \(s=(\omega+|p|)(\omega-|p|)\) on the selected fixed annulus, so finite overlaps of dyadic windows convert this to the required trace-weighted budget. This construction doesn't itself bound the timelike term or its real-time demodulated correlation. No limit or inter-page uniformity is claimed without the existing anchor and original source premises.

## 3. Why deterministic Euclidean linear recovery cannot have the same bounded gain

A single fixed \(q_*\in(q_0,q_1)\) suffices. Fix a real interval \([a_*,b_*]\subset(0,\infty)\) containing \(q_*\) and its small neighborhood in its interior; its constants do not scale with \(\delta\). Any linear Euclidean lag synthesis of forward and original reverse weights on that fiber has the form
\[
 f_\nu(\omega)=\int_{t\ge0} e^{-t\omega}\,\nu(dt)
\]
with signed or complex finite measure \(\nu\); in a finite same-period clock, each tested lag contributes the two nonnegative times \(t\) and \(B-2-t\) in physical units of the original h-step convention. Each is a legitimate blank gap and the effective total variation is therefore at most twice the raw lag-coefficient norm. This model also allows continuous choices of nonnegative times and arbitrarily many samples. Suppose its real part is bounded in absolute value by \(C_0\) on the entire interval, is at most \(c_0/4\) at \(q_*\), and at least \(c_0>0\) at some \(q_*+\alpha\delta\) for fixed \(\alpha\in[1/2,1]\). Using real parts is sufficient, and can only lower the synthesis coefficient norm. Then
\[
             \|\nu\|_{\rm TV}\ge c_1 \exp(c_2/\delta)              \tag{2}
\]
for constants depending on the fixed interval and contrasts, not on any Euclidean period or lag pattern.

Proof: put \(V=\|\nu\|_{\rm TV}\), \(\epsilon=c_0/16\), \(L=\log\max(e,V/\epsilon)\), and \(T=L/a_*\). Dropping times \(t>T\) incurs at most \(V e^{-a_*T}\le\epsilon\) on the interval. Taylor-expand \(e^{-t(\omega-a_*)}\) about \(0\) to order \(m\), retaining \(e^{-ta_*}\) inside the coefficient measure. On \(0\le \omega-a_*\le R=b_*-a_*\), the scalar remainder is at most \((TR)^{m+1}/(m+1)!\) because all derivatives of the original exponential on the real nonnegative half-axis are bounded by one in its own nonnegative argument. Choose \(m=\lceil\max(2eTR,\ L/\log2)\rceil\); the factorial bound makes the integrated remainder at most \(\epsilon\). We have produced an ordinary degree-\(m=O(L)\) polynomial with absolute bound \(C_0+2\epsilon\) on \([a_*,b_*]\), and a jump at least \(c_0/2\) over a distance at most \(\delta\) in a uniformly interior subinterval.

For completeness the needed interior derivative comparison does not use an endpoint Markov estimate. Affinely map the interval to \([-1,1]\); for an algebraic polynomial \(P\) of degree m bounded there by C, \(w^m P((w+w^{-1})/2)\) is analytic on the disk and bounded by C on its boundary. The maximum principle and the \(w\leftrightarrow w^{-1}\) symmetry yield \(|P(\cos z)|\le C e^{m|\operatorname{Im}z|}\); Cauchy's estimate with complex radius \(1/m\), then division by \(|\sin\theta|\) on the real interior, gives \(|P'|\le C' m\) on that same subinterval. Apply the mean value theorem to the jump: \(m\ge c'/\delta\), hence (2). No assumption about finite polynomial degree or integer time sampling was imposed on the **original** readout.

This lower bound is for the robust bounded **interior** contrast, including a real energy neighborhood on both sides of the cone. If exact one-sided timelike support has already been proved, the cone is an endpoint and the earlier [square-root-degree endpoint test](2026-12-10-cone-endpoint-clock-obstruction.md) is not contradicted. Nor does (2) rule out nonlinear inversion on model-specific classes or statements from exact infinite data with arbitrary precision. It proves the gain cost of a uniform linear Euclidean implementation of a two-sided-safe shell, not a computational hardness claim beyond its stated class.

## 4. Decision and control

The [actual local Wilson spacelike floor](2026-12-11-wilson-local-coupling-spacelike-floor.md) lies on the suppressed side of (1); the absolute Euclidean inverse-clock problem cannot safely be dismissed by dropping those terms. A massive comparator's genuine timelike thermal \(2\to2\) residual remains in (1); the bounded real-time gain does not amplify it or prove it small. Maxwell, the prior logarithmically soft spectrum and hidden-state controls are untouched inside the passband. The new real-time interface can avoid paying an exponentially amplified spacelike tail **if** the original signed-source/energy-density real-time correlation has a usable estimate in these Fourier directions. That estimate, weak-coupling/refinement uniformity, exterior retained covariance, exact physical null exclusion, the inverse-5/2 trace moment and a common threshold all remain open. Do not treat the adjustable artificial source filter as a physical mechanism or assume an interacting commutator speed margin.

[Internal fixture](verify-native-one-sided-clock-gain.mjs): 198 passband, 66 outside, 66 independent Gaussian/Fourier quadratures, 192 exact double-notch tests, 288 backwards-atom same-period checks and seven large-dynamic-range Laplace tail/Taylor budgets. These are checks of the interface and proof constants, not independent referee or a Wilson simulation.
