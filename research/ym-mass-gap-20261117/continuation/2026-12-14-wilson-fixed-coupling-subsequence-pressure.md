# A fixed-coupling subsequence for the signed Wilson bound, and its exact pressure obstruction

December 14, 2026 UTC · Track A C/D1, A2 · exact reviewed base 9318719efc47195dbb1aaec44b84be609211c853. Genuine compact SU(2) ordered-time, ordered-hot Wilson law, as in the localized cubical pressure analysis. Continuum spatial profiles below are tested only after the ordered hot limit at each lattice. No physical-time or mass-gap claim.

**Advance.** For almost every fixed positive magnetic coupling in any given compact interval, the previous localized signed correlation and one-axis shift bounds hold **at that coupling**, without averaging the observable, on suitable subsequences of any prescribed diverging sequence of spatial tori. The subsequence is selected by one scalar susceptibility, not separately for each source. At weak magnetic strength the ordinary conditional plaquette correlations give a uniformly bounded part of this susceptibility measure; every singular concentration in its limits must come from the retained radial mean. A two-sector control built from the actual radius-conditioned compact Wilson laws keeps positive cubical dissemination and all the within-sector conditional bounds, yet produces an order-volume peak at a specified fixed coupling. This rules out extrapolating the subsequence result to every prescribed coupling and every size using those inputs alone. The control does not prove such a peak in the unconditioned Wilson law.

## 1. Fixed coupling without replacing it by a nearby coupling

Write \(N=L^3\), \(z=Bg\), \(W=\sum_p(1-\frac12\operatorname{tr}U_p)\) in the actual unconditioned hot law, and
\[
 \chi_L(z)=N^{-1}\operatorname{Var}_zW,\qquad
 \mathcal A_L(z)=\tfrac32+z^2\chi_L(z).
\]
The [localized cubical bound](2026-12-14-wilson-localized-ambient-signed-pressure.md) supplies, at each \(L,z\), the entire signed covariance for separated layers with numerator \(\mathcal A_L(z)\), and the absolute one-axis shift bound with numerator \(\mathcal A_L(z)+9/2\). These are uniform in the weights at that \(L,z\); the only unpaid constant is this single scalar. The unmodified magnetic pressure gives \(\int_I\chi_L(z)\,dz\le6\) for every compact interval \(I\subset(0,\infty)\), since \(W\in[0,6N]\) and \(-N^{-1}d(E_zW)/dz=\chi_L(z)\). This is not yet a pointwise bound.

Take any prescribed sequence \(4\mid L_j\to\infty\). Let
\[
 b(z)=\liminf_{J\to\infty}\frac1J\sum_{j=1}^J\chi_{L_j}(z).
\]
Fatou gives \(\int_I b(z)\,dz\le6\). Fix any \(z\) with \(b(z)<\infty\), and \(0<\epsilon<1\). Arbitrarily long prefixes have average at most \(b(z)+1\). In each of those prefixes at least fraction \(1-\epsilon\) of the indices obey
\[
 \chi_{L_j}(z)\le [b(z)+1]/\epsilon .
\]
Thus the good indices have upper asymptotic density at least \(1-\epsilon\) (no lower density is claimed). In particular their subsequence is unbounded. Extend to any predetermined countable list of regulator schedules by a countable intersection of full-measure sets of couplings; each schedule can have its own qualifying subsequence. For a given schedule and coupling, it is the **same** subsequence for all packets, locations and admissible directions, since its condition has no packet dependence. There is no movement of \(z\) as \(L\) changes.

Set \(\mathcal A_z^{*}=\frac32+z^2[b(z)+1]/\epsilon\). At fixed finite physical circumference with \(aL_j=\ell\), the midpoint/centroid replacement charges \(O(\sqrt a)\) in \(L^2\); along the selected subsequence the signed variances of the cube profiles have the common susceptibility bound, so the mixed covariance errors vanish without averaging. For two smooth compact profiles \(F,G\) separated by \(R>0\) along the chosen coordinate,
\[
 \limsup_{j\ {\rm good}} |\operatorname{Cov}_z(S_{\rm native}(F),S_{\rm native}(G))|
 \le
 \frac{\mathcal A_z^{*}}{2R}
 \|F\|_{L^1_{\parallel}L^2_\perp}\|G\|_{L^1_{\parallel}L^2_\perp}.
\]
The one-axis absolute shift sum obeys the analogous \(\limsup\ a\sum_r|\operatorname{Cov}_z|\) upper with constant \(\mathcal A_z^{*}+9/2\) and the same mixed norms. The error is uniform over shifts at fixed circumference. As in the preceding proof, all edges/faces and both parts of ambient covariance are retained, and an outer circumference limit follows only after spatial mesh removal. This gives a genuine fixed-coupling result, but not for an arbitrarily nominated exceptional \(z\) or for a prescribed entire mesh sequence. If a regulator-independent limit of these exact tests is established separately at such \(z\), it inherits the bounds from this subsequence; no such uniqueness is assumed here.

A separate weaker full-sequence statement is available: for every \(\eta>0\),
\(\sum_{j\ge2}\chi_{L_j}(z)/(j(\log(j+1))^{1+\eta})<\infty\) for almost every \(z\in I\), by Tonelli. In particular along dyadic lattices it gives a polylogarithmic susceptibility budget, not a uniform bound. Do not count it as another improvement of the physical normalization.

## 2. Where a pressure concentration can actually live

For \(I\) inside the small-\(z\) conditional polymer disk groundable in the [actual radial regression](2026-12-14-wilson-hot-radial-regression.md), define
\[
 U_L(z)=N^{-1}E_z[\operatorname{Var}_z(W\mid r)],\qquad
 D_L(z)=N^{-1}\operatorname{Var}_z(E_z[W\mid r]),\qquad
 \chi_L=U_L+D_L.
\]
Given the actual full radii \(r\), the \(z=0\) link reference is a product of true axially tilted SU(2) Haar measures. The original \(zW\) is a bounded finite-range tilt. The conditional linked expansion bounds \(U_L\le C\) uniformly in \(r,L,z\) on a smaller fixed real interval. One may use [Ueltschi, Theorem 1](https://arxiv.org/pdf/math-ph/0304003#page=2) with the whole-face activities, as in that derivation. Crucially the radial average here uses the **full** \(z\)-dependent marginal, not the free radial law.

On any compact subinterval of the disk both nonnegative measures have bounded mass. In every subsequential weak limit of \(\chi_L(z)\,dz\), after subselecting its two components, the \(U_L(z)\,dz\) limit is absolutely continuous with density bounded by \(C\). Hence the entire singular part of the limiting susceptibility measure is supplied by \(D_L(z)\,dz\). Equivalently in the interior this is a Stieltjes pressure-curvature measure, since the monotone bounded function \(-E_zW/N\) has distributional derivative \(\chi_L\). This conclusion does not assert a singular measure exists, or that an absolutely continuous weak limit precludes pointwise spikes. It says a proof relying only on further conditional finite-range control cannot rule out the singular obstruction.

## 3. A genuine conditional Wilson comparator with a fixed-coupling spike

Use the actual conditioned compact angular model on the same spatial torus with all radii equal to \(t\), \(t=1\) or \(2\). At \(z=0\) let its normalized measure be \(\mu_{0,t}\). Its magnetic partition is \(Z_t(z)=E_{0,t}e^{-zW}\); its within-sector tuned law is \(\mu_{z,t}=e^{-zW}\mu_{0,t}/Z_t(z)\). These are the Wilson face interactions with the correct tilted compact links, not a surrogate independent-plaquette truncation. One may retain the site axes in the state space: the Gaussian crossing kernel restricted to a fixed sphere is positive by its Fourier representation, with compact SU(2) crossing exactly as usual. The radius-dependent free normalization is a constant within each sector independent of \(z\). Pure magnetic face-share pressure comparisons by positive transfer therefore hold in each sector.

Let \(\mathcal L(u)=\coth u-1/u\) and \(R_t=\mathcal L(t^2/2)^4\). The exact axial adjoint first moment is rank one after alignment; gluing around the actual face gives \(E_{0,t}(\operatorname{tr}U_p)^2=1+R_t\) by the fundamental tensor-square identity. Distinct nonaliasing plaquettes have zero centered cross term at \(z=0\): an unshared link center flip changes one trace sign. The periodic center cochain flipping every fundamental plaquette makes the centered conditional magnetic partition even. Thus the true conditional expected action satisfies
\[
 m_t(z)=E_{z,t} W=3N-\frac{3N}4(1+R_t)z+O(Nz^3)
\]
uniformly for \(t=1,2\), by the same connected conditional expansion and parity. \(\mathcal L\) is strictly increasing and \(R_2>R_1\). For sufficiently small \(z\ge0\), \(\Delta m(z)=m_1(z)-m_2(z)\) is bounded above and below by positive constants times \(Nz\). This uses actual whole-plaquette interactions; the zero-coupling Taylor coefficient alone is not extrapolated without a uniform remainder.

Now fix an admissibly small \(z_*>0\) independently of \(L\). Define an **artificial retained-sector marginal** supported on these two coherent radii by choosing positive probabilities \(\pi_{1,L},\pi_{2,L}\) at zero coupling so that \(\pi_{1,L}Z_1(z_*)=\pi_{2,L}Z_2(z_*)\). These weights can depend on \(L,z_*\) but are not changed when varying \(z\). In the tilted mixture let \(p(z)=\pi_{2,L}Z_2(z)/(\pi_{1,L}Z_1(z)+\pi_{2,L}Z_2(z))\). Both conditional variances are \(\le CN\), yet by total variance
\[
 \frac1N\operatorname{Var}_{{\rm mix},\,z_*} W
   \ge \frac{(\Delta m(z_*))^2}{4N}
   \ge c N z_*^2 .
\]
Indeed \(p(z_*)=1/2\) and the derivative of the log odds is \(\Delta m(z)\), so the peak width around \(z_*\) is of order \(1/(N z_*)\) for fixed \(z_*\) and sufficiently large \(N\). The area constraint \(\int_I \chi_{{\rm mix},L}(z)\,dz\le6\) still holds. Cubical pressure dissemination for magnetic face marks survives mixing as well: sum the two sector inequalities for their unnormalized tilted partitions with weights \(\pi\); ordinary Hölder over the sector index bounds that sum by the geometric product of the corresponding sector-averaged copied partitions. On any nonnegative real admissible magnetic tilt, this retains the same small-pattern pressure comparison without forcing its pointwise curvature to stay bounded. A direct sum of the two positive spatial transfers (scalar weights absorbed at the spatial step) also retains the diagonal spatial positivity behind the longitudinal bound. The standard two-phase spike mechanism is familiar from [Borgs and Kotecký](https://arxiv.org/abs/cond-mat/9501074); here the two conditional laws and the separated mean slopes are specific to the compact hot Wilson calculation. No novelty claim for the logistic mechanism.

This is a counterexample to closing the **pressure argument using only** conditional linked estimates, exact face geometry, pressure mass and spatial positivity, even with actual radius-conditioned Wilson sectors. It is explicitly **not** the true marginal of \(r\) in the original hot Wilson theory. The missing estimate is control of that true correlated marginal at the target coupling, or a different original-source dynamical mechanism that does not require full static susceptibility. A good subsequence, a bounded static susceptibility, and fixed hot spatial separation still do not pay calibrated physical-time decay, the inverse-\(5/2\) moment or the common positive gap. Maxwell, gapped extensive, hidden-state and log-soft controls remain.

[Independent checks](verify-wilson-fixed-coupling-subsequence-pressure-2026-12-14.mjs) verify 6,912 actual face-parity/support cases and nine independent axial integrals. Six analytic two-sector variance checks, 18 copied-pressure tests and 30 derivative checks exercise the obstruction with explicit normalized surrogate within-sector variables; they are not a Monte Carlo claim about the unconditioned Wilson ensemble.
