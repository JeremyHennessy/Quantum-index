# Sharp conditional Wilson link rate and a limit on the innovation estimate

December 12, 2026 UTC · Track A A2/C/D1 · base 085b71f7b11410e62da4c95182ddbbe6bf5524e7 · research only.

**Result.** In the actual unmodified four-dimensional compact SU(2) Wilson law, the exact conditional one-link diffusion has spectral gap \(\kappa+O(1)\) in unit-sphere diffusion time, where \(\kappa=\beta\) times the length of the retained staple sum. In the mobility-scaled configuration diffusion this pays a uniformly bounded inverse auxiliary spectral moment for local source innovations, including cancellations and rare small staple resultants. It allows a squared auxiliary tail \(O(t^{-1})\) for this part of a mark. That power is the best consequence of the conditional energy mechanism alone, even for even innovations with bounded fourth moment: an exact two-mode reversible Gaussian control attains it. The exterior-conditioned source mean, a stronger source-specific tail, and physical transfer weights remain unpaid.

## 1. All-angle conditional gap on the actual link manifold

Use unit quaternions on \(S^3\) with Laplace–Beltrami convention as in the [original Wilson diffusion](2026-12-12-wilson-diffusive-covariance.md). With all other links fixed, the terms meeting a link \(e\) are \(S_e=6-\langle U_e,B_e\rangle\), with \(B_e\in\mathbb R^4\) the sum of its six unit staple vectors after orienting inverses. The other configuration factors are fixed in this conditional law, so a rotation sends its density to \(\nu_\kappa(dU)\propto e^{\kappa\cos\theta}dU\), \(\kappa=\beta|B_e|\). This representation uses the actual noncommuting staple orientations, not a sum of absolute weights. On the unit sphere the radial density is proportional to \(\sin^2\theta\,e^{\kappa\cos\theta}\). Decompose into ordinary \(S^2\) harmonics; on degree \(\ell\) the scalar radial generator is
\[
 L_\ell=\partial_\theta^2+(2\cot\theta-\kappa\sin\theta)\partial_\theta
               -\ell(\ell+1)\csc^2\theta.
\]
For \(\ell\ge1\) it suffices to use the smallest angular barrier \(\ell=1\). If \(L_0 f=-\lambda f\) is a nonconstant smooth radial eigenfunction, differentiating gives \((-L_1+\kappa c)f'=\lambda f'\), \(c=\cos\theta\). Both nonzonal functions and radial eigenfunction derivatives vanish at the poles on their usual smooth domains. The positive trial \(u=\sin\theta\,e^{\kappa b(c)}\), \(a(c)=b'(c)\), gives the Barta residual
\[
 \frac{(-L_1+j\kappa c)u}{u}
 =3+(5a+1+j)\kappa c-a'(c)\kappa(1-c^2)
       -a(a+1)\kappa^2(1-c^2),\qquad j=0,1.                 \tag{1}
\]
This follows by differentiating \(\log u\), whose \(\theta\)-derivative is \(\cot\theta-\kappa a(c)\sin\theta\). The ground-state integration identity uses the square of \((f/u)'\) with weight \(u^2\sin^2\theta\,e^{\kappa c}\); its endpoint terms vanish by the regular vanishing just noted and the \(\sin^2\theta\) weight. It applies separately to each angular harmonic or to \(f'\), without assuming \(f'\) positive. Compactness and smoothness supply the eigenbasis; for \(\ell=0\) only the constant eigenfunction is excluded.

First take constant \(a=-(1+j)/5\), which gives the uniform lower 3 for either case. Next take \(a=(c-1-j)/5\); (1) becomes
\[
 3+\kappa+(1-c^2)\{[-a(a+1)]\kappa^2-\tfrac65\kappa\}.
\]
For \(j=0\), \(-a(a+1)=(1-c)(4+c)/25\ge(3/25)(1-c)\). If the resulting bracket lower is negative, use \(1-c^2\le2(1-c)\) to lower-bound the whole correction by \(2z[(3/25)z-6/5]\ge-6\), \(z=\kappa(1-c)\); if nonnegative no debit is needed. This yields \(3+\kappa-6=\kappa-3\). For \(j=1\), \(-a(a+1)\ge4/25\) for all \(c\); the quadratic \((4/25)\kappa^2-(6/5)\kappa\ge-9/4\). The zonal bound is therefore at least \(\kappa+3/4\), also retaining the uniform floor. Overall
\[
              \operatorname{gap}(-L_{\nu_\kappa})\ge\max(3,\kappa-3).       \tag{2}
\]
For \(\kappa\to\infty\), test with one perpendicular coordinate \(x\). Its variance is \(\mathbb E c/\kappa\) by the integration by parts \(3\mathbb E c=\kappa\mathbb E(1-c^2)\), and its gradient squared is \(1-x^2\). Under the density proportional to \(\sqrt{v(2-v)}e^{-\kappa v}\) of \(v=1-c\), the numerator for \(\mathbb E v\) is at most \(C\kappa^{-5/2}\) and the denominator is at least \(c_0\kappa^{-3/2}\), integrating \(0\le v\le1/\kappa\). Thus the test quotient \(\kappa/(\mathbb E c)-1\) is \(\kappa+O(1)\); the leading rate in (2) is sharp. Both arguments include antipodal fields; no cap conditioning or unstated positive curvature is used.

## 2. Exact ambient debit for the real source innovations

Let \(\mu\) be the full compact law, \(E_e\) its conditional expectation given all links but \(e\), \(A_0=-\beta^{-1}\Delta+\nabla S\cdot\nabla\), and \(P_t=e^{-tA_0}\). All norms are original \(\mu\) norms. Put \(g_e=\beta^{-1}\max(3,\beta|B_e|-3)\), which is measurable with respect to the conditioning. From (2), for every smooth test \(G\),
\[
 \sum_e \mathbb E_\mu[g_e |(I-E_e)G|^2]
 \le \beta^{-1}\sum_e \|d_eG\|_2^2= \langle G,A_0G\rangle_\mu .
\]
This exact form inequality imposes no independence of the exterior and does not require the \(E_e\) to commute. For a finite sum \(J=\sum_e(I-E_e)F_e\), conditional centering and weighted Cauchy–Schwarz give
\[
 |\langle J,G\rangle_\mu|
 \le \Big(\sum_e \mathbb E_\mu[g_e^{-1}|(I-E_e)F_e|^2]\Big)^{1/2}
       \langle G,A_0G\rangle_\mu^{1/2}.
\]
Consequently
\[
 \|A_0^{-1/2}J\|^2\le \sum_e\mathbb E_\mu[g_e^{-1}|(I-E_e)F_e|^2],\quad
 \|P_tJ\|^2\le \frac{1}{2 e_{\rm Euler}t}
       \sum_e\mathbb E_\mu[g_e^{-1}|(I-E_e)F_e|^2].            \tag{3}
\]
The first follows by the spectral theorem applied to the dual bound (all these innovations have zero mean); the second uses \(\sup_{\lambda>0}\lambda e^{-2t\lambda}\). Each link may be collected into a single \(F_e\). This is one measured auxiliary inverse moment, not the stress-trace physical spectral target.

There is no need to assume all stapled neighborhoods are good. For \(\beta\ge2\) and \(|B_e|\ge3\), \(g_e\ge |B_e|/2\). On the complementary exterior event, \(S_e\ge3\) for **every** \(U_e\), so the [actual original unshifted marked-action estimate](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), on its compatible tori and clock, bounds its probability by \(C e^{-c\beta}\). Use \(g_e^{-1}\le\beta/3\) everywhere and Cauchy–Schwarz for the squared innovation on this bad event. Since \(\|(I-E_e)F_e\|_4\le2\|F_e\|_4\), (3) gives a uniform right side (apart from \(t^{-1}\)) bounded by \(C\sum_e\|F_e\|_4^2\); its explicitly charged bad part is at most \(C\beta e^{-c\beta/2}\sum_e\|F_e\|_4^2\). This is actual **source-weighted** control, not probability multiplied by a guessed physically normalized amplitude. A fixed calibrated thermal stencil has bounded fourth moment by the fixed-stencil marked-action estimate and the quadratic flat start. For a fixed finite ordered sweep of \(E_e\)'s the algebraic telescoping identity \(F-\prod_{e}E_e F=\sum_i (I-E_{e_i}) E_{e_{i+1}}\cdots E_{e_m}F\) uses the original successive conditionals, with \(L^4\) contraction on the remaining inputs. If a link is repeated in a longer product its terms must be grouped before (3). This is a statement about the removed innovation; the retained \(\prod_e E_eF\) is not declared small.

For the literal physical mark \(a^{-4}(b/\beta)F\) the coefficient multiplies the squared cost by \(a^{-8}(b/\beta)^2\). At \(t\asymp a^{-2}\), the thermal \(O(t^{-1})\) is only \(O(a^2)\), not the \(O(a^8)\) needed by the [log-free source test](2026-12-12-wilson-log-free-source-crossing.md). Neither the local gap nor the probability charge reduces the missing exterior means at fixed physical separation. No error is called small merely because it is small in absolute thermal units.

## 3. A decisive control on what a conditional gap can buy

Take a reversible two-variable Gaussian with precision \(\begin{pmatrix}1&-(1-\epsilon)\\-(1-\epsilon)&1\end{pmatrix}\), \(0<\epsilon<1\), and unit-mobility Ornstein–Uhlenbeck generator. Both one-coordinate conditional gaps equal one. Yet the centered, even conditional innovation
\[
     J_\epsilon=\sqrt{\epsilon}\,y\,[x-(1-\epsilon)y]
\]
has bounded \(L^4\) (the two factors are independent centered Gaussians under the full law, with variances \(1/(2-\epsilon)\) and 1). The entire conditional mean given \(y\) vanishes. Let \(z_\pm=(x\pm y)/\sqrt2\), with drift rates \(\epsilon,2-\epsilon\). The component of \(J_\epsilon\) on the centered quadratic of the soft \(z_+\) alone is \(\epsilon^{3/2}(z_+^2-1/\epsilon)/2\); its squared norm is exactly \(\epsilon/2\). The two-mode generator is diagonal on the Hermite products. Thus at \(t=1/\epsilon\)
\[
       \|P_tJ_\epsilon\|^2\ge (\epsilon/2)e^{-4}.
\]
Even symmetry and a perfect conditional gap therefore cannot improve the \(t^{-1}\) exponent uniformly by this mechanism, even with no retained conditional mean for the example. This is a covariance mechanism control, not a claim of the same slow Wilson eigenvector. The actual Wilson non-Abelian coherent residual, Maxwell and log-soft physical comparators, hidden Bohr weight, and genuinely gapped extensive systems remain distinguished from auxiliary relaxation. Neither (2) nor (3) bounds an original physical Hamiltonian eigenvalue or implies a common gap.

**Decision.** Do not try to turn a stronger one-link Poincaré constant or more independent site refreshments into the required \(t^{-4}\) by the same reasoning. A defensible next step would provide a Wilson-specific higher-order source cancellation or an actual overlap estimate on the retained neutral collective part. The physical transfer comparison and inverse-\(5/2\) moment remain open.

**Attribution and checks.** The conditional Langevin/Poincaré strategy is established at strong lattice coupling, e.g. [Shen–R. Zhu–X. Zhu, §4](https://arxiv.org/pdf/2204.12737#page=17). Linearly growing one-sphere Poincaré scale is also reported in [Eriksson, abstract and §2](https://airr.science/papers/ARR-2026-7KD2K4ZNQT85E84P/versions/v1/), a recent manuscript distinct from this explicit \(S^3\) additive bound and application to the original Wilson source innovation. Neither scientific novelty nor external review is asserted. [Exact arithmetic checks](verify-wilson-conditional-link-innovation.mjs) test the spherical trial residuals including both poles and the even Gaussian soft-component normalization. They are not a simulation of the true Wilson long-time law.
