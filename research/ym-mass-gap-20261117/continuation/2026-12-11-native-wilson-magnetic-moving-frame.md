# Regular magnetic transitions split into bounded source rotation and a near-resonant debt

December 11, 2026 UTC · Track A C/D1 · base 682e916fe016acbd795bfa6d90b6e6e439591288.

**Result.** In the actual momentum-resolved Wilson compressed transfer of the preceding comparison, regular magnetic transitions above an arbitrary **physical energy-difference** scale can be paid in an exact moving frame. Their contribution to the derivative of the original marked Lorentzian frequency test is bounded by its square-root weight times a same-period magnetic norm, with **no inverse frequency-window width**. The remaining clock change is exactly the near-resonant part of the true regular magnetic score, including zero-detuning blocks. This is not an upper bound on that surviving part or on the original stress spectral weight.

## 1. Use the actual retained transfer and source

Work at an admitted finite isotropic Wilson page with its original period N and actual spacing a. As in the [literal site compression](2026-12-11-native-site-compressed-regular-magnetic.md), fix the momentum-preserving midpoint projection Q while varying a real translation-invariant bounded spatial Wilson action direction W. On the retained midpoint support write
\[
 A_\theta=Q R_\theta R_\theta^*Q,\quad R_\theta=R_0 e^{\theta W/2},
 \qquad A_\theta'=A_\theta^{1/2}V_\theta A_\theta^{1/2},\quad
 V_\theta=U_\theta W U_\theta^*.
\]
Here \(U_\theta\) is the polar support isometry of \(QR_\theta\). The word “magnetic” refers to this actual polar score, not \(QWQ\) in an unmatched chart. A separate pressure derivative can include the [positive virtual excursion](2026-12-11-native-site-compressed-regular-magnetic.md#4-an-exact-regular-magnetic-response-comparison-separate-from-spectral-decay); it is not substituted for the present transition measurement. Compact injectivity holds on the retained support for every finite theta, and no unbounded inverse of \(A_\theta\) is used.

Put \(H_\theta=-a^{-1}\log A_\theta\), with any scalar vacuum shift immaterial. The **times in the filter below are real times of this physical transfer**. They are not lattice-update times, auxiliary electric labels, or spatial frequencies. Use
\[
 z_\theta=A_\theta^\ell B_\theta A_\theta^r/\sqrt{\operatorname{Tr} A_\theta^N},\qquad
 \ell+c+r=N/2,\quad \ell,r>0,
\]
with the complete genuine site block of length c transported on its two ends by the exact polar isometry. \(B_\theta\) includes its physical coefficients, sign and any actual theta dependence; holding it fixed across different original laws is not assumed. The source's same-period norm is \(S_\theta=Z_\theta^{-c/N}\|B_\theta\|_{S_{N/c}}\). Genuine separated four-copy control is one way to pay it for \(c=N/4\); the result does not make it uniform automatically. Work in a fixed physical momentum sector of the Hilbert–Schmidt packets and use the chosen Lorentzian \(f_\delta(q)=\delta^2/((q-\xi)^2+\delta^2)\) of the relative clock \({\cal Q}_\theta\) at time ah. Set \(J_\theta=\langle z_\theta,f_\delta({\cal Q}_\theta)z_\theta\rangle\).

## 2. An exact bounded moving frame, with the near resonance retained

Fix a real even smooth \(\chi\), equal to one on \([-1,1]\), zero off \((-2,2)\), taking values in [0,1]. For a physical threshold \(\eta>0\), let \(V_{\mathrm{s},\theta}=\chi(\operatorname{ad}_{H_\theta}/\eta)V_\theta\). A Fourier multiplier of the Hamiltonian adjoint action is defined by integrating the genuine unitary group \(X\mapsto e^{itH_\theta} X e^{-itH_\theta}\) against the scalar Fourier kernel; no assumption that \(H_\theta\) is bounded is made. Set
\[
 K_\theta =g_{a,\eta}(\operatorname{ad}_{H_\theta})V_\theta,\qquad
 g_{a,\eta}(\omega)=
 \frac{1-\chi(\omega/\eta)}{2\sinh(a\omega/2)}
\]
with zero value on \(|\omega|\le\eta\). This multiplier is real and odd, hence \(K_\theta^*=-K_\theta\). Its exact identity is
\[
 A_\theta'=[K_\theta,A_\theta]+ A_\theta^{1/2}V_{\mathrm{s},\theta}A_\theta^{1/2}. \tag{1}
\]
Indeed in the actual transfer basis, \(\lambda_j-\lambda_i=2\sqrt{\lambda_i\lambda_j}\sinh(a(E_i-E_j)/2)\). Multiplication by this exact factor cancels only the indicated far-frequency denominator. The commutator has no diagonal, and degenerate blocks remain in the residual. This is a physical-frequency transport calculation, not an assumed spectral decomposition of the stress channel.

The multiplier costs at most \(C_\chi/(a\eta)\) on every Schatten class used here, including operator norm. For a direct proof set \(b=a\eta,\ x=\omega/\eta\). The normalized function \(b(1-\chi(x))/(2\sinh(bx/2))\) is zero on \([-1,1]\), bounded by \(1/|x|\) off that interval, and its derivative is bounded by \(C_\chi/(1+x^2)\) there, uniformly in b>0. The derivative claim follows by writing the derivative outside the cutoff transition as \(b^2\cosh(bx/2)/(4\sinh^2(bx/2))\); multiplying by \(x^2\) gives a bounded function of \(bx/2\). A uniform \(H^1(\mathbb R)\) norm bounds the Fourier \(L^1\) norm by Cauchy–Schwarz and Plancherel. Scaling the argument does not change the \(L^1\) cost of the inverse transform, and the displayed factor \(1/(a\eta)\) accounts for the rest. The real-time unitaries commute with every \(A_\theta\) power, so the same estimate applies with genuine thermal powers on either side. It remains valid at arbitrarily high common energies.

This is a filtered-unitary construction in the sense of the classic [Hastings–Wen continuation](https://arxiv.org/abs/cond-mat/0503554) and [Bachmann–Michalakis–Nachtergaele–Sims, Proposition 2.4 and Corollary 2.8](https://arxiv.org/pdf/1102.0842#page=5). Their gapped projector continuation and locality theorem are not hypotheses or conclusions here. The explicit finite-transfer hyperbolic factor in (1), with a **nonzero low-frequency residual kept** and a true signed thermal-source cost below, is the application. No spectral gap, quasi-locality or abstract novelty of a filtered rotation is asserted.

The uniform-on-compact-theta bounded \(K_\theta\) generates a unitary moving frame \(O_\theta\) by \(\partial_\theta O_\theta=K_\theta O_\theta\). One can use the bounded strongly measurable ordered integral, first on vectors. Measurability follows by positive-support regularized polar factors and real heat powers; these approximate the adjoint-action unitaries strongly at each theta (on the fixed retained support), then use dominated integration. The polar score is a strong limit of bounded regularizations \( (A_\theta+\epsilon)^{-1/2} (QR_\theta) W (QR_\theta)^* (A_\theta+\epsilon)^{-1/2}\). Differentiating \(O_\theta^* A_\theta O_\theta\) cancels the first term of (1) exactly. Thus the reduction is a legitimate finite flow, not a claim that far matrix elements of the *original source* vanish. In the moving frame the source is \(O_\theta^* z_\theta O_\theta\); it cannot be silently left unchanged.

## 3. A same-period bound with no inverse window width for the hard part

For each finite theta and \(\gamma\in(0,\min(\ell,r,N/2)]\), let \(p=N/\gamma\) and
\[
 D_{\gamma,\theta}=\| (V_\theta-b_0 I) A_\theta^\gamma \|_{S_p}/Z_\theta^{\gamma/N},
\]
where \(b_0\) is an arbitrary real constant. The constant is killed by g. From Hölder on the left or right actual blank of the **original** marked packet,
\[
 \|[K_\theta,z_\theta]\|_2
       \le 2 S_\theta C_\chi (a\eta)^{-1} D_{\gamma,\theta}.               \tag{2}
\]
The heat removed from each participating blank is only \(\gamma\); no inverse heat, short reference period, or difference of common-energy denominators is used. The analogous one-sided ideal on the hard-compressed site is genuinely interpretable with the actual site multiplier:
\[
 D_{\gamma,\theta}^p
   \le \operatorname{Tr}(|W-b_0 I|^p C_{\infty,\theta}^N)/Z_{\infty,\theta}
\]
by \(U_\theta^*A_\theta^\gamma=C_{\infty,\theta}^\gamma U_\theta^*\), projection contractivity, and [Araki–Lieb–Thirring](https://doi.org/10.1007/BF01045887). The trace is at the real compressed period. The [preceding one-step ideal comparison](2026-12-11-native-site-compressed-regular-magnetic.md#4-an-exact-regular-magnetic-response-comparison-separate-from-spectral-decay), applied to the bounded single insertion \(|W-b_0 I|^p\), also bounds its difference from the uncompressed original thermal moment by \(2N d_\theta\|W-b_0 I\|^p\). This supplies a genuine source-weighted template for usual signed magnetic changes; it does not bound the extensive potential or its moment independently.

On Hilbert–Schmidt packets let \({\cal K}(X)=[K_\theta,X]\); it is skew-adjoint. By exact conjugation covariance of the ratio and the Lorentzian, the **hard-generator part** of the derivative of the spectral test (with the physical \(z_\theta\) held at that instant) is
\[
 \langle z_\theta,[{\cal K},f_\delta({\cal Q}_\theta)]z_\theta\rangle
      =-2\operatorname{Re}\langle [K_\theta,z_\theta],
                               f_\delta({\cal Q}_\theta)z_\theta\rangle .
\]
The regularized bounded ratio derivative is linear in the two current product derivatives; taking the same strong limits as in the [native clock derivative](2026-12-11-native-wilson-magnetic-clock-derivative.md) justifies this decomposition at the fixed input even on compact levels accumulating at zero. Equivalently evaluate the hard term on the exact curve \(e^{sK_\theta}A_\theta e^{-sK_\theta}\) at s=0. Since \(0\le f_\delta\le1\), (2) now proves
\[
 \boxed{\quad |\partial_\theta J_\theta|_{\rm hard\ clock}
     \le \frac{4 C_\chi}{a\eta}\, S_\theta D_{\gamma,\theta}\sqrt{J_\theta}.
       \quad}                                                           \tag{3}
\]
For a physical change \(\theta=ag\), the corresponding bound in g is \(4C_\chi S_\theta D_{\gamma,\theta}\sqrt{J_\theta}/\eta\), independent of the narrower source-window width delta. The entire source derivative is still present; if differentiable, its contribution after conjugating is the signed variation \(z_\theta'-[K_\theta,z_\theta]\). The actual regular derivative of the source and the equilibrium normalization are therefore not replaced by an unrelated source or assumed to cancel.

The **only** remaining clock derivative is the half-step-row derivative with the effective \(V_{\rm s,\theta}\) from (1), whose entries have \(|E_i-E_j|\le2\eta\). The [previous two-sided resolvent budget](2026-12-11-native-finite-magnetic-rare-matching.md#1-actual-finite-variation-of-a-normalized-frequency-test) applies to it with the actual \(S_{N/\gamma}\) sandwich norm of that filtered score (\(\gamma\) may be chosen small enough for both guards). That bound may still cost \(h/\delta\). This is a quantitative reduction: hard regular edges no longer impose a defect singular in delta, even when the selected common thermal energies are arbitrarily high. It is **not** a \(\delta\)-uniform bound on the total response. Letting \(\eta\) shrink need not help, and a frequency filter of a regular score is not a proof that the remaining score or its correlated exterior part is small.

## 4. Mandatory controls and next decision

At a two-level pair with \(|E_i-E_j|=3\eta\) and fixed offdiagonal score, the corresponding rotation coefficient approaches \(1/(3a\eta)\) as \(a\eta\downarrow0\); the \(\eta^{-1}\) cost is genuinely necessary in this class. For strictly commuting V, the generator K is identically zero, but a difference of two diagonal score values still changes their relative frequency. Hence a bounded analytic continuation or uniformly small off-band rotation does not suppress ordinary low-detuning spectral transport. The [actual compact anisotropic action derivative](2026-12-10-wilson-magnetic-derivative-low-band.md) has explicit nonzero weights in such shrinking positive bands; transforming its site score by the exact polar unitary does not change those frequencies. It is a falsification control on universal magnetic suppression, not on an additional verified cancellation of the native isotropic stress. The [regular rotor retained-marginal counterexample](2026-12-11-wilson-rotor-retained-magnetic-score.md) still rules out replacing this low score by the independent conditional local fluctuation. Maxwell, logarithmic/gapless weight, hidden hot states, gauge constraints, coherent curvature, sign cancellation and source normalization remain in force.

**Next decisive test:** Price the **genuine near-resonant** relative magnetic response against the original signed stress and the unresolved ambient covariance, or exhibit a verified native orientation cancellation of that exact block. Do not broaden the computation of hard rotations or optimize isolated microscopic coefficients. The original inverse-5/2 moment, nonstatic threshold, common mass gap and existence remain open. No manuscript readiness or scientific-priority change.

**Verification.** [Reproduction](verify-native-wilson-magnetic-moving-frame.mjs) checks 648 noncommuting matrix cases of the hard/soft derivative, exact relative-clock commutator and normalized signed source derivative, 64 scaled kernel checks, five finite joint-source rotations and nine sharp inverse-scale tests. These are algebraic/numerical controls, not a proof on the isotropic continuum or independent referee review.