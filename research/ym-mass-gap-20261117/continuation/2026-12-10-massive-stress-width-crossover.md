# Exact width crossover for the finite-clock thermal part of a gapped stress trace

December 10 UTC · Track A D1 · massive scalar check, not an identification with Wilson. The [fixed-profile thermal trace calculation](2026-12-09-massive-stress-thermal-clock-threshold.md) found a near-zero scattering signal from momenta of size \(B^{-1/2}\) on physical period B. Here the spatial width R is allowed to vary while the **integral of the source is kept fixed and nonzero**. The exact crossover tells when spreading the source can and cannot suppress those strict-positive transitions. In particular fixed physical smearing, and even \(R=O(\sqrt B)\), buy no new low-frequency power. Widths that do improve the benchmark do not describe the original fixed local source.

## 1. Use the conserved trace, not an arbitrary density mark

Use the same four-dimensional free real scalar, mass \(m>0\), improved stress trace \(\Theta=m^2:\phi^2:\) in the previous convention [Callan–Coleman–Jackiw](https://doi.org/10.1016/0003-4916(70)90394-5). First take the thermal box to infinite spatial volume as in the fixed-width calculation; assign positive frequencies the original forward thermal weights. Let \(f(t,x)\) be the fixed smooth real spacetime test, compact in t and x with time reflection symmetry and nonzero integral. Set \(f_R(t,x)=R^{-3}f(t,x/R)\); its integrated source is unchanged, so no zero-total high-pass subtraction is done. If \(F(\omega,\xi)\) is the parental Fourier–Laplace multiplier, the exact multiplier of the dilated test is \(F(\omega,Rq)\). Near bounded \(\omega\), F is uniformly Schwartz in its spatial argument by differentiation of the compact smooth profile, and continuous with \(F(0,0)\ne0\).

For \(0<\omega<2m\) only thermal scattering is present. The [exact positive scattering density](2026-12-09-massive-stress-thermal-clock-threshold.md#1-trace-clock-and-connected-spectral-normalization) is
\[
 g_{B,R}(\omega)=\frac{m^4}{8\pi^4}\int_{q>\omega}q\,dq\
       \left\langle|F(\omega,Rq\hat n)|^2\right\rangle_{\hat n}
       \int_{E_-(\omega,q)}^\infty n_B(E)(1+n_B(E+\omega))\,dE ,
\]
where the angular average has total mass one,
\(n_B(E)=(e^{BE}-1)^{-1}\), and \(E_-=\sqrt{m^2+q^2/4+m^2(\omega/q)^2/(1-(\omega/q)^2)}-\omega/2\). The identity comes from the allowed scattering polar angle with no restriction on the common energy E. This density does not include an atom at exactly zero.

## 2. The uniform crossover, retaining all common energies

Put
\[
 D=\sqrt{B+R^2},\qquad d=\sqrt B/D,\qquad r=R/D,\qquad v=\omega\sqrt B\,D.
\]
Changing variable \(q=z/D\) leaves \(d^2+r^2=1\), \(B\omega=vd\). Define
\[
 {\cal J}_{d,r}(v)
  =e^{vd/2}\int_0^\infty z\,dz\,
        e^{-d^2z^2/(8m)-m v^2/(2z^2)}
        \left\langle|F(0,rz\hat n)|^2\right\rangle_{\hat n}.
\]
For **arbitrary positive R(B)**, uniformly on any fixed bounded range \(0\le v\le V\), as \(B\to\infty\),
\[
 g_{B,R}(\omega)=\frac{m^4}{8\pi^4}\;
       \frac{e^{-mB}}{BD^2}\left[{\cal J}_{d,r}(v)+o(1)\right]. \tag{1}
\]
At \(\omega=0\) the formula describes the right density limit and makes no statement about an elastic atom. The leading bracket is uniformly positive for \(0\le v\le V\): by continuity and \(F(0,0)\ne0\), pick a small radial interval bounded away from zero on which the angular average stays positive for every \(0\le r\le1\). All the exponential factors then have positive minima over the compact set of d, r and v.

For the proof, the inner thermal tail lies between \(e^{-BE_-}/B\) and \(e^{-BE_-}/[B(1-e^{-BE_-})^2]\), since \(E+\omega\ge E\); \(E_-\ge m-\omega/2\) makes this replacement uniformly relative \(1+o(1)\). At fixed \(z>0\), the exact lower endpoint is
\[
 B\big(E_- -m\big)+vd/2 =
 B\!\left(\sqrt{m^2+\frac{d^2z^2}{4B}+
                    \frac{m^2v^2/(Bz^2)}{1-v^2/(Bz^2)}}-m\right)
   \ \longrightarrow\ \frac{d^2z^2}{8m}+\frac{m v^2}{2z^2} .
\]
The formula is applied along convergent sequences of \(d,r,v\); the radial domain \(z>v/\sqrt B\) converges pointwise to \(z>0\). For domination, if \(d\ge1/2\), the same exact energy bound after rationalizing the square root gives \(B(\sqrt{m^2+d^2z^2/(4B)}-m)\ge c_m\min(z^2,z)\). If \(d<1/2\), the factor \(F(\omega,rz\hat n)\) is uniformly rapidly decreasing because \(r>\sqrt3/2\). In both ranges the possible thermal factor \(e^{vd/2}\) is bounded. These two integrable envelopes, plus continuity of the limiting profile, prove the uniform statement by subsequences; no approximation near \(z=0\) or exchange with a common-energy cutoff is used.

For \(R\ll\sqrt B\), the shape in (1) reduces to the earlier thermal-clock Bessel profile and the size is \(B^{-2}e^{-mB}\). For \(R\asymp\sqrt B\) the shape changes but not the power of B. For \(R\gg\sqrt B\), strict-positive signals with bounded \(v=\omega R\sqrt B(1+o(1))\) have size \(e^{-mB}/(BR^2)\); their shape is a different positive integral of the actual spatial Fourier profile. The full clock has not been replaced with its ground state.

## 3. Beyond bounded v and the cost of making the source nonlocal

There is also a uniform bound in the large-width regime for \(B\omega\le1\): for all \(N_0>0\), all sufficiently large B and \(R\ge\sqrt B\),
\[
 g_{B,R}(\omega)\ \le\ C_{N_0}\frac{e^{-mB}}{BD^2}(1+v)^{-N_0}. \tag{2}
\]
Indeed the exact lower endpoint gives \(E_-+\omega/2\ge m/\sqrt{1-(\omega/q)^2}\ge m[1+(\omega/q)^2/2]\). Thus the radial exponent has a gain \(m v^2/(2z^2)\) after scaling, not just a Taylor estimate at fixed z. The tilt \(e^{B\omega/2}\) is bounded, \(r\ge 1/\sqrt2\) gives uniform spatial Schwartz, and \(e^{-m v^2/(2z^2)}\le C (z/v)^{N_0}\) for \(v\ge1\). Integrate the remaining spatial moments. Positive lower bounds from (1) at every bounded v show why reaching this kinematic gain requires \(R\gg(\omega\sqrt B)^{-1}\) when \(B\omega\to0\). Such a spread changes the locality of the physical source drastically at very small \(\omega\).

For example on resolved frequency shells \([\delta/2,\delta]\) let \(R(B)\asymp B^\kappa\) and let B grow logarithmically in \(\delta^{-1}\). Then \(v\to0\), (1) is bounded above and below by fixed nonzero multiples of \(e^{-mB}/B^{\,1+\max(1,2\kappa)}\), and the inverse-seven cost on each shell is correspondingly
\[
 \asymp\delta^{-6}\frac{e^{-mB}}{B^{\,1+\max(1,2\kappa)}}.
\]
For \(\delta_j=2^{-j}\) and \(mB_j=6\log(1/\delta_j)+\gamma\log\log(1/\delta_j)+O(1)\), the resolved sum converges exactly when \(\gamma>-\max(1,2\kappa)\), with divergence at equality (unless one adds a sufficient next logarithm). For every fixed physical R this **is the same previous threshold**, \(\gamma>-1\). A better threshold obtained by \(R\gg\sqrt B\) belongs to a growing, nonlocal source, not to the fixed packet used for continuum reconstruction.

## 4. Decision for actual Wilson research

This is an exact gapped thermal falsification control. Neither a real fixed spacetime footprint nor retention of its nonzero integrated amplitude introduces an extra infrared power. A quantitative estimate for the full native interacting Wilson source must be proved using its dynamics and actual connected retained sectors, or a compatible resolved cooling policy. A cutoff-dependent spatial projector or broadening the native source cannot be claimed as that estimate. No result on the native inverse-5/2 stress moment, physical mass gap, or manuscript scope follows.

[Independent computation](verify-massive-stress-width-crossover.mjs) uses the exact rescaled Bose tails and a Gaussian test Fourier multiplier solely as a numerical check, not as an assumption on compact smearing. It covers 64 crossover pages, five exact zero-profile integrals, five width-power checks and a large-v profile sweep. Maximum relative profile error over its finite pages is about 5.15%, decreasing to below 0.083% at the largest tested period. The result above rests on the analytic bounds and uniform convergence.
