# The original flat Wilson stress reduces to one configuration-only response at arbitrary volume

December 15, 2026 UTC · Track A C/D1 · base 6d1d84d353932bd79f5af41749455f78aae620ff. The same compact SU(2) Wilson law, original period, ordered time and hot-electric limits, and filled cubic tori as the [complete rest-window estimate](2026-12-15-wilson-hot-full-rest-source-window.md). Write \(N=L^3\) and let \(0<z\le z_*\) be small. This is a reduction for the actual fixed-mesh hot band, not a physical continuum limit.

**Result.** For the flat original signed mark \(S_{\rm rest}\) and any actual interacting strict band \(I\subset\{0<|u|\le c\sqrt z\}\), there is an explicit, generally nonlocal configuration-only mark \(M_{z,T}\), with \(T=z^{-2/7}\), such that at arbitrary \(N\),
\[
 \left\|E_I(S_{\rm rest}-2zM_{z,T})/\sqrt N\right\|_2
 \le C_c z^{8/7}.
\]
\(M_{z,T}\) is retained inside the **same** spectral projection. It is not small, independent, stationary or eliminated by the theorem. In the previous full result the correction carried a \(\sqrt N\) debit; here every momentum and angle contribution outside this one exact configuration-only response is paid uniformly in volume. The cutoff exponent is sufficient, not claimed sharp.

## 1. Exact reversible primitive and unpaid mark

Use the established free link-length flow \(\Phi_0^t\) and \(P=\sum_q F_q\) of the unchanged compact model. For any face use
\[
 A_{q,T}=\frac1{2T}\int_{-T}^T F_q\circ\Phi_0^t\,dt,\qquad
 Y_{q,T}=-\frac12\int_{-T}^T\operatorname{sgn}(t)(1-|t|/T)F_q\circ\Phi_0^t\,dt .
\]
Sum the marks over faces. The distributional derivative of the second kernel is \(-\delta_0+(2T)^{-1}\mathbf1_{[-T,T]}\); its endpoints vanish. Hence \(P=L_zY_T+A_T-zVY_T\) exactly, where \(L_z=L_0+zV\) and \(V=\{P,\cdot\}\). Momentum reversal fixes \(A_T\), makes \(Y_T\) odd, and fixes \(VY_T\) since \(V\) anticommutes with reversal. The actual angular conditional expectation \(Q=Q_z\) commutes with reversal: in its Haar integral send every angle to its negative and use the same tilted orbit weights. The position conditional mean \(D=\mathbb E[\cdot\mid U]\) is for the true Gaussian Gauss momentum law at the actual compact position. These two conditional expectations are **not** assumed to commute. In particular \(DQY_T=0\). Define
\[
 M_{z,T}=DQ(A_T-zVY_T).
\]
The conditional angular innovations remain exactly those in the earlier argument. The symmetric primitive has the same multiplier bounds \(C\min(T,|\lambda|^{-1})\), \(C\min(1,(T|\lambda|)^{-1})\), and \(C\min(T^2,|\lambda|^{-2})\) for \(Y,A\), and differentiated \(Y\), respectively, by integration by parts. In particular differentiating the odd primitive's multiplier gives a piecewise smooth Fourier kernel \(itw_T(t)\) that is continuous at zero and vanishes at the endpoints, with first derivative of bounded variation; its second distributional derivative has uniformly bounded total variation. The true resonance and inverse-radius bounds therefore give the earlier normalized angular-innovation costs \(C\sqrt T,\ CT^{-1/2},\ CT^{3/2}\) for \(Y,A,VY\), respectively. These estimates do not require a bound on either even conditional mean.

## 2. Bound momentum fluctuations of the exact retained marks

For a local smooth mark \(X_i\) with a bounded angle footprint \(S_i\), differentiate the genuine finite-angle conditional expectation at fixed compact \(U\), with momenta first regarded as off-constraint variables wherever lengths are nonzero:
\[
 \partial_{p_l} QX_i=
 Q\bigl(\partial_{p_l}[X_i(U^\theta,p)]\bigr)
 +z\,\operatorname{Cov}_{Q}\!\left(X_i(U^\theta,p),
                     \partial_{p_l}P(U^\theta)\right).
\]
This formula differentiates the finite normalized integral, not the ambient position law. The horizontal directions of the true Gaussian are obtained by restricting afterwards; this extension does not replace the conditional covariance. The angle rotation on link \(l\) depends on its unit axis and has derivative bounded by \(C/I_l\) uniformly in the angle. Thus \(\partial_{p_l}P(U^\theta)\) has a bounded number of face footprints near \(l\) and oscillation \(C/I_l\).

In the actual conditional angle law the deterministic Dobrushin influence majorant is \(O(z)\) on adjacent face edges, with row and column sums below \(1/2\) by the [dense angle estimate](2026-12-15-wilson-hot-dense-angular-covariance.md). The [Föllmer covariance inequality](https://www2.mathematik.hu-berlin.de/~foellmer/publications.html) supplies a matrix bound with these same row/column sums for the resolvent up to a fixed constant. In particular for marks with a uniform angle envelope \(M\), summing the covariance terms over the full set of local marks gives pointwise \(C z M/I_l\) at a fixed target derivative link. To see the independence of \(N\), a fixed edge belongs to only a bounded number of mark supports and force supports, and the resolvent column sum is at most two. This is not a bound on covariances of different \(QX_i\) under the exterior law.

For the direct differentiated term, use only support incidence and the estimates
\[
\begin{array}{c|c|c}
X_i & M & |\partial_{p_l}[X_i(U^\theta,p)]| \text{ on its support}\\
\hline
Y_{q,T}& CT & C(T^2+T/I_l)\\
A_{q,T}& C  & C(T+1/I_l)\\
V_{r}Y_{q,T}& CT^2 & C(T^3+T^2/I_l).
\end{array}
\]
Here \(V_r=\{F_r,\cdot\}\), with only the finitely many \(r\) meeting \(q\); complex matrix exponentials are not used. Along the real free flow each link is a unitary product of its group variable and a Lie exponential linear in \(tp\). The first and second momentum derivatives cost \(C|t|\) and \(Ct^2\) by the Duhamel formula and unitarity; compact group derivatives of the trace and of the magnetic force are bounded, including the mixed group–momentum derivatives with the corresponding time power. The precomposition angle map adds \(1/I_l\). The normalization of \(A\) versus \(Y\) gives precisely the displayed powers. These estimates use the unsplit finite-time marks and need no new resonance hypothesis.

For the first two marks and each of their derivatives the direct term has an additional factor \(Cz\). In fact a half turn of any edge angle in the face changes the sign of the mark and of its ambient momentum derivative (the half-turn identity holds at every nonzero momentum). Conditional on complementary angles, the face tilt has only a fixed number of bounded factors; its density differs by \(Cz\) from product Haar on the face, under which that derivative has integral zero. This argument does not apply to the paired mark \(V_rY_{q,T}\).

For the sums use conditional Gaussian Poincaré with covariance operator at most \(1/2\), then integrate the actual compact positions. The genuine volume-uniform \(\sup_l E[I_l^{-2}]<\infty\) from the [three return loops](2026-12-15-wilson-hot-three-cycle-angular-gradient.md) pays the squared angular-axis terms. Thus
\[
 \|QY_T\|_2/\sqrt N\le CzT^2,\qquad
 \|(1-D)QA_T\|_2/\sqrt N\le CzT,\qquad
 \|(1-D)QVY_T\|_2/\sqrt N\le CT^3.
\]
The first uses oddness and no conditional mean subtraction. For rigor one can start at fixed \(N\) with smooth even cutoffs on every \(I_l\), and let the cutoff vanish. The angle lifts are smooth on this support; the additional derivative of a cutoff times any such bounded total mark has integrated squared norm tending to zero because \(E I_l^{-s}<\infty\) for a fixed \(2<s<3\). The uniform final estimate is for the uncut derivative contributions above, not for a cutoff that changes with \(N\). No Gaussian condition on the position law is involved.

## 3. Keep the residual inside the genuine clock

On a strict band with upper edge \(\ell\), write the exact rest identity \(S_{\rm rest}=H+2zP-\mathrm{const}\) and use \(E_IH=E_I1=0\). Read \(E_IL_z\) as the bounded frequency multiplier on the band; neither \(Q\) nor \(D\) is pulled through the true evolution or taken to preserve the domain. Substituting the angular and momentum contributions outside \(M_{z,T}\) proves
\[
 \|E_I(P-M_{z,T})/\sqrt N\|_2
 \le C\left(T^{-1/2}+\ell\sqrt T+zT^{3/2}
                +\ell zT^2+zT+zT^3\right).
\]
For \(\ell\le c\sqrt z\) and \(T=z^{-2/7}\) the right side is \(O_c(z^{1/7})\), all six powers checked independently. Multiplying by \(2z\) proves the claim. In particular the bound involves no \(\eta^{-1}\) on this class of weak-magnetic bands. It has a floor even at arbitrarily small positive \(u\) at fixed \(z\). The configuration-only response is even, and its covariance under the actual determinant-weighted compact configuration marginal can carry a collective neutral component. A true uniform connected upper bound for \(M_{z,T}\), or an exact physical cancellation within it, is a precise next task; it is not supplied by the conditional angular Dobrushin matrix. The [latest retained pressure derivative](2026-12-15-wilson-hot-retained-pressure-uniform.md) concerns \(QP\) and cannot be substituted for this mark.

Free Maxwell, logarithmically improved gapless spectra, hidden shared position states and thermal near-degeneracy in gapped systems are consistent with the reduction. The source has not been redefined or reduced in the final statement; the displayed cost is that of comparing its genuine strict-band projection to a specific surviving mark. This is not a bound for that surviving mark, the fixed-coupling normalized inverse-5/2 moment, or the mass gap.

[Verification fixture](verify-wilson-hot-rest-configuration-remainder-2026-12-15.mjs): reversible primitive checked by quadrature against its exact Fourier identity, independent derivative envelope tests, and exact exponents for all six terms. This tests algebra and scope, not continuum or external review.
