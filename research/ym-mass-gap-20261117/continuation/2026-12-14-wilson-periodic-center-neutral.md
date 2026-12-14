# Periodic Wilson center packets retain a genuine neutral magnetic covariance

December 14, 2026 UTC · Track A C/D1 · exact base 456226a91faa6b8009dc89cd8522d69a5543ddb0. This is the ordered, compact SU(2) Wilson Hamiltonian regulator on fully filled even cubic spatial tori L≥6. No isotropic continuum, normalized stress, or gap claim.

**Results.** The periodic Gauss integral actually selects two center neighborhoods at small electric period, even with nonzero magnetic action on the original period. The common center bit cannot explain correlations of center-even sources. However, its *radial* fluctuations do transmit magnetic information. In an exact fixed-torus limiting law with z=B g held nonzero, the conditional magnetic plaquette mean contains the product of four genuinely interacting radial link factors. For well separated plaquettes the conditional mixed covariance vanishes to quadratic order in z, and the entire leading connected coefficient comes from the correlated radial conditional means; it is **strictly positive** on each qualified fixed torus. Separately, common-center localization survives growing tori when β L³→0 at bounded z. The proof does not upper-bound the radial covariance at increasing physical separations.

## 1. Complete original-period Gauss integral

Use H=Δ K_0+g W, K_0 the sum of the link Laplacians of round SU(2) (highest-weight eigenvalue n(n+2)), and W=Σ_p(1−χ_1(U_p)/2). Set β=BΔ and z=B g, so the actual original-period trace is \(\operatorname{Tr}(\Pi_{\rm Gauss}e^{-\beta K_0-z W})\). B can remain fixed: no shorter comparison circle or projection onto a low-energy band is used. We analyze the exact ordered Hamiltonian, not the unproved simultaneous Wilson time/space limit.

Write a_x∈SU(2) for the auxiliary vertex gauge variable and \(U^a_e=a_x U_e a_y^{-1}\) for an oriented x-to-y link. The positive joint measure of a and the initial spatial links U before normalization is
\[
 da\,dU\,\prod_e p_\beta(U_e,U^a_e)\,
 \mathbb E^{\beta}_{U,U^a}
      \exp\!\left[-z\int_0^1 W(U(\beta t))\,dt\right].               \tag{1}
\]
Here \(p_\beta\) is the uncut heat kernel and the bridge is the independent-link heat bridge before the displayed weighting. This follows by inserting the Gauss average in the integral kernel trace and applying Feynman–Kac to the bounded real multiplication W. Bounded gauge-invariant multiplication sources at that slice, including all the plaquettes below, have their actual expectation under (1). No sign is discarded in a marked transfer expansion. The bridge factor is bounded between \(e^{-2|z|P}\) and \(e^{2|z|P}\), P the number of spatial faces. Simultaneous \(a_x\mapsto-a_x\) leaves every \(U^a_e\) unchanged and preserves all weights including these sources.

For each a_x write \(a_x=\epsilon_x\exp(\sqrt\beta\,v_x)\) with \(\epsilon_x\in\{+1,-1\}\) the nearest center and \(\sqrt\beta |v_x|\le\pi/2\), up to the null equator. On fixed bounded v-sets and uniform U, equal center signs give
\[
 \beta^{3/2}p_\beta(U_e,U^a_e)
 \longrightarrow c\exp[-|v_x-\operatorname{Ad}_{U_e}v_y|^2/4].
\]
The bi-invariant logarithm has error O(β); the scaled heat kernel limit follows directly by differentiating the SU(2) sine-series Poisson sum, or from the round heat parametrix. More explicitly the class kernel is \(e^\beta\sqrt\pi/(4\beta^{3/2}\sin\theta)\) times \(\sum_j(\theta-2\pi j)e^{-(\theta-2\pi j)^2/(4\beta)}\); at zero the derivative interpretation cancels the endpoint denominator. Nonmatching center signs give a factor tending exponentially to zero on bounded v-sets (near π use the cancellation/derivative at that endpoint). On the same-sign bounded v-sets the kernel denominators in each bridge are at least \(c_R\beta^{-3/2}\). For \(t\le1/2\) the remaining kernel segment is at most \(C\beta^{-3/2}\), so the bridge expectation of squared displacement from the initial link is at most \(C_R\beta\) by comparison with free heat; for \(t\ge1/2\) reverse time and use the O(√β) endpoint distance. The finite sum of Lipschitz plaquette functions then gives convergence of the time average of W to W(U) in mean, and convergence of the bounded bridge factor in (1) to \(e^{-zW(U)}\).

## 2. Tail control and true limit without pinning the exterior

Let θ_x∈[0,π] be the conjugacy angle and \(r_x=\min(\theta_x,\pi-\theta_x)/\sqrt\beta=|v_x|\). When z=0, independent links integrate exactly to the class factor \(F_\beta(\theta_x,\theta_y)\) in the earlier [growing-block result](2026-12-14-wilson-electric-block-harmonic.md). A sharpened global envelope is
\[
 F_\beta(\theta,\phi)\le
 \frac{C\beta^{-3/2}}{(1+r)(1+s)}
 \exp[-c(\theta-\phi)^2/\beta].
                                                                    \tag{2}
\]
To get the r gains, divide by \(\sin\theta\) when the distance to the closer endpoint is ≥√β; then it is comparable to \(\sqrt\beta(1+r)\). Otherwise replace the vanishing image numerator by the integral of its angle derivative as before and charge \(\beta^{-1/2}\) for that variable after loosening the Gaussian. Use a mixed derivative when both angles are close to endpoints. The shifts are at most √β each, and all far images sum uniformly after the Gaussian loosening. The small r cases have \(1+r\le2\); no new singularity has been ignored.

Remove the common power \(\beta^{3(N-E)/2}\) from (1), with N vertices and E=3N links. By (2), with fixed signs, the scaled angle marginal is bounded by
\[
 \exp[C(1+|z|)N]\prod_x \frac{r_x^2}{(1+r_x)^6}\,
                 \exp[-c\beta^{-1}\textstyle\sum_{\langle xy\rangle}
                                       (\theta_x-\theta_y)^2]\prod_x dr_x.
                                                                    \tag{3}
\]
The product is integrable; Haar contributes \(r_x^2\) and every vertex has six incident legs. It bounds tails of the full joint law after U and angular directions are integrated, even for the interacting bridge by its global multiplier. Conversely all signs plus and \(1\le r_x\le2\) give a scaled mass at least \(\exp[-C(1+|z|)N]\), because the lower radial kernel is uniformly positive on that compact square. For fixed N, uniform convergence on bounded v-sets and (3) outside them justify convergence in total variation to a fair common center bit times the probability
\[
 d\mathcal P_z(v,U)=\mathcal Z_z^{-1}
 e^{-zW(U)}\prod_{\langle xy\rangle}
   \exp[-|v_x-\operatorname{Ad}_{U_e}v_y|^2/4]\prod_x dv_x\prod_e dU_e .
                                                                    \tag{4}
\]
The sign patterns other than all plus or all minus have at least one mixed bond and their bounded-v densities vanish; the integrable tails justify restoring the full unpinned domain. There is no external boundary draw and the angular directions remain in the joint measure.

For clarity, a restricted growing-volume claim also follows directly from (3). For \(0<\delta<\pi/4\), let \(\Omega_\delta\) mean all angles lie within δ of **one** common center. The ordinary 3D periodic discrete Laplacian has uniform effective resistance diameter: its Fourier sum is at most \(4N^{-1}\sum_{k\ne0}[2\sum_i(1-\cos(2\pi k_i/L))]^{-1}\le C\), by shells in three dimensions. Thus a contrast \(|\theta_x-\theta_y|\ge\delta/2\) forces a uniform energy cost ≥cδ². If a bad configuration has \(r_x\ge\delta/\sqrt\beta\), either all r_y≥δ/(2√β), or there is that contrast by the Lipschitz folded distance. If every angle is δ-close to some center but signs disagree, again there is a contrast. Divide (3) by the mass lower bound; in the all-large-r case integrate the tail \(r^{-4}\) per coordinate. Absorbing the sign count,
\[
 \mathbb P(\Omega_\delta^c)\le
 e^{C(1+|z|)N-c\delta^2/\beta}
  +\big[C e^{C|z|}(\sqrt\beta/\delta)^3\big]^N .                    \tag{5}
\]
At bounded z with \(\beta N\to0\) this tends to zero. Formula (5) is not a growing-volume total-variation estimate for the radial law (4) or a thermodynamic ordering theorem at fixed β. The common sign alone contributes **exactly zero** to the covariance of conditional means of any two center-even marks, by the global central symmetry (even at finite β if the bit is chosen as the sign at a specified vertex). This does not discard r.

## 3. Actual magnetic response of the surviving neutral radii

At z=0 and fixed v, (4) gives independent U_e with density depending on the relative axes via \(e^{\kappa_e \widehat v_x\cdot\operatorname{Ad}_{U_e}\widehat v_y}\), \(\kappa_e=r_xr_y/2\). Haar rotation sends the second axis to a uniform sphere. Each mean adjoint matrix is \(L(\kappa_e)|\widehat v_x\rangle\langle\widehat v_y|\), where \(L(k)=\coth k-1/k\), \(L(0)=0\), by separate axial invariances and the expectation of a uniform Haar cosine tilted by \(e^{kc}\). Reversing the link takes the transpose. \(L(k)>0\), \(L'(k)>0\) for k>0 (its derivative is the variance of the cosine). Therefore for \(\chi_p=\chi_1(U_p)\),
\[
 E_0[\chi_p\mid v]=0,\qquad
 E_0[\chi_p^2\mid v]=1+R_p(r),\qquad
 R_p(r)=\prod_{e\in p}L(\kappa_e).                                  \tag{6}
\]
The first follows by flipping one SU(2) link center at fixed v. For the second use \(\chi_1^2=1+\chi_2\) and multiply the four independent rank-one adjoint expectations round the oriented loop. All axes at intermediate endpoints cancel. For distinct plaquettes the first-order mixed moment is zero, since some link occurs in just one fundamental loop and its center flip preserves the conditional unperturbed law.

In finite volume set \(m_p(v,z)=E_z(\chi_p\mid v)\) in (4). With P finite all Taylor remainders used here are uniform in v since \(|\chi_p|\le2\). The link pattern \(s_{x,i}=(-1)^{\sum_{j<i}x_j}\) on the even torus flips every plaquette simultaneously and preserves the conditional free U law. Thus \(m_p\) is odd in z and the conditional partition with its constant \(e^{-zP}\) removed is even. By (6),
\[
 m_p(v,z)=\frac z2(1+R_p(r))+O_N(z^3).
\]
So the radial marginal in (4) differs in total variation from its free law by \(O_N(z^2)\), not by color filtering but by an exact symmetry of the actual normalized conditional partition.

Let p,q be vertex-disjoint plaquettes of distance ≥4 in the graph joining faces that share a spatial link. In the conditional mixed covariance \(E_z(\chi_p\chi_q\mid v)-m_pm_q\), the coefficient of \(z^j\) is a connected cumulant of the two sources and j magnetic face factors at z=0. If the overlapping-link dependency graph of these factors is disconnected, the cumulant vanishes: the log of their moment-generating function splits over independent link sets. No such graph connects p and q with j≤2. The covariance is even under the same simultaneous flip, so its conditional contribution is \(O_N(z^4)\). As a result, in the full interacting limiting law,
\[
 \operatorname{Cov}_{\mathcal P_z}(\chi_p,\chi_q)=
 \frac{z^2}{4}\operatorname{Cov}_{\mathcal P_0}(R_p,R_q)+O_N(z^4).    \tag{7}
\]
The quadratic coefficient is entirely the covariance of the retained conditional means. It is unaffected by conditioning on or averaging the fair sign. The proof does not assume those means are constants or drop charged states from the original Gibbs trace.

## 4. The remaining radial coefficient is strictly positive

Integrating (4) at z=0 over U leaves the same radial joint probability as the \(\sqrt\beta\) kernel found previously *with pinned boundaries*, now on the actual periodic domain. Each edge contributes \(J(r,s)\) up to a positive constant and each vertex contributes \(r^2\). On the positive orthant \(\partial_r\partial_s\log J=\tfrac12(\coth t-t\,\mathrm{csch}^2 t)>0\), \(t=rs/2\). Hence the density satisfies the FKG lattice condition and is positively associated, by applying [Fortuin–Kasteleyn–Ginibre](https://math.bme.hu/~balint/oktatas/perkolacio/percolation_papers/fortuin_kasteleyn_ginibre.pdf) on compact grids and taking the bounded-test limits using (3) or its exact radial version. Each \(R_p\) is strictly increasing in each vertex on its plaquette whenever the other radii are positive.

To see strictness for separated p and q, choose a shortest vertex path from their vertex sets. Only the endpoints lie in either set, and no path chord exists. Fix every other radius. Along the path the law is a chain of strictly TP2 edge kernels J (positive cross minors for strictly ordered coordinates) and positive one-site weights from the fixed exterior. Each conditional forward transition with its positive downstream integral has strictly increasing likelihood ratio under an increase of the starting radius: the other factors in the next-radius likelihood cancel. By strict scalar Chebyshev covariance it sends a strictly increasing test at the second endpoint to a strictly increasing test at the first, successively. With the other radii fixed \(R_p,R_q\) are strictly increasing functions of their respective endpoints; the chain covariance is strictly positive. The residual covariance of the two conditional means given the off-path radii is nonnegative: both means increase with each off-path coordinate by the same lattice condition and conditional FKG (including the direct dependence of R_p,R_q on off-path radii), and the off-path marginal inherits association. Total covariance therefore gives \(\operatorname{Cov}_{\mathcal P_0}(R_p,R_q)>0\). The statement is for each finite torus, not a uniform lower at diverging separation or a claim of physical nonclustering.

## 5. Scientific scope and cross-checks

- The [SU(2) effective Polyakov-loop literature](https://arxiv.org/abs/hep-lat/0502013) already studies center-symmetric reduced actions and their phase behavior. The result here uses the exact fixed-regulator Gauss/heat bridge and a specific controlled scaling limit with unretuned native magnetic plaquettes, not a fitted nearest-neighbor action or a literature-priority claim.
- The sign is a hidden symmetry variable for center-even probes. Even after its removal, (7) falsifies the idea that local fluctuation or conditional corridor bounds alone pay the *ambient* magnetic covariance. At this order the interaction weights are actual rank-one adjoint expectations; signs of other magnetic diagrams and higher orders have not been assumed positive.
- This is a bounded equal-time spatial magnetic source with a fixed torus error constant, not the calibrated physical scalar trace. It proves no rate on \(\operatorname{Cov}(R_p,R_q)\) as separation grows, no signed stress upper, no physical spectral threshold and no inverse-5/2 moment. A hidden uncoupled factor can preserve (7) while changing the spectrum. Maxwell's massless comparator need not have the same compact center integrals; a finite positive spatial covariance alone cannot distinguish it or logarithmically soft spectra from gapped ones. Large coherent radial tails and rare-field source amplification still matter for the unpaid physical limit.
- [Fixture](verify-wilson-periodic-center-neutral-2026-12-14.mjs): direct Haar Euler angular quadrature for 45 matrix entries, 16 frame-dependent adjoint loop products, exact center parity on 5,184 actual periodic plaquettes, face graph separation, 225 strict radial TP2 minors and eight separated finite-grid chain checks. These supplement the independent heat-kernel/bridge proof and link-parity/cumulant/FKG reconstruction; they are not numerical evidence of a continuum gap.

**Next decisive test:** upper-bound the coupled \(R_p\)-to-\(R_q\) radial covariance, with a volume/normalization budget, or show why the actual calibrated stress avoids this coupling. Further worst-case one-site tuning and the common sign alone cannot pay it.
