# The actual winding orbit has an exact signed angular covariance budget

December 12, 2026 UTC · Track A C/D1 · exact base 285a10481a0d41baef1156867333e467e58704ef · research only.

**Result.** In the full periodic compact SU(2) Wilson law, a simultaneous rotation of an entire wrapping seam has a one-angle conditional measure with an exact resultant. This pays an actual original-law, nonperturbative conditional covariance: the thermal seam action has uniformly bounded conditional variance, and complementary regional actions have a nonpositive tangential cross term and an order-one upper bound on the remaining radial term. It also identifies the exact residual cost of a periodic angular derivative in that conditional law. The angular resultant can cancel while disjoint bare thermal marks still have an order-one conditional covariance on genuine arbitrarily near-flat configurations. This both pays a specific coherent contribution and rules out inferring conditional mixing from flatness or a small total response. Covariance of retained means, the literal source normalization and a physical spectral estimate remain unpaid.

## 1. Disintegrate an actual winding seam in the full four-dimensional law

Use probability Haar and the original Wilson cost \(h(U_p)=1-\Re U_p\) on a nonaliasing rectangular four-torus, at any \(\beta>0\). Fix a spatial normal j and let the active links be **all** positively oriented j-links wrapping the j period, including each of their Euclidean times. Delete them only for choosing a maximal tree: the remaining open cylinder is connected. In that tree gauge the actual law is on independent Haar coordinates before its Wilson density; all holonomies below are in the common rooted frame with its residual simultaneous conjugation. This is a change of variables in the original integral, not deleting links, imposing Gauss only in part of a slab or replacing the action. Adjoin an independent uniform unit imaginary quaternion \(Q\). Under residual conjugation transform \(Q\) by the same conjugation, so invariant source expectations on the enlarged law are unchanged.

Let \(g(t)=\exp(tQ)\), \(t\) modulo \(2\pi\). Multiply every active link on the left by \(g(t)\), preserving product Haar and leaving all tree links unchanged. The action is free on these coordinates because there is at least one active link and left multiplication on the reference active link is free. One can explicitly disintegrate reference Haar by selecting a measurable section of the left-circle quotient of that link, separating its uniform angle \(t\), and multiplying every other active variable by \(g(t)^{-1}\). Invariance of Haar on each other link makes their resulting relative coordinates independent of this reference angle before weighting. Write \(\mathcal I\) for all these retained relative data, \(Q\) and the unaltered links. Choices of section only translate the angle and rotate both two-dimensional Fourier vectors below; none of the resulting covariance formulas depends on the section. This is an orbit-conditional law, **not** conditioning on the rooted Wilson holonomies themselves. The [earlier fixed-lattice winding angular marginal](2026-12-11-wilson-winding-angular-covariance.md) is distinct.

Faces away from the wrapping plane are unchanged. Orient each crossing plaquette so the two active links occur once with opposite exponents. Let its base edges be \(u,v,\ell,r\) with \(u,\ell\) the active forward edges, so the angle-dependent trace is
\[
 \Re(g(t)u v\ell^{-1}g(t)^{-1}r^{-1})
 =\Re(g(t)A g(t)^{-1}B^{-1}),\quad A=u v\ell^{-1},\quad B=r .
\]
For imaginary parts \(a,b\) of \(A,B\), conjugation rotates \(a_\perp\) about \(Q\) through \(2t\); the real part is \(A_0B_0+a_\parallel\cdot b_\parallel+a_\perp\cdot b_\perp\cos 2t+(Q\times a_\perp)\cdot b_\perp\sin 2t\). Taking the inverse orientation leaves its real part unchanged. Set \(c_p=(a_\perp\cdot b_\perp,(Q\times a_\perp)\cdot b_\perp)\), and \(C=\beta\sum_{\text{all crossing }p}c_p\), \(\rho=|C|\), \(\phi=\arg C\) if \(\rho>0\). The entire Wilson action has exactly one angular harmonic \(C\cdot(\cos 2t,\sin 2t)\) in the log density. For \(\theta=2t-\phi\) modulo \(2\pi\) the exact conditional probability is
\[
       p_\rho(\theta)\frac{d\theta}{2\pi}
       =\frac{e^{\rho\cos\theta}}{I_0(\rho)}\frac{d\theta}{2\pi}.       \tag{1}
\]
When \(\rho=0\) take any phase and the uniform measure. On the full t circle the two center-related sheets have equal probability; contractible center-neutral marks agree on both. Noncommuting adjacent fields are retained in the coefficients. This differs from the standard [one-link Wilson heat-bath](https://doi.org/10.1103/PhysRevD.21.2308), which conditions all other links and uses an SU(2) variable with its full sphere Haar. No large-coupling or volume limit is made in (1).

## 2. What the retained signed terms actually cost

Write \(u(\rho)=I_1(\rho)/I_0(\rho)\). Oddness, differentiation, and integration of the periodic derivative of \(\sin\theta\,e^{\rho\cos\theta}\) independently give
\[
 E_\rho\cos\theta=u,\quad E_\rho\sin\theta=0,\quad
 {\rm Var}_\rho(\cos\theta)=u',\quad
 {\rm Var}_\rho(\sin\theta)=u/\rho,\quad
 {\rm Cov}_\rho(\cos\theta,\sin\theta)=0 .
\]
The continuous \(u/\rho=1/2\) at zero follows from the circle integral, also [DLMF §10.29](https://dlmf.nist.gov/10.29). On \([-\pi,\pi]\), \(c\theta^2\le 1-\cos\theta\le \theta^2/2\); comparing Gaussian integrals against the positive normalizer proves \(E_\rho|\theta|^{2j}\le C_j(1+\rho)^{-j}\). Consequently \(u'\le C(1+\rho)^{-2}\), and \(u/\rho\le C(1+\rho)^{-1}\), with continuous small-\(\rho\) bounds. For sharpness at large \(\rho\), two disjoint even annuli of radii comparable to \(\rho^{-1/2}\), with different cosines by \(c/\rho\), both have uniformly positive probability. The two-copy variance formula gives \(u'\ge c(1+\rho)^{-2}\); a single such annulus similarly gives the tangential lower. These estimates concern the actual single collective variable, not the whole physical law's conditional means.

For real signed thermal plaquette profiles \(F=\beta\sum w_p h_p\), \(G=\beta\sum v_p h_p\), let \(f=\beta\sum_{\rm crossing}w_p c_p\), \(g=\beta\sum_{\rm crossing}v_p c_p\), resolved along and perpendicular to \(C\). Then the **exact signed** conditional covariance is
\[
 {\rm Cov}(F,G\mid\mathcal I)
 = f_\parallel g_\parallel u'(\rho)
 + f_\perp g_\perp\,u(\rho)/\rho .                              \tag{2}
\]
Both minus signs in the prices disappear in covariance; the retained signs of the profile vectors do not. A changing charge center or removal of a large angle does not discard the orthogonal component. For the entire seam action the profile vector is \(C\) itself, so the conditional variance of that dimensionless thermal action is \(\rho^2u'(\rho)\le C_0\), uniform in the number of affected faces, period, coupling, and fixed exterior. More generally if the two regional actions partition all affected faces, \(g=C-f\); then
\[
 {\rm Cov}(F,G\mid\mathcal I)
 = f_\parallel(\rho-f_\parallel) u' - f_\perp^2 \,u/\rho
 \le \tfrac14\rho^2 u'\le C_0/4 .                                  \tag{3}
\]
In particular this is an upper bound, **not an absolute bound**: a large tangential transfer can survive with a negative sign. Adding original unaffected face prices to either regional mark changes its retained constant and not (2)–(3). The conditional and retained-mean contributions must not be combined without paying both.

For any genuine center-neutral finite Wilson polynomial stencil, its values along this orbit are a finite Fourier polynomial in \(2t\): each active link matrix or inverse contributes linear sine/cosine and center neutrality removes odd multiples of \(t\). Apply the literal original coefficients and physical prefactor, not a fit to a plaquette. With \(f_n,g_n\) its coefficients referred to \(\theta\), the conditional covariance is exactly
\[
 \sum_{n,m} f_n g_m
       [I_{|n+m|}(\rho)/I_0(\rho)
        -I_{|n|}(\rho)I_{|m|}(\rho)/I_0(\rho)^2].
\]
Equivalently for any real differentiable twice periodic profile \(f\) measured from the actual angular maximum, Taylor on the principal interval and the two moment bounds pay
\[
 {\rm Var}_\rho(f)
 \le C\left(\frac{|f'(0)|^2}{1+\rho}
             +\frac{\|f''\|_\infty^2}{(1+\rho)^2}\right).
\]
This distinguishes angular first-order darkness from a uniform signed stress estimate: the derivatives **of the complete physically normalized mark** must be bounded in the actual retained law to use it in D1. An absolute thermal coefficient with no normalization proof does not pay that debt.

## 3. Exact residual of a periodic coordinate change, and a native obstruction

For the scalar angular derivative in (1) consider the least conditional cost of compensating a constant derivative by a periodic scalar \(b\). Cauchy–Schwarz with respect to uniform angular Haar \(\lambda\) gives
\[
 \inf_{b\ {\rm smooth,\ periodic}}\int(1-b')^2 p_\rho\,d\lambda
  = \frac1{\int p_\rho^{-1}d\lambda}= I_0(\rho)^{-2}.                \tag{4}
\]
Indeed \(\int (1-b')d\lambda=1\), and equality is achieved by \(1-b'=p_\rho^{-1}/\int p_\rho^{-1}\), which has mean one and hence a smooth periodic primitive for \(b'\). At small resultant this costs order one; at large resultant it is of order \((1+\rho)e^{-2\rho}\) from the elementary angle integral. This is explicitly *an angular weighted derivative problem*, not a proof that the corresponding field-space operator is a legitimate physical virial commutator. Its average would require the actual distribution of the retained resultant under the original law. In raw Haar orbit coordinates that marginal contains \(e^{-S_0}I_0(\rho)\) with \(S_0\) the original angular-constant part, not a guessed factorizing external law. Equation (4) is consistent with the [closed near-flat virial obstruction](2026-12-12-wilson-near-flat-horizontal-virial-obstruction.md); it describes when weighting *can* pay that particular scalar periodicity cost.

There is no deterministic inference that a small original plaquette action or small total angular response makes separated conditional marks small. Put every wrapping link at identity at the reference angle. Choose four disjoint, arbitrarily separated crossing faces of one transverse orientation. For each face put \(e^{qP}\) on its upper transverse edge and \(e^{\epsilon_i qP}\) on its lower transverse edge, with \(P\perp Q\) and signs \((+,+,-,-)\); all other links are identity. Such transverse defects can be placed far apart in the cut planes, and the open cylinder remains connected after deleting these finite edges (detour each in a spare transverse direction). Thus there is a tree gauge avoiding all defects. Each special face has exact trace \(\cos^2q+\epsilon_i\sin^2q\cos 2t\), and no other crossing face has an angular coefficient. The full resultant vanishes exactly. Choose \(q=\beta^{-1/2}\) at large coupling. There are only boundedly many affected faces and all plaquette actions, uniformly through the orbit, are \(O(\beta^{-1})\) by the compact chord estimate. For two same-sign thermal face marks at physically separated positions, (2) is nevertheless \(\frac12\beta^2\sin^4q\to1/2\), with the opposite sign for opposite signs. A different fixed angular section changes neither value. At each finite regulator one can perturb the exact construction in a positive-Haar neighborhood; this does **not** give a uniform probability, an ambient spectral weight lower, or a proof that the literal stress has those same amplitudes.

The correct next physical estimate is a **joint** bound on the exterior-dependent coefficients and the retained-mean covariance, or a selective source cancellation using the original physical clock. Equation (1) alone, a small cap, or erasing the angle cannot establish connected decay. Maxwell and gapless comparators, the actual fixed-lattice [zero-momentum cancellation](2026-12-11-native-zero-momentum-winding-cancellation.md), and the two-dimensional static holonomy controls remain distinct. No contact, hot-state, near-cone, physical refinement or inverse-5/2 conclusion is imported from this angular conditional result.

[Reproduction](verify-wilson-winding-orbit-angular-budget.mjs) checks 2,800 quaternion harmonic and separate center-neutral identities, 1,145,088 exact-geometry plaquette evaluations on four-dimensional torus controls, 448 explicit separated face evaluations, 210 angular covariance quadratures, and 150 variational-normalization checks. Floating-point tests do not establish the uniform analytic estimates or external scientific review.
