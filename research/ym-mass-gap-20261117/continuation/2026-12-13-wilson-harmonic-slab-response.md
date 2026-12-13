# A weak-coupling Wilson slab test: harmonic cancellation survives disjoint marks but not nonlinear slab response

December 13, 2026 UTC · Track A C/D1 · base 54e650fcc7db14da0830f9895de2c29ba9a12a81 · research only.

**Result.** On the true periodic four-dimensional SU(2) Wilson lattice, first take the fixed-lattice weak-coupling limit. For the complete **bare signed** temporally weighted spatial sum of plaquette actions, the exact ratio of its moment generator to the three-color curl-only generator is
\[
 \left(\frac{\overline{(1-f)^{-1}}}{1+\bar f}\right)^{3/2}.
 \tag{1}
\]
Bars are ordinary averages over the original temporal circle. All nonzero spatial momentum modes are kept on both sides. This gives cancellation in every connected derivative with one occurrence of each of several temporally disjoint marks, not only the known two-point contact. It also gives a **nonzero** nonlinear mixed response for two separated slabs when each is marked twice. For slabs with temporal fractions \(a,b\), the connected fourth derivative differs from the curl-only value by \(-6ab(1-a-b)\). In the ordered fixed-physical-period refinement this correction need not tend to zero. It is semilocal: at least two insertions lie on the same anchor time. It cannot be interpreted as a four-point difference with all insertions disjoint, a long-distance two-point signal, or a physical spectral threshold.

## 1. Start from the original compact law, not a substituted Gaussian measure

Let the original periodic lattice have nonaliasing integer lengths \(N,L_1,L_2,L_3\ge3\), with \(N\) the original time circle. Work in the genuine normalized isotropic compact Wilson law \(\mu_\beta\), in the unit quaternion convention \(h_p=1-\Re U_p\). The signed bare mark for a real temporal profile \(f=(f_t)\) is
\[
 F_\beta(f)=\beta\sum_{t,x_s,\mu<\nu}
     f_t\epsilon_{\mu\nu}h(U_{(t,x_s),\mu\nu}),\qquad
 \epsilon_{0i}=+1,\quad \epsilon_{ij}=-1\ (i,j>0).
\]
Both signs are applied to **all** literal plaquettes based at each marked time, and not to harmonics extracted from the data. A real tilt \(\exp F_\beta(f)\) uses actual positive plaquette coefficients \(\beta(1-\epsilon_{\mu\nu}f_t)\) if \(\|f\|_\infty<1\). There is no replacement of the period or restriction of the physical transfer space.

Use the precisely specified [within-flux compact weak-coupling normal form](2026-12-12-wilson-within-flux-harmonic-floor.md) and [angular evaluation and signed two-point contact](2026-12-12-wilson-harmonic-signed-contact.md). The ambient limit of the thermally rescaled curvature, conditional on the actual compact angular variables, is an ordinary Gaussian curl plus an independent constant curvature Gaussian. Its constant projection is \(Q(u)\otimes R_n\), where \(u\) is round projective in \(\mathbb R^4\), \(Q(u)\) projects onto \(u\wedge u^\perp\), \(n\) is independent round in \(\mathbb R^3\) and \(R_n\) projects onto \(n^\perp\). These distributions follow from integrating the true weak-coupling chart and its Haar determinant across logarithmically many radii. They are **not** assumptions imposed on the periodic compact configuration. \(G_\beta(f)=\mathbb E_{\mu_\beta}\exp F_\beta(f)\) converges as an analytic germ to the moment generator of this limiting joint law: the bound \(|F_\beta(f)|\le\|f\|_\infty \beta\sum_p h_p\) allows the same dominated chart argument with any fixed \(\|f\|_\infty\le\eta<1\), also for complex sources and fixed derivatives. The old unmarked action fraction still dominates all insertions, including the exceptional radial and noncentral contributions. For a fixed electric-center sector, the old twist-closure comparison applies when the mark avoids the twisted seam: a positive action fraction and the bounded fixed-lattice twisted Gaussian integrals still suppress every nonzero twist relative to the untwisted logarithmic integral. Nothing uniform in the simultaneous weak-coupling and mesh limits is assumed.

The comparison generator \(G_{\rm curl}(f)\) uses the same signed quadratic readout on the three-color ordinary curl Gaussian alone. This controls only the stated **difference** of cumulants. No equality of finite-\(\beta\) laws, experimental estimate of a transfer gap, or original paper priority is claimed. Periodic zero modes themselves were previously studied by [Coste et al., NPB 262 (1985), 67–93](https://doi.org/10.1016/0550-3213(85)90064-1), and effects of the SU(2) logarithmic regime are discussed by [Asano–Nishimura, JHEP 11 (2023) 204, §3.3](https://arxiv.org/abs/2303.01008). The nonlinear source comparison below uses the joint compact limit above, not a new claim about the existence of torons.

## 2. A real spatial zero-mode sector with temporal fluctuations

A unitary Fourier decomposition in the *spatial* directions is legitimate in this Gaussian limit. Because the sources sum literally over the whole spatial slice, the quadratic \(F(f)\) splits into the spatial zero mode and all other spatial modes, with no cross terms between them. The nonzero spatial modes are identical and independent of the zero mode in both generators; their exact full factor cancels in the ratio, not from the observable or its Gibbs normalization. The calculation is equally an orthogonal projection onto spatial constants and its orthogonal complement in real space.

At zero spatial momentum and **nonzero temporal momentum** the curl map is wedge by the one nonzero time covector. Its image is precisely the three time-space orientations, with three independent color components each. On the original \(N\)-step circle the spatially averaged zero-mode electric part \(E_t\in\mathbb R^9\) therefore has covariance \((I-N^{-1}\mathbf1\mathbf1^\mathsf T)\otimes I_9\); its magnetic ordinary curl is identically zero. The constant harmonic part has coordinates \(H=(H_E,H_B)\) in the Electric and Magnetic orientation spaces, and contributes \(N^{-1/2}H\) on each time after unitary spatial averaging. Thus the complete spatial-zero part of the limiting signed mark is
\[
 \frac12\sum_t f_t\left(\left|E_t+\frac{H_E}{\sqrt N}\right|^2
                                      -\frac{|H_B|^2}{N}\right).
 \tag{2}
\]
The zero-spatial mode here includes all temporal frequencies of \(E_t\). It is not a zero physical Bohr projection, and does not remove all high absolute energies of the Wilson transfer. It keeps the curvature collective component that was previously uncontrolled, instead of subtracting it first.

Let \(c=\overline{(1-f)^{-1}}\). For one electric component, the conditional Gaussian \(E_t+H_E/\sqrt N\) is a standard real Gaussian restricted to the affine hyperplane with normalized sum \(H_E\). Tilting by \(\sum_t f_t X_t^2/2\) changes the unconstrained independent variances to \((1-f_t)^{-1}\); the normalized sum now has variance \(c\). The ratio of the density of that sum at \(H_E\) to its original density at \(H_E\) yields
\[
 \prod_t(1-f_t)^{-1/2}\,c^{-1/2}
       \exp\!\left[\tfrac12(1-c^{-1})H_E^2\right].
\]
This uses the actual affine hyperplane integral, including its scalar normalization; no singular density quotient on link configuration space is introduced. The factors outside the exponential are exactly what one gets at \(H_E=0\), hence cancel against the curl generator for each of the nine components. Magnetic terms in (2) leave \(\exp(-\bar f\,|H_B|^2/2)\). The full generator ratio has now been reduced to the harmonic expectation
\[
 \mathbb E\exp[(A|H_E|^2-B_f|H_B|^2)/2],\qquad
 A=1-c^{-1},\quad B_f=\bar f .
\]

## 3. Integrate the true harmonic angular variable

On the orientation plane \(u\wedge u^\perp\), the compression of the projector onto time-space forms has eigenvalues \(1,U,U\), where \(U=u_0^2\). For \(u\) not parallel to the time axis, take in \(u^\perp\) one vector in the span of \(u\) and the time unit vector, and two purely spatial vectors orthogonal to both. The corresponding wedge images have electric fractions \(1,U,U\); the possible aligned case is the continuous limit. The harmonic law has two independent such Gaussian color copies conditional on \(u,n\). Consequently
\[
 \mathbb E_H e^{(A|H_E|^2-B_f|H_B|^2)/2}
   =(1-A)^{-1}\mathbb E_u(1+B_f-(A+B_f)U)^{-2}.
\]
The sphere integral is exactly \((1-A)^{-1/2}(1+B_f)^{-3/2}\): evaluate the integral of \(e^{-x^\mathsf T M x/2}\) in Cartesian coordinates and in polar coordinates on \(\mathbb R^4\), for \(M=\operatorname{diag}(1-A,1+B_f,1+B_f,1+B_f)\), and divide by the same integral for \(M=I\). Substitution gives (1). In particular the two total harmonic orientation energies \(|H_E|^2/2,|H_B|^2/2\) have the independent Gamma\((3/2,1)\) joint law **after** this exact angular mixture, not conditional on a fixed \(u\). Treating them as independent before mixing generally gives the wrong answer.

## 4. What cancels, and the exact residual

Define the compact-minus-curl log generator
\[
 L(f)=\tfrac32\{\log\overline{(1-f)^{-1}}-\log(1+\bar f)\}.
\]
For \(f=\sum_{i=1}^k s_i f_i\) with all supports pairwise disjoint in anchor time, \(\overline{(1-f)^{-1}}=1+\bar f+\sum_{j\ge2}\overline{f^j}\). Every term of the final sum contains \(s_i^2\) for some \(i\). Therefore the coefficient of \(\prod_i s_i\) in \(L\) is zero for every \(k\), without a small-slab or large-time-separation approximation. More generally in the point-time functional derivatives the difference is supported on partial temporal diagonals. This all-orders statement is not a removal of contact terms from the unperturbed Wilson law.

A genuinely useful falsification uses only **two** slabs. Let \(f=s\,1_{\mathcal A}+t\,1_{\mathcal B}\), disjoint subsets (say intervals separated by a nonempty gap), with \(a=|\mathcal A|/N\), \(b=|\mathcal B|/N\). For real or complex \(s,t\) near zero the source difference is explicit. Writing \(m_j=a s^j+b t^j\), the mixed terms of degree three and four in \(2L/3\) are the mixed terms in \(-m_1m_2\) and \(-m_1m_3-m_2^2/2+m_1^2m_2\), respectively. Including factorials of derivatives,
\[
 \begin{array}{c|c}
 \text{connected derivative at }s=t=0 & \text{compact minus curl}\\ \hline
 \partial_s\partial_t L & 0\\
 \partial_s^2\partial_t L,\ \partial_s\partial_t^2 L & -3ab\\
 \partial_s^2\partial_t^2 L & -6ab(1-a-b).
 \end{array}
\]
For two separated quarter-period slabs the last value is \(-3/16\). Equivalently, varying an actual local signed coupling strictly within a slab changes the cross-slab covariance at first order in that tilt by an amount not seen in the matching unperturbed covariance; varying both adds the independent fourth derivative test. This is a difference between two connected responses and is not a negative lower bound for the actual covariance or its positive spectral measure.

There is also a uniform mixed **finite-tilt upper** in this exact weak-limit comparison. For \(|s|,|t|\le1/4\),
\[
 |L(s,t)-L(s,0)-L(0,t)|\le C ab\,|st|(|s|+|t|).
\]
Indeed set \(x=as/(1-s), y=bt/(1-t), d=as, e=bt\). The mixed difference consists of \(3/2\) times the difference of \(\log(1-X Y)\) and \(\log(1-D E)\), with \(X=x/(1+x)\), \(D=d/(1+d)\), and similarly \(Y,E\). The two product arguments have modulus uniformly less than one; \(|X-D|\le Ca|s|^2\), \(|Y-E|\le Cb|t|^2\), and the analytic logarithm is Lipschitz on that disk. The bound is independent of the spatial volume, the slab positions, and \(N\), **after** the fixed-lattice weak-coupling limit.

## 5. Physics fences and next test

If one subsequently refines at fixed physical period and fixed slab lengths, the fractions \(a,b\) converge. The literal sum \(\sum_{t,x_s} \beta h_p\) is the cell-volume quadrature of a bare field in units \(\beta h_p/\ell^4\) (mesh \(\ell\)). There is no further normalization of the cumulant difference in this ordered comparison; the fourth residual does not go to zero at separated macroscopic slabs. The individual compact and curl cumulants may require ultraviolet subtractions or fail to converge, and this is **not** an identification with the calibrated pinned stress. A slab repetition integrates temporal partial diagonals, which is why this remains consistent with cancellation at fully disjoint times. For fixed slab lengths and then large original physical period the exhibited difference is \(O(\text{length}(\mathcal A)\text{length}(\mathcal B)/\text{period}^2)\), not a genuine exponential spatial or temporal upper for the whole source. There is no assertion of a survival residue in the infinite period limit.

The curl-only transverse Maxwell control has ratio one. Matching its separated two-point or even wholly disjoint connected functions is therefore not evidence for a mass gap. The actual harmonic interpretation retains coherent curvature and does not turn short-scale agreement, a tiny absolute error, or suppression of a special source into a relative smallness claim. Hidden states and logarithmically soft spectral continua remain admissible controls: the calculation neither sees all physical energies nor supplies a positive Bohr upper. The new result rules out paying **repeated-slab four-copy nonlinear response** of the real weak-limit source from its separated two-point contact alone. If such a source comparison is to be used at weak coupling, it must separately pay partial temporal diagonals at the actual mesh and preserve the full calibrated source and both transfer-energy legs. The isotropic simultaneous limit, unchanged low positive Bohr weight, inverse-5/2 moment, and dense common mass threshold remain open.

The [fixture](verify-wilson-harmonic-slab-response.mjs) tests the Gaussian hyperplane determinant, angular compression and averaged powers, all-distinct cancellation and the nonzero quarter-slab residual through independent exact-algebra paths. It is neither a continuum simulation nor an external referee.
