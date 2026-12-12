# A second-order physical propagation bound for compact Wilson link dynamics

2026-12-12 UTC · Track A D1 · exact base 9d970c7710f58e58b63dccd108acf21c4a39fd41 · additive research only.

**Result.** For the actual compact, interacting SU(2) Wilson Hamiltonian at fixed spatial spacing ℓ, the full local electric-plus-magnetic thermal source has a real-time commutator cone with speed at most \(e\,\ell\sqrt{12\gamma/\kappa}\), where the electric coefficient is \(1/(2\kappa)\) and the magnetic coefficient is γ per plaquette. The former general small-interaction norm gave \(32e\ell\gamma\). The square-root dependence comes from a two-stage non-Abelian rotor equation for the true physical dynamics, not from a harmonic replacement or truncating the high electric-energy spectrum. It removes the spurious inverse-coupling divergence of that velocity upper in the usual Hamiltonian scaling. When the new cone is strictly subluminal it extends the proven absolute O(δ) shell bound and annular null exclusion to parameters the old bound did not qualify. This does not show a strict unit-light-cone margin on the isotropic continuum trajectory or settle the scalar inverse-5/2 moment.

## 1. Original compact Wilson Hamiltonian, not a sampling dynamics

Use the exact time-refinement comparison of the [spread electric guard](2026-12-12-wilson-electric-guard-light-front.md), at a finite nonaliasing spatial cubic torus. On the raw product of compact group link Hilbert spaces put
\[
 H=H_E-\gamma\sum_p w_p,\quad H_E=(2\kappa)^{-1}\sum_e C_e,
 \qquad w_p=\tfrac12\Re\operatorname{Tr} U_p.
\]
Here \(C_e=-\Delta_e\) on the unit SU(2) three-sphere, and the \(U_e\) act as unitary matrix multiplication on the link variable, extended with a two-dimensional matrix auxiliary space. All compact spatial plaquettes are present, and there is no selected-field, electric, volume or energy cutoff in H. The physical Hamiltonian is the restriction to the full Gauss projector. Use the same κ,γ native temporal scaling and original period B as in the preceding construction. The trace/moment results there apply in the mesh-first temporal limit, followed by spatial thermodynamic comparison; no claim changes the order.

Let \(T_a=i\sigma_a\) be the three skew-Hermitian orthonormal Lie generators (a is an axis index only in this paragraph), \(D_e^a\) the left translation derivative \(f(g)\mapsto f(e^{sT_a}g)\), \(L_e^a=-iD_e^a\), and \(S_a=-iT_a=\sigma_a\). Then \([L_e^a,U_e]=S_aU_e\), \(C_e=\sum_a(L_e^a)^2\), and each \(L_e^a\) commutes with the on-link Casimir. These are ordinary rotor identities in the [Wilson Hamiltonian normalization](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395), with Casimir \(j(j+2)\). Because the magnetic terms are multiplication operators, the exact matrix identity on smooth functions is
\[
 [H,U_e]=A_e U_e,\qquad
 A_e=\frac{2\sum_a S_a L_e^a-3I}{2\kappa}.
 \tag{1}
\]
To verify it, \([C_e,U_e]=\sum_a(L_e^aS_aU_e+S_aU_eL_e^a)\). Move the second \(L_e^a\) through \(U_e\) and use \(\sum S_a^2=3I\). \(A_e\) is self-adjoint as a direct sum of finite Hermitian matrices on the link Peter–Weyl spaces tensored with the auxiliary carrier. It is not replaced by a uniform norm on those spaces.

## 2. Two-stage commutator propagation

Fix a bounded local scalar B that preserves Dom H and has bounded commutators with the \(L_e^a\), supported in link set S. A bounded local magnetic plaquette sum and a finite Casimir-cutoff approximation to a local Hamiltonian density both qualify. Write \(U_e(t)=\alpha_t(U_e)\) and \(L_e^a(t)=\alpha_t(L_e^a)\) for the actual raw dynamics, and set
\[
 x_e(t)=\|[U_e(t),B\otimes I]\|,\qquad
 l_e(t)=\sum_a \|[L_e^a(t),B]\|.
\]
There are two different evolution identities. First, \(U_e'(t)=iA_e(t)U_e(t)\) by (1). The unbounded coefficient acts by **left unitary propagation**; its norm does not appear. For \(W_e(t)=U_e(t)U_e(0)^*\), differentiate \(W_e(t)^*[U_e(t),B]\): the two copies of the homogeneous coefficient cancel. The inhomogeneous term is \(iW_e(t)^*[A_e(t),B]U_e(t)\), so for t≥0
\[
 x_e(t)\le x_e(0)+\kappa^{-1}\int_0^t l_e(s)\,ds.
 \tag{2}
\]
Second, \(i[H,L_e^a]\) is just the bounded magnetic angular force: the derivative of each spatial plaquette containing that link, with sign determined by orientation. The canonical one-link terms do not appear. Differentiating a literal plaquette product inserts a single fixed matrix \(T_a\) of norm one. The normalized partial trace and taking the real Hermitian part are contractions; the Leibniz rule for a commutator of four time-evolved link matrices bounds the result by \(\sum_{f\in p}x_f(s)\) even for an inverse link, using \([U_f^*,B]=-U_f^*[U_f,B]U_f^*\). Thus
\[
 l_e(t)\le l_e(0)+3\gamma\int_0^t \sum_{p\ni e}\sum_{f\in p}x_f(s)\,ds .
 \tag{3}
\]
Constants include all three axes and all actual plaquettes. No rearrangement of the matrices inside the Wilson loop is used.

For domain precision, on this finite torus Dom H is the \(H^2\) Sobolev domain of \(H_E\). Every smooth coordinate multiplier and every finite central local label cutoff preserves that domain, as do \(\alpha_t(U_e)\) and the actual time unitaries. On it, \(L(t)-L\) is the strong integral of the bounded magnetic force; hence its bounded commutator extension exists. The \(W_e^*[U_e(t),B]\) identity differentiates on Dom H, since all bounded terms in the product preserve it and unbounded A acts there. Integrating and extending by density proves (2). For arbitrary t≤0 apply the reversed-time integral with absolute time. This is a commutator bound on the raw space before imposing Gauss; \([H,\Pi]=0\) and the final observations commute with \(\Pi\). The intermediate link fields are *not* asserted physical. Contrast the general interaction-picture [Nachtergaele–Sims bound](https://arxiv.org/abs/1410.8174), and the [oscillator Weyl bound of Nachtergaele–Raz–Schlein–Sims, Theorem 3.1](https://arxiv.org/pdf/0712.3820#page=10); (1)–(3) use the interacting compact rotor and no linear oscillator evolution.

## 3. Solve the actual bounded comparison and recover the electric observable

Use periodic Euclidean link-midpoint distance, and \(\mu>0\). Put \(X(t)=\sup_e e^{\mu d(e,S)}x_e(t)\) and \(L(t)=\sup_e e^{\mu d(e,S)}l_e(t)\). Each link meets four plaquettes and each plaquette has four links, with midpoint span at most ℓ, so the weighted sum in (3) is at most \(16 e^{\mu\ell}X(s)\). At t=0 both commutators are supported in S; thus their weighted initial suprema are local constants. Positive Volterra iteration gives
\[
 X(t)\le X(0)\cosh(\Omega|t|)+L(0)(\kappa\Omega)^{-1}\sinh(\Omega|t|),
\quad
 L(t)\le L(0)\cosh(\Omega|t|)+\kappa\Omega X(0)\sinh(\Omega|t|),\quad
 \Omega=\sqrt{48\gamma e^{\mu\ell}/\kappa}.
 \tag{4}
\]
One can verify (4) by the exponential factorial series after iteration; on a finite torus the bounded Volterra remainder tends to zero, with resulting constants independent of volume. Positive coupling is assumed; zero coupling gives independent link statements directly. Taking μ=2/ℓ gives \(v_{\rm el}=\Omega/\mu=e\,\ell\sqrt{12\gamma/\kappa}\). Each transfer of the comparison between nearby links uses **both** the angular force and the angular derivative step. Bounding only the magnetic generator as an arbitrary bounded interaction loses that structure and gives the earlier larger speed.

To control the electric source on the left, cap each electric term at j≤R, keeping its exact \(\epsilon_j=j(j+2)/(2\kappa)\) within the window. Its exact Peter–Weyl kernel is
\[
 k_R(g)=\sum_{j\le R}(j+1)\epsilon_j\overline{\chi_j(g)},\qquad
 C_e(2\kappa)^{-1}\mathbf1_{j_e\le R}=\int k_R(g)\,\mathcal U_e(g)\,dg
\]
with \(\mathcal U_e(g)\) the raw group left action (the inverse convention is harmless here). The central cap and its translate commute with Gauss. Haar character \(\|\chi_j\|_1\le1\) gives \(\|k_R\|_1\le C(1+R)^4/\kappa\). Every g is a direction rotation of angle at most π, so the unitary Duhamel commutator inequality gives \(\|[\alpha_t(\mathcal U_e(g)),B]\|\le\pi l_e(t)\). Its domain hypothesis follows by closing the commutator on Dom H, a core for each \(L_e^a(t)\) and any direction sum (the original Casimir spectral cutoffs are a core, and \(e^{itH}\) preserves Dom H). Thus the left electric cap costs only the stated polynomial rank price, not a volume or energy dependent speed. The left magnetic terms are directly controlled by (4) and their finite plaquette support.

Take \(B=F_R\), the local signed complete Hamiltonian-density mark with capped electric terms and original magnetic multipliers as in the [spread guard result, §4](2026-12-12-wilson-electric-guard-light-front.md#4-pass-the-real-time-estimate-through-the-full-unbounded-mark). Its \(X(0)\) is \(O((1+R)^2)\); \(L(0)\) is bounded independently of R, since the electric cap commutes with the link rotations and the magnetic derivatives are bounded. The resulting commutator bound for two copies of the full cap, on either raw or physical space, is \(\min(2\|F_R\|^2,C(1+R)^6\exp[-\mu(|x|_{\rm tor}-v_{\rm el}|t|)])\), with the displacement-to-support mismatch absorbed into C. No assertion is made that the corresponding **unbounded** commutator is bounded in operator norm.

Instead use the genuine B≥B₀ projected Gibbs local moment from the spread electric guard, uniform in spatial volume at the fixed parameters. It gives \(\|F-F_R\|_{2,B,L}\le C_c e^{-cR}\) for arbitrary fixed c, and both original thermal quadratic norms are uniformly bounded. Cauchy–Schwarz and stationarity control the two real-time commutator products by the same approximation price. With \(R=\lceil\mu(|x|_{\rm tor}-v_{\rm el}|t|)\rceil\) outside the cone and c≥1, absorb the polynomial in half the exponential. Thus the **original uncut signed-source** commutator satisfies
\[
 \big|\langle[F_0,\alpha_t(F_x)]\rangle_{B,L}\big|
 \le C\min(1,\exp[-(\mu/2)(|x|_{\rm tor}-v_{\rm el}|t|)]) ,
 \tag{5}
\]
in the stated thermal law. Inside the cone the bound is the actual uniform quadratic moment. It retains all common energies and source interference, and is independent of any exterior-field conditioning or global heat trace.

## 4. Consequence and hard limitation

If \(v_{\rm el}<1\), the exact same annular detailed-balance divisor and periodized half-wave kernel from the [original Wilson commutator estimate](2026-12-12-wilson-commutator-light-front.md#3-the-absolute-original-source-upper-bound) apply to (5), with a strictly positive speed margin. The resulting positive full electric-plus-magnetic shell mass is O(δ) after the time-mesh-first and spatial thermodynamic limits, uniformly in finite periods at or above B₀, with no measured annular null atom. This is new parameter coverage, not a stronger conclusion for already-qualified parameters. For example at ℓ=1, γ=1 and κ=1000, the new speed upper is approximately 0.298 while the old upper is approximately 87, so this calculation qualifies a region the original bound cannot. Those are proof bounds, not asserted measured velocities.

For the usual Hamiltonian weak-coupling scales κ proportional to ℓ/g² and γ proportional to 1/(g²ℓ), \(v_{\rm el}\) is order one whereas the previous bound scales as g⁻². But the numerical constant and source normalization do not by themselves establish a strict margin at the real relativistic front or the whole isotropic transfer limit. In particular \(\kappa\gamma\) may diverge in this comparison; no magnetically weak Gibbs cluster condition was used. Exact Maxwell light speed already falsifies deriving the actual full front merely from a strict transport margin. Independent ultraviolet/source-normalization, coherent-curvature, log-soft, hidden neutral channels and rare relative-error controls still stand. The physical scalar inverse-5/2 moment and dense-family mass gap are open. A decisive next step is a gauge-invariant, source-weighted front amplitude or a sharp velocity/dispersion correction in the genuine isotropic law, not replacing it with an artificial slower detector.

[Reproducible checks](verify-wilson-rotor-second-order-cone.mjs) independently reconstruct the exact quaternion differential identity and Casimir commutation, each cubical dependency distance and count, the weighted time series, and the local rank-cost formula. These are finite arithmetic checks, not quantum many-body simulations or an external referee result.
