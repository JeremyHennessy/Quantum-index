# Dyadic front localization, and why the raw light front cannot be the price

December 10, 2026 UTC · Track A D1/C · exact base 5c7d652ef04343df79b7d4a6dfe29ef95bf16b71.

**Result and decision.** The signed second difference already used for the original-period annulus lets one sum the inverse-5/2 shells **before** taking a real-space norm. There is no strict exponent loss above time order \(3/2\). More importantly, only a shrinking relative-width neighborhood of the light front is charged: the pointwise price gains \((1+||x|-|t||)^{-3/2}\), and there is arbitrarily rapid decay outside the envelope of the actual shrinking tests. This is a strictly more targeted sufficient estimate, not an equivalence. However, a genuinely gapped continuum field has an exact light-front delta whose **absolute** price is infinite while its compensated mass-tube response is identically zero. In that control, an exact momentum filter that leaves the entire measured annulus unchanged pays the localized estimate; removing the raw front without proving a same-source identity can instead erase truth. For the native Wilson stress, the next real test is signed suppression of the **annulus-filtered neutral** front, not a raw absolute bound on a regulator-dependent commutator singularity.

## 1. Assemble the dyadic kernel first

Use the [same-source KMS relation and radial annulus kernel](2026-12-10-annular-commutator-cone.md) and the [original two compensated sidebands](2026-12-10-annular-sideband-thermal-cancellation.md). In the following, fixed \(\chi\) and anchor are radial, smooth, supported at \(0<q_0\le q\le q_1\), with a uniform positive frequency margin. The finite temperature \(B\ge B_0>0\) is not changed. Write \(T=1+|t|\), \(r=|x|\), \(D=||t|-r|\), \(\delta=2^{-j}\), and \(L(u)=g(u)-2g(u+2)+g(u+4)\). The original positive bump \(g\) is one on \([1/2,1]\) and is supported in \((0,2)\); the sidebands only sample \(s<0\). Choose \(\delta_0=2^{-j_0}\) small enough for the entire signed stencil. With Fourier constants absorbed in \(A_s\), the exact kernel is
\[
 K_s(t,r)=\int a_s(q)q^2 e^{it\sqrt{q^2+s}}\mathrm{sinc}(qr)\,dq,
 \qquad A_s(q)=q\,a_s(q).
\]
Here \(a_s\) includes the same smooth cutoff, anchor, Jacobian and positive-frequency KMS divisor. All finitely many \((q,s)\)-derivatives used below are bounded uniformly on the radial support, and \(A_0\ge0\) is not identically zero in the sharpness test. Let \(J_\delta=\int L(s/\delta)K_s\,ds\). Since \(L\) is a second difference, \(J_\delta\) is also \(\delta\int g(u)[K_{\delta u}-2K_{\delta(u-2)}+K_{\delta(u-4)}]\,du\). The shifts in \(s\) sum to a double integral of \(\partial_s^2K_s\) on a rectangle with side length \(2\delta\); the signs of the individual parts are not discarded first.

For \(r\ge1\), use the two radial outgoing/incoming exponentials
\[
 K_s=\frac1{2ir}\int A_s(q)
   \big(e^{i(t\sqrt{q^2+s}+rq)}-e^{i(t\sqrt{q^2+s}-rq)}\big)\,dq .
\]
On the scaled support, \( |q/\sqrt{q^2+s}-1|\le c_0\delta\). For either phase, \(|\Phi'|\ge D-c_0\delta|t|\). Every derivative of order at least two is \(O_k(\delta|t|)\) there, since the derivatives vanish identically for \(s=0\). Hence if \(D>2c_0\delta T\) and \(D>1\), repeated integration by parts gives arbitrary \(D^{-N}\) with no lost time power. For \(\partial_s^kK_s\) (here \(k=0,2\)), factor out the original phase: each derivative of the residual amplitude in \(q\) costs at most \(C_{k,M}T^k\) uniformly. Derivatives of \(1/\Phi'\) of each fixed order are \(O(D^{-1})\) because higher phase derivatives are \(O(D)\) there. For \(r<1\), leave the bounded sinc and its \(q\)-derivatives in the amplitude; the sole phase has derivative comparable to \(T\) for \(|t|\ge2\), and \(1+D\asymp T\). Short time and small \(r\) are bounded directly. Combining the integrated second derivative and the trivial \(k=0\) estimate proves
\[
 |J_\delta(t,r)|\le
 \frac{C_N\,\delta}{1+r}
 \min\{1,(\delta T)^2\}
 \big(1+(D-c\delta T)_+\big)^{-N}. \tag{1}
\]
Here \(c\) can be any sufficiently large fixed constant depending on the annulus. If \(D\) lies between \(c_0\delta T\) and the chosen larger threshold \(c\delta T\), the last factor is simply one.

## 2. Actual endpoint and front norm

Multiply (1) by \(\delta^{-5/2}\) and sum at fixed \((t,r)\). The unlocalized geometric sum is \(O(T^{3/2})\): for \(\delta T\le1\) its terms are \(T^2\delta^{1/2}\); for \(\delta T>1\) they are \(\delta^{-3/2}\). When \(D>1\), those dyadics with \(\delta\ge D/(2cT)\) sum to at most \(C(T/D)^{3/2}\) even without the last factor; the remaining terms gain \(C_N D^{-N}\). If \(D>2c\delta_0T\), **every** term gains that factor. Thus
\[
 (1+r)\sum_{j\ge j_0}\delta_j^{-5/2}|J_{\delta_j}(t,r)|
 \ \le C_N
 \begin{cases}
      T^{3/2}(1+D)^{-3/2},&D\le2c\delta_0 T,\\
      T^{3/2}(1+D)^{-N},&D>2c\delta_0 T.
 \end{cases} \tag{2}
\]
The implicit constants include the fixed cutoff and \(\delta_0\); no assertion uniform as \(q_0\downarrow0\) is used. This is an endpoint **sum** estimate rather than a pointwise \(C^{1,1/2}\) regularity assertion. Summing that pointwise rate as if it had anything to spare would fail. The ordinary second-difference smoothness principle is prior (e.g. [Besov](https://doi.org/10.1023/A:1026198500722)); the particulars here are the physical annulus and the transverse localization in \(D\).

Assume a representation of the commutator with locally finite spatial slice variation \(|C_t|(dx)\) and \(|C_t|(\{r\le R\})\le A T^m(1+R)^d\). On a lattice this is the physical counting convention with the fixed normalization of the source; in the continuum one must justify the slice representation or first perform exact admissible smearing. Assume agreement with the KMS spectral distribution against the Fourier tests. The rapid piece on \(D>2c\delta_0T\) is integrable: for \(r\le2T\) use \(D\gtrsim_{\delta_0} T\) and the ball bound; for \(r>2T\) sum dyadic spatial shells using \(D\gtrsim r\). Choose \(N>m+d+5/2\). It is therefore sufficient for the signed-shell budget to pay
\[
 \int_{\mathbb R}\int_{D\le2c\delta_0T}
 \frac{T^{3/2}}{(1+r)(1+D)^{3/2}}\,|C_t|(dx)\,dt <\infty. \tag{3}
\]
Indeed each paired \(J_\delta\) represents the actual compensated measurement, by the KMS distribution identity and smooth compact multipliers at each exact \(\delta\). Absolute integration of (2) gives a finite sum of their weighted magnitudes. This is only the original signed-shell budget; extraction of a positive vacuum component still needs the existing comparison, null exclusion, and regulator/volume controls. In particular no assumption about a spectral gap or about all ambient frequencies has been put in (1)–(2). Nor do the estimates control a separate source with a hidden gapless sector. If the bounds are genuinely uniform along a qualified B→∞ sequence and the same-source paired measure converges to the vacuum against **each fixed** test, Fatou gives the vacuum weighted shell sum directly. At fixed B with no such passage, a finite compensated Gibbs sum alone does not control the vacuum.

At the exact front \(r=t\), let \(t=\lambda/\delta\) for fixed sufficiently small \(\lambda>0\). Multiplying \(J_\delta(t,t)\) by \(2it/\delta\), the incoming component vanishes by nonstationarity and the outgoing coefficient tends, up to sign, to
\[
 \int dq\,A_0(q)\int du\,g(u)e^{i\lambda u/(2q)}
                        (1-e^{-i\lambda/q})^2 .
\]
The square contributes \(-\lambda^2/q^2+O(\lambda^3)\), so the coefficient is nonzero for small fixed \(\lambda\) since \(\int g>0\) and \(\int A_0/q^2>0\). Dominated convergence follows from the compact support and the exact rationalization \((\sqrt{q^2+\delta u}-q)/\delta=u/(\sqrt{q^2+\delta u}+q)\). Along this scaling just one positive dyadic contributes order \(T^{3/2}/(1+r)\) to the left before multiplication by \(1+r\). Thus a smaller time power is not uniformly available by the same pointwise absolute-kernel argument. It does not preclude further cancellation of an actual Wilson commutator.

## 3. Exact gapped falsification, then a harmless same-annulus filter

In the massive free scalar with mass \(m_*>0\) and any fixed inverse temperature, the commutator is state independent. For \(t>0\), up to the conventional factor \(i\), its spatial measure contains \(\delta(r-t)/(4\pi r)\); the interior \(J_1\) contribution is absolutely continuous on each time slice (see [massive retarded identity, Appendix A, Eq. (A.1)](https://arxiv.org/pdf/hep-th/0307011#page=18)). The singular part contributes total variation \(t\) at \(D=0\) and cannot be canceled in the slice total variation by the interior. Therefore its contribution to (3) is at least \(\int_1^\infty T^{3/2}t/(1+t)\,dt=\infty\). On the other hand the actual KMS measure is supported at \(s=m_*^2\) in the positive-frequency annulus. If \(s=m_*^2\) lies outside the whole collar (decrease \(\delta_0\) at fixed \(m_*\)), **every** signed shell is exactly zero. This is not a weak estimate: it disproves the necessity of the raw total variation hypothesis even in a true gapped control. The massless scalar and suitable transverse Maxwell strengths supply the separate null-shell control; the compensated shells do not see a null atom, so they cannot certify its exclusion.

A single fixed postprocessing is exact for these tests: apply the same smooth, real, even compact **spatial momentum multiplier** \(\eta(p)\) to the two source insertions, with \(\eta=1\) on the entire support of the original \(\chi\). Its real-space definition is convolution with the inverse Fourier transform of \(\eta\). The original joint measure tested by the annular functions is literally unchanged, since translation covariance multiplies it by \(|\eta|^2\); it does not discard any Bohr energies, signed source interference, or low invariant mass on that annulus. In the massive quadratic control the now smooth Fourier integral has propagation stationary speed at most \(v=\max_{\mathrm{supp}\,\eta}|p|/\sqrt{|p|^2+m_*^2}<1\). Choose \(\delta_0\) so that \(1-2c\delta_0>v\). For large \(|t|\) throughout \(D\le2c\delta_0T\), the \(p\) phase gradient is separated from zero by a fixed positive multiple of \(T\), at both frequency signs. Repeated integration by parts makes the commutator arbitrarily time-small there; the slice annular spatial volume grows at most like \(O(T^3)\). Now (3) is finite for the **same measured shells**, without deleting a single annular contribution. The proof of the speed margin uses the known massive dispersion in this control only; it cannot be imported into the native Wilson theory.

Further gapless control: choose a positive generalized-free scalar mass density \(s^{3/2}[\log(2/s)]^{-p}\) near zero, with bounded mass support and no atom. Positive superposition of free two-point functions preserves locality and positivity (construction in [Greenberg](https://doi.org/10.1016/0003-4916(61)90032-X)); its positive finite-temperature Gaussian covariance merely weights the annular modes by the bounded smooth positive Bose factor. For the guaranteed-positive shell where \(g=1\) the \(\delta^{-5/2}\)-weighted response is comparable to \(j^{-p}\) at small \(\delta=2^{-j}\); the two spacelike bands vanish. This diverges for \(p\le1\) (including some logarithmically improved spectra) and converges for \(p>1\) even with *no* positive threshold. Neither Ward power counting without endpoint summability, nor locality and positivity, can complete this implication.

**Next decisive investigation.** Apply the exact on-annulus momentum filter as a tool, not an assumed new estimate. Test whether signed cancellations between the on-front and interior pieces can be bounded for the original normalized Wilson neutral sector at fixed physical scale; a bound on one contribution alone is now explicitly inadequate. If the Wilson representation cannot preserve this signed pairing with controlled regulator errors, pivot to a direct Gibbs spectral-source estimate rather than further optimize generic propagation speeds. Inverse-5/2 on the native stress, continuum control and the common physical mass gap remain open. [Fixture](verify-annular-dyadic-front.mjs) checks 108 unlocalized and 108 localized dyadic sums, 139 phase-margin entries, and five convergent outgoing coefficients. These corroborate the estimates; they are not a separate referee or a native computation.
