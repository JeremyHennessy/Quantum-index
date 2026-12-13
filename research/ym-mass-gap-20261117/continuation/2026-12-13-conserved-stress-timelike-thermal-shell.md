# A genuine conserved stress admits timelike thermal weight right down to the null boundary

2026-12-13 UTC · Track A C/D1 · exact base c29896f724d2dceb83ebe2072a4d49f6abb5d7b3 · local relativistic thermal comparator, not the native Wilson theory.

**Result and decision.** A theory with a gapped vacuum and an exactly conserved, translation-generating local stress can still have a strictly positive **timelike** near-null trace density at every finite thermal period. Two distinct massive fields and a fixed local tensor improvement suffice. The exact cutoff/period test on one fixed momentum annulus has size
\[
 B^{-3/2}e^{-Bm_1}\epsilon^{1-p}
\]
for the positive shell \(\epsilon\le \omega^2-k^2\le2\epsilon\) weighted by \((\omega^2-k^2)^{-p}\), \(B\) large and \(B\epsilon\le1\). Thus fixed-window suppression as the period grows does **not** give an all-shell majorant. The vacuum invariant trace of this same example is gapped and pays every soft inverse moment. This is a genuine order-of-limits test, not a counterexample to the vacuum Ward budget or to the prescribed homogeneous Wilson stress. A separate Wilson-specific bound must justify treating the finite-period soft line or taking the period limit before the unbounded summation.

The [equal-mass Maxwell thermal calculation](2026-12-07-scalar-thermal-scattering-gapped-control.md) concerns a non-stress scalar action mark on the **spacelike** side. The [prior conserved phase-mixture falsifier](2026-12-03-translation-generating-ward-phase-mixture-falsifier.md) instead concerns actual vacuum phase mixing of arbitrarily small masses. Here both masses are fixed positive, the vacuum has a common threshold, the source is a literal conserved stress trace, and the occupied-to-occupied contribution is timelike with true \(\omega>0\). A pure scalar improvement is included as a different outcome. No novelty is claimed for unequal-mass thermal bubble kinematics.

## 1. One exact local stress and its charges

Use signature \((+---)\), two independent real Klein–Gordon fields \(\phi_1,\phi_2\) of fixed masses \(0<m_1<m_2\), ordinary vacuum Fock normal ordering, and the sum of their canonical symmetric stresses \(T^{\rm can}\). The vacuum Hamiltonian has gap \(m_1\). At finite \(B>0\), use the actual free-field KMS state; equivalently start with normalized full Gibbs traces on periodic spatial boxes and take the thermodynamic limit of local smeared Wick correlations at fixed \(B\). The Bose distributions are those of the original two fields, not a one-particle truncated trace. Both masses are positive, so standard finite-volume sums converge to the continuum Wick formulas; thermal parts are dominated by exponential tails and separated or smooth vacuum tests by the usual massive propagator estimates.

Define a real symmetric mixed tensor
\[
 J_{\mu\nu}=:\partial_\mu\phi_1\,\partial_\nu\phi_2
                +\partial_\nu\phi_1\,\partial_\mu\phi_2:,\qquad
 j=J_\alpha{}^\alpha,\quad D=\partial^\alpha\partial^\beta J_{\alpha\beta}.
\]
Let
\[
 I_{\mu\nu}=\partial_\mu\partial^\alpha J_{\alpha\nu}
 +\partial_\nu\partial^\alpha J_{\alpha\mu}
 -\Box J_{\mu\nu}-\partial_\mu\partial_\nu j
 -\eta_{\mu\nu}(D-\Box j),\qquad
 T=T^{\rm can}+\xi I ,
 \tag{1}
\]
where \(\xi\ne0\) is fixed (with the appropriate fixed inverse mass-squared units). This is a local double-divergence improvement of the linearized Einstein form. The familiar improved-tensor precedent is [Callan–Coleman–Jackiw](https://www.sciencedirect.com/science/article/pii/0003491670903945); conservation and the charge property of the specific mixed improvement used here follow directly. Commuting derivatives gives \(\partial^\mu I_{\mu\nu}=0\) without equations of motion and
\[
 I_\mu{}^\mu=-2D+2\Box j .
\]
The \(00\) row contains only spatial total derivatives: the double-time \(J_{00}\) and time-space \(J_{0i}\) terms cancel, leaving \(\Delta_{\rm sp}(J_{00}-j)-\sum_{ij}\partial_i\partial_jJ_{ij}\). In \(I_{0i}\) the two pure-time terms cancel and all remaining terms contain a spatial derivative. Thus these terms do not change the translation generators (also as smeared local charges, using locality against spatial cutoff derivatives). Positivity, locality, Hermiticity and the canonical charges are unchanged by the improvement. It respects common simultaneous field reflection, but not the two separately imposed species flips; we do not impose those extra source symmetries. This distinction is material: imposing separate species reflection on the stress would forbid the mixed form factor. The example demonstrates insufficiency of conservation and actual charges **alone**, not admissibility of this improvement in Yang–Mills.

## 2. The actual trace form factor on a finite-temperature timelike channel

Write \(q=(\omega,\mathbf k)\), \(k=|\mathbf k|>0\), \(\omega>0\), and denote \(u=q^2=\omega^2-k^2\) here, **not** the vacuum scalar shell measure \(\sigma(ds)\) of the project. Let \(p\) be an incoming mass-\(m_1\) momentum and \(p'=p+q\) be an outgoing mass-\(m_2\) momentum. Put \(\Delta=m_2^2-m_1^2>0\). In relativistic single-particle normalization (the factors \(1/(2E)\) are included in the phase-space measure), the mixed \(J\) form factor is \(p_\mu p'_\nu+p_\nu p'_\mu\). The canonical stresses preserve the species and cannot cancel this mixed transition. The trace of (1) on it is
\[
 {\cal M}(u)
 =4\xi[(p\cdot q)(p'\cdot q)-u(p\cdot p')]
 =\xi\{\Delta^2-2u(m_1^2+m_2^2)+u^2\}
 =\xi\,\Lambda(u).
 \tag{2}
\]
In fact \(2p\cdot q=\Delta-u,\ 2p'\cdot q=\Delta+u,\ 2p\cdot p'=m_1^2+m_2^2-u\). Thus \({\cal M}(0)=\xi\Delta^2\ne0\); the trace does not acquire an invariant-mass power **from** conservation. One can check the tensor Ward identity on this amplitude directly; no longitudinal projection or artificial one-point subtraction has been used. At \(u=0\) the finite-period measure has a nonzero **density limit**, not a delta on the null shell.

Select \(0<u<\min((m_2-m_1)^2,4m_1^2)\). In this timelike interval the only channel of the mixed mark is light-in/heavy-out. A heavy-in/light-out transition would require the scalar product of two future timelike vectors to be negative; pair creation begins at \((m_1+m_2)^2\). The diagonal canonical equal-mass one-to-one channels have spacelike transfer, so cannot cancel or add to the positive near-null weight. For every \(\omega\) in our interval, \(\omega>k>0\): subtracting exact time plateaus or a constant thermal expectation has no effect. Ordinary thermal Wick expansion gives \(n_B(E)(1+n_B(E+\omega))\), with \(n_B(x)=(e^{Bx}-1)^{-1}\), retaining the full original bosonic occupation numbers in both legs. At infinite volume this is a true positive measure, not a ratio of two biased weighted ensembles.

[D. Boyanovsky, Appendix B and Eq. (2.38)](https://arxiv.org/abs/1503.00156) already derives the unequal-mass thermal timelike channel for the scalar bilinear \(\phi_1\phi_2\), as a thermal commutator density (related to the Wightman density by detailed balance). The special new use here is the **exact trace vertex of a conserved translation-generating stress** and its inverse-shell/period consequence. The ordinary scalar improvement \((\partial_\mu\partial_\nu-\eta_{\mu\nu}\Box):\phi_1\phi_2:\) in the very same two-field model has instead a trace proportional to \(u\). That alternative makes this channel's density \(O(u^2)\), sufficient for the \(p=5/2\) shell integral at fixed period. It is a different source, not an identity for (1).

## 3. Exact coarea and the quantitative soft shell

Define the Wightman density relative to the phase-space convention \(d^3p/(2\pi)^3(2E)(2E')\) and a frequency delta (no further \(2\pi\) in the delta). At fixed \(\omega,k\) rotate \(\mathbf k\) to the polar axis. If \(E=\sqrt{p^2+m_1^2}\), then
\[
 \cos\theta=\frac{\omega E-(\Delta-u)/2}{k\sqrt{E^2-m_1^2}} .
\]
The allowed region is \(E_-\le E\le E_+\), where
\[
 E_\pm=\frac{\omega(\Delta-u)\pm k\sqrt{\Lambda(u)}}{2u},\quad
 E_-=\frac{(\Delta-u)^2+4k^2m_1^2}
                {2\{\omega(\Delta-u)+k\sqrt{\Lambda(u)}\}} .
\]
This follows by squaring the angular inequality. The upper branch exists and is above \(m_1\); the lower root cannot fall below \(m_1\), since the inequality requires a real momentum and its quadratic is nonnegative below \(m_1\) for positive \(E\). Near \(u=0\), \(E_+\sim k\Delta/u\) while
\[
 E_-\longrightarrow E_*(k)=\Delta/(4k)+km_1^2/\Delta .
\]
The \(\cos\theta\) delta has absolute derivative \(kp/E'\), cancelling the \(E'\) in the measure; \(p\,dp/E=dE\). Thus the complete near-null density is
\[
 h_B(\omega,k)=\frac{\xi^2\Lambda(u)^2}{16\pi^2k}
       \int_{E_-}^{E_+} n_B(E)(1+n_B(E+\omega))\,dE .
 \tag{3}
\]
At a measure-zero endpoint where \(p=0\) the formula follows by continuation of the coarea integral. At \(u=0^+\) dominated convergence gives a positive finite integral from \(E_*(k)\) to infinity with \(\omega=k\). The density of \(du\,d^3\mathbf k\) has the additional smooth factor \(1/(2\omega)\). This proves divergence of inverse powers \(p\ge1\) at every fixed \(B\), even after fixed smooth momentum packets and finite positive-time guards that do not vanish around the tested point. It says nothing about the project's vacuum \(\sigma\), for which this example has no such soft mass.

Now choose a fixed annulus that contains an open neighborhood of \(k_*=\Delta/(2m_1)\), a nonnegative bounded weight positive there, and a fixed angular region of positive measure. At large \(B\), uniformly in this annulus and small \(u\) with \(Bu\le2\), the integral in (3) is comparable to \(B^{-1}e^{-BE_*(k)}\): use \(E_-=E_*(k)+O(u)\), the bound \(n_B(E)(1+n_B(E+\omega))\asymp e^{-BE}\) for \(E\ge m_1>0\), and include the actual interval \([E_-,E_-+B^{-1}]\) for the lower bound. All factors in front of it have finite positive bounds. Smooth guards at fixed separations multiply by factors bounded above and below in this compact frequency window. The smooth strictly convex \(E_*(k)\) has its unique minimum \(m_1\) at \(k_*\); a quadratic Taylor comparison and positive gap away from it give \(\int k^2 e^{-BE_*(k)}\,dk\asymp B^{-1/2}e^{-Bm_1}\) on the annulus. Combining the \(du\) conversion and the shell integral for \(\epsilon\le u\le2\epsilon\) gives
\[
 \int_{\rm annulus}\int_\epsilon^{2\epsilon}
 u^{-p} h_B\big(\sqrt{k^2+u},k\big)\,\frac{du\,d^3\mathbf k}{2\sqrt{k^2+u}}
 \ \asymp\ B^{-3/2}e^{-Bm_1}\epsilon^{1-p} .
 \tag{4}
\]
In particular with \(\epsilon_B=e^{-\gamma B}\) and \(p=5/2\), this shell grows exponentially for \(\gamma>2m_1/3\) and decays for \(\gamma<2m_1/3\); at equality it is of order \(B^{-3/2}\). This is a statement about this annular **shell**, not a bound for arbitrary source support or the full uncut sum. Fixed nonzero lower windows instead see its thermal contribution vanish. Both common hot legs are essential to the exact formula; replacing either by the vacuum deletes the channel.

## 4. Boundary of the falsification

In the vacuum, the mixed improvement first creates a two-species pair, of invariant threshold \((m_1+m_2)^2\). The canonical two-particle thresholds are at least \(4m_1^2>0\). The vacuum positive stress trace satisfies the [Lorentz-covariant Ward shell budget](2026-12-04-full-stress-ward-inverse-three-budget.md) and all soft inverse powers trivially by its threshold. The thermal state is not Lorentz invariant, so applying that boosted-annulus vacuum argument pointwise to the period-\(B\) trace density is precisely the invalid shortcut. Equations (2)–(4) disprove uniform summability from genuine conservation, connected subtraction, a positive vacuum gap and general thermal suppression **alone**, rather than purporting to fail a budget that was proved only after the period limit.

The complete isotropic physical Wilson stress may have source symmetries, dynamical identities or a matched source comparison that removes analogous channels, or a justified window-before-period proof. Our comparator is not its law, its stress normalization or a proof against its vacuum mass gap. It introduces no negative spectral weights and no charged transmission substitute. The proper next test is a genuine weighted Wilson upper for the surviving neutral contribution with the declared order of limits; no more path-screening or nominal first-order-clock tests. The massless, logarithmically soft, hidden-state, coherent-curvature, rare-normalization and magnetic sign-cycle controls remain in force.

The [fixture](verify-conserved-stress-timelike-thermal-shell.mjs) checks the exact tensor Ward and Källén vertex on integer null and timelike four-momenta, the rationalized endpoints and limiting energy, and independently compares thermal coarea integrals, the low-temperature annular saddle and cutoff crossover. These checks support the proof; they are not external peer review or a continuum Wilson simulation.
