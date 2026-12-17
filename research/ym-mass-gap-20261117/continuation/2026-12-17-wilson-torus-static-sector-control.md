# An actual compact torus separates collective covariance from physical source propagation

December 17 UTC · Track A C/D1 falsification control · original isotropic Wilson law on a periodic **two-dimensional** SU(2) lattice with independently textured plaquette couplings as a diagnostic. At fixed nonzero physical area the properly normalized covariance of two distinct plaquette marks has a strict positive separation-independent limit. Nevertheless the mark has exactly **zero positive-frequency spectral weight**. The proof locates the contribution in the stationary global electric flux, not in a long-distance local excitation. This is not a bound or counterexample for the four-dimensional stress trace itself.

## 1. Exact law, with the global sector retained

Write the plaquette weight \(w_\beta(U)=\exp(\beta\operatorname{Re}U)\), \(\operatorname{Re}U=\frac12\operatorname{Tr}U\), and normalize Haar. Set
\[
 f_n(\beta)=\frac{1}{n+1}\int w_\beta(U)\chi_n(U)\,dU=\frac{2 I_{n+1}(\beta)}{\beta},\quad n\ge0.
\]
The last equality follows from the SU(2) class measure \((2/\pi)\sin^2\theta\,d\theta\), \(\chi_n(\theta)=\sin((n+1)\theta)/\sin\theta\), and the Bessel recurrence. Integration of each link shared by two faces forces the same representation on adjacent faces and gives the Schur orthogonality factor \(1/(n+1)\). Index loops at vertices supply \(n+1\); the total dimension power is the Euler characteristic zero. Thus the exact torus partition function for arbitrary positive plaquette couplings is
\[
 Z(\{\beta_x\})=\sum_{n\ge0}\prod_x f_n(\beta_x).
\]
Equivalently, gauge project the transfer kernel of a spatial circle to its holonomy class functions. It is central convolution along the row, and in the orthogonal character basis the row operator has eigenvalues \(\prod_{x\in{\rm row}} f_n(\beta_x)\), by the same Schur orthogonality, including for independent row textures. Gluing rows gives the torus expression. The two-dimensional Wilson character expansion is classical; compare [Diakonov–Petrov, §4](https://arxiv.org/pdf/hep-th/9912268) and the [continuum torus representation sum](https://arxiv.org/abs/hep-th/0504115).

For two **distinct** plaquettes \(x,y\) at common \(\beta\), their connected covariance is the mixed derivative of \(\log Z\). If \(F\) is total plaquette count and \(\pi_{\beta,F}(n)\) is proportional to \((f_n/f_0)^F\), then exactly
\[
 \operatorname{Cov}_\beta(\operatorname{Re} U_x,\operatorname{Re}U_y)
       = \operatorname{Var}_{\pi_{\beta,F}}\!\bigl(m_n(\beta)\bigr),\qquad m_n=f_n'/f_n .
\]
At coincidence a second derivative of the local factor also appears; it is not included. The index \(n\) here is a transfer-sector mixture, **not** asserted to be a classical sampled exterior gauge variable. The distinct-plaquette identity follows by differentiation of positive coefficient sums, not by asserting a positive conditional original plaquette measure at every value of \(n\).

## 2. Fixed-area scaling with all sectors accounted for

Define \(B_x=\beta^2(\operatorname{Re}U_x-m_0)\), a sector-sensitive normalization in this control: each individual variance includes ultraviolet noise and may grow, while the separated covariance below is finite. Let \(F/\beta\to\tau\in(0,\infty)\); the grid may take both side lengths to infinity and the plaquettes may stay any nonzero physical separation. For each fixed \(n\), with \(L_n=n(n+2)/2\), [Bessel large-argument asymptotics](https://dlmf.nist.gov/10.40) give
\[
 (f_n/f_0)^F\to e^{-\tau L_n},\qquad
 \beta^2(m_n-m_0)\to L_n .
\]
To justify passing to the whole sum, use two exact companion inequalities. For \(r_\nu=I_{\nu+1}/I_\nu\), \(\nu\ge1\), the recurrence gives \(r_\nu'=1-(2\nu+1)r_\nu/\beta-r_\nu^2\). The positive zero of the right-hand side is \(e^{-\operatorname{arsinh}((\nu+1/2)/\beta)}\), increasing in \(\beta\). Near zero the ratio is below it by the series slope, so it remains below by the first-crossing comparison. As \(\beta\operatorname{arsinh}(s/\beta)\) is increasing in \(\beta\ge1\), the product bound gives the uniform summable majorant
\[
 (f_n/f_0)^F\le
 \exp\big[-(\tau/2)\textstyle\sum_{\nu=1}^{n}\operatorname{arsinh}(\nu+1/2)\big]
\]
for all sufficiently large \(\beta\).

Write \(\nu=n+1\). Subtract the Riccati equations for \(I_\nu'/I_\nu\) and \(I_1'/I_1\) and use the regular series at zero to get exactly
\[
 m_n-m_0=\frac{\nu^2-1}{\beta I_\nu(\beta)I_1(\beta)}
               \int_0^\beta I_\nu(s) I_1(s)\,\frac{ds}{s}.
\]
In particular all \(\nu\) have \(I_\nu'/I_\nu\ge I_1'/I_1\). For \(s\ge2\), \(I_1'/I_1=I_0/I_1-1/s\ge1/2\), since \(I_0>I_1\) by the class-angle integral for the integer Bessel coefficients. On \([\beta/2,\beta]\) divide the integrand by the endpoint product and bound by \(e^{-(\beta-s)}\) for \(\beta\ge4\). Below \(\beta/2\) first pay \(e^{-\beta/2}\), then use \(I_\nu(s)/I_\nu(\beta/2)\le(2s/\beta)^\nu\) by the positive series (and analogously for \(I_1\)). Therefore \(0\le\beta^2(m_n-m_0)\le C(\nu^2-1)\) uniformly for \(\beta\ge4\). For each fixed \(\nu\), the same split with the endpoint Bessel asymptotic gives \(\beta\int_0^\beta [I_\nu(s)I_1(s)/(I_\nu(\beta)I_1(\beta))]\,ds/s\to\int_0^\infty e^{-2u}du=1/2\). This proves the derivative limit without differentiating a bare asymptotic remainder.

Consequently
\[
 \lim\operatorname{Cov}(B_x,B_y)=\operatorname{Var}_{\pi_\tau}(L_n)>0,\qquad
 \pi_\tau(n)\propto e^{-\tau L_n}.
\]
The variance is strictly positive at every finite \(\tau>0\) since both \(n=0\) and \(n=1\) occur. For large \(\tau\) it is \(\frac94e^{-3\tau/2}(1+o(1))\), by retaining these two sectors and exponentially bounding the rest. Thus fixed-area and infinite-area behavior differ. It is not a claim that an infinite-area massless local correlation survives.

## 3. The actual positive-frequency filter removes it, exactly

Differentiating a row transfer by one local coupling replaces one diagonal factor \(f_n\) with \(f_n'\); it never changes \(n\) even for a nonuniform coupling. Removing the row transfer factor gives the diagonal marked operator \(m_n\), and centering or multiplying by \(\beta^2\) keeps it diagonal. Separated rows therefore have a constant connected signal (the sector variance), but the original transfer-Hamiltonian spectral measure for this mark has no strictly positive energy differences. It is killed by every exact contact-free test that annihilates stationary pairs, including the previously established three nonzero harmonics. The vacuum has zero connected spectral signal for this observable, even though fixed-area thermal connected covariance is positive. Nothing here assumes that the actual 4D exterior mean commutes with its full transfer. **That commutator or exact source-frequency overlap is the required extra check** before a static connected estimate can diagnose the unpaid positive low-frequency source. The comparator does not justify discarding all exterior means; genuinely dynamic Maxwell and soft neutral comparators remain in force.

Independent check: 801 assertions using a positive-series Bessel evaluator, separate Haar quadrature, the Riccati majorant, direct finite-difference textured response and fixed-area convergence across six areas. At \(\tau=1,\beta=512\), the computed normalized variance is 0.55684218, versus 0.55580105 in the limiting sum. Numerical values are supporting checks only. No 4D absolute low-energy bound, inverse-5/2 moment, or mass gap is established.
