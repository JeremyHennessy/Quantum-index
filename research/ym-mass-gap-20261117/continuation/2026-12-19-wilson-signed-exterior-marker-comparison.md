# Exact separated Wilson anisotropy marks with exterior contrast and a quadratic error
December 19 UTC · Track A C/D1 · existing finite isotropic Wilson measure, exact integer time cuts

The [local exact contrast law](2026-12-19-wilson-staple-mismatch-conditional-noise.md) and [sharp Maxwell exterior control](2026-12-19-maxwell-exterior-staple-covariance.md) identify a target exterior observable but do not yet compare it to the **original signed action mark**. Here that comparison is proved at separated cuts, with a relative local error estimate and explicit signed temporal placement. It does not supply the interacting long-distance estimate for the remaining exterior combination.

## 1. A quantitative exterior replacement for the whole incident-link marker

At link \(e\) use the original \(d=6\) Wilson plaquette incidences, \(W_e=\sum_{p\ni e}w_p=d-u\cdot S\). As in the previous comparison put \(r=|S|\), \(\tau=d-r\), \(t=\beta r\), \(T=(d+r)\tau\), and \(P\le\tau T\) for the axial pair contribution. With the original conditional rotor mean \(m(t)=\mathbb E_t[u\cdot \widehat S]\) and the conditional squared-contrast mean \(V_e\), define
\[
 B_e=d\,m(\beta d)-r\,m(\beta r),\quad
 G_e^{\rm ext}=\frac{\beta}{2}\chi(r)V_e .
\]
Here \(B_e\) is exactly \(\mathbb E[W_e\mid\mathcal H_e]\) minus its value at \(r=d\), and \(\chi\) is a smooth cutoff equal to 1 for \(r\ge d-1/2\), 0 for \(r\le d-1\), between 0 and 1. For all \(\beta\ge1\), all exteriors and all volumes, there is a constant depending only on the number of incidences for which
\[
 |B_e-G_e^{\rm ext}|\le C\big(\tau^2+\beta^{-1}\tau\big),\qquad
 B_e\asymp\tau,\quad G_e^{\rm ext}\asymp\tau\quad(0\le\tau\le1/2).
\]
In that aligned region the replacement therefore has a **relative pointwise** error of order \(\tau+\beta^{-1}\) for the exterior signal, not just a small absolute comparison. At zero signal the residual is zero. It is not a relative covariance or spectral statement.

Indeed \(1-m(t)\le C/(1+t)\), and \(m'(t)\le C/(1+t)^2\) by integration against the actual Haar axial density, as proved for the original Wilson heat-bath conditional in the earlier report. Write
\(
 B_e=\tau m(\beta d)+r[m(\beta d)-m(\beta r)].
\)
On \(r\ge d-1/2\) this is \(\tau+O(\beta^{-1}\tau)\); its strict comparative lower bound follows already from \(m(\beta d)\ge m(d)>0\). From the full cross covariance,
\[
 G_e^{\rm ext}=\frac{m(\beta r)}{2r}T+
  \frac{\beta}{2}\big(m'(\beta r)-m(\beta r)/(\beta r)\big)P .
\]
The first term differs from \(\tau\) by at most \(C(\beta^{-1}\tau+\tau^2)\), since \(T=(d+r)\tau\). The second is \(O(P)=O(\tau^2)\). A separate lower bound comes from \(T-P\ge T/2\) and the transverse eigenvalue \(m(\beta r)/(\beta r)\), without subtracting the two terms. Outside the aligned set \(B_e\) is bounded and \(G_e^{\rm ext}\) is bounded too: whenever the cutoff is positive \(r\ge d-1\) and both \(\beta A(\beta r)\) and \(\beta m'(\beta r)\) are bounded. Now \(\tau^2\ge1/4\) covers the entire error. No dropped cancelling-staple events. We do not approximate the Wilson action or replace the exterior law by another ensemble.

## 2. Exact signed source, with both time boundaries counted

On the original spacetime torus write \(M(f,g)=\sum_t(f_t\sum_{p\in\mathrm{spatial}(t)} w_p+g_t\sum_{p\in\mathrm{temporal}(t,t+1)}w_p)\). All weights can be real signed, on the original time indices. Assign \(a_t=f_t/4\) to every spatial link on slice \(t\), and \(b_t=(g_t-a_t-a_{t+1})/2\) to every temporal link from \(t\) to \(t+1\). For the fixed integer period, the **exact** identity is
\[
 M(f,g)=\sum_e c_e W_e,\qquad c_e=a_t\ \text{or}\ b_t .
\]
Each spatial plaquette gets four \(a_t\); each temporal plaquette gets both endpoint weights \(a_t,a_{t+1}\) and two \(b_t\). In particular a site-centered signed choice \(g_t=-(f_t+f_{t+1})/2\) has no unaccounted placement error. This is an exact representation of that Euclidean mark, not an identification of its transfer normalization with any already rescaled continuum trace.

For two markers whose **link supports share no incident plaquette across the pair**, conditioning on a single link in one support annihilates its innovation against every variable \(W_f,B_f\) of the other support. Consequently
\[
 \operatorname{Cov}(M_1,M_2)
 =\operatorname{Cov}\Big(\sum_e c_{1,e}B_e,\sum_f c_{2,f}B_f\Big).
\]
The cutoff replacement follows with the two full signed sums \(G_i=\sum_e c_{i,e}G_e^{\rm ext}\) and residual sums \(R_i=\sum_ec_{i,e}(B_e-G_e^{\rm ext})\):
\[
 \operatorname{Cov}(M_1,M_2)=
 \operatorname{Cov}(G_1,G_2)+\operatorname{Cov}(G_1,R_2)
 +\operatorname{Cov}(R_1,G_2)+\operatorname{Cov}(R_1,R_2).
\]
This is not an assertion of independence, even if the actual link families are individually exact color classes. For example define \(d_i=(\mathbb E|\sum_e|c_{i,e}|(\tau_e^2+\beta^{-1}\tau_e)|^2)^{1/2}\). The absolute replacement debit is at most \(C(\|G_1-\mathbb E G_1\|_2d_2+\|G_2-\mathbb E G_2\|_2d_1)+C^2d_1d_2\) at any volume in those actual units, by Cauchy–Schwarz. This bound is explicit but does **not** give spatial decay, so it cannot be summed through the physical limit without further source-weighted information.

## 3. Scope and falsification tests

This ties the exact exterior contrast to the **full signed Wilson plaquette marker** at noncontact separation. It provides a specific small relative local remainder and an exact orientation/timing ledger. The Maxwell test shows a positive borderline exterior covariance where a single orientation is kept; it does not prove positivity of the signed combination. The genuine interacting target is a joint, cross-orientation estimate on that combination and its residuals. One cannot infer it from small \(\tau\), normalized Gibbs variance of a conditional law, or power counting of an isolated remainder. The uniform physical normalization, long-distance decay, energy-weighted source overlap, inverse-fifth estimate and eventual common gap remain open.

[Verification fixture](verify-wilson-signed-exterior-marker-comparison-2026-12-19.mjs): 39,736 finite checks of four-link incidence weights and the exact-conditional rotor coefficient and error scaling over a range of regular, cutoff and cancelled exteriors; no Wilson simulation.
