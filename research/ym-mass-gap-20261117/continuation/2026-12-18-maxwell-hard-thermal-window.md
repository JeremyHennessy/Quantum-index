# A causal-size spatial window does not pay the thermal stress inverse-fifth debit

December 18, 2026 UTC · Track A D1/A2 · comparator and measurement audit, research only.

**Result.** At any fixed positive temperature, a fixed-shape spatial window of radius proportional to \(1/\eta\) admits a positive hard-photon scattering contribution of order \(\eta^5\) to a dyadic **commutator** shell of the full signed Maxwell scalar \(E^2-B^2\). For the corresponding **forward** measure the contribution is order \(\eta^4\). At exact zero spatial momentum the same strictly positive-frequency hard contribution is identically zero. This is a sharp absolute error obstruction for substituting an unfiltered, causally sized wavepacket for a rest or timelike target. It is not a consequence about the strength of the actual Wilson signal. In free Maxwell the actual conserved EMT trace vanishes: the signed Wick polynomial here is the Maxwell calibration of the Wilson electric-minus-magnetic mark, not a proposed nonzero free EMT trace.

## 1. Keep both signs, both transverse polarizations and genuinely hard common energies

Use thermodynamic continuum transverse photon modes, dispersion \(p=|\mathbf p|\), Bose occupation \(n(p)=(e^{\mathcal B p}-1)^{-1}\), \(0<\mathcal B<\infty\), and vacuum normal ordering. A spatially constant disconnected expectation has no positive-frequency contribution. A number-preserving transition from \(\mathbf p\) to \(\mathbf q=\mathbf p+\mathbf k\) has \(\omega=q-p>0\), where \(k=|\mathbf k|\). Restrict the **initial** magnitude to \(p\in[P,2P]\), with \(P>0\) fixed, not scaled down with the shell. Thus both one-particle energies stay hard. No small-total-heat assumption is used; thermal spectators are already included in the independent Bose occupations. The forward occupation factor is \(n(p)[1+n(q)]\); the commutator multiplies this by \(1-e^{-\mathcal B\omega}\), equivalently replacing it by \(n(p)-n(q)\).

For transverse real unit polarizations \(e,f\) and \(u=\mathbf p/p,v=\mathbf q/q\), the signed number-preserving matrix is proportional to
\[
\sqrt{pq}\,\{e\cdot f-(u\times e)\cdot(v\times f)\}.
\]
In a common-plane basis, let the second polarization be the common normal. The two diagonal entries of the bracket are \(u\cdot v-1\) and \(1-u\cdot v\), and the off-diagonals vanish. The Frobenius square is exactly \(2(1-u\cdot v)^2\), also valid in the collinear limits. In particular this is the signed observable, not the sum of separate electric and magnetic squares. The on-shell relation gives
\[
1-u\cdot v=(k^2-\omega^2)/(2p(p+\omega)).
\]
Integrate the angle relative to \(\mathbf k\) through \(\delta(\omega+p-|\mathbf p+\mathbf k|)\), with Jacobian \(q/(pk)\). The root is admitted precisely when \(\omega\le k\le 2p+\omega\). Multiplication by \(p^2\) cancels all remaining powers of \(p,q\) in the signed square. Up to a fixed positive Fourier-convention constant \(c_*\), the hard forward density therefore is
\[
 F_P(\omega,k)=c_*\,\frac{(k^2-\omega^2)^2}{k}
 \int_P^{2P}{\bf1}_{\omega<k<2p+\omega}\,n(p)[1+n(p+\omega)]\,dp.
\]
Endpoint inequalities are immaterial to these continuum integrals. This is a positive summand in the exact Wick thermal weight, with no signed subtraction between disjoint final channels. Three independent Maxwell colors only multiply the expression by three. At precisely \(k=0\) there is no hard scattering at positive frequency; this restriction says nothing about the soft vacuum pair-creation shell. At any fixed nonzero sufficiently small \(k\), and \(\omega\downarrow0\), the hard forward density tends to a positive multiple of \(k^3\), and the commutator density is linear in \(\omega\).

## 2. Fixed shape, causal radius, and the nonuniform rest approximation

Take any nonzero smooth compactly supported spatial envelope \(f\), normalized to unit \(L^2\) norm. Center at zero external momentum and dilate by \(f_R(x)=R^{-3/2}f(x/R)\). Translation invariance makes the spectral weight a nonnegative average with kernel \(W_R(\mathbf k)=R^3|\widehat f(R\mathbf k)|^2\); use unitary Fourier convention. This is a physical-volume-normalized local source, not a spatial average carrying an extra \(R^{-3}\) normalization. For \(R=C/\eta\), \(0<C<\infty\) fixed, set \(\omega=\eta t\), \(\mathbf k=\eta \mathbf u\). For \(t\in[1/2,1]\), the integral in the density tends to \(I_P=\int_P^{2P}n(p)[1+n(p)]dp>0\) wherever \(|\mathbf u|>t\). The scaled density is dominated by a constant times \(|\mathbf u|^3\) on that domain and Schwartz decay of \(\widehat f\) supplies domination. The exact hard-shell limits are
\[
 \eta^{-4} F_{\rm shell}(R)\longrightarrow c_* I_P J_0,\quad
 \eta^{-5} C_{\rm shell}(R)\longrightarrow c_* I_P\mathcal B J_1,\qquad
 J_b=\int_{1/2}^1\int_{|\mathbf u|>t}
 C^3|\widehat f(C\mathbf u)|^2 t^b
 \frac{(|\mathbf u|^2-t^2)^2}{|\mathbf u|}\,d^3u\,dt.
\]
The \(J_b\) are finite and strictly positive: the Fourier transform of compactly supported \(f\) is real analytic on real momenta and cannot vanish on an entire open spacelike annulus. Positivity of \(\omega^{-5}\) and comparability to \(\eta^{-5}\) on the shell now yield a strictly positive **nonvanishing dyadic cost** for the commutator and a growing cost for the forward measure. A large fixed \(C\) may make the constant small but cannot make the dyadic sum finite. This rules out a shell-summable absolute replacement error for this fixed-shape test, including any claim inferred merely from transversality, the relative electric/magnetic cancellation, or a causal-scale radius. It does not rule out band-projected tests, varying profiles with proved uniform leakage sums, cancellation-aware estimates over the complete interacting channels, or taking the temperature to zero with justified quantitative local control.

For example, in a *Gaussian* spatial envelope (not compactly supported), a finite positive-frequency band \(\eta/2\le\omega\le\eta\) has hard commutator leakage bounded by
\[
 C_P\eta^2 R^{-3}\,[1+(\eta R)^5]e^{-(\eta R)^2/4}
 \quad(\eta R\ge2),
\]
if the normalized momentum kernel is proportional to \(R^3e^{-|R\mathbf k|^2}\). Indeed \(F_P\le C_P k^3\) on its spacelike support and \(1-e^{-\mathcal B\omega}\le\mathcal B\eta\), leaving a Gaussian radial tail \(\int_{\eta R/2}^{\infty}u^6e^{-u^2}du\). Thus growing radius with an explicit summability margin can pay this **hard comparator term**; it is not a Wilson bound or a license to drop tails of a compact estimator. Exact timelike restriction \(k<\omega\) pays it identically without changing any timelike weight.

## 3. A genuinely gapped thermal control

The gap alone does not cure local thermal scattering. In a free massive scalar with \(E_p=\sqrt{m^2+p^2}\), \(m>0\), vacuum Wick-square threshold \(2m\), use the number-preserving part of \(:\phi^2:\) with squared matrix proportional to \(1/(E_p E_q)\). At \(\omega=E_q-E_p>0\), the Jacobian is \(E_q/(pk)\); the radial weight is proportional to \(p/(k E_p)\) when the cosine root lies between minus and plus one. For \(p\in[P,2P]\) and \(k=\eta u\), the root tends to \(t/(u v_p)\), \(v_p=p/E_p>0\). Fix any open annulus of \(u>2/v_P\); all such roots are interior uniformly at small \(\eta\). On this annulus the forward density is bounded below by \(c/\eta\), hence its forward shell weight is bounded below by a positive constant and its commutator shell weight by \(c'\eta\), with any fixed compact nonzero \(f\) as above. Exact rest again has no positive hard difference. This is an extensive gapped-vacuum model; no global excited-state partition-function restriction is needed, and it specifically falsifies the appeal to a vacuum gap to eliminate unfiltered moving **thermal** weight. It is not a calculation for compact Wilson matter.

## 4. Consequence for the proof programme

The [finite-ball Wilson estimator](2026-12-15-wilson-finite-ball-magnetic-shell.md) already localizes the specified fixed-momentum commutator test in the dynamics. That theorem is not contradicted: truncating a commutator cone at fixed momentum is not replacing its spatial character by a positive wavepacket. The obstruction here concerns that latter replacement. In continuing the local-state approach, retain the exact momentum character in the causal sum or use the existing [one-sided readout](2026-12-11-native-one-sided-clock-gain.md) with a proved per-shell leakage budget, including return to the original forward weight if needed. The estimator still needs a genuinely interacting bound on the unchanged timelike or exact-rest source, including both conditional terms and all relevant common energies. The comparator does not provide it; no inverse moment or threshold is established.

Literature delimiters: [Meyer, *The Bulk Channel in Thermal Gauge Theories*](https://arxiv.org/abs/1002.3343) distinguishes the vacuum glueball threshold from thermal trace spectral weight and an origin contact term; the calculation above excludes the origin and resolves an explicit moving-window scaling. [Laine, Vuorinen and Zhu](https://arxiv.org/abs/1108.1259) calculate composite thermal spectra at **vanishing** spatial momentum; no priority claim for a free-field scattering law is made here. Verification is internal: on-shell angular Jacobian, separate cosine-root reconstruction, signed polarization matrix and scaling tests. The compact interacting limits, B.2 manuscript priority and frozen paper are unchanged.
