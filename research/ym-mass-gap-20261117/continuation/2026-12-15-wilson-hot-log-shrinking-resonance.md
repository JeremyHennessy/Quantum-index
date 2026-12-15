# A logarithmically shrinking band retains the full signed hot Wilson resonance

December 15, 2026 UTC · Track A C/D1 · base e3a74f39b149c824d31f72c19c445cd2c3bd79b2. Same original-period, ordered time then hot compact SU(2) Wilson law as the [fixed-ratio resonance theorem](2026-12-15-wilson-hot-flat-resonance-localization.md). The full spatial torus is fixed, \(4\mid L,\ L\ge8\); \(N=L^3\). The source is the original complete flat signed stress and the clock is the genuine interacting hot Koopman clock.

**Result.** Fix any \(0<\alpha<1\), set \(\varepsilon=\sqrt z\), \(Q=(\log(1/\varepsilon))^\alpha\). There are fixed \(0<d_1<d_2\), and \(c>0\) at the fixed torus, so that for small \(z>0\),
\[
 \frac1N\big\|E_{[d_1\varepsilon/Q,\,d_2\varepsilon/Q]}S_{\rm rest}\big\|_2^2
 \ \ge\ c\,z^{5/2}e^{-Q}/Q^2 .
\]
The interval now shrinks **relative to** the pendulum scale, unlike the previous fixed-ratio result. This is an actual signed lower bound, not a claim that the true cutoff has this asymptotic weight. Its frequencies are still much larger than \(z\), and all constants may depend on the fixed torus.

## 1. Tune the rotating energy, not a small free phase denominator alone

Use the regular genuine Gauss chart of the [fixed-ratio result](2026-12-15-wilson-hot-flat-resonance-localization.md#1-extend-the-regular-gauss-chart-to-the-complete-plaquette-sum), with signed target frequency \(\lambda\) as one coordinate and all other face modes uniformly separated from resonance. Its target amplitude \(a>0\) is in a narrow compact range and its phase \(\phi\) is near zero. Let \(y=\lambda/\varepsilon\). At a given initial point the reference pendulum is \(\phi'=y,\ y'=-\kappa\sin\phi\), where \(\kappa=4|n|^2a\) is its **own** initial value, not a common fixed surrogate. Let \(\delta=e^{-Q}\) and demand
\[
 E-\kappa=y^2/2-\kappa(1+\cos\phi)\in[\delta,2\delta],
 \quad y>0.
\]
This constraint defines an actual initial slab. In coordinates \((\varepsilon y,w)\) for the fixed transverse subchart, its left side is increasing in a small neighborhood of the positive separating velocity, with derivative \(y+O_L(\varepsilon)\) bounded away from zero and infinity there. For every \(w\) in the subchart the allowed \(y\) interval has length at least \(c\delta\), by this derivative bound and the intermediate value theorem. Since \(d\lambda=\varepsilon\,dy\), the positive regular Gibbs density gives event mass at least \(c_L\varepsilon\delta\). These are actual compact Wilson positions and momenta; \(a,\phi\) are not assumed independent of the frequency coordinate.

For a rotating pendulum with surplus \(e\in[\delta,2\delta]\), its period is
\[
 \mathcal T(\kappa,e)=\int_0^{2\pi}\frac{d\theta}{\sqrt{2(e+\kappa(1+\cos\theta))}}
                     =\kappa^{-1/2}\log(1/e)+O(1) .
\]
The expansion is uniform for \(\kappa\) in the selected compact interval: in a fixed neighborhood of \(\pi\), replace \(2\kappa(1+\cos\theta)\) by \(\kappa(\theta-\pi)^2\), with integrated error \(O(1)\) by the quartic Taylor remainder and the derivative of \(s^{-1/2}\); the symmetric quadratic integral is explicit by \(\operatorname{arsinh}\). Outside that neighborhood the integral stays bounded. This is also the classical [pendulum](https://dlmf.nist.gov/22.19.i) and [elliptic-integral](https://dlmf.nist.gov/19.12) singularity, used here with the actual surplus variable.

Start the reference signal at its crossing of phase zero. Its first Fourier coefficient \(c_1\) for \(\cos\phi\) is real, and
\[
 \mathcal T c_1=2\int_0^\pi
 \frac{(1+\cos\theta)\cos(2\pi s_e(\theta)/\mathcal T)}
 {\sqrt{2(e+\kappa(1+\cos\theta))}}\,d\theta\ \longrightarrow\ 4/\sqrt{\kappa},
\]
where \(s_e(\theta)\) is elapsed slow time. The added constant integrates to zero against the first harmonic on a half period. At each \(\theta<\pi\) the cosine multiplier tends to one; the absolute integrand is bounded by \(C\sqrt{1+\cos\theta}\). The convergence and positive lower are uniform on the compact \(\kappa\)-range, by the same domination and uniform convergence away from \(\pi\). Actual initial phases near zero shift the reference by a uniformly bounded amount of slow time, so the real part of \(c_1\) after the shift is still at least \(c/Q\) for small \(z\).

Let \(g\) be a fixed smooth real even function with compact support in \(\pm(d_1,d_2)\), positive and bounded away from zero on the compact interval of scaled fundamentals \(Q(2\pi/\mathcal T)\), but zero at their second and higher harmonics. The period expansion permits this because the selected \(\kappa\)-range is sufficiently narrow: its scaled fundamentals converge uniformly to \(2\pi\sqrt\kappa\). Define \(g_Q(v)=g(Qv)\), with inverse Fourier kernel \(b_Q(s)=Q^{-1}b(s/Q)\) for Schwartz \(b\). The corresponding shadow pairing is at least \(c/Q\) in absolute value uniformly throughout the slab, since \(g_Q\) selects exactly the two conjugate fundamentals. The \(\pi_z\) slab weight and the fundamental amplitude are both paid explicitly.

## 2. Pay the actual Wilson errors over a growing but sublogarithmic horizon

Fix a positive \(\gamma\) such that \(\alpha(1+\gamma)<1\) and choose slow cutoff time \(S=Q^{1+\gamma}\). Then \(S=o(\log(1/\varepsilon))\). On \([-S,S]\), all local momentum magnitudes and the target amplitude change by \(O_L(\varepsilon S)\) under the full forces, using the bounds in the [genuine resonance proof](2026-12-14-wilson-hot-retained-pendulum.md#3-actual-resonant-evolution-retaining-all-forces) and the same first-exit argument. Thus the nonzero finite list of nonresonant frequencies of the entire torus remains uniformly away from zero even on this growing interval.

For a nonresonant face harmonics primitive \(C=F_{q,m}/(i\lambda_{q,m})\), both \(C\) and \(VC\) are bounded on the paths in question. Hence over every slow subinterval starting at zero its integral in the \(y'\) equation obeys, by the exact interacting generator identity,
\[
 \left|\int_0^s F_{q,m}(\Phi_z^{v/\varepsilon})\,dv\right|
 \le C_L(\varepsilon+zS)\quad (|s|\le S).
\]
All face terms touching the target are retained in this payment. The target amplitude drift contributes \(C_L\varepsilon S^2\) to the integral difference, and the direct phase correction \(C_L\varepsilon S\). In the two-variable integral equation, the shadow vector field is globally Lipschitz in the lifted phase and \(y\) with a uniform constant on the initial compact amplitude range. Thus Gronwall gives a trajectory discrepancy \(C_L\varepsilon(1+S)^2e^{C_L S}=o(Q^{-1})\), even for the near-separatrix chosen initial conditions. This bound does not assume near-separatrix stability for infinite time.

For the **complete** \(P=\sum_q F_q\), each other harmonic contributes at most \(C_L(\varepsilon/Q+z)\) in the weighted finite-time integral: apply that same primitive and integration by parts with the endpoint \(\|b_Q\|_\infty=O(Q^{-1})\), the derivative \(\|b_Q'\|_1=O(Q^{-1})\), and \(\|b_Q\|_1=O(1)\). The cut tails for actual and shadow signals cost at most \(C_L(S/Q)^{-m}=O(Q^{-\gamma m})\) for any fixed \(m\), since the total actual \(P\) stays bounded by \(3N\) for all times. Choose \(\gamma m>1\). The weighted total therefore still exceeds \(c/Q\) on the exact initial slab. Both the long-time tail and the exponentially small rotation surplus have been included; no limiting exchange takes the shadow flow as the original physical law.

## 3. Spectral consequence and limitation

With \(S_{\rm rest}=H_z+2zP-\mathrm{const}\) and \(g_Q(0)=0\), the compact supported test kills the conserved part exactly. Positivity of the physical Koopman spectral pairing and the slab estimate give squared norm at least \(c z^2\varepsilon\delta/Q^2\). The multiplier \(g_Q(u/\varepsilon)\) has support only in the announced band and its negative, with supremum independent of \(z\). Reality and stationarity split two-sided weight evenly; normalization by the **fixed** \(N\) gives the claim. There is no sign cancellation in passing from the pointwise slab lower to this positive norm.

This does not reach the physical submagnetic regime \(u\lesssim z\). That would need \(Q\) of order \(1/\varepsilon\) or more, detuning far below the resolution of this averaging, and time outside the proven window. No inverse moment, thermodynamic, ultraviolet or common-gap implication follows. Maxwell and hidden neutral modes remain relevant controls to any physical interpretation. The anisotropic rotor's sharper rescaled tail is not substituted for the full Wilson path. Next test: longer-time control using a genuinely different mechanism, or quantify interacting neutral propagation; extending the current Gronwall bound does not reach the target.

[Reproduction fixture](verify-wilson-hot-log-shrinking-resonance-2026-12-15.mjs): 168 tests of growing-horizon exponents, transformed near-separatrix quadrature, logarithmic period and scaled Fourier coefficient. The analytical estimates supply the interacting conclusion; not external review.
