# Exterior staple mismatch sets the noise scale in the actual Wilson law
December 19 UTC · Track A C/D1 · actual isotropic finite-step Euclidean Wilson distribution, not a Hamiltonian gap estimate

After the [variance-only obstruction for coherent strips](2026-12-19-wilson-charged-strip-periodic-corrugation.md), consider a local correlation quantity under the **actual** compact Wilson law. The same-link conditional contrast of incident plaquette deficits is an exact measure of the exterior staple mismatch on the regular aligned set. The centred quadratic contrast has finite-range connected covariance. The complete quadratic contrast does not: its remote correlator is exactly the one of the exterior conditional means. This identifies which piece is, and is not, paid by local fluctuations.

## 1. Exact conditional covariance, with no exterior cutoff in the formula

Fix a nondegenerate finite periodic spacetime lattice, inverse Wilson coupling \(\beta>0\), an oriented link with quaternion \(u\in S^3\) and \(d=6\) incident plaquettes in four dimensions. The six two-ended unit staples \(s_i\) have the convention \(w_i=1-u\cdot s_i\). Conditional on all other links, the original density is proportional to \(e^{\beta u\cdot S}\) relative to Haar, \(S=\sum_i s_i\). This is [standard SU(2) Wilson heat-bath algebra](https://www.sciencedirect.com/science/article/pii/0370269385916326), used as an exact probability identity, not as an assumption that the Markov algorithm models physical time.

Put \(r=|S|\), \(n=S/r\), \(t=\beta r\), \(z=u\cdot n\), and \(m(t)=\mathbb E_t z\). When \(r=0\) take any \(n\) in the following formulas; the covariance is isotropic and does not depend on it. The axial density is proportional to \(e^{tz}\sqrt{1-z^2}\) on \([-1,1]\). Its variance is \(B(t)=m'(t)\); each perpendicular component has variance \(A(t)=\mathbb E_t(1-z^2)/3\). Integrating the derivative of \(e^{tz}(1-z^2)^{3/2}\) gives \(A(t)=m(t)/t\) for \(t>0\) with \(A(0)=B(0)=1/4\). This also follows from the [modified Bessel recurrence](https://dlmf.nist.gov/10.29). Direct integration at \(1-z=s\) against \(\sqrt{s(2-s)}\,ds\) gives \(A(t)\asymp(1+t)^{-1}\), \(B(t)\le C(1+t)^{-2}\): for \(t\ge1\) the normalizer of \(e^{-ts}\) is comparable to \((1+t)^{-3/2}\), and the second moment of \(s\) is at most \(C(1+t)^{-2}\). The lower bound for \(A\) uses any interval of width \(c/(1+t)\) with \(s\asymp(1+t)^{-1}\); bounded \(t\) follows directly on a fixed subinterval.

Write \(T=\sum_{i<j}|s_i-s_j|^2=d^2-r^2\), \(P=\sum_{i<j}|n\cdot(s_i-s_j)|^2\). Define \(Q=\sum_{i<j}(w_i-w_j-\mathbb E[w_i-w_j\mid\mathcal H])^2\), where \(\mathcal H\) retains the exterior links. Then
\[
 V_e=\mathbb E[Q\mid\mathcal H]=A(t)(T-P)+B(t)P,\qquad
 \sum_{i<j}|\mathbb E[w_i-w_j\mid\mathcal H]|^2=m(t)^2P.
\]
These are exact squared-contrast identities and gauge invariant. Pointwise \(P\le(d-r)T\): letting \(\delta_i=1-n\cdot s_i\), the difference of \(|s_i-n|^2\) and \(|s_j-n|^2\), followed by Cauchy–Schwarz, bounds each axial square by \((\delta_i+\delta_j)|s_i-s_j|^2\). Also \(\sum\delta_i=d-r\). On \(r\ge d-1/2\) the conditional mean of \(Q\) is therefore between \(c T/(1+\beta r)\) and \(C T/(1+\beta r)\), and the squared *linear* conditional means total at most \(T^2/(d+r)\). On a cancelled or poorly aligned staple use the exact covariance rather than the regular-set lower bound. This avoids division by a small vector or assuming the exterior is regularly aligned.

## 2. A finite-color conditional concentration estimate that retains the exterior

For all \(r\), \(Q\le T |u-mn|^2\), and \(|u-mn|^2=(1-m)^2+2m(1-z)\). The same rotor integral gives \(1-m\le C/(1+t)\) and \(\mathbb E_t e^{c(1+t)(1-z)}\le C\); for large \(t\) compare the normalizers at \(t\) and \(t-c(1+t)\ge t/2\), and use bounded support for small \(t\). It follows that \(Q/(T/(1+t))\) has a uniformly bounded exponential moment. When \(T=0\), \(Q=0\) exactly.

Take any family \(I\) of links with no common incident plaquette between two, and retain all other links at once. The original conditional density factors exactly because every Wilson term is incident to at most one active link, and \(S_e,T_e,V_e\) are functions of the retained data. For exterior-measurable coefficients \(a_e\), let \(b_e=|a_e|T_e/(1+\beta r_e)\). For any \(L>0\), the actual joint conditional law satisfies
\[
 \Pr\!\left(\left|\sum_{e\in I}a_e(Q_e-V_e)\right|\ge L\mid\mathcal H_I\right)
 \le 2\exp\!\left[-c\min\!\left(\frac{L^2}{\sum_e b_e^2},
                                       \frac{L}{\max_e b_e}\right)\right].
\]
When all \(b_e\) vanish the sum is zero. Indeed the one-link exponential moment implies centred moments \(\mathbb E|a_e(Q_e-V_e)|^p\le p! C^p b_e^p\) for \(p\ge2\). Sum the exponential series for \(|\lambda|\,\max b_e<1/(2C)\), use conditional independence to add the log moment bounds, and apply the two Chernoff tails. No independence of the exterior-derived scales is assumed. The link incidence graph has uniformly bounded degree, hence a deterministic finite coloring can use this estimate on arbitrarily large regions, separately per color without claiming independence between colors.

## 3. Exact spatial separation and what it leaves

\(Y_e=Q_e-V_e\) is the centred innovation. If \(e,f\) lie in no common plaquette, neither \(Q_f\) nor \(V_f\) depends on the variable \(u_e\), and symmetrically. Therefore both cross terms and the innovation–innovation term vanish by conditioning on all but one link:
\[
 \operatorname{Cov}(Q_e,Q_f)=\operatorname{Cov}(V_e,V_f),\qquad
 \operatorname{Cov}(Y_e,Y_f)=0 .
\]
The equal-cut connected kernel of the innovation is finite-range in the original spacetime lattice, but the complete measured quantity is not bounded by this identity at separation. \(V_e,V_f\) depend on exterior staple geometry and can be correlated even when every individual conditional law is concentrated. We have not removed this sector, equated an auxiliary update with real time, bounded the original signed stress, or shown an inverse fifth or mass gap. The next concrete test is connected spatial control of \(V_e\) itself (or a rigorously justified relation to the source showing that these particular exterior means cancel). Do not extend the conditional-noise calculation alone. A Gaussian conditional argument can also have finite-range innovations; it is not by itself evidence of mass generation.

[Fixture](verify-wilson-staple-mismatch-conditional-noise-2026-12-19.mjs): 3,552 numerical comparisons of the Haar axial moment identities, transverse/radial scales, and the geometric projection inequality on four- and six-staple configurations. It supports the exact local calculation, not a Monte Carlo estimate of the Wilson law.
