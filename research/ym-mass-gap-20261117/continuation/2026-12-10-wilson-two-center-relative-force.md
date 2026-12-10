# A two-center Wilson junction with an unavoidable relative-angle force cost

December 10, 2026 UTC · Track A C/D1 · exact base 30e17aa8a7a7c8c1df366e5f35b1509f805e7231.

**Result.** The shared-link orbit correction does not extend generically to two coupled compact Wilson centers. For a specified signed native source on a genuine connector plaquette, **every** weak cut flux of that source, even with a small relative \(L^2\) residual, pays actual force cost at least \(c/\beta\) in the exact declared cut metric. An exact projected flux attains the matching \(O(\beta^{-1})\) order. The obstruction is the retained relative angle of the two centers' arm sums; a common rotation does not change it. A specific source balance removes this test at leading order, but is not assumed for the full stress. This is a static subcomplex, not a statement about the physical mass gap.

## 1. The actual two-center cut

Use two parallel links \(u,v\) with one genuine joining plaquette; set its two connecting sidelinks to identity by an exact spanning-forest gauge. Choose \(m\) other square faces incident to \(u\) and \(n\) to \(v\) with disjoint private returns and no extra faces. For example both can have two private return faces in distinct directions orthogonal to the plane of the connector. This is an actual finite hypercubic subcomplex; arbitrary formal \(m,n\) below are fixed and are subject to the physical face-incidence bound when embedded. The physical quaternion coordinates \(b_i,c_j\) are inverse return path products, so their product-Haar pushforward is exact. All original faces carry full coupling \(\beta\). With \(A=\sum b_i,\ C=\sum c_j\),
\[
 d\mu_\beta=z(\beta)^{-m-n-1}
       \exp[\beta(u\cdot A+v\cdot C+u\cdot v)]\,du\,dv\,\prod_i db_i\prod_j dc_j.
\]
Here \(z(\beta)=\int_{S^3} e^{\beta u_0}du\). The normalization follows by first integrating both arm sets. A private return edge supplies an isometric variation of each corresponding quaternion (holding the other private edges fixed). All cut operators below use these original arm coordinates in the stated tree gauge, not an arbitrary gauge-dependent redefinition which also moves the eliminated forest and hidden-link frames. Compare [Creutz](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.21.2308) for the classical compact bath and [D’Andrea et al.](https://doi.org/10.1103/PhysRevD.109.074501) for maximal-tree reduction in the Hamiltonian setting; the present argument concerns the exact static cut and its signed force debit.

For weights \(a_i,d_j\) define the genuine signed centered arm source
\[
 F_\beta=\beta\sum_i a_i(b_i\cdot u-\ell(\beta))
       +\beta\sum_j d_j(c_j\cdot v-\ell(\beta)),
 \qquad H_\beta=E[F_\beta\mid b,c],\quad \ell=(\log z)' .
\]
No conditional mean is dropped. One may also add \(e\beta(u\cdot v-\ell)\) to obtain the *lower-bound* statement below with the shift \(+e\); the matching upper proof is for arm sources (\(e=0\)). For a field \(W\) on the retained variables let \(J_A=dA(W)\), \(J_C=dC(W)\). The true force covariance is
\[
 \Gamma(W,W)=\beta \operatorname{Var}(u\cdot J_A+v\cdot J_C\mid b,c).
 \tag{1}
\]
This includes the coupled covariance across both centers. Treating their conditional laws as separate product baths at fixed endpoints would give a different metric.

## 2. A true conditional covariance floor on typical endpoint geometry

Write \(r=|A|,\ t=|C|,\ s=A/r,\ w=C/t,\ \theta=\arccos(s\cdot w)\). Fix \(R<\infty\). In the region \(r\ge m/2,\ t\ge n/2,\ \beta(1-s\cdot w)\le R\), put both hidden links in the size-\(\beta^{-1/2}\) chart around \(s\), with \(u=(\sqrt{1-|x|^2/\beta},x/\sqrt\beta)\), \(v=(\sqrt{1-|y|^2/\beta},y/\sqrt\beta)\) in that common frame and \(|x|,|y|\le1\). No ambient configuration is declared to be in this region unless the actual endpoints meet the test. The conditional density on that product chart dominates \(c_R dx\,dy\): the exponent there is at worst a constant below \(\beta(r+t+1)\) by the chord identity, and the normalizer is bounded above by
\[
 e^{\beta(r+t+1)}
     \int e^{\beta r(s\cdot u-1)}du\,\int e^{\beta t(w\cdot v-1)}dv
 \le C e^{\beta(r+t+1)}\beta^{-3}.
\]
The chart Haar factors contribute a lower multiple of \(\beta^{-3}\). Lower-bounding variance by its variational infimum over centering constants on independent uniform balls, the linear tangent and even radial observables are orthogonal by reflection. Tangent coordinates have variance \(c/\beta\); the coordinate \(\sqrt{1-|x|^2/\beta}\) has variance at least \(c/\beta^2\), by its slope and the nonzero variance of \(|x|^2\) on the unit ball. For \(P=(P_A,P_C)\in(\mathbb R^4)^2\) this proves, in the frame relative to \(s\),
\[
 \beta \operatorname{Var}(u\cdot P_A+v\cdot P_C\mid b,c)
     \ge c_R\big(|P_T|^2+\beta^{-1}|P_N|^2\big).                       \tag{2}
\]
The radial terms \(P_N\) are essential. This estimate does not assume that the covariance between radial and transverse coordinates is zero under the actual law; the independent chart supplies a true lower reference. The entire operator on the left still uses the coupled actual Wilson distribution.

## 3. Relative angle forces a nonzero lower cost

Set \(Y_\beta=\beta(1-s\cdot w)\). Let \(\chi_m,\chi_n\) be smooth length cutoffs supported above \(m/2,n/2\) and identically one near \(m,n\), and choose \(f_R(y)\) smooth, equal to \(y\) for \(0\le y\le R/2\), vanishing for \(y\ge R\), bounded by \(C y\) there. Let \(\psi_\beta=\chi_m(r)\chi_n(t) f_R(Y_\beta)\); define it as zero where lengths are outside the supports. In \((A,C)\) coordinates its gradient is tangent size \(O_R(\sqrt\beta)\) on the support of the test/derivatives; its normal component relative to \(s\) is \(O_R(1)\). For the angular contribution these claims follow from the exact gradients \(-\beta(w-(s\cdot w)s)/r\) and \(-\beta(s-(s\cdot w)w)/t\); the second one's component along \(s\) is proportional to \(\beta\sin^2\theta\). Length cutoffs add only bounded gradients. Thus (2) gives the pointwise bound
\[
       |\nabla\psi_\beta\cdot W|\le C_R\sqrt{\beta\,\Gamma(W,W)} .
\]
It is identically zero outside the support. The weak divergence equation \(-\operatorname{div}_\rho W=H_\beta-E_\beta\) consequently gives
\[
 \mathbb E_\rho\Gamma(W,W)
    \ \ge\ \frac{|\langle H_\beta,\psi_\beta\rangle-
                          \langle E_\beta,\psi_\beta\rangle|^2}
                     {C_R^2\beta}.                                   \tag{3}
\]
The observed quantity lies in the retained quotient; adding a divergence-free common rotation cannot change the overlap.

To determine the overlap, rotate \(u\) to the pole. The centered connector displacement and the \(m+n\) local arm displacements, scaled by \(\sqrt\beta\), converge with fixed moments to independent standard three-dimensional \(Z,G_i,L_j\). This follows from the **exact** independent baths given the centers, using for each \(x=\beta(1-t)\) the density proportional to \(e^{-x}x^{1/2}\sqrt{1-x/(2\beta)}\). Compose rotations to express the right arms in the pole frame; their leading displacements are \(Z+L_j\). All moment expansions of the relative angle are justified by exponential bath tails and, away from vanishing arm sums, a smooth angle chart. For bounded-support \(f_R\), weak convergence and the uniform second moment of \(F_\beta\) already suffice for convergence of the required overlap. The Gaussian limits are
\[
 D=\overline G-\overline L-Z,\quad Y=\tfrac12|D|^2,\qquad
 F=-\tfrac12\left[\sum_i a_i(|G_i|^2-3)+\sum_j d_j(|L_j|^2-3)
                                    +e(|Z|^2-3)\right].
\]
Gaussian conditional regression gives
\[
 E[F\mid D]=-\frac{M}{2\omega^2}(|D|^2-3\omega),\qquad
 \omega=1+1/m+1/n,\quad M=\sum_i a_i/m^2+\sum_j d_j/n^2+e .
\]
In particular \(E[F Y]=-3M/2\). If \(M\ne0\), take \(R\) fixed large enough that replacing \(Y\) by \(f_R(Y)\) changes this overlap by less than \(|3M|/4\). Both length cutoffs tend to one on the actual baths. Hence the cutoff test in (3) has a nonzero limiting source overlap. The \(H_\beta\) norms are bounded by \(\|F_\beta\|_2\); by Cauchy–Schwarz the conclusion survives a sufficiently small fixed relative error \(\|E_\beta\|_2\le\varepsilon \|H_\beta\|_2\). This proves the \(\Omega(\beta^{-1})\) cost for **all** admissible weak fluxes for the declared metric, not just for common-orbit corrections of a chosen flux.

Concrete example: \(m=n=2,\ a=(1,1),d=(-1,0),e=0\) has \(M=1/4\), with limiting \(E[F Y]=-3/8\). For \(a=(1,1),d=(-1,-1)\), exchange symmetry forces the angle overlap to vanish at each finite \(\beta\). More generally \(M=0\) cancels the leading overlap with the *whole* relative-Gaussian observation \(D\), not just its squared length, but it does not prove small force cost for the actual source.

## 4. Matching upper bound and strategic scope

For arms alone, reuse the [exact one-bath weak flux](2026-12-10-wilson-shared-link-orbit-force.md) at fixed centers \(u,v\) and then project each weighted arm flux onto \((b,c)\). The same conditional integration by parts gives exact divergence \(H_\beta\). No source change occurs when conditioning: the connector uses only \(u,v\) and hence does not enter any arm's single-bath integration. The exact one-arm flux has fourth moment \(O(\beta^{-2})\) by the proved one-bath coefficient bound and tails; its current in each fixed group therefore has fourth moment of this order by Jensen and finite summation. Independently \(E|u-s|^4,E|v-w|^4=O(\beta^{-2})\) under the true joint law. For instance \(1-u\cdot s\le (m-u\cdot A)/r\) if the arm sum is large, and a small arm sum has exponentially small probability by the original baths. In (1) choose \(s\cdot J_A+w\cdot J_C\) as a permissible (possibly nonoptimal) conditional centering constant. Cauchy–Schwarz on the actual joint law yields \(E_\rho\Gamma(W,W)=O(\beta^{-1})\). This matches (3) for the nonzero-balance signed example, with all rare configurations included.

The new obstruction is an actual compact relative neutral contribution which the one-center result could not see. It does **not** assert that the full normalized four-dimensional trace has nonzero \(M\) or that it behaves like this static geometry. Next check the literal relative-holonomy cancellation or suppression of the trace at a coupled interface; if the complete source leaves that component, a source-frequency-specific mechanism must pay it. Do not continue generic common-orbit improvements alone. Maxwell, logarithmically soft continua and hidden-state controls still apply, and no physical inverse-5/2 or mass-gap estimate follows.

[Fixture](verify-wilson-two-center-relative-force.mjs) checks 448 algebraic Wick overlap cases and 300,000 deterministic draws from the independently factored actual compact measure, with explicit signed and exchange-odd choices. It checks the overlap and cutoff-gradient scales, not the lower variance proof by sampling. The analytic conditional minorization and integration by parts establish the stated witness-independent result; no external referee has accepted it.
