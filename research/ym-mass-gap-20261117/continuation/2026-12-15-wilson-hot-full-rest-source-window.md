# A joint-resonance bound for the complete original flat Wilson stress

December 15, 2026 UTC · Track A D1/C · Base 7e7f584051c885b73551ffe2f020c16745ef4389. Compact SU(2) on the same filled nonaliasing cubic tori with \(4\mid L\), original period, time refinement and then the existing ordered hot-electric limit at each fixed graph. All norms and projections below concern the full actual Gauss Gibbs law. This is a native hot-clock estimate, not a fixed-coupling continuum result.

**Result.** Write \(N=|\Lambda|\), \(S_{\rm rest}\) for the original unmodified signed rest sum with the constant spatial profile, and \(E_{\rm hot}\) for any actual strict frequency band contained in \(0<|u|\le C\sqrt z\). For small \(0<z\le1\) with \(z\sqrt N\le1\),
\[
 \Big\| E_{\rm hot}S_{\rm rest}/\sqrt N\Big\|_2
 \le C\big(z^{5/4}+z^{4/3}N^{1/6}\big).
\]
In particular the normalized magnetic amplitude (signed amplitude divided by \(2z\)) tends to zero whenever \(N=o(z^{-2})\); for \(N\lesssim z^{-1/2}\) the squared signed amplitude is \(O(z^{5/2})\). This is an upper bound for the **complete original rest mark** in a growing-volume weak-coupling window. The extra term comes from a bound on the full retained correction; it is not an assumption of connected exterior decay or a substitution of the free pressure for the stress.

## 1. Two separated actual Gauss laboratories, one probability law

For two plaquettes farther apart than a fixed lattice distance, choose the two private perpendicular return cycles from the [one-face small-ball proof](2026-12-14-wilson-hot-two-cycle-resonance.md) on one selected edge of each face. Their combined horizontal spans have disjoint link supports, so they are orthogonal in the true Gauss tangent kernel at the given compact \(U\). Conditional on \(U\) and the horizontal orthogonal complement of both spans, their Gaussian coordinates are independent variance-\(1/2\) intrinsic coordinates. Both affine two-plane movements are real: they vary just one measured length in each plaquette, and no measured length in the other plaquette. Their area-density bounds cost the two respective inverse sines of axis separation, without assuming independence under the unconditional Gibbs law.

For any of the sixteen fundamental face frequencies, choose any one measured edge as the varied edge; every coefficient there has modulus one. The strip \(|\lambda|\le d\) has conditional plane area at most \(Cd(1+J_{\rm other})\) for \(0<d\le1\), with \(J_{\rm other}\) the sum of the other three measured lengths, fixed under that span. For a short individual length \(I_e\le b\) choose that edge and instead get conditional plane area at most \(C b^2\). The same argument integrates \(I_e^{-1}\) on the plane with conditional expected cost \(C/|\sin\theta|\): use the area of disks of radius \(b\) for \(b\le1\) and bound the inverse by one outside. This works with arbitrary affine offset. Polynomial moments of the fixed other lengths are uniform conditional on \(U\) after integrating over the remaining projected Gaussian. The factors in the two-plane comparisons are products, not products of unconditional expectations.

Finally integrate the angular Jacobians. The four opposite witness links have disjoint endpoints for the separated sites. Condition on the true auxiliary radial variables and all but these links under the [actual joint law used in the two-cycle proof](2026-12-14-wilson-hot-two-cycle-resonance.md). Haar domination is at most a fixed exponential of \(z\) times eight fixed radial factors. The four Haar-generated holonomy axes are independent in this reference; each inverse sine costs \(\pi/2\). The existing radial moments pay the eight factors without requiring independence in the actual law. Thus for separated faces the true two-resonance bound is \(C d_1d_2\); for a resonance on one and an inverse selected radius on the other it is \(C d_1\) for the weighted expectation. Bounds with \(d>1\) can be capped by omitting that event and using the same argument on the other face. No analogous factorization is applied to nearby faces.

## 2. Dynamic transfer with the retained correction still present

Use the exact real free finite-time primitive from the [actual pendulum-band analysis](2026-12-14-wilson-hot-retained-pendulum.md):
\[
 P=L_zY_T+A_T-zVY_T,\qquad
 P=\sum_p F_p,\quad T\ge1.
\]
The face contributions have the same finite harmonics and the genuine angle orbit law of the [dense angular estimate](2026-12-15-wilson-hot-dense-angular-covariance.md). In particular for \(Q=Q_z\), the conditional innovation inequality, derived from [Föllmer's finite Gibbs covariance bound](https://www.math.hu-berlin.de/~foellmer/publications.html) and the uniform angle influences, gives
\[
 \|(1-Q)Y_T\|_2/\sqrt N\le C\sqrt T,\quad
 \|(1-Q)A_T\|_2/\sqrt N\le CT^{-1/2},\quad
 \|(1-Q)VY_T\|_2/\sqrt N\le CT^{3/2}.
\]
Here the squared local envelopes are the original weighted small-ball estimates in the prior proofs: for \(Y_p\) and \(A_p\) use, respectively, \(\sum_m\min(T,2/|\lambda_m|)\) and \(\sum_m\min(1,2/(T|\lambda_m|))\). For \(VY_p\) use the sum of \(\min(T^2,C/|\lambda_m|^2)\) from the multiplier derivative and \(CT(1+\sum_{e\in p} I_e^{-1})\) from the coefficient derivative. On \(I_e<1/T\) differentiating the unsplit compact exponential gives \(CT^2\), which is also bounded by \(CT/I_e\). Uniform inverse-square moments from the [actual three cycles](2026-12-15-wilson-hot-three-cycle-angular-gradient.md) pay this last envelope. The local force pairs have bounded incidence. The finite-time domain identity is in the genuine \(L_z\), and no angular projector is assumed to commute with it.

The same envelope bounds yield quantitative control of the **raw retained sums**. For \(QY_p\) and \(QA_p\) their uniform orbit envelope additionally carries a factor \(Cz\): each has a fundamental face character and zero Haar mean even conditional on all other angles, and the bounded actual tilt across its four angle inputs changes its mean by at most \(Cz\) times the envelope. There is no such factor for \(QVY_p\). For a distant pair the integrated envelope products for \(Y,A,VY\) are at most \(C(1+\log T)^2,\ C(1+\log T)^2/T^2,\ CT^2\), respectively. To see this, sum the joint strip bounds of section 1 over dyadic widths starting at \(1/T\); an inverse-first-power multiplier contributes at most \(C(1+\log T)\), and an inverse-square multiplier at most \(CT\). Inverse-radius times resonance terms use the mixed estimate in section 1; two inverse-radius factors are paid by Cauchy and the individual inverse-square moments. Nearby pairs, including self, only number \(O(N)\); use the separate squared local envelopes there. Consequently, with \(L=1+\log T\),
\[
 \|QY_T\|_2/\sqrt N\le Cz(\sqrt T+\sqrt N L),\quad
 \|QA_T\|_2/\sqrt N\le Cz(T^{-1/2}+\sqrt N L/T),\quad
 \|QVY_T\|_2/\sqrt N\le C(T^{3/2}+\sqrt N T).
\]
These are bounds on products of envelopes, not claims that the connected covariance is small or has a sign. At fixed \(z\) the explicit \(\sqrt N\) price cannot be thrown away.

On any band of outer edge \(C\sqrt z\), apply the genuine interacting spectral theorem to \(P=L_zY_T+A_T-zVY_T\) and combine the conditional and retained bounds using only bounded \(\|E_{\rm hot}L_z\|\). For \(1\le T\le z^{-1/2}\),
\[
 \|E_{\rm hot} P/\sqrt N\|_2
 \le C(T^{-1/2}+\sqrt z\sqrt T+zT^{3/2}+z\sqrt N T).
\]
The two residual logarithmic terms are absorbed by the last term since \(L/T\le C T\) and \(\sqrt z L\le C T\). Choose \(T=\min(z^{-1/2},(z\sqrt N)^{-2/3})\); all terms are \(O(T^{-1/2})\). The exact flat signed identity is \(S_{\rm rest}=H+2zP-\mathrm{const}\). Both other terms are stationary, giving the announced strict-band estimate without subtracting a high-frequency model or changing the source.

## 3. Scope and decisive next estimate

The [direct pressure bound](2026-12-15-wilson-hot-retained-pressure-window.md) is compatible: on the comparable strict band its contribution is \(O(z^{5/2})\) in the larger stated weak-coupling volume window; use the present full estimate and triangle inequality if a bound on the direct rest innovation is needed in their overlap. This is not a coupling-independent decay theorem. In particular the estimate allows a resonant tail at arbitrarily low positive frequency and uses an upper frequency scale moving with \(z\); it cannot be inserted as a summable dyadic bound at a fixed physical coupling. Maxwell, logarithmic gapless controls, hidden states and finite-temperature neutral low lines remain compatible. The next distinction is between absolute sum products paid here and the actual connected retained cross terms needed for volume-independent small-\(u\) control. No mass gap or inverse-5/2 claim.

[Independent fixture](verify-wilson-hot-full-rest-source-window-2026-12-15.mjs) checks representative separated witness supports, seven volume/coupling exponent balances and six bounded-density derivative-envelope integrals. The proof of the interacting bound is separate; no external peer review.
