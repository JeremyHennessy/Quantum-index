# Resumming the actual electric Gauss background: a wider rest window and a one-site infrared obstruction

December 14, 2026 UTC · Track A D1/C · exact base a23e47ee9a6d9cf34347e3cb4944e5f75a8a876c. Actual homogeneous compact SU(2) ordered Wilson Hamiltonian on fully filled even cubic tori \(L\ge6\), fixed electric spacing. This is not a continuum theorem.

**Results.** The previous dilute-link polymer condition can be weakened substantially. Sum every free electric link before expanding the weak magnetic interaction, and use the actual resulting vertex-gauge measure as the background. For \(u(\beta)\le1/8\), where explicitly \(\beta=B\Delta\ge6/5\) suffices, and sufficiently small \(\beta|\lambda|\), the full compact Wilson Gibbs connected variance and the earlier \(O_r(\Delta^2\lambda^4)\) all-thermal-state rest window still hold. The calculation controls **both** direct marked terms and covariance through the resummed background. Conversely, at \(\lambda=0\) the same background has a one-neighbor influence tending to one as \(\beta\downarrow0\). Thus this one-site comparison cannot reach the small-\(\beta\) regime merely by tuning the magnetic expansion. That obstruction is to the method, not to physical clustering.

## 1. Exact normalization by the complete electric link trace

Use \(K_0=\sum_\ell(-\Delta_\ell)\), \(\mathcal H=K_0+\lambda W\), \(W=\sum_p(1-\chi_1(U_p)/2)\), \(H=\Delta\mathcal H\), \(\lambda=g/\Delta\). The original period is \(B\) and \(\beta=B\Delta\). At fixed vertex gauges \(a=(a_x)\), Peter–Weyl gives the exact link factor
\[
 F_\beta(a_x,a_y)
 =\operatorname{Tr}(G_\ell(a_x,a_y)e^{-\beta K_{0,\ell}})
 =\sum_{j\ge0}e^{-\beta j(j+2)}\chi_j(a_x)\chi_j(a_y).
\]
The dual character on one oriented endpoint equals the character for SU(2). Put \(u=\sum_{j\ge1}(j+1)^2 e^{-\beta j(j+2)}\). Then \(1-u\le F_\beta\le1+u\). These factors are the **actual** background before Gauss integration, not factorized gauge probabilities.

In the source generating trace with two marked insertions, divide at fixed \(a\) by the full product of the link factors. Every unhit link now contributes one. For a hit link it is divided by its exact \(F_\beta(a_x,a_y)\); each ordinary heat segment is still there. Duhamel, time ordering and disjoint-support factorization work as in the [prior vertex expansion](2026-12-14-wilson-gauss-heat-rest-window.md), but there are **no thermal flag atoms** in the new expansion. The trace Hölder bound on the entire hit support gives the absolute cost
\[
 \left(\frac{1+u}{1-u}\right)^{|J|}\prod \|{\rm operators\ in\ the\ word}\|
\]
because all heat segments together have original length \(\beta\). Thus an active face costs \(b_*=\big((1+u)/(1-u)\big)^4(e^{2|z|}-1)\), \(z=\beta\lambda\), including all multiplicities; a mark \(e^{hA}\) costs the analogous support factor times \(e^{|h|\|A\|}-1\). The normalized fixed-gauge trace is exactly the hard-core polymer partition \(\Xi(a;h,k)\) on the vertex footprints of faces and marks, including both time legs. Dividing by the free factors has not removed any physical states.

## 2. The magnetic effective gauge interaction is uniformly weak

Choose a fixed \(z_0>0\) so small that the ordinary face-atom expansion satisfies the pinned KP test with an exponential atom-count weight, for example \(e^{4N}\), at \(|z|\le z_0\) and \(u\le1/8\). This is possible by the bounded-degree rooted-walk count and \(b_*=O(z_0)\) uniformly. Mark radii can be chosen after fixing the finite supports: on removing the marks all remaining ordinary components touch one of the marks. The product over their allowed connected sets is bounded by the exponential of the ordinary pinned sums. Choosing the normalized mark radii small then preserves KP. This does not require smaller \(u\) for larger fixed source support.

At zero marks write \(f(a)=\log\Xi(a;0,0)=\sum_D\Psi_D(a_D)\), grouping linked clusters by their vertex union \(D\). Each unmarked coefficient is real: the gauge pullbacks, Wilson multiplications and electric heat factors preserve real functions, so their trace word and real-\(z\) integrals are real. Equivalently the convergent cluster expression exponentiates to the original normalized fixed-gauge trace and starts at one. Thus the **exact** interacting gauge-angle probability is
\[
 \nu_\lambda(da)\ \propto\ \prod_\ell F_\beta(a_x,a_y)\,
                                  e^{\sum_D\Psi_D(a_D)}\prod_x da_x .
\]
No positivity of individual connected diagrams is required. For some fixed small \(m>0\), the pinned absolute cluster bound gives
\[
 \sup_x\sum_{D\ni x}|D|e^{m\,\mathrm{diam}D}
                  \|\Psi_D\|_\infty \le C |z| .                 \tag{1}
\]
Specifically, the union of a connected cluster of \(N\) face atoms has at most \(4N\) vertices and diameter at most \(2N\), so polynomial size and a small exponential diameter weight are absorbed by the surplus in the pinned test. Every unmarked cluster has at least one magnetic face; the ratio of its activity bound at \(z\) to that at \(z_0\) is at most \(|z|/z_0\) using \(e^{2|z|}-1\le(|z|/z_0)(e^{2z_0}-1)\). The bound applies with a uniform sup over all fixed gauge values by the previous hit-support estimate. This is a bound on actual nonlocal vertex interactions, not an assumption of independent electric gauges.

## 3. A stable vertex comparison pays the ambient covariance

Let \(c_{xy}\) be the largest total variation change in the one-site conditional at \(x\) when only \(a_y\) changes. If an unnormalized log density change has oscillation at most \(L\), the normalized total variation is at most \(\tanh(L/4)\): bound the likelihood ratio between endpoints with ratio \(e^L\) and maximize \(\frac12\mathbb E|r-1|\) at mean one. A change in one free bond has log-ratio oscillation at most \(2\log((1+u)/(1-u))\), so its contribution is at most \(u\). In (1) a potential containing both \(x,y\) changes by oscillation at most \(4\|\Psi_D\|_\infty\). Since tanh is 1-Lipschitz,
\[
 c_{xy}\le u\,\mathbf1_{x\sim y}
                  +\sum_{D\ni x,y}\|\Psi_D\|_\infty,\qquad
 \sup_x\sum_y e^{m d(x,y)}c_{xy} \le 6u e^m+C|z| <1              \tag{2}
\]
after choosing \(m>0\) and \(|z|\) small uniformly for \(u\le1/8\). All conditional kernels are the actual positive finite-volume ones. By [Dobrushin comparison, Rebeschini–van Handel](https://arxiv.org/abs/1308.4117), this gives a covariance bound by the resolvent \(D=(I-c)^{-1}\) of the influence matrix. One direct use of comparison is to perturb the measure by \(e^{\epsilon G}\): each local conditional changes by at most \(|\epsilon|\delta_yG/4\), where \(\delta_y\) is the oscillation under one-site change. Dividing the comparison by \(\epsilon\) yields the real covariance bound by \(\sum_{xy}\delta_xF D_{xy}\delta_yG/4\); complex marks follow by real and imaginary parts. The weighted row sum of \(D\) is finite uniformly by the triangle inequality in (2).

Crucially this is not by itself the physical connected mark. For \(f(a;h,k)=\log\Xi(a;h,k)\) the exact physical mixed log derivative is
\[
 \mathbb E_{\nu_\lambda} f_{hk}(a;0,0)
     +\operatorname{Cov}_{\nu_\lambda}(f_h(a;0,0),f_k(a;0,0)).
                                                               \tag{3}
\]
The first term uses linked clusters containing both marks and decays exponentially in the distance of their supports. The two single-mark derivatives have weighted site oscillations \(\sum_x e^{m d(x,X)}\delta_x f_h\le C_X\|A\|\) (and similarly for \(k,Y\)): only clusters containing the appropriate mark contribute, and their distances and sizes are bounded by their ordinary atom counts plus the fixed support size. The exponential surplus in the pinned bound and Cauchy at fixed normalized mark radius give the inequality. Applying (2) to these two quasi-local functions and using \(d(X,Y)\le d(x,X)+d(x,y)+d(y,Y)\) finishes the second term. Hence the original exact Gauss Gibbs trace has spatially exponential connected correlations of all bounded local gauge-invariant insertions, uniformly over time placement on the original imaginary circle, without a cut on electric energies.

The source consequence follows from the same exact local order-\(r\) kinetic charge as in the [previous all-state rest-window result](2026-12-14-wilson-gauss-heat-rest-window.md). Estimate each bounded local correction's centered variance by (3), rather than assuming the link thermal flags are a sparse gas. For every fixed \(r\ge2\) and \(\lambda^{r-1}\le \omega/\Delta\le\lambda\), the original signed rest weight is at most \(C_r\Delta^2\lambda^4\), volume uniform, both original Boltzmann legs and the full partition retained. This widens the regime of validity, not the frequency exponent at fixed coupling.

The range \(u\le1/8\) explicitly includes \(\beta\ge6/5\). At \(\beta=6/5\), \(4e^{-3\beta}<1/9\), and the \(j\ge2\) terms start below \(9/11250\), with successive ratios at most \((16/9)e^{-7\beta}<1/1000\). The remainder is less than \(1/1000\). All inequalities follow by finite rational lower sums for the exponentials, independently checked. For comparison the previous sufficient condition required \(e^3u\le1/[16(18+72^2)]\); we have not assumed that smallness here.

## 4. The same one-site method actually fails at small electric period

At \(\lambda=0\), label conjugacy angles \(\theta,\phi\in[0,\pi]\). From \(\chi_j(\theta)=\sin((j+1)\theta)/\sin\theta\) and Poisson summation,
\[
 F_\beta(\theta,\phi)=\frac{e^\beta\sqrt{\pi/\beta}}{4\sin\theta\sin\phi}
 \sum_{m\in\mathbb Z}\!\left[
 e^{-(\theta-\phi-2\pi m)^2/(4\beta)}
 -
 e^{-(\theta+\phi-2\pi m)^2/(4\beta)}
 \right].
\]
The positive interior kernel is the radial Dirichlet heat kernel with the indicated factors. For \(\phi\) bounded away from the endpoints, the main image on compact interior \(\theta\) gives the precise exponential \(e^{-(\theta-\phi)^2/(4\beta)}\) times its nonzero smooth prefactor and \(\beta^{-1/2}\). A global upper loses only a power of \(\beta\): near \(\theta=0\), pair each image at \(t=\phi+2\pi m\) with its reflection, and use \(1-e^{-|t|\theta/\beta}\le |t|\theta/\beta\) to cancel the small \(\sin\theta\). Other images then retain a strictly greater Gaussian cost. Near \(\pi\) use joint reflection of both angles. Thus a site conditional, with all six neighbor angles \(\phi_i\) in a fixed interior interval, concentrates at their ordinary arithmetic mean, by comparing the unique minimum of \(\sum_i(\theta-\phi_i)^2\) to the Gaussian lower and upper bounds. Haar's \(\sin^2\theta\) is nonzero near that minimum.

For instance take all \(\phi_i=\pi/3\), then change **one** to \(2\pi/3\). The conditional means tend to two different points, \(\pi/3\) and \(7\pi/18\). The two conditionals assign asymptotically all mass to disjoint small neighborhoods, so their total variation tends to one. The exact one-site influence norm cannot stay contractive as \(\beta\to0\), even if every magnetic coupling is set to zero. This is a rigorous counterexample to extending (2) by merely weakening magnetic activities. It is not a proof of loss of physical connected decay: the resummed class variable is not a bounded local real-time gauge-invariant observable of the physical Hamiltonian, and extreme boundary conditionals need not dominate its Gibbs law.

## 5. Checks and physical limits

The [fixture](verify-wilson-electric-background-dobrushin-2026-12-14.mjs) checks the rational period bound, 60 exact normalized all-link versus hit-component traces in a noncommuting fixed-gauge \(\mathbb Z_2\) comparison, and 64 character-versus-image controls plus the numerical conditional concentration trend. The latter two are not substitutes for analytic small-period concentration. The actual proof uses the compact SU(2) heat character, trace Hölder, [the pinned cluster bound](https://arxiv.org/pdf/math-ph/0304003#page=2), and single-site Dobrushin comparison. These are established tools; the scope change is the resummed finite-period ordered Wilson trace and its exact normalized rest mark, not a scientific priority claim.

No positive frequency rate at fixed coupling, isotropic physical refinement, stress calibration, inverse-5/2 moment, null exclusion or dense-family gap is established. Static covariance alone cannot exclude soft thermal transitions; Maxwell, log-soft spectra and hidden states remain valid controls. **Next decisive test:** replace worst-case one-site comparison by a typical-block or source-weighted bound for the actual radial gauge background, with the two terms in (3) retained. A different physical mechanism is required if that bound cannot be qualified. Do not make another small numerical adjustment to the same worst-case criterion.
