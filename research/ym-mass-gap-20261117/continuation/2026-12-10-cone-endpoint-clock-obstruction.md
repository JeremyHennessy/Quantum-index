# Actual cone-endpoint resolution and a sharp hidden-forward-weight control

December 10 UTC · Track A D1/C · base fc42ebada91f3cacaeb25be5e99cc80f3edba0c3.

**Result.** A certified one-sided timelike spectrum reduces the polynomial degree needed to see a near-null mixed stress shell to \(O(\delta^{-1/2}\log(1/\epsilon))\); its finite-period use requires paying a precise weighted spacelike forward error. The power \(1/2\) is genuinely necessary for reconstruction from the ordinary separated-time moments, not just for linear readouts: two positive spectrum witnesses, with bounded scalar Ward budgets, differ by order \(\delta\) in that shell while their first \(\asymp\delta^{-1/2}\) moments agree exactly and **all** others differ by at most \(O(\delta e^{-c/\sqrt\delta})\). They can also be realized as the difference of local, charge-generating free-scalar stresses in the actual same-period Gibbs law at one fixed physical momentum. This falsifies a precision-only inference, not a Wilson bound or a physical mass-gap claim.

## 1. When exact timelike support would really buy a faster test

Use the [pinned normalized mixed annulus](2026-12-10-native-mixed-annular-wrap.md), preserving its original time clock, actual source and order of limits. Fix nonzero physical \(q=|\mathbf q|\) in a compact annulus, \(r=e^{-\omega}\) and \(b(q)=e^{-q}<1\). Exact forward timelike support would give \(0\le r\le b(q)\). The target tube \(s=\omega^2-q^2\in[\delta/2,\delta]\) and any fixed proportional nested, positive margins lie at \(b(q)-r\asymp\delta\) uniformly on the annulus. In this interval write \(r=b(q)(1+\cos\theta)/2\). The endpoints of the tube lie at \(\theta\asymp\sqrt\delta\), and margins of order \(\delta\) in \(r\) correspond to margins of order \(\sqrt\delta\) in \(\theta\), by the sine bound or differentiation. Distances to the negative reflected endpoints on the circle are also bounded below by the same order where needed. Apply the previous Fejer-and-majority construction on this *rescaled* interval to get \(F_{q,K}\) with values in \([0,1]\), error at most \(\epsilon\) on the inner shell and exterior away from the chosen margins, and degree \(K=O(\delta^{-1/2}\log(1/\epsilon))\). This statement is about fixed tube accuracy; it does not suppress the weight inside either margin.

Multiply by the same cutoff \(B_K\) as in the previous report, with cutoff \(b_*=\max_q b(q)<1\), giving \(Q_{q,K}(1)=0\) and retaining \(1-O(\epsilon)\) on the inner shell. The two-time formula remains exact and all equal-energy weights are canceled. For the wrap estimate, rescale the Chebyshev expansion to \([0,b(q)]\); \(|r^K F_{q,K}(1/r)|\le3(4/b_{\min})^K\), where \(b_{\min}=\min_q b(q)>0\). With \(d=(1-b_*)/2\) and \(M\ge2K+2+\lceil d((16/b_{\min})^{1/d}-1)K\rceil\) the same reciprocal proof gives the original-period error \(3\,2^{-K}H\). The bound on the reverse image is uniform for **all** \(0\le r\le1\); the rescaled choice does not remove the unwanted *forward* spacelike spectrum.

Specifically, a degree-\(K\) polynomial bounded by one on \([0,b]\) is bounded outside it at \(b+u\) by \(T_K(1+2u/b)\le\exp(2K\sqrt{u/b})\). The pointwise Chebyshev extremality used here follows by subtracting a multiple agreeing outside the interval: if the absolute bound failed, alternating signs at the \(K+1\) extrema and the extra exterior root would exceed degree \(K\). Thus a sufficient upper charge for the **actual original-period mixed forward** leakage is
\[
 \int_{\{r>b(|p|)\}}\exp\!\left(2K\sqrt{\frac{r-b(|p|)}{b(|p|)}}\right)
       d|\mu_{XY}|(r,p).
\]
Use the original source's total variation on the fixed momentum annulus and no spacelike approximation of the law. The factor stays bounded on a collar \(r-b=O(\delta/\log^2(1/\epsilon))\) but can grow outside. No such normalized Wilson bound is assumed or obtained. In a true continuum cone the charge vanishes; at finite period or finite regulator, small unweighted leakage or an eventual closed-cone limit does not by itself justify the moving filter. One may always fall back to the previous \(\delta^{-1}\) whole-interval test. Neither clock measures a small tube mass just by construction.

## 2. An exact positive pair of cone-supported spectra no early clock can separate

Here a single fixed physical momentum suffices for the lower control. Fix \(q>0\), \(b=e^{-q}\), and \(0<L<b/2\). For integer \(N\ge4\) take Chebyshev–Lobatto points \(x_j=\cos(j\pi/N)\) for \(0\le j\le N\), first gap \(g_1=1-x_1\), and an additional \(x_*=1-g_1/16\). Put \(t=Lg_1/32\), and use the affine coordinates
\[
 r(x)=b-t+\tfrac L2(x-1),\qquad r_*=r(x_*)=b-2t.
\]
Then \(r(x_0)=b-t\), \(r(x_1)=b-17t\); all other nodes are even further inside. Take \(s_*=(-\log r_*)^2-q^2\), \(\delta=4s_*/3\). For all sufficiently large \(N\), the only one of these \(N+2\) atoms in \([\delta/2,\delta]\) is the extra point, since the two neighboring \(s/s_*\) ratios tend to \(1/2,17/2\) respectively. Also \(\delta\asymp N^{-2}\), all atoms have \(s\ge c\delta>0\), and their upper masses are uniformly bounded. In fact \(\delta\sim q L\pi^2/(12bN^2)\). The same proof holds for any fixed small \(L\), so the entire comparison can lie below any prescribed positive \(s_0\).

Let \(L_j(x_*)\) be the ordinary interpolation fundamental polynomials at the old \(N+1\) nodes. The signed measure
\[
 \zeta=\frac{\delta_{r_*}-\sum_{j=0}^N L_j(x_*)\delta_{r(x_j)}}
                  {1+\sum_{j=0}^N|L_j(x_*)|}
\]
has total variation one and annihilates all powers \(r^k\), \(0\le k\le N\), by exact polynomial interpolation, including the constant. Its positive and negative parts have masses \(1/2\). Its extra atom has a uniform positive weight. In detail, the Lobatto barycentric weights are \((-1)^j\) with the two endpoint weights halved; this follows by differentiating the nodal polynomial \((x^2-1)U_{N-1}(x)\). Relative to the top contribution in the interpolation denominator, the sum of magnitudes of all others is at most
\[
 R\le \sum_{j\ge1}\frac{2g_1}{15(1-x_j)}
   \le \frac{\pi^2}{30}\sum_{j\ge1}j^{-2}=\frac{\pi^4}{180}<1 .
\]
Here \(1-x_j\ge2j^2/N^2\) by the sine bound, and \(g_1\le\pi^2/(2N^2)\). The first estimate uses \(x_*-x_j\ge(15/16)(1-x_j)\). Thus \(\sum|L_j|\le(1+R)/(1-R)\) and the extra atom's weight is at least \((1-\pi^4/180)/2>0.22\).

Set the two positive mixed measures \(\mu_\pm=\delta\,\zeta^\pm\). The minus measure has zero mass in the target shell; the plus measure has at least \(0.22\delta\). Their entire forward sequences satisfy the simultaneous bounds
\[
 \int r^k(d\mu_+-d\mu_-)=0\quad(k\le N),\qquad
 \left|\int r^k(d\mu_+-d\mu_-)\right|\le\delta b^k\quad(k>N).
\]
For an original integer period \(M\), with the same static term, the difference at lag \(k+1\) is bounded by
\[
 \delta\left[{\bf1}_{k>N}b^k+{\bf1}_{M-2-k>N}b^{M-2-k}\right].
\]
Every available lag agrees exactly if \(M-2\le N\), and **all** periodic lags are within \(2\delta e^{-q(N+1)}\) for arbitrary \(M\). The construction is independent of the query readout, including nonlinear recovery from those samples. Even exact agreement through \(N\) does not certify the forward shell, and data less precise than this size cannot do so merely by adding later clock times. This pays the sharp power of \(N\) for this restricted timelike resolution at fixed error, not the optimal constants or logarithmic factor for all filters.

## 3. Real stress controls and their limits

For a continuum two-point control let \(\phi\) be a generalized free scalar with positive invariant measure \(\nu(ds)\) and set the conserved local tensor \(I^{ab}=(\partial^a\partial^b-\eta^{ab}\Box)\phi\). In a positive-energy shell, the actual \(I^{00}\) coefficient is \(-q^2\) and \(\operatorname{tr} I=3s\phi\). The selected mixed pair has positive coefficient \(3q^2s\) times the one-particle measure. Choose the same real nonnegative even time-smear \(f\) about the midpoint in both padded unit blocks; \(F(\omega)=\int f(u)e^{\omega u}du\) is nonzero on the compact supporting energy range. For fixed \(q\) the physical forward mixed coefficient is
\[
 w(s,q)=\frac{3q^2s}{2\omega}e^{-\omega}F(\omega)^2.
\]
The real spatial Fourier mode normalization is chosen to give the usual \(1/(2\omega)\). Choose \(\nu_\pm\) on the above atoms to recover \(\mu_\pm\) by division by \(w\). Since \(w\asymp s\), \(s\ge c\delta\) and \(\mu_\pm\) have masses \(\delta/2\), the scalar Ward budgets are bounded uniformly. The actual invariant trace measure is \(9s^2\nu_\pm\), so a uniform inverse-5/2 bound cannot follow from this clock precision: the plus atom contributes order \(\delta^{-1/2}\) at its shrinking shell even though each member of the family is timelike and individually gapped. If desired one can add the same finite hard anchor to both. This generalized free improvement is not itself a stress that generates the full translations; the next construction addresses that distinction.

For a physical finite-period realization use one ordinary real free massive scalar for each distinct atom mass in the union. Use a spatial torus admitting the selected Fourier mode and original periodic Euclidean time \(M\), any integer \(M\ge3\). The local symmetric tensors
\[
 T_\pm^{ab}=\sum_i T_{{\rm canonical},i}^{ab}
 +\sum_i u_i^\pm(\partial^a\partial^b-\eta^{ab}\Box)\phi_i
\]
are conserved and generate exactly the same translations: the added time row is a spatial divergence (\(I^{00}=\Delta\phi,\ I^{0i}=\partial^0\partial^i\phi\)), so the spatially integrated momentum/energy charges are unchanged on the torus. Compare the classical improvement principle in [Callan–Coleman–Jackiw (1970)](https://doi.org/10.1016/0003-4916(70)90394-5); this is the linear improvement appropriate for the chosen free-source test, not their proposed trace normalization for an interacting gauge theory. Cross terms of a canonical quadratic mark with a linear improvement vanish at separated times in the Gaussian vacuum and Gibbs state by Wick parity. The canonical terms are **identical** in both models and cancel in their difference. For the linear mark the exact full oscillator sums give the positive forward coefficient \(w(s,q)/(1-r^M)\), because \(\langle n+1|\phi|n\rangle^2=(n+1)/(2\omega)\) and the normalized sum of \(n+1\) is \((1-r^M)^{-1}\). Choose the nonnegative squares of \(u_i^\pm\) to give \(\mu_\pm\) exactly for this fixed original period. All common thermal energies are summed; no selection of the vacuum leg is used to claim the periodic identity. If coefficients are instead frozen using the vacuum weights, the extra difference from the Bose factor is \(O(\delta b^M)\) on this momentum mode. At zero temperature the common canonical two-particle thresholds are above the target shell for large \(N\) (\(4s_{\min}>4s_*/3\)). In this version the bounded Ward budget claim concerns the improvement contribution; the common canonical background may grow with the number of species. It is not a counterexample with a fixed common species count or a claim that *all* momenta, tensor components and anisotropy variations are indistinguishable. There is neither a changing-lattice counterexample for the native Wilson law nor an identification of these improvements with the selected Wilson trace.

The [fixture](verify-cone-endpoint-clock-obstruction.mjs) checks 2,585 exact assertions on positive/negative mass, first-moment cancellation, reverse/forward accounting and uniform higher-lag bounds on independently rounded rational-node models through \(N=96\), and 274 floating checks on the shell location, true Lobatto bound and direct thermal oscillator sums. The analytic family uses the exact cosine nodes, not those rational approximants. No separate mathematical referee yet.

**Decision.** The smaller degree in an exact cone is real, but precision and cone geometry do not pay the forward shell: even local charge-generating comparator measurements can miss order-\(\delta\) forward weight. Maxwell's trace-free channel and log-soft scalar controls remain compatible with the method; neither controls a nonzero interacting Wilson shell or hidden states. For the next Track A batch pivot from inverse-clock conditioning to a Wilson-specific source mechanism, for example a directly normalized spatial-versus-temporal anisotropy/contact score with genuine **forward** and exterior-mean control. The finite first missing moment, positive trace threshold and common gap are still unpaid.
