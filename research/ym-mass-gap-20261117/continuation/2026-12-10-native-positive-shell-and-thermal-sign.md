# A positive native moving-shell trace readout and an actual thermal mixed-sign reversal

December 10, 2026 UTC · Track A D1, priority A2 · exact base 528d0fc5651a4ff2e7ad14d7861e62f939a673f2.

**Result.** In the [moving low-momentum mass tube](2026-12-10-native-dilated-mass-tube.md) one can replace the signed energy-density/trace readout by the original **pure trace** and lose **no further power** in the vacuum source weight. Squaring the real filter gives a nonnegative, plateau-free measurement on the actual original-period compact Wilson transfer. It upper-bounds the true forward scalar shell at each qualified regulator without a signed subtraction of the reverse image. Both period and condition-number orders are unchanged. This matters: the signed mixed stress can reverse sign even on an open **timelike** band in the Gibbs state of one ordinary massive free scalar, where the same vacuum stress pair is positive. The result is not an upper bound on the size of the measured Wilson trace band.

## 1. Make the actual original-period readout one-sided

Use the literal normalized self-adjoint scalar mark \(Y=P(v_\Theta)\) from the previous native construction, with the same genuine positive transfer \(A\), actual trace denominator, physical block \(ah=1\), and unchanged period \(M\). In its forward clock spectral identity use \(X=Y\) instead of the earlier pair. All forward weights are now \(\lambda_i^{(M-2)h}|Y_{ij}|^2/Z\ge0\). The actual same-energy measure is also nonnegative, but is canceled exactly for every spatial momentum. The diagonal is not merely a continuum positivity premise.

Let \(z=r^J\), \(J=\lceil\delta^{-1/2}\rceil\), and \(Q_v(z)\) be the genuine polynomial constructed on the previous moving annulus. Define
\[
 W_v(z)=Q_v(z)^2,\qquad
 {\cal P}_{M,\delta}=\int\chi(p/\sqrt\delta)\,
      [W_v(r^J)+r^{M-2}W_v(r^{-J})]\,d\mu_{YY}(r,p).
\]
Here \({\cal P}\) is exactly the prescribed linear combination of the original separated covariance samples, not the square of an estimated covariance or a nonlinear change of the data. Expand \(W_v\) in powers of \(z\), use actual lags \(1+Jj\), and use the real period palette. Its exact zero \(W_v(1)=0\) cancels the equal-energy and static sector means, without excluding positive-frequency thermal transitions. The reverse term is itself nonnegative for every real \(r>0\); the original blank guard gives its continuous value at \(r=0\). Thus
\[
  {\cal P}_{M,\delta}\ge (1-\epsilon)^2
       \int\chi(p/\sqrt\delta){\bf1}_{\delta/2\le\omega^2-|p|^2\le\delta}
                      \,d\mu_{YY}(r,p)\ge0
 \tag{1}
\]
whenever \(Q_v\ge1-\epsilon\) on the inner window. For a strict spatial subannulus with \(\chi\ge c_\chi\) one can remove the weight there at the stated constant cost. This is a finite-regulator forward shell certificate, independent of the eventual vacuum cone condition and of the sign of thermal mixed pairs.

The reverse error is also independently small: if \(Q_v\) obeys \(\sup_r r^{(M_0-2)}|Q_v(1/z)|\le\epsilon\), take the original period \(M\ge2+2(M_0-2)\) and square the bound. The whole exterior \([0,1]\) including spacelike leakage contributes at most \(\epsilon^2 H_Y\) outside the padded window, and the reverse is at most \(\epsilon^2 H_Y\); \(H_Y=C_1^{YY}(0)\) is a separated anchor. No vacuum-energy selection or global heat trace is needed. The degree and smooth spatial coefficient norms square at most at constant changes of exponent, by the same weighted derivative coefficient algebra. Thus at accuracy \(\epsilon=\delta^\gamma\) the period and largest lag are \(O_\gamma(\delta^{-1/2}\log(1/\delta))\), and the joint acquisition cost is still polynomial in \(1/\delta\). The upper (1) uses positivity of both images, not a deconvolution assumption. It is not an estimate of the shell on a *different* period.

In the assessed continuum vacuum, the diagonal scalar shell measure is \(\sigma(ds)\,d^3p/(2E)\) with the usual positive time anchoring and fixed matched smears. Over \(q=|p|\asymp\sqrt\delta\), \(s\asymp\delta\), its spatial factor is \(c\delta\) to \(C\delta\), since the measure has volume \(\delta^{3/2}\) and \(E\asymp\sqrt\delta\). The earlier mixed kernel adds only \(q^2/(3s)\asymp1\) in this geometry; its extra power at a fixed nonzero annulus has already been lost. Thus there is no new power penalty for taking the positive pure trace here. The sufficient next dynamical target remains an upper bound for the *measured* scalar readout of order \(\delta^{7/2+\eta}\) or a summable weighted substitute. Any simultaneous moving-mesh and period limit still needs qualified finite-volume/convergence rates. This does not estimate that near-origin scalar signal.

## 2. A genuine timelike mixed-sign reversal in a single improved scalar

Consider one real free Klein–Gordon field in \(3+1\) dimensions at the original finite Gibbs inverse temperature \(B\), with its symmetric stress and standard conformal improvement \(\tfrac16(\eta_{ab}\Box-\partial_a\partial_b):\phi^2:\) in signature \(+---\). See [Callan, Coleman and Jackiw](https://doi.org/10.1016/0003-4916(70)90394-5) for the improvement and the [previous massive stress clock](2026-12-09-massive-stress-thermal-clock-threshold.md) for the ordinary source. Normal order in the vacuum, with any thermal mean removed only at zero transferred momentum. This stress generates the genuine translations: the improvement is conserved and its time row is a spatial divergence. Keep the full original thermal normalization, not a vacuum initial state.

Fix genuine timelike transfer \((\omega,\mathbf q)\), \(q=|\mathbf q|>0\), \(s=\omega^2-q^2>4m^2\). Set \(v=\sqrt{1-4m^2/s}\) and let \(x\in[-1,1]\) be the direction cosine in the pair rest frame along the boost. The two created particle energies in the thermal frame are \(E_\pm=(\omega\pm qvx)/2\). In this timelike band there is only the creation term for positive frequency: differences of equal-mass future one-particle momenta are spacelike, and annihilation reverses the energy. All remaining spectator occupations sum out exactly. With the fixed positive phase-space and clock factors left outside, the angular weight of the forward covariance is
\[
 g_v(x)=[(1-e^{-B E_+})(1-e^{-B E_-})]^{-1}
       =[1-2t\cosh(a x)+t^2]^{-1},\quad
 t=e^{-B\omega/2},\quad a=Bqv/2.
\]
This is the normalized creation expectation \((1+n_B(E_+))(1+n_B(E_-))\) for independent oscillators, with the usual coincident-mode null set in the volume limit. The standard extent of thermal emission and absorption weights is reviewed in [Weldon](https://doi.org/10.1103/PhysRevD.28.2007); the local tensor factors are calculated below. The thermodynamic limit follows for every fixed \(m,B,q,s\) from the ordinary exact two-body phase-space integral (uniform angle measure in the pair rest frame before these thermal factors). No multiple-species or mixed-phase device is involved.

Ignoring the common mode normalizations in the two quadratic matrix elements, the canonical \(T^{00}\) pair creation coefficient is
\[
 -E_+E_- -\mathbf p_+\cdot\mathbf p_-+m^2
 =s/2-2E_+E_-=\tfrac{q^2}{2}(v^2x^2-1).
\]
The canonical trace coefficient is \(s+2m^2\), by the mass-shell identity \(p_+\cdot p_-=(s-2m^2)/2\). The improvement adds \(q^2/3\) to the energy coefficient, and \(-s\) to the trace, since the \(:\phi^2:\) pair coefficient is \(2\) and its total transferred momentum is \((\omega,\mathbf q)\). Thus the improved pair has coefficients \(q^2(v^2x^2/2-1/6)\) and \(2m^2\), respectively. The sign of the \(T^{00},-\Theta\) forward shell is exactly the sign of
\[
 \frac13-v^2\,\frac{\int_0^1 x^2 g_v(x)\,dx}{\int_0^1 g_v(x)\,dx}.
 \tag{2}
\]
Common positive factors include the explicit \(m^2 q^2\), the phase-space factor \(v\), and any fixed matched Laplace smear with nonzero overlap. In the vacuum \(g=1\), so this is \(4m^2/(3s)>0\) for \(m>0\). In contrast, for finite \(B,q>0\) the weight \(g_1(x)\) strictly increases with \(x\in(0,1)\). Strict positive covariance under the uniform measure (or integration of \((x^2-y^2)(g(x)-g(y))\)) gives \(\int x^2g_1/\int g_1>1/3\). Thus for sufficiently small but **strictly positive** \(m^2/s\), the shell is negative. The limiting massless trace itself vanishes in the improved model; the sign claim is for positive masses and does not divide by a vanishing trace at the limit.

In fact the boundary is unique at fixed \(s,q,B\) as the comparator mass is varied. For \(v_2>v_1\ge0\), \(g_{v_2}/g_{v_1}\) is increasing in \(x\): the logarithmic derivative \(2t a\sinh(ax)/(1-2t\cosh(ax)+t^2)\) is increasing in \(a\) for \(x>0\). Thus the weighted \(x^2\) average is increasing in \(v\), and its product with \(v^2\) rises strictly from zero to above \(1/3\). There is exactly one sign crossing. At fixed \(B\sqrt s\) and \(q/\sqrt s\) ranging in compacts of \((0,\infty)\), the strict gap at \(v=1\) is uniform, so a whole compact moving shell can be negative in sufficiently light yet gapped scalar controls. Vacuum and original finite-period signs demonstrably differ in the **same** physical region. Core inequalities are strict and persist under small smooth smears in physical momenta and energy.

## 3. The thermal boundary has a quantitative scale

Put \(\beta_*=B\sqrt s\), \(\kappa=q/\sqrt s>0\), \(\Omega=\sqrt{1+\kappa^2}\), and \(\eta=m^2/s\). Let \(\eta_*(\beta_*,\kappa)\) be the crossing found above, with a negative forward mixed density for \(0<\eta<\eta_*\). At large \(\beta_*\), \(g_v-1=O_\kappa(e^{-\beta_*(\Omega-\kappa)/2})\) uniformly in \(x,v\), and hence at the crossing \(\eta_*=O_\kappa(e^{-\beta_*(\Omega-\kappa)/2})\). In particular \(\beta_*\eta_*\to0\). With \(a=\beta_*\kappa v/2\), at that boundary expand \(g_v=1+t(e^{ax}+e^{-ax})\) plus a remainder bounded in absolute value by \(C e^{-\beta_*(\Omega-\kappa)/2}t(e^{ax}+e^{-ax})\). The normalization tends to one for the probability average under uniform \(x\in[0,1]\). Endpoint integration gives
\[
 \int_0^1 (x^2-1/3)(e^{ax}+e^{-ax})\,dx
        \sim (2/3)e^a/a .
\]
This follows by \(x=1-u/a\) on the growing positive exponential and direct domination; the other exponential is \(O(1/a)\), negligible. The same endpoint estimate on the absolute value proves the stated error is relative. Thus the angular excess \(\Delta=E_{g_v}x^2-1/3\) is asymptotic to \((2/3)e^{-\beta_*(\Omega-\kappa v)/2}/a\). Equation (2) vanishes when \(4\eta/3=v^2\Delta\). Using \(\beta_*\eta_*\to0\),
\[
 \boxed{\displaystyle
   \eta_*(\beta_*,\kappa)
       \sim \frac{e^{-\beta_*(\sqrt{1+\kappa^2}-\kappa)/2}}{\beta_*\,\kappa} .}
\]
The estimate is uniform for \(\kappa\) in fixed compact positive intervals. In particular no sign conclusion is uniform over arbitrarily light comparator masses merely from any finite \(B\sqrt s\), even if it grows logarithmically along the moving tube. This is a relative effect: the positive vacuum coefficient is order \(m^4/s\) after factoring the fixed \(q^2\), while the finite-period angular change is applied to a coefficient of order \(m^2\). Positive diagonal covariance throughout is fully compatible with the negative mixed covariance. No assumed violation of spectral condition or conservation is required.

## 4. Decision and verification

Use (1) as the preferred low-momentum periodic **positive diagonal certificate**. The mixed route still gains a vacuum power at a fixed nonzero annulus, where paying its native signs and weighted spacelike error can be worth it. Do not infer positivity of the original finite-period mixed readout from the vacuum stress decomposition, and do not force the auxiliary scalar comparison to model the interacting Wilson law. The original stationary band, thermal transitions inside the cone, scale-dependent tails, and the actual normalized low-shell size remain distinct. The Ward-only log-soft control still saturates, Maxwell's vanishing trace cannot certify a gap, and states orthogonal to the selected stress remain possible. The inverse-5/2 moment and common threshold remain open.

[Fixture](verify-native-positive-shell-and-thermal-sign.js) checks the original-period squared-filter identity, plateau cancellation, the actual boosted stress signs, and the threshold asymptotic. It passed 28,851 exact and 368 numerical checks; the analytic arguments, rather than a numerical eigengap, give the claim. No independent external review, Wilson simulation or novelty claim.
