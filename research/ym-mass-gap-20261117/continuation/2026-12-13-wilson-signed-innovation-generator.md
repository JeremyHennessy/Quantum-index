# Original compact Wilson links: a simultaneous-mesh budget for repeated innovation sources

December 13, 2026 UTC · Track A C/D1 · exact base 3f710359c1f95afe15ee52d0e0870d9aac3db23c · research only.

**Result.** On the original four-dimensional periodic isotropic compact SU(2) Wilson law, the exact conditional log generator of an arbitrary face-disjoint array of signed six-face **innovations** admits a uniform all-angle comparison. For a homogeneous star source the fixed, aligned conditional generator pays the nonconstant error at order \(\beta^{-2}\) per squared tilt coefficient. For genuinely signed weights the error is \(O(\beta^{-1})\) per squared coefficient **only after adding a random transverse staple statistic**, whose variance is bounded below in the actual law. The resulting four-insertion identity for two separated innovation arrays charges an explicit retained covariance, not two independent thermal baths. No weak-coupling-before-volume exchange, altered thermal law or configuration rejection is used. It is not an absolute estimate on the full calibrated stress or its positive Bohr measure.

## 1. Actual source, conditional normalization, and what stays retained

Use the nonaliasing original pages of [the genuine joint positive plaquette moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), with its declared period and volume assumptions. In particular all lattice and coupling refinements below must stay within those hypotheses. Set \(d=6\). Let \(I\) be any set of selected links, no plaquette incident to two selected links, and \(\mathcal H\) all other original links. The actual conditional law is the product of independent quaternion one-link laws, each proportional to \(e^{\beta U_e\cdot S_e}\) with original staple vectors \(a_{e,i}\in S^3\), \(S_e=\sum_i a_{e,i}\), \(\rho_e=|S_e|\), and \(\delta_e=d-\rho_e\). This classical heat-bath identity in the genuine Wilson action is the one in [Kennedy–Pendleton, Phys. Lett. B 156 (1985) 393–399](https://doi.org/10.1016/0370-2693(85)91632-6); see also the [previous signed retained mean](2026-12-12-wilson-retained-even-staple-floor.md). There is no independence assertion about \(\mathcal H\).

At every e choose deterministic real weights \(w_{e,i}\) with \(\max_i|w_{e,i}|\le1\). Suppress e in single-link formulas. Set \(B=\sum_i w_i a_i,\ r_0=d^{-1}\sum_i w_i\), and define the literal signed bare star \(F=\beta\sum_i w_i(1-U\cdot a_i)\); \(J=F-\mathbb E(F\mid\mathcal H)\) is its exact innovation. This is a declared component of the original bare mark, including cells with positive temporal and negative spatial weights, not permission to replace the whole normalized stress by \(J\). For real \(t\) let
\[
 \ell_e(t)=\log\mathbb E(e^{tJ_e}\mid\mathcal H),\qquad
 \ell^{\rm flat}_{\beta,r_0}(t)=\Phi(d\beta(1-r_0t))-\Phi(d\beta)+t d\beta r_0\Phi'(d\beta).
\]
Here \(\Phi(x)=\log\int_{S^3}e^{x u_0}\,du\), Haar probability. The subtracted flat generator is exact at the **same β**, not merely its Gaussian or Gamma limit. A uniform exterior observable with no inverse staple length is
\[
        X_e=\frac{\beta}{2d}|B_e-r_{0,e}S_e|^2,\qquad
        \ell_e(t)=\ell^{\rm flat}_{\beta,r_{0,e}}(t)
               +\frac{t^2}{1-r_{0,e}t}X_e+R_e(t).                  \tag{1}
\]
The dot products and vector norms are invariant under simultaneous endpoint gauge transformations. In particular \(X=0\) identically for a homogeneous star (\(w_i=r_0\) all i), but generally not for a signed star. Formula (1) **defines** the remainder at all fields, no clipping or independence of the retained sources.

## 2. Real conditional generator and an actual tail debit

Write \(\kappa=\beta\rho\), \(r=(S\cdot B)/\rho^2\), \(q=|B-rS|^2/\rho^2\) on \(\rho\ge d/2\), and \(g(t)=\sqrt{(1-rt)^2+qt^2}\). Rotational invariance of Haar gives the exact conditional log generator
\[
 \ell(t)=\Phi(\kappa g(t))-\Phi(\kappa)+t\kappa r\Phi'(\kappa).
\]
For example the centered linear exponent field changes \(S\) to \(S-tB\); the last term is exactly the conditioning mean, not a zero-temperature approximation. The formula has the usual continuous all-angle law when \(\rho=0\); we do not divide by a small \(\rho\) in any bound on that region. Choose \(|t|\le t_0\) with a fixed small \(t_0\) so \(1-rt\ge1/2\) on the good region.

The simple chord identities give
\[
 |B-r_0S|^2\le C\delta,\qquad |r-r_0|\le C\delta,\qquad q\le C\delta.
\]
Indeed \(\sum c_i=0\) for \(c_i=w_i-r_0\), and \(S\cdot a_i=d-\sum_j(1-a_i\cdot a_j)\) while \(\sum_{i<j}(1-a_i\cdot a_j)=(d^2-\rho^2)/2\). These estimates retain all oriented cross terms. As a result
\[
 \left|\frac{\kappa q}{2}-X\right|\le C\beta\delta^2,
\]
because the longitudinal part of \(B-r_0S\) is \(O(\delta)\) and the omitted change of denominator is \(O(\delta)\).

For \(\kappa\ge1\) write \(\Phi(\kappa)=\kappa-\tfrac32\log\kappa+C_0+\epsilon(\kappa)\), with \(|\epsilon^{(j)}(\kappa)|\le C_j\kappa^{-1-j}\) for \(0\le j\le3\). In probability Haar the axial deficit \(v=1-u_0\) has density proportional to \(v^{1/2}\sqrt{2-v}\) on \([0,2]\). Subtract \(\sqrt2\) from the last factor, extend its leading integral to infinity, and differentiate the resulting Laplace integrals with weights \(v^j\). The difference is \(O(\kappa^{-5/2-j})\), with exponentially small tails, before multiplying by \(\kappa^{3/2}\); applying the product rule and logarithm proves all the stated real derivative bounds. This is the usual [Bessel integral and large-argument input](https://dlmf.nist.gov/10.32.E2), not a new asymptotic theorem.

On the good region the linear exponent term contributes
\[
 \kappa(g(t)-1+rt)=\frac{\kappa q\,t^2}{2(1-rt)}
                                +O(\kappa q^2 t^4).
\]
The log part is \(-\tfrac32(\log g(t)+rt)\). Replacing \(g\) by \(1-rt\) there costs \(Cqt^2\), and replacing \(r\) by \(r_0\) in the *centered* log costs \(C|r-r_0|t^2\). The \(\epsilon\) terms give \(C\beta^{-1}t^2\) by Taylor, using both the retained \(O(qt^2)\) in \(g-1+rt\) and the exact linear subtraction. The same estimate applies to the finite-β correction in the aligned generator. Thus
\[
 |R_e(t)|\le C t^2(\delta+\beta\delta^2+\beta^{-1})
                              \quad(\rho\ge d/2).                  \tag{2}
\]
For a homogeneous star \(q=0,r=r_0\) identically and both centered \(-\tfrac32\log\) terms are exactly the same. The remaining centered function of \(\epsilon(\kappa)\) can be written \(t^2 r_0^2 \int_0^1(1-u)\kappa^2\epsilon''(\kappa(1-u r_0t))\,du\). Differentiating in \(\kappa\) costs \(C t^2\kappa^{-2}\) by the third-derivative bound. Subtracting its value at \(d\beta\) gives the stronger pointwise estimate
\[
 |R_e(t)|\le C t^2\delta/\beta
                          \quad(\rho\ge d/2,\; w_i=r_0\text{ all }i). \tag{3}
\]

On the complement, for arbitrary signed weights, \(|R_e(t)|\le C\min(\beta|t|,\beta^2t^2)\) from the actual bounded centered mark, the exact aligned generator, and \(X=O(\beta)\). The quadratic bound follows by integrating the variance derivative of the log moment under its own real one-link tilt (support range \(O(\beta)\)). For a homogeneous star the all-angle remainder there is bounded by \(Ct^2\): both exact radial generators have second derivative \((\kappa r_0)^2\Phi''(\kappa(1-r_0 t))\), uniformly bounded also for \(0\le\kappa\le1\). These bounds do not discard the bad event.

For each selected link \(\delta_e\le\sum_{p\ni e} h_p\) pointwise in **every** full original configuration. Consequently, for a sufficiently small fixed \(\eta>0\), \(\mathbb E e^{\eta\beta\sum_{e\in A}\delta_e}\le C^{|A|}\) for every \(A\subset I\), by the native joint exponential moment on distinct plaquettes. No law of the retained links is approximated. Put \(\nu_e=2\) for homogeneous stars, 1 otherwise. Combining (2)–(3) and the respective bad-field bounds gives
\[
 e^{2|R_e(t)|}-1\le C\beta^{-\nu_e} t^2 e^{\eta\beta\delta_e}.
 \tag{4}
\]
For explicit absorption on the good region use \(x=\beta\delta\), so the respective linear prefactors are \(C\beta^{-1}t^2(1+x+x^2)\) and \(C\beta^{-2}t^2 x\); the small fixed \(t_0\) makes the exponential of (2) cost at most \(\eta x/2+C\) since \(x/\beta\le d\). Absorb polynomials in the unused exponential. On \(\delta>d/2\), apply the quadratic bound to the prefactor and the linear bound to the exponent in the general case, choosing \(t_0\) to spend at most \(\eta\beta\delta/2\); the remaining exponential absorbs \(\beta^3\). In the radial case it only needs to absorb \(\beta^2\). Thus the statement extends to every configuration without requiring that all selected stars be good simultaneously.

Expand the product over all subsets and use the genuine joint tail in (4). For arbitrary \(|t_e|\le t_0\) and entire original \(\mathcal H\),
\[
 \boxed{\quad
 \log \mathbb E\exp\!\left(2\sum_{e\in I}|R_e(t_e)|\right)
   \le C\sum_{e\in I}\beta^{-\nu_e}t_e^2 .
 \quad}                                                          \tag{5}
\]
This is a full-volume, square-summed **conditional log error**, sampled under the actual unchanged law. For example on any truly source-weighted retained pairing \(G\) with a known \(L^2\) bound, Cauchy–Schwarz gives
\[
 \mathbb E[|G|\,|e^{\sum R_e}-1|]
 \le \|G\|_2\{\exp(C\sum\beta^{-\nu_e}t_e^2)-1\}^{1/2}.
\]
An unqualified normalized exponential tilt of the entire retained field cannot be moved through this estimate without paying its own \(L^2\) or relative norm. There is no conversion of an absolute error into a relative error for a small Wilson loop or actual calibrated signal.

## 3. The retained statistic cannot be removed from repeated signed probes

Take \(c_i=w_i-r_0\) not all zero. In any nonaliasing cubic geometry choose a private original link \(V\) on the opposite parallel side of one of the incident plaquettes i, with \(|c_i|\ge\|c\|_2/\sqrt d\). This link is used by exactly that one of the d staples of the chosen link, since the d perpendicular directions and their signs are distinct. Fix every original link other than \(V\). Then \(a_i\) is a fixed orthogonal quaternion transform of \(V\) or \(V^{-1}\), while \(D=\sum_{j\ne i}c_j a_j\) is fixed. The conditional distribution for \(V\) is its own actual Wilson heat bath with concentration at most \(d\beta\). The covariance of any unit direction in a sphere bath is at least \(c_1/(1+\kappa)^2\): its two distinct eigenvalues are \(\Phi''(\kappa)\) and \(\Phi'(\kappa)/\kappa\), positive at every \(\kappa\) including the Haar limit \(1/4\); the large-\(\kappa\) Laplace estimates in §2 give the uniform bound. This remains true after the orthogonal transform defining \(a_i\).

On the event that the other \(d-1\) staples are within \(1/(2d)\) in chord distance of any one of them, \(\|D\|\ge |c_i|/2\) since \(\sum c_j=0\). The event depends only on fixed links other than \(V\); its complement forces a fixed lower bound for \(\delta\) by the same dot-product identity and has \(O(e^{-c\beta})\) original probability. Since \(X=\frac{\beta}{2d}(|D|^2+c_i^2+2c_i D\cdot a_i)\), the actual conditional variance on that event is at least \(c_2\|c\|_2^4\). Total variance now proves
\[
             \operatorname{Var}_{\rm original}(X_e)\ge c_3\|w-r_0{\bf 1}\|_2^4
\]
uniform for sufficiently large β throughout the declared native pages. This tests the actual law rather than just constructing one coherent low-action configuration. It is a local nondegeneracy result, not a lower bound on the covariance of two distant \(X_e\)'s.

For two disjoint arrays \(A,B\subset I\), define centered real slab marks \(J_A=\sum_{e\in A}a_eJ_e,\ J_B=\sum_{e\in B}b_eJ_e\), with arbitrary real deterministic coefficients. They may be supported at fixed physical separation. Their conditional means vanish and their exact conditional independence implies
\[
 \kappa(J_A,J_A,J_B,J_B)
   =\operatorname{Cov}\!\left(\sum_{e\in A}a_e^2\ell_e''(0),
                             \sum_{e\in B}b_e^2\ell_e''(0)\right).
\]
For radial stars \(\ell_e''(0)-(\ell^{\rm flat})''(0)\) costs \(C\beta^{-2}\) in \(L^2\) by (3) and the original tail; their repeated mixed response is therefore bounded by \(C\beta^{-4}\|a\|_{\ell^2}^2\|b\|_{\ell^2}^2\). For general signed stars (2) gives
\[
 \kappa(J_A,J_A,J_B,J_B)
 = 4\operatorname{Cov}\!\left(\sum_{e\in A}a_e^2 X_e,\sum_{e\in B}b_e^2X_e\right)
             +O(\beta^{-1}\|a\|_{\ell^2}^2\|b\|_{\ell^2}^2).
\]
Here \(\|X_e\|_2\le C\) by the chord bound and genuine moments. This is an estimate for the repeated-source partial diagonal that is uniform on the simultaneous native pages when the displayed coefficient budgets are controlled. It is not a statement that the exterior covariance is small. In particular even for a balanced signed direction \(r_0=0\) the leading conditional generator is Gaussian with a **fluctuating** variance, not a deterministic Gaussian.

## 4. Boundary for physical use

The original full signed mark also has a retained mean, and calibrated physical smearing may grow relative to the bare \(\ell^2\) budgets. The proof neither bounds that mean at distance nor converts the displayed finite-volume conditional covariance to the positive physical two-energy-leg transfer weight. The [ordered weak-coupling slab result](2026-12-13-wilson-harmonic-slab-response.md) remains a distinct nonlinear comparator for the full spatial sum. Maxwell-type conditional Gaussian behavior alone, log-soft spectra, hidden low-energy weight, coherent curvature, rare relative amplification and Wilson perimeter normalization do not settle the unpaid source weight. The new step avoids relying on an ordered flat-chart approximation for the paid local innovation debit; in the signed case the exact exterior statistic is now the quantitative target. Next, control its covariance in actual normalized separated shells or prove a genuine source-local cancellation that preserves the full physical calibration. No inverse-5/2 moment, null exclusion or mass gap follows.

The [independent fixture](verify-wilson-signed-innovation-generator.mjs) checks exact sphere moments against generator derivatives, radial all-angle stabilization, the algebraic transverse debit, and finite-product rare-mask majorants. It is not a lattice Monte Carlo or an external referee.
