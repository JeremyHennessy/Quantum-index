# Gap-free coupling-average bound for the actual Wilson rest response

December 15, 2026 UTC · Track A C/D1 · exact base 31fcfcd5539936d491a8ab97286168fddb53dce4. Ordered temporal limit at fixed spatial regulator, on the existing compact SU(2) cube tori. Research only.

**Result.** In the weak-coupling cell regime of the existing local energy guards, fix one original cell period \(\mathcal B\ge4\). Vary log coupling \(r=\log b\) through an interval \(I\) in the admitted regime. For the **complete signed, spatial-rest** commutator measure \(\mu_{r,\mathcal B}\), with no common-energy cutoff,
\[
 \int_I dr\int_{(0,\infty)}\frac{\mu_{r,\mathcal B}(d\omega)}{\omega}
 \ \le\ C(1+|I|),\qquad
 \int_I \mu_{r,\mathcal B}([\eta,2\eta])\,dr\le C(1+|I|)\eta .
\]
Constants are uniform in the spatial lattice size and original period in that scope, including a subsequently taken vacuum limit. No product-phase or vacuum gap is used. This gives absolute coupling-averaged **rest** suppression in the true interacting Wilson theory at large \(b\), not a fixed-coupling or moving stress estimate. A positive two-level control proves that this pressure mechanism alone cannot buy any uniformly higher inverse power across the included periods. The physical inverse-5/2 obligation is not closed.

## 1. Fixed original-period path and actual source

Use the [canonical Wilson identification and conventions](2026-12-12-wilson-collective-magnetic-fsum.md). Hold \(t_*=\sqrt{\kappa/\gamma}\) and the original period \(B=\mathcal B t_*\) fixed while varying \(\kappa=b t_*\), \(\gamma=b/t_*\). This is a variation of coupling, not a variation of the period of each trace. With positive plaquette potential \(P=\sum_p(1-\tfrac12\chi_1(U_p))\) and \(K=-\tfrac12\sum_e\Delta_e\), put
\[
 H(r)=e^{-r}K+e^r P,\qquad
 A(r)=\partial_r H=-e^{-r}K+e^r P,\qquad H''=H .
\]
Up to sign, \(A/\sqrt V\) is the full homogeneous signed cell operator. The additive identity used to make \(P\ge0\) does not affect its nonstatic matrix elements. For \(E_j>E_i\), the positive measure is
\[
 \mu_{r,\mathcal B}(d\omega)
 = V^{-1}\sum_{E_j>E_i}(p_i-p_j)|A_{ji}|^2\,\delta_{E_j-E_i}(d\omega),
 \quad p_i=Z^{-1}e^{-\mathcal B E_i}.
\]
Both \(H(r)\) and \(A(r)\) preserve the true Gauss space; the oscillator frequency \(\omega\) is an actual cell Hamiltonian difference. There is no bare electric or stochastic-frequency replacement.

Let \(f=-\log Z/(\mathcal B V)\). Differentiation of \(Z\) within each finite box on its original period gives
\[
 f'=\langle A\rangle/V,\qquad
 f''=\langle H\rangle/V-2\int_{(0,\infty)}\omega^{-1}\mu_{r,\mathcal B}(d\omega)
                -\frac{\mathcal B}{V}\operatorname{Var}(A_{\rm stat}).
\]
For clarity, the second derivative retains the \(H''\) contact term. In the integrated Duhamel variance, the two orders at unequal energies contribute \((p_i-p_j)/(E_j-E_i)\) each. For equal energies use the full exact block \(A_{\rm stat}=\sum_E\Pi_E A\Pi_E\), not only a chosen coordinate diagonal; it costs a nonnegative variance after division by \(V\). This is the ordinary static-response identity (see [Kubo's original response paper](https://doi.org/10.1143/JPSJ.12.570)), not a novel abstract identity. Here the affine forms have a common domain and the onsite heat traces are finite. In the eigenbasis \(A=-H+2bP\), so only its diagonal is unbounded and is controlled by the original trace of \(H^2\); the off-diagonal part is bounded at fixed box. One can differentiate by ordered Duhamel products at positive times for this analytic common-domain heat family, or regularize the heat times and use those bounds to remove the regularization. No Gauss degeneracies or common thermal energies are cut.

Integrate and discard only the positive static term:
\[
 2\int_I dr\int\omega^{-1}\mu_{r,\mathcal B}
 \ \le\int_I\langle H\rangle/V\,dr+f'(r_{\rm left})-f'(r_{\rm right}) .
\]
Replace neither endpoint by a different state or period. The [adaptive electric guard](2026-12-12-wilson-adaptive-electric-guard.md) and the [native local magnetic moment used in the collective f-sum](2026-12-12-wilson-collective-magnetic-fsum.md#1-actual-hamiltonian-source-and-period) give \(V^{-1}\langle K/b+bP\rangle\le C\) on the declared tori for large \(b\), bounded \(\log b/L\) and all \(\mathcal B\ge4\), with uniform constants when the geometric guard is uniform over \(I\). Since both terms of \(H\) are positive, \(|\langle A\rangle|\le\langle H\rangle\). The two ground-state-dependent endpoint susceptibilities need no bound: only their first derivatives, already paid, occur. This proves the inequalities, retaining the exterior and all interacting pairs. At fixed finite box, the true ground is unique by positivity improvement of the heat kernel upstairs (real bounded potential on a compact connected link manifold); covariance under gauge rotations and positivity make it physical. Take the vacuum limit by positivity/Fatou, not by interchanging an infinite-volume spectral limit. For \(\mathcal B\eta\ge c>0\) the forward shell satisfies the same bound up to \(1/(1-e^{-c})\); at fixed \(\mathcal B\) and \(\eta\downarrow0\) no such forward decay follows.

At each fixed finite box and fixed \(I\), the risk of a large shell is controlled **in coupling measure**: the Lebesgue length on which \(\mu_{r,\mathcal B}([\eta,2\eta])>\eta^{1-\epsilon}\) is \(O_I(\eta^\epsilon)\). Summing this over dyadic \(\eta\) is legitimate at that fixed regulator; it gives no information about a prescribed mesh and coupling trajectory lying in the exceptional windows. Also the estimate is in cell units; the physical amplitude and frequency conversion may amplify it. This bound does not use the spectral-flow gap from the exact strong-electric cooling theorem and does not conflict with its genuinely nonzero thermal lines.

## 2. Sharp limitation of energy-budget information

Take a local two-level control \(H_r=e^{-r}(2I+\sigma_z)+e^r(2I-\sigma_z+\delta\sigma_x)\), \(0<\delta\le1/4\). Both pieces are positive, \(H''=H\), the energy density and first derivative are uniformly bounded on a fixed \(r\)-interval, and an extensive independent array of these cells has the same normalized local spectral measure. Write \(h=(\delta e^r,0,e^{-r}-e^r)\) for its traceless coefficients. The positive gap is \(2|h|\); the transition amplitude of \(H'\) is \(|h\times h'|/|h|=2\delta/|h|\). On \(|r|\le\delta\) the gap is comparable to \(\delta\), while the normalized source weight is bounded below by a positive constant times \(\tanh(\mathcal B|h|)\). The same interval contributes \(\gtrsim \delta^{1-p}\) to the coupling-integrated inverse-\(p\) moment in the vacuum (or \(\mathcal B\gtrsim1/\delta\)). Thus no universal higher inverse power \(p>1\) follows from the energy and derivative budget uniformly in the allowed periods. At fixed \(\mathcal B\) the same test gives a lower \(\gtrsim \mathcal B\delta^{2-p}\) for small enough \(\delta\), contradicting \(p>2\). At \(r=0\), the vacuum inverse first moment already grows as \(1/\delta\), despite the averaged bound. Concrete failure occurs without changing the period, using a static diagonal weight, or hiding the excited state. This is a comparator, not a claim about Wilson's own avoided crossings.

For free transverse Maxwell, each real transverse oscillator of frequency \(\xi(k)\) has signed source \(H'=\pm(\xi/2)(a^2+(a^\dagger)^2)\) under the same reciprocal kinetic/magnetic scaling. At spatial rest the true transition lies at \(2\xi(k)\). Its comb weight is \((\xi^2/2)\coth(\mathcal B\xi/2)\) from the exact geometric Gibbs series. In three dimensions \(\xi(k)\asymp |k|\) at the origin and a dyadic momentum annulus has volume comparable to \(\eta^3\), so the rest shell scales as \(\eta^5\) in vacuum and \(\eta^4/\mathcal B\) at fixed positive period as \(\eta\to0\) (thermodynamic limit first). Even this gapless example satisfies the claimed average test; the rest inverse-fifth vacuum comparison diverges logarithmically. This is the Maxwell signed lattice-energy comparator, not a claim that the exact conformal stress trace of continuum Maxwell is nonzero. It must not be conflated with a moving invariant-mass measure after integration over spatial momenta.

Logarithmically softened spectra and hidden neutral modes are not ruled out. Correlated exterior contributions are included in the actual original trace, but no separate bound on their conditional means follows. The aggregate energy bound does not exclude coherent curvature, rare normalized amplification or perimeter attenuation and has no pointwise physical mechanism for separating them. Next: seek extra source-specific structure beyond the pressure/first-response budget, or a genuinely quantitative control on how the remaining Wilson weight concentrates along the prescribed physical coupling path; do not assume absence of narrow response windows.

[Exact arithmetic controls](verify-wilson-coupling-average-rest-response-2026-12-15.mjs): 504 positive pair-orientation checks, 6,072 rational two-level determinant checks, 319 exact finite oscillator partial sums, and 47 independently counted rational lattice subannuli. These validate constants/signs and falsification mechanisms; the actual Wilson bound uses the cited interacting guard and the original trace.
