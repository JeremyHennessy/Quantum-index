# At the undeformed Wilson coupling, eliminating a link leaves a uniformly nonzero signed exterior score

2026-12-12 UTC · Track A C/D1 · exact base 9842f60331fa4ef7a4826974a151faeeabb96b37 · full compact SU(2) Wilson law; bare thermal normalization.

**Result.** The conditional mean left by integrating a literal Wilson link has a uniform second-order local representation by exterior two-staple loop traces in the actual undeformed four-dimensional law. More importantly, this retained mean has a strictly positive variance scale **uniformly in every signed direction of its six incident faces**, even when their coefficients sum to zero. The proof uses an actual private exterior link, its normalized heat bath, and its radial fluctuation; parallel coherent fields are not excluded by assumption. This is a fixed-coupling obstruction to deleting the source with local innovations or a scalar monopole compensation. It is not a lower bound at macroscopic separation, an interacting mass-gap estimate, or an identification of the native renormalized stress.

## 1. Exact signed conditional law

Use the genuine undeformed isotropic compact Wilson law at \(\beta\ge1\) on the nonaliasing native pages of the [bare joint plaquette energy moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). For a chosen link \(U\), keep all remaining original links \(\mathcal E\). For each of its \(d=6\) incident faces orient the other three links so that its action price is \(h_i=1-U\cdot a_i\), where \(a_i\) is a unit quaternion and the dot is the real Euclidean quaternion inner product. A simultaneous change of gauge at the endpoints rotates all \(a_i,U\) by the same Haar isometry. Put
\[
 S=\sum_i a_i,\quad r=|S|,\quad B=\sum_i w_i a_i,\quad W=\sum_i w_i,\quad
 d_{ij}=1-a_i\cdot a_j,\quad H=\sum_{i<j}d_{ij},\quad D_w=\sum_i w_i\sum_jd_{ij}.
\]
The coefficients \(w_i\) are arbitrary fixed real numbers. All \(d_{ij}\) are literal exterior joined-staple Wilson loop prices, with orientation given by the dot-product identity, not guessed distances. Write \(F_w=\beta\sum_i w_i h_i\). The true heat bath is proportional to \(e^{\beta U\cdot S}\) and, with \(m\) the mean axial coordinate of the unit \(S^3\) density proportional to \(e^{tz}\),
\[
 G_w:=E_\beta[F_w\mid\mathcal E]
 =\beta W-\beta m(\beta r)\frac{dW-D_w}{r},
 \qquad r^2=d^2-2H.
\]
At \(r=0\) the quotient has its continuous zero-contribution convention since \(S\cdot B=0\) and \(m(0)=0\). The usual one-link heat bath and the marginal axial density \(e^{tz}\sqrt{1-z^2}\) (see [NIST's Bessel integral](https://dlmf.nist.gov/10.32.E2)) are classical. The bound below concerns the *retained* mean, not the [previous conditional innovation floor](2026-12-12-wilson-electric-innovation-floor.md).

## 2. Original-law approximation, including the exceptional fields

Write
\[
 L_w=\frac{D_w}{d}-\frac{WH}{d^2}
 =\sum_{i<j}\left(\frac{w_i+w_j}{d}-\frac{W}{d^2}\right)d_{ij}.
\]
For every fixed \(1\le p<\infty\), uniformly in volume and location,
\[
 \left\|G_w-\frac{3W}{2d}-\beta L_w-Q_w\right\|_p
       \le C_p\beta^{-2}\|w\|_2 ,
\quad
 Q_w=\beta\left(\frac{D_wH}{d^3}-\frac{3WH^2}{2d^4}\right)
       +\frac32\left(-\frac{D_w}{d^2}+\frac{2WH}{d^3}\right)
       -\frac{3W}{8\beta d^2}.
\]
In particular \(\|Q_w\|_p\le C_p\|w\|_2/\beta\). To verify: on \(r\ge d/2\), use \(r^2=d^2-2H\), \(S\cdot B=dW-D_w\), and
\(1-m(t)=3/(2t)-3/(8t^2)+O(t^{-3})\).
For the last formula put \(s=1-z\) with density proportional to \(e^{-ts}s^{1/2}\sqrt{2-s}\) on \([0,2]\); expand \(\sqrt{2-s}=\sqrt{2}(1-s/4+O(s^2))\) for \(s\le1\), with exponentially small complementary integral. The ratio for the mean gives the displayed second coefficient. Taylor in \(H/d^2\) has a uniform remainder since it is at most \(3/8\) on this event. The remaining error is at most
\(C\|w\|_2(\beta H^3+H^2+\beta^{-1}H+\beta^{-2})\).
For **every** actual \(U\) the chord triangle \(1-a_i\cdot a_j\le2(h_i+h_j)\) yields \(H\le C_d\sum_i h_i\), so all fixed moments of H are \(O(\beta^{-1})\) in their appropriate root. On \(r<d/2\), \(d-r\ge d/2\) and \(\sum_i h_i\ge d-r\). The native joint moment bounds this actual exterior event by \(Ce^{-c\beta}\); \(G_w\) and the polynomial are bounded there by \(C\beta\|w\|_2\). Nothing was clipped, replaced by independent fields, or dropped for being rare.

For any real \(X\in L^q(\mu_\beta)\) measurable off \(U\), \(q\) conjugate to \(p\), the two displayed polynomials therefore preserve the entire original remote covariance up to \(2C_p\beta^{-2}\|w\|_2\|X\|_q\). This uses conditional expectation, not independent averaging of two ends. If two chosen links share no face, conditioning on all remaining links makes their updates independent, so the separated covariance of two face stars is exactly the covariance of their two retained means, with the same norm error if both are replaced by these polynomials. This is an explicitly paid *absolute thermal* error, not a relative renormalized-source guarantee.

## 3. The fixed-coupling exterior variance does not go away

There are \(c,C,\beta_0>0\) independent of native volume and w with
\[
            c\|w\|_2^2\le \operatorname{Var}_\beta(G_w)
                        \le C\|w\|_2^2,\qquad \beta\ge\beta_0 .
\]
For the lower choose \(s\) maximizing \(|\ell_s|\), where
\[
 \ell_s=\sum_{j\ne s}\left(\frac{w_s+w_j}{d}-\frac{W}{d^2}\right)
       =\frac{d-2}{d}w_s+\frac{W}{d^2}.
\]
This linear map has eigenvalues \((d-2)/d\) on zero-sum profiles and \((d-1)/d\) on constants. Thus the choice has \(|\ell_s|\ge c_d\|w\|_2\), also for \(W=0\). Take the private parallel edge Y in face s opposite the eliminated link. The nonaliasing elementary geometry gives one such different retained edge for each of the six faces: this Y appears in \(a_s\) only. Freeze **all links except Y**, including the drawn U. Since the full law is still the actual Wilson law, Y has its usual positive axial density, with parameter \(t\le d\beta\); the left/right multiplication or inversion from Y to \(a_s\) is an isometry. The Y-dependent part of \(L_w\) is exactly \(-a_s\cdot C_s\) with
\[
 C_s=\sum_{j\ne s}\left(\frac{w_s+w_j}{d}-\frac{W}{d^2}\right)a_j .
\]
This vector is Y-independent. Choose any \(j_0\ne s\). The chord bound and \(E_\beta h_i\le C/\beta\) imply
\(\|C_s-\ell_s a_{j_0}\|_{L^2(\mathbb R^4)}\le C\beta^{-1/2}\|w\|_2\).
It follows by the triangle inequality in \(L^2\) that \(E|C_s|^2\ge c\|w\|_2^2\).

For axial \(S^3\) density at t, the transverse covariance eigenvalue is \(E(1-z^2)/3\ge c/(1+t)\) and the radial variance is at least \(c/(1+t)^2\). The latter follows by two independent copies of \(1-z\) in two disjoint subintervals of \((0,1/(1+t))\) with scaled lengths and gap bounded below; the normalized mass in each is uniformly positive, directly from \(e^{-ts}\sqrt{s(2-s)}\). The same lower mass gives the transverse bound. Apply the smaller eigenvalue to the exact private-link heat bath and then total variance under the original full measure to obtain \(\operatorname{Var}(\beta L_w)\ge c E|C_s|^2\). Using the \(O(\beta^{-1})\) error from §2 under centering transfers the lower bound to the retained \(G_w\). The upper follows by the original normalized \(H\) moments and the same error. This is a lower bound on the exterior mean itself, not a positive correlation of unrelated remote means.

This identifies a concrete center-neutral local survivor at the **undeformed** coupling; summing signed incident weights to zero does not eliminate it. It uses a genuine quartic-in-chords correction but does not control sums of these retained loop prices at fixed physical distance or with the physically calibrated electric/magnetic signs and normalization. The first-order local size cannot be converted to long-distance weight using Maxwell, logarithmically soft spectra or finite-volume vacuum positivity; possible cancellation, hidden low states, noncommuting coherent curvature and source-amplified exceptional events remain separate. The next decisive question is an actual decay or spectral estimate for connected **two-staple loop** insertions in their original marginal, not another integration of the same local bath. The inverse-\(5/2\) stress moment and common mass gap remain open.

[Verification fixture](verify-wilson-retained-even-staple-floor.mjs): 4,374 exact signed-coefficient checks, 200 staple identities, seven independent radial quadratures, 100 second-order compact comparisons, and both common and compensated profiles. This is internal algebra/refinement-scaling corroboration, not external review or a four-dimensional continuum computation.
