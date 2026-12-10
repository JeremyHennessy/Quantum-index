# Exact cooling cost of a spacelike endpoint-filter charge in a physical stress comparator

December 10, 2026 UTC · Track A D1, A2 · exact base 599a93d6a5a1f7b2c31865ccd887e80ff47170a5.

**Result.** The absolute forward spacelike charge in the [endpoint-clock comparison](2026-12-10-cone-endpoint-clock-obstruction.md) cannot be paid under a mass-independent linear period rule, even in the Gibbs states of one free scalar with its genuine translation-generating canonical stress. In the massless model the charge grows exponentially at every fixed period/degree ratio. With \(B=\kappa K^2/\log K\), its logarithm is \((2/\kappa-8)\log K+(11/2)\log\log K+O(1)\); above the critical coefficient \(1/4\) it tends to zero and at the critical coefficient it still diverges. For each massive model the critical linear period/degree ratio is an explicit one-dimensional supremum that grows as \(3^{3/4}m^{-1/2}\) as the comparator mass decreases. This isolates a thermal obstruction **outside** the forward cone, different from the [massive quartic thermal continuum inside the cone](2026-12-10-massive-quartic-cone-thermal.md). It is not a Yang–Mills spectral estimate, nor a no-go for every filter.

## 1. The original-period stress law and its exact spacelike kinematics

Work in \(3+1\)-dimensional Minkowski signature \(+---\) with one real Klein–Gordon field. Fix a nonzero physical spatial momentum of length \(q\). Use the spatial thermodynamic limit at each inverse temperature \(B>0\), with the fixed nonzero mode understood as a spectral density (equivalently start with allowed momenta on growing periodic tori and pass to smeared measures). The massless continuum KMS state as used here is on local derivative/stress observables; a finite periodic calculation may remove the spatial zero oscillator in that case. No zero-mode contribution is needed for the volume-limit density. The canonical symmetric stress and its trace are
\[
 T_{ab}=\partial_a\phi\partial_b\phi
       -\tfrac12\eta_{ab}\big((\partial\phi)^2-m^2\phi^2\big),
 \qquad \Theta=-(\partial\phi)^2+2m^2\phi^2.
\]
This conserved tensor generates translations; no adjustable improvement, additional species or change of theory with \(B\) is used. Normal order in the vacuum; thermal centering changes no nonzero-momentum weight. Use fixed matching real even nonnegative nonzero smooth time-smears supported in the two separated marks of the physical unit-block clock. Their two Laplace factors are strictly positive and bounded with bounded inverse on the frequency interval in use. The other fixed positive clock factor (e.g. \(e^{-\omega}\)) can be absorbed into constants. The periodic image is not included in the **forward** coefficient below; its separate small-period bound should still be paid in the original calculation.

For positive energy transfer \(0<\omega<q\), write \(t=q-\omega\) and \(u=q^2-\omega^2=t(2q-t)\). Vacuum and thermal pair creation at this spatial momentum require energy at least \(\sqrt{q^2+4m^2}\); they do not contribute in the open spacelike region. The number-preserving term moves one thermal particle from \(\mathbf k\) to \(\mathbf k+\mathbf q\), with \(E' =E+\omega\). Up to the common positive mode normalization and the phase-space denominator \(4EE'\), the two matrix-element coefficients are
\[
 T_{00}: EE'+\mathbf k\cdot(\mathbf k+\mathbf q)+m^2
       =2E(E+\omega)-u/2,\qquad
 \Theta: -2p\cdot p'+4m^2=2m^2-u.
\]
These identities follow by expanding the two derivatives in the creation-annihilation terms, and \(p\cdot p'=m^2+u/2\). For distinct momenta the full thermal occupation average is exactly \(n_B(E)(1+n_B(E+\omega))\), \(n_B(s)=(e^{Bs}-1)^{-1}\), including all spectators. This is the usual physical scattering term in finite-temperature cuts; see [Weldon, *Simple rules for discontinuities in finite-temperature field theory* (1983)](https://doi.org/10.1103/PhysRevD.28.2007) for thermal emission/absorption weights. Here we compute the canonical mixed Wightman form directly rather than applying a self-energy rule to a stress.

Integrating the delta for the angle of \(\mathbf k\) relative to \(\mathbf q\) gives \(d^3k\,\delta(E'-E-\omega)/(4EE')=(\pi/2q)dE\) on the allowed radial interval (before fixed Fourier constants). As in the [earlier improved-trace low-frequency calculation](2026-12-09-massive-stress-thermal-clock-threshold.md), this is the same exact radial lower endpoint, now used for the distinct fixed nonzero-momentum cone boundary and the mixed canonical stress. The condition \(|(2E\omega-u)/(2q\sqrt{E^2-m^2})|\le1\) yields exactly
\[
 E\ge E_*(t,m,q)=\frac{q\sqrt{1+4m^2/[t(2q-t)]}-(q-t)}{2}.
\]
In particular \(E_*\ge m\), and \(2E_*(E_*+\omega)-u/2=2q^2m^2/u\). The sign of the mixed integrand is the sign of \(2m^2-u\) throughout the radial interval. Thus, taking the absolute *mixed* measure introduces no hidden lower-bound cancellation from angular or radial sums. Up to a fixed smooth factor \(c_q(\omega)>0\) bounded above and below,
\[
 f_{B,m}(t):=\frac{d|\mu_{00,\Theta}|}{d\omega}(q-t)=
 c_q(\omega)|2m^2-u|
 \int_{E_*}^{\infty}
 [2E(E+\omega)-u/2]\,n_B(E)(1+n_B(E+\omega))\,dE .
 \tag{1}
\]
The direction reversal at \(\omega=0\) is excluded and irrelevant for this density. The trace may vanish at an isolated \(u=2m^2\) but does not delete any open frequency band. For the same ordinary time clock as the endpoint result \(r=e^{-\omega}\), \(b=e^{-q}\), the sufficient weighted charge identified there is precisely
\[
 \mathcal C_{K,B}(m,q)=\int_0^q \exp(K A(t)) f_{B,m}(t)\,dt,\qquad
 A(t)=2\sqrt{e^t-1}.
 \tag{2}
\]
No replacement of thermal Bohr differences with vacuum energies occurs in (1)–(2).

## 2. Sharp massless near-null period scale

For \(m=0\), \(E_*=t/2\). Put \(x=E-t/2\). Then the exact radial factor in square brackets is \(2qx+2x^2\): it vanishes at the massless incoming threshold rather than remaining order one. Also \(E+\omega=x+q-t/2\ge q/2\), so the stimulation factor \(1+n_B(E+\omega)\) is bounded between fixed positive constants for \(B\ge1\). Rescale \(v=Bx\), use the positive series for \((e^{v+Bt/2}-1)^{-1}\), and integrate termwise. The integrals of \(v\) and \(v^2\) give \(\sum_{n\ge1}e^{-nBt/2}/n^2\) and \(2\sum_{n\ge1}e^{-nBt/2}/n^3\), respectively. Each lies between its first term and that term times its convergent zeta sum. Since \(qt\le u\le2qt\),
\[
 f_{B,0}(t)\asymp_q t B^{-2}e^{-Bt/2}\qquad(0<t<q,\ B\ge1),
 \tag{3}
\]
with constants also depending on the fixed smears. In particular ordinary unweighted spacelike leakage is of order \(B^{-4}\), not an exponentially decaying tail. Yet for \(B=\tau K\) at any fixed \(\tau>0\), (2)–(3) have a strictly positive exponential rate: \(A(t)-\tau t/2>0\) on a small open interval. This growing **weighted** charge coexists with vanishing unweighted leakage on the same momentum and temperature sequence.

Now put \(B=\kappa K^2/\log K\) with fixed \(\kappa>0\), \(H=K/\sqrt B\) and \(y=\sqrt{Bt}\). The comparable expression for (2) has measure \(2B^{-4}y^3\,dy\) and exponent \(K A(y^2/B)-y^2/2\). For \(y\le C H\) with any fixed \(C\),
\[
 K A(y^2/B)=2Hy+O_q(H^4/B)=2Hy+o(1).
\]
For \(y>CH\) choose \(C\) sufficiently large using \(A(t)\le C_q\sqrt t\); its exponent is at most \(-y^2/4\), with negligible integral compared with the saddle near \(y=2H\). Completing the square there gives \(\mathcal C_{K,B}(0,q)\asymp_{q,\kappa} B^{-4}H^3 e^{2H^2}\) as \(K\to\infty\). This proves the stated logarithm and divergence at equality. At fixed resolution error the endpoint-clock shell has mass-squared width of order \(K^{-2}\); if the desired charge is \(O(K^{-2\alpha})\) for some \(0\le\alpha<4\), this family of power-log periods passes the comparator only for \(\kappa>1/(4-\alpha)\), with the log factor excluding equality. This is a target-specific diagnostic for the nonnegative **absolute** forward payment, not an estimate on the target timelike weight.

## 3. Massive comparator and a nonuniform linear-clock constant

For fixed \(m>0\) and \(B=\tau K\), equation (1) gives the elementary rate
\[
 \lim_{K\to\infty}\frac{1}{K}\log \mathcal C_{K,\tau K}(m,q)
 =\sup_{0<t\le q}\big[A(t)-\tau E_*(t,m,q)\big].
 \tag{4}
\]
Indeed \(n_B(E)(1+n_B(E+\omega))\) is between positive fixed multiples of \(e^{-BE}\) at large \(B\), uniformly since \(E\ge m\). Integrating the quadratic polynomial in \(E-E_*\) gives an upper bounded by \(C_{m,q}(1+E_*^2)e^{-BE_*}/B\) before the bounded \(t\)-factor. On each closed interior interval not meeting the isolated zero of the trace coefficient, a corresponding strictly positive lower \(c e^{-BE_*}/B\) follows by integrating over \(E_*\le E\le E_*+1/B\). Take a smaller interval approaching any maximizing point if necessary, including the \(t=q\) endpoint. Since \(E_*\to\infty\) at \(t=0\) while \(A\) is bounded, its small neighborhood has a negligible tail (absorb the polynomial in \(E_*\) into half the exponential there). Compact intervals give the standard upper and lower Laplace bounds. At the critical ratio the upper also gives \(O(K^{-1})\), by splitting the same endpoint from the remaining compact interval. Thus the ratio
\[
 \tau_*(m,q)=\sup_{0<t\le q} A(t)/E_*(t,m,q)
\]
separates strict exponential growth below it and strict exponential decay above it. A zero rate at the threshold does not guarantee shell-relative accuracy.

For each fixed \(q>0\), take \(t=my\), \(m\downarrow0\). Uniformly for \(y\) in compact subsets of \((0,\infty)\),
\[
 E_* = \frac m2(y+y^{-1})+o(m),\qquad
 \sqrt m\,A(t)/E_* \longrightarrow \frac{4y^{3/2}}{1+y^2}.
\]
The maximum of the limit occurs at \(y=\sqrt3\) and equals \(3^{3/4}\). The remote regimes cannot change it. If \(t\gg m\), \(E_*\ge t/2\) and \(A(t)\le C_q\sqrt t\). If \(t\ll m\), rationalize \(\sqrt{1+4m^2/u}-1\) and use \(qt\le u\le2qt\) to get \(E_*\ge c_q\min(m^2/t,m/\sqrt t)\); then \(\sqrt m A/E_*\le C_q\max((t/m)^{3/2},t/\sqrt m)\), which vanishes there. This yields \(\tau_*(m,q)\sim3^{3/4}/\sqrt m\). All clocks are in the unit used to define \(r=e^{-\omega}\). The result exhibits genuine nonuniformity in a family of **individually gapped** single-species systems, not a changing-species phase mixture.

## 4. Consequence for the real Wilson programme

The loss concerns an explicitly sufficient, nonnegative envelope. It also survives with the exact universal exterior Chebyshev growth exponent \(\operatorname{arcosh}(2e^t-1)\) rather than its upper \(A(t)\): both are \(2\sqrt t+O(t^{3/2})\) at zero, the maximizing region in the small-mass and near-quadratic tests is there, and the same linear massless growth argument applies. It does **not** imply every endpoint-localized polynomial attains that envelope, or that signed/genuinely two-variable readouts cannot avoid paying it. The classical conformal Maxwell trace is zero, so use the actual canonical non-improved scalar here to retain overlap with a conserved physical stress. Its gapless vacuum is consistent with the Ward budget and this diagnostic does not show failure of its inverse-5/2 trace moment. Conversely it is possible to have a good vacuum gap and fail the linear period test if the constant is too small.

No new assertion about the native Wilson mixed spacelike weight, the absolute inverse moment, or a mass gap. A viable shortcut using the faster endpoint clock needs an independently Wilson-specific source-weighted estimate on the actual incoming thermal spectrum, or a readout that avoids the exterior amplification. Merely knowing eventual closed-cone support, an unweighted small spacelike norm, or a period linear in polynomial degree is not such an estimate. Without that price use the existing full-interval test or keep a qualified ordered limit, rather than applying a physical \(B\propto K\) rule to the accelerated tube.

[Fixture](verify-thermal-spacelike-endpoint-charge.js) checks the relativistic threshold and both stress coefficients from independent momentum constructions, the exact massless radial polynomial and invariance of the leading saddle under using the exact Chebyshev growth. The fixture passed 59,405 exact integer/rational checks and 15,118 numerical checks, including both exterior exponents through K=1,048,576. The argument uses the actual free Gibbs sums, not a Wilson Monte Carlo or a separate referee.
