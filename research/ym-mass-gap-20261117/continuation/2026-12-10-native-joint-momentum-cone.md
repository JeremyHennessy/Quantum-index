# Joint Wilson spectral recovery at a fixed nonzero energy annulus

December 10 UTC · Track A D1/C · base ea2d09ee3fc0dd13fb63fc0b09b67a624a1f2a54.

**Result.** Under the same assessed fixed separated-test convergence and scalar reconstruction used in the [energy-only ordered Wilson result](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md), the *joint* energy-momentum tests can be recovered from the original signed normalized Wilson mark, with all common thermal energies retained. A bounded outer cone pad keeps the null boundary correctly. This permits an invariant-mass tube test at a physical energy bounded away from zero. A strictly gapped free control supplies a quantitative distinction: at such an annulus the elastic spill into a narrow spacelike collar is superpolynomially small, but a quartic two-particle thermal residual **inside** the cone is linear in tube width. Nothing below pays the latter for the native interacting stress.

## 1. Keep the full clock, the full source, and the momentum transfer

Use the actual h-step normalized native scalar mark \(P\) of the energy-only result, with \(ah=1\), original period \(N=Mh\), fixed time-reflection-even compact source, and the original \(Z=\operatorname{Tr}A^N\). Work on the same spatial periodic pages; for fixed sufficiently large physical periods every fixed compact spatial test below lies inside the cell. \(A\) commutes with spatial translations. Choose joint energy/momentum eigenvectors and assign to each oriented \(\lambda_i>\lambda_j>0\) exactly its previous weight
\[
 \lambda_i^{N-2h}|P_{ij}|^2/Z
\]
at \((r,p)=((\lambda_j/\lambda_i)^h,p_j-p_i)\), using the principal Brillouin lift of the spatial lattice momentum difference. Use only the reflection-even spatial covariance, so replace each spatial momentum by the half sum at its two signs. This preserves every cone or other even spatial test, including weights at \(p=0\). Equal-energy entries define a separate positive spatial measure \(D(dp)\). Any guarded zero modes are handled exactly as in the energy-only result. Nothing selects the initial energy or restricts the density to low-lying states.

For an integer physical lag \(l\ge1\) and mesh spatial displacement \(x\), the real even covariance is exactly
\[
 C_l(x)=\int\cos(p\cdot x)D(dp)+
             \int (r^{l-1}+r^{M-l-1})\cos(p\cdot x)\,\mu(dr,dp).
\]
Define the positive folded measure \(\eta=\mu+\delta_{r=1}[D+\int r^{M-2}\mu(dr,dp)]\), preserving the *momentum* of all folded components. Its mass is \(C_1(0)\). The pointwise bound
\[
 \left| C_l(x)-\int r^{l-1}\cos(p\cdot x)\,d\eta\right|
 \le \frac{l-1}{M-l} C_1(0)
\]
follows from the same finite geometric series, now with the absolute cosine at most one. In particular spatial translation does not require a new coincident source bound.

## 2. Pay the spatially continuous tests without assuming convergence of grid-dependent translates

For fixed \(g\in C_c^\infty(\mathbb R^3)\) even and real, multiply the preceding equality by \(a^3g(x)\) and sum all lattice spatial \(x\). Its wrap error is at most \((l-1)/(M-l)C_1(0)a^3\sum|g(x)|\). On the observable side this sum is exactly the original two-source test with the translated mark's spatial smearing changed to its discrete convolution \(f*_a g\), leaving its time support unchanged.

There is a small but important limit issue: this discrete convolution is not itself a fixed smearing, so fixed-test convergence alone should not be applied directly to it. For fixed \(f,g\), compactly supported within the qualified spatial geometry, ordinary smooth lattice quadrature estimates the difference \(f*_a g-f*g\) uniformly by \(O_{f,g,L}(a^L)\) for every integer \(L\), by spatial Poisson summation applied to the smooth compact integrand \(f(t,y-x)g(x)\) with uniform derivatives. The usual lattice quadrature in the source then has total absolute error \(O(a^L)\) in that fixed physical support. The literal [polynomial sup envelope of the normalized native token](2026-12-10-native-thin-magnetic-barrier.md) permits paying this deterministic approximation in the actual two-source expectation: choose \(L\) larger than the two source-envelope powers. No assumption on the typical fields or a uniform unanchored \(L^2\) norm is used. The resulting fixed test \(f,f*g\) is still time separated even if the spatial supports overlap. Apply the same fixed separated-test premise to it at each physical period and then in the selected period limit.

On the measure side, for principal \(p\) the discrete multiplier differs from \(\widehat g(p)\) by \(O_{g,L}(a^L)\) uniformly even on the whole expanding Brillouin cube. This is the separate alias estimate
\[
 a^3\sum_{x\in a\mathbb Z^3}g(x)e^{ip\cdot x}
       =\sum_{z\in\mathbb Z^3}\widehat g(2\pi z/a-p),
\]
using \(|2\pi z/a-p|_\infty\ge\pi|z|_\infty/a\) for \(z\ne0\). Its error is paid by \(C_1(0)\). These two approximations explain why the claim does not need to silently replace \(x\) by a real translate prior to continuum reconstruction. Spatial smoothness of the test, **not** smoothness of the field, is used. For the classical Poisson formula compare [Stein–Shakarchi, *Fourier Analysis*, Chapter 5, §3](https://press.princeton.edu/books/hardcover/9780691113845/fourier-analysis); the specific applications and uniform errors are given above.

The measured moments of \(\eta\) against \(r^{l-1}\widehat g(p)\) thus have the ordered limits supplied by the reconstructed matched scalar two-source correlators. Approximate any even smooth compact momentum multiplier uniformly by \(\widehat g\): take its inverse Schwartz transform and cut it off smoothly in spatial position, using the \(L^1\) tail. Smooth functions are uniformly dense on the target compact-momentum test class, and polynomials are uniformly dense in \(r\) on \([0,1]\). Products of the two yield convergence against all fixed continuous compact-momentum even tests, by the common \(C_1(0)\) mass bound. In particular on energy windows bounded strictly above zero and below infinity, \(\eta\) and \(\mu\) agree and the reconstructed vacuum law is the asserted joint limit. This is an ordered finite-resolution result, not a simultaneous-limit bound or a selection of the finite-period vacuum.

## 3. A closed-cone pad and a mass tube at fixed energy

On any such compact energy-momentum window put \(s=\omega^2-|p|^2\), \(\omega=-\log r\). A continuous outer cone pad equals one for \(s\ge0\), zero for \(s\le-\delta\), and interpolates between. The reconstructed vacuum is supported on the **closed** cone, so for each fixed \(\delta>0\) the ordered limit of the padded test is its full vacuum value, including any positive-energy null component. This does not justify the sharp bare mask or give a uniform rate as \(\delta\downarrow0\). Indeed a sequence of positive spectral masses at \(\omega=|p|-1/n\) converges weakly to exact light-cone weight but is deleted by every sharp bare cut. The fixed pad is the safe order, without presuming mass generation.

Choose a nonnegative even nonzero smooth momentum weight in an annulus \(0<q_0\le|p|\le q_1\) very close to the origin and keep the same fixed scalar profile with \(F(0,0)\ne0\). In the reconstructed continuum choose a compact energy weight equal to one on the corresponding \(E=\sqrt{|p|^2+s}\) for \(0\le s\le s_0\), with \(q_1,s_0\) small enough that \(F(E,p)\) is bounded below on this region. Joint tests against a continuous multiplier \(u(s)\) supported in a positive mass tube then measure
\[
 \int u(s)\,w(s)\,\sigma(ds),\qquad
 w(s)=\int\frac{e^{-E}|F(E,p)|^2}{2E}\,\chi(p)\frac{d^3p}{(2\pi)^3},
 \qquad 0<c\le w(s)\le C .
\]
Here \(\chi\) is the fixed annulus weight; change Fourier convention consistently if needed. The tube near \(s=0\) is now observed at **fixed positive physical energy** \(\omega\ge q_0\), rather than at an arbitrarily low Bohr frequency. This is a different physically testable route: narrow invariant-mass width still has to be paid, but the unresolved nearly equal total transfer energies are not sampled at \(\omega=0\). It does not assert that a small tube has small native weight. The phase/spectrum premises remain those of the assessed reconstruction. A gapless Maxwell or log-soft scalar spectrum passes through the pad, so no physical threshold follows just from carrying out this reconstruction.

## 4. Thermal costs of that annular test, with a known gap as control

Use the previous [massive scalar original-period scattering density](2026-12-07-scalar-thermal-scattering-gapped-control.md) and [quartic cone calculation](2026-12-10-massive-quartic-cone-thermal.md). Fix \(0<q_0<q_1<m\) for this comparator. In a spacelike collar \(0<|p|^2-\omega^2\le\delta\), the exact incoming energy threshold for the same-mass quadratic channel is
\[
 E_-=\tfrac12(|p|\sqrt{1+4m^2/(|p|^2-\omega^2)}-\omega)
       \ge m q_0/\sqrt\delta-q_1/2 .
\]
For \(B\ge B_0>0\) the actual Bose weights are at most a fixed multiple of \(e^{-BE}\) over this domain. Integrating the explicit energy density and the collar gives an upper \(C\delta B^{-1}e^{-c B/\sqrt\delta}\) for small \(\delta\), with \(c>0\) depending on \(m,q_0,q_1\), uniform in B. In particular a smooth outer collar does not reintroduce uncontrolled elastic noise in this positive-momentum **massive** control. It is not a bound in a gapless theory.

The fixed quartic mark from the previous calculation gives a contrasting true residual on the timelike side. On \(0\le s\le s_0\) at the same annulus choose \(s_0\) sufficiently small. A one-to-three process requires \(E\ge(8m^2-s)/(2(\omega+|p|))\ge 2m+c'\) uniformly since \(q_1<m\). Its phase-space polynomial has exponentially smaller tail at large B. The \(2\to2\) contribution instead has incoming momenta \(O(B^{-1/2})\) and outgoing squared mass tending to \(4m^2+4m\omega+s\); this outgoing phase factor stays strictly positive uniformly on the fixed energy annulus. The same exact Gaussian measure and labeled final phase calculation, now with two rescaled incoming phase volumes and **no** shrinking outgoing threshold, give the uniform asymptotic
\[
 h_B(\omega,p)\sim
   \frac{m\,e^{-2mB}B^{-3}}{2048\pi^5}
       \sqrt{1-\frac{4m^2}{4m^2+4m\omega+s}} .
\]
Uniformity follows from the same exponential domination, bounded final Bose factors and strictly positive outgoing phase factor; \(h_B\) is the full subthreshold \(W\) density, with \(s_0\) chosen also so that \(\omega<2m\). Under the change of variables to \(s\), \(d\omega=ds/(2\omega)\) is bounded above and below. The fixed positive annulus and nonvanishing smearing therefore give actual tube mass comparable to \(\delta B^{-3}e^{-2mB}\) on \(s\in[\delta/2,\delta]\). For the inverse-5/2 weighted dyadic sum, the corresponding residual is \(\asymp\delta^{-3/2}B^{-3}e^{-2mB}\); at \(2mB_j=\frac32\log(1/\delta_j)+\gamma\log\log(1/\delta_j)+O(1)\) it is summable exactly for \(\gamma>-2\). A fixed period still has positive linear timelike tube mass. These are genuine source-local gains and a surviving limitation in the control, not an assumption that the interacting native mark has a massive-particle decomposition.

**Decision.** The bounded joint reconstruction and safe padding are now paid under the already assessed convergence premises. The annulus provides a measurable alternative to pushing the Bohr clock directly to zero; a native interacting upper bound on that timelike tube and adequate uniform order of limits must be independently established. Preserve the null and hidden-state controls and the full scalar/dense-family distinction. No native mass moment, gap, or manuscript status change.

[Independent numerical and exact fixture](verify-native-joint-momentum-cone.mjs) checks the positive folded spatial weights, the alias comparison, the lost sharp-boundary mass and invariant-phase-space normalization of the comparator. Passed 2,356 exact signed folded spatial tests, 198 alias fixtures, 998 boundary examples and 54 phase-space quadratures (maximum high-period relative error 0.166%). No separate referee.
