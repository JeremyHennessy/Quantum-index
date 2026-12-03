# A mixed even electric–magnetic bank source with exact separated covariance

The previous [odd-current time estimate](2026-12-01-odd-bank-current-time-summability.md) does not apply to the even physical action. This tests a different route: represent the actual magnetic **and** electric Wilson action insertions in the bank chain, without orientation recovery from one midpoint or a logarithmic calibration error.

Let \(G_{j,e}=\sqrt\beta(X_{j,e}+X_{j+1,e})+\zeta_{j,e}\) be the actual stationary Gaussian augmentation. In temporal gauge let \(T_{j,e}=\beta(1-X_{j,e}\cdot X_{j+1,e})\) be the temporal plaquette energy and define the even radial bank observable
\[
R_{j,e}=2\beta+2-\tfrac12|G_{j,e}|^2.
\]
Conditional on the entire finite history of slices, \(\mathbb E[R_{j,e}\mid X]=T_{j,e}\). This is exact at every coupling: the Gaussian shift has squared norm \(4\beta-2T_{j,e}\), and standard four-dimensional noise contributes 4. The conditional errors are centered and independent at different link-time noise coordinates. Thus distinct-coordinate electric connected correlations are unchanged. In particular if E is any fixed weighted sum of the T's within one time step, and Q the same sum of the R's, \(\operatorname{Cov}(Q_j,Q_k)=\operatorname{Cov}(E_j,E_k)\) for distinct j,k, with no bound needed on their time separation or source normalization.

For a magnetic or other true single-slice observable \(f(X_i)\), use \(M_i=\mathbb E[f(X_i)\mid \mathcal G]\), with \(\mathcal G\) all banks. The [two-bank bridge](2026-12-01-two-bank-neutral-source-transfer.md) evaluates this conditional mean with no vacuum eigenfunction in its local formula. Since \(Q_j\) is \(\mathcal G\)-measurable,
\[
\operatorname{Cov}(Q_j,M_i)=\operatorname{Cov}(Q_j,f(X_i))
=\operatorname{Cov}(E_j,f(X_i)).
\]
The second equality takes conditional expectation on the physical history. Hence the **mixed** covariance is exact even when the magnetic bridge and radial score use the same bank. One cannot deduce this from conditional independence of the two marked scores given the history, which would generally be false.

For example a time-reflection symmetric slice-centered physical linear combination
\[
F_i=c_m f(X_i)+\tfrac{c_e}{2}(E_{i-1}+E_i)
\]
has bank representative \(c_m M_i+\tfrac{c_e}{2}(Q_{i-1}+Q_i)\), preserving all its separated covariances for \(|i-k|\ge2\). The two magnetic marks have no residual cross covariance off the same slice; the only remaining contact term in this comparison is the shared electric bank when its time index is repeated. The algebra allows spatial weights and cutoff-dependent constants. It neither selects the correct pinned stress coefficients nor assumes that the resulting normalized covariance has a continuum limit.

## The radial score necessarily has large coincident noise in this class

Writing \(\mu_{j,e}=\sqrt\beta(X_{j,e}+X_{j+1,e})\), the conditional variance of \(R_{j,e}\) is exactly \(2+|\mu_{j,e}|^2\). This follows by the independent odd/even Gaussian decomposition of \(|\mu+\zeta|^2\). In the true Wilson law, the per-link \(\mathbb E T_{j,e}=O(1)\) from the prior temporal tail; hence the mean contact error variance is \(4\beta+O(1)\), not \(O(1)\). For a weighted sum, the error variance is the sum of these conditional variances times squared weights, since fresh coordinate noise is independent.

There is no alternative finite-cutoff unbiased estimator of the same single-bank electric functional as a function of those Gaussian observations alone, within \(L^2(\gamma)\) and requiring unbiasedness for **every** deterministic pair. For a fixed collection of links all Gaussian means in the product of open balls of radius \(2\sqrt\beta\) are attainable (each is the sum of two unit quaternions times \(\sqrt\beta\)). If \(u\) is the difference of two estimators, its shifted Gaussian expectation vanishes on that open set. The transform \(\int u(x)e^{z\cdot x}\,\gamma(dx)\) is entire by Cauchy–Schwarz and Gaussian exponential moments, hence zero on the full complex space by coordinatewise uniqueness. Fourier uniqueness for the finite signed measure \(u\,d\gamma\) gives \(u=0\) a.e. This does **not** rule out a true-law multibank bridge conditional mean, biased estimation under some loss, or the three-bank electric mark, which can retain smaller \(L^2\) while preserving separated correlations.

The electric mean and variance were independently verified with 15,000 exact rational quadrature evaluations (24 fixed four-dimensional shifts, all \(5^4\) coordinate draws); each coordinate uses weights \(1,2,6,2,1\) over 12 at \(-2,-1,0,1,2\), reproducing Gaussian moments through degree four. These check the Gaussian polynomial algebra, not decay.

**Next test.** Work with a separated baseline or a three-bank projected score, rather than applying a coincident \(L^2\) estimate to the radial score. Compare electric and magnetic **even** endpoint projections through the same positive transfer; locate whether their joined spectral measure suppresses anything near \(\lambda=1\) for the actual stress combination. An exact representation by itself does not give exponential decay or a mass-gap claim.
