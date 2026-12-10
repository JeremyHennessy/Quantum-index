# Finite signed light-front cancellation does not control the stress inverse moment

December 10, 2026 UTC · Track A D1/C · exact base acb036b5513a92ee6a465a7a3d20717ac4337ae3.

**Falsification.** For every integer \(n\ge2\) there are two normalized, positive, local scalar trace measures, one with fixed gap at least \(1/\sqrt2\) in the chosen units and the other with no null atom but infinite inverse-5/2 moment. The **complete signed** commutators share the identical null-front singular coefficient and their first \(n-1\) interior proper-time Taylor coefficients agree exactly. The residuals are exponentially close through a growing interval of invariant proper times, and they remain exponentially close after the exact on-annulus filtering of the prior cycle, up to a physical real-time window linear in \(n\). They can both be made traces of identically conserved symmetric local tensors. This rules out using finite light-front jet cancellation, even with positivity, locality, exact conservation, and controlled finite collars, as a noncircular bound on the complete original spectral tail. It does not rule out a uniform global signed front estimate or any genuine Wilson-specific mechanism.

## 1. Positive fixed-gap and soft models with exact common moments

Put \(s=m^2\) and let \(\rho\) be the normalized measure on \(0<s<1/4\) with density proportional to \(s^{3/2}\). Its exact moments are \(\int s^k\rho(ds)=5\cdot4^{-k}/(2k+5)\), and \(\int s^{-5/2}\rho(ds)=\infty\) without a null atom. Choose the \(n\) evenly spaced points \(x_i=1/2+i/[2(n-1)]\) for \(0\le i<n\) and their Lagrange polynomials \(\ell_i(s)=\prod_{j\ne i}(s-x_j)/(x_i-x_j)\). Set
\[
 h_i=\int\ell_i(s)\rho(ds),\quad
 \nu_{\rm g}=n^{-1}\sum_i\delta_{x_i},\quad
 \nu_{\rm s}=\sum_i(n^{-1}-\varepsilon_n h_i)\delta_{x_i}+\varepsilon_n\rho,\qquad
 \varepsilon_n=\frac1{2n\,12^{n-1}}>0.
\]
Since \(|s-x_j|\le1\) on the support of \(\rho\), one gets
\[
 \sum_i|h_i|\le[2(n-1)]^{n-1}\sum_i\frac1{i!(n-1-i)!}
   =\frac{[4(n-1)]^{n-1}}{(n-1)!}\le(4e)^{n-1}<12^{n-1}.
\]
Thus all hard weights in \(\nu_{\rm s}\) are at least \(1/(2n)\). Both measures have total mass one by interpolation of the constant. Interpolation of \(s^k\) proves exact equality of their moments for \(0\le k<n\); all inequalities are on positive measures, not signed spectral surrogates. The total variation \(\|\nu_{\rm s}-\nu_{\rm g}\|_{\rm TV}\) is at most two (indeed \(\varepsilon_n(1+12^{n-1})\)). There is real arbitrarily small mass in the soft model, however small its fixed positive \(\varepsilon_n\) is. Choosing a density \(s^{3/2}\log(2/s)^{-p}\) with \(0\le p\le1\) gives the same construction and divergence. General finite-moment ambiguity is classical, not a claim of priority; compare ordinary [Gaussian quadrature exactness](https://doi.org/10.1090/S0025-5718-69-99647-1). The explicit redistribution above keeps the gap of the comparison model **bounded away from zero independent of \(n\)**, rather than sending a single quadrature's lowest mass to zero.

## 2. Same null-front coefficient and identical regular jets

Positive superposition of free scalar two-point functions gives local generalized free fields, by the standard [Greenberg construction](https://doi.org/10.1016/0003-4916(61)90032-X). At all inverse temperatures the free commutator is independent of thermal occupation. With the common convention for a forward time slice (up to the common factor \(i\)), the signed commutator is
\[
 C_\nu(t,r)=\frac{\delta(r-t)}{4\pi r}\nu([0,1])
   -\frac{\mathbf1_{r<t}}{4\pi}\int
        \frac{\sqrt{s}J_1(\sqrt{s w})}{\sqrt w}\,\nu(ds),
 \qquad w=t^2-r^2,\quad t>0.
\]
This follows by differentiating the [massive retarded \(J_0\) expression, Eq. (A.1)](https://arxiv.org/pdf/hep-th/0307011#page=18); use the continuous value at \(w=0\). The two singular distributions coincide and cancel exactly in the *difference*; no positive spectral sector has been deleted to accomplish that. The \(w^k\) coefficient of the interior expression is a common scalar times the moment \(\int s^{k+1}\nu(ds)\), by
\[
 \sqrt{s}J_1(\sqrt{s w})/\sqrt w
 =\frac12\sum_{k\ge0}\frac{(-1)^k s^{k+1}(w/4)^k}{k!(k+1)!}.
\]
Hence coefficients \(k=0,\dots,n-2\) agree. More than jets agree: for \(0\le w\le(n-1)^2/4\) and \(k\ge n-1\), factorial lower bounds give
\[
 \frac{(w/4)^k}{k!(k+1)!}\le
 \left(\frac{e^2(n-1)^2}{16 k^2}\right)^k
 \le (e^2/16)^k.
\]
Consequently the entire signed difference on this proper-time collar is bounded pointwise by \(C\|\nu_{\rm s}-\nu_{\rm g}\|_{\rm TV}(e^2/16)^{n-1}\), away from the identical distributional singular part. This also describes the precision available by inspecting a bounded or increasing proper-time tube at all longitudinal times. It gives no estimate once the measurement depth is taken to infinity at a fixed \(n\).

## 3. Exact annulus filter does not remove the ambiguity

Use the [same-annulus spatial multiplier](2026-12-10-annular-dyadic-front.md) \(\eta\), equal to one on the support of the original test; let \(q_*=\sup\{|p|:\eta(p)\ne0\}\), \(M=\sqrt{1+q_*^2}\). The filtered commutator is, up to common Fourier constants,
\[
  \int e^{ip\cdot x}|\eta(p)|^2\!
       \left[\int\frac{\sin(t\sqrt{|p|^2+s})}{\sqrt{|p|^2+s}}\,\nu(ds)\right]d^3p.
\]
In the entire sine series the term \(k\) of \(\sin(tE)/E\) is \((-1)^kt^{2k+1}(|p|^2+s)^k/(2k+1)!\). The first \(n\) terms therefore cancel exactly in the difference. For \(|t|M\le n/2\) and \(k\ge n\),
\[
   \frac{(|t|M)^{2k}}{(2k+1)!}\le
   \left(\frac{e n}{4k}\right)^{2k}\le(e^2/16)^k.
\]
Taking the absolute norm only **after** this signed cancellation gives
\[
 \sup_x|C^\eta_{\nu_{\rm s}}(t,x)-C^\eta_{\nu_{\rm g}}(t,x)|
       \le C_\eta |t|\|\nu_{\rm s}-\nu_{\rm g}\|_{\rm TV}(e^2/16)^n.
\]
It is the same restricted momentum test throughout. In the actual infinite-time annular reconstruction, the KMS factor multiplying the positive-frequency part is smooth and strictly positive on the tested annulus, and the measure on the mass shell is just the corresponding \(\nu\) weighted by a smooth nonzero annulus integral. There is no spacelike component in either model. Thus the dyadic signed statistics vanish for the gapped model at sufficiently small scales, whereas for the soft model the contribution on every sufficiently small \([\delta/2,\delta]\) is bounded below by \(c_B\varepsilon_n\delta^{5/2}\). The inverse-weighted sum diverges for each fixed \(n\), despite the growing windows of exponentially close filtered signed response. This separation is quantitative and order-sensitive; it is not a contradiction between pointwise comparison and the exact infinite-time Fourier transform.

For an exact local conservation check, realize each \(\nu\) as the trace spectrum of the symmetric tensor \((\partial_\mu\partial_\nu-g_{\mu\nu}\Box)\Phi\) in four spacetime dimensions, taking \(\Phi\)'s positive mass measure to be \(\nu(ds)/(9s^2)\). This is finite at zero for the chosen soft measure (\(s^{-1/2}\,ds\)); the positive thermal covariance also exists after spacetime smearing, since the low-\(p\) radial bound \(p^2/(|p|^2+s)\le1\) integrates uniformly on a bounded interval. The tensor is identically conserved, and its trace is \(-3\Box\Phi\) so the trace spectrum is exactly \(\nu\). This is an improvement-type conserved tensor, **not** a normalized generator of translations or the actual Yang–Mills stress tensor; Ward/OPE data tying the stress to the native Wilson action remain additional structure. Ordinary conservation, finite signed jets, and compact physical-window agreement alone do not pay the unobserved inverse moment.

**Decision.** The earlier raw absolute front bound fails in a genuinely gapped field; this cycle also falsifies replacing it with finitely many matched signed front jets, even on increasing collars and with the same annulus. Do not develop further finite-order front certificates absent a nonperturbative uniform decay estimate. After the bounded manuscript batch, return to a direct Gibbs source-weight or retained-exterior covariance inequality for the literal physically normalized Wilson source, charging all common thermal energies. There is no native inverse estimate, no mass-gap proof, and no promotion of any comparator to a physical Yang–Mills claim. The [exact arithmetic fixture](verify-annular-matched-front-jets.mjs) verifies 252 moment identities, 252 positive-weight checks and 80 independent log-factorial comparisons. These support the stated proof; there is no separate referee.
