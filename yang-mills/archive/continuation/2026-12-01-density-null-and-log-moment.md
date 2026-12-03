# One energy-density probe and a null-versus-light-mass test

**2026-12-01. Conditional continuum stress spectral consequences. No finite-period estimate.**

The [spin-resolved probes](2026-12-01-fixed-local-spin-stress-thresholds.md) separate the two massive channels but deliberately remove any scalar null improvement. The following single ordinary density packet tests the combined threshold, including that possible null weight. It also gives a way to distinguish an exact null orbit from positive masses accumulating at zero.

Take a real smooth compactly supported nonnegative test \(f\) of nonzero integral, with a time-even factor for a reflected packet. Let \(B\ne0\) be a fixed spatial displacement, take \(Y=(1-\tau_B)T_{00}(f)\), and write \(C(t)\) for its diagonal positive time-Laplace correlation. For a Euclidean reflected packet the spectral smearing factor is a time-Laplace and spatial Fourier transform; for a Wightman vector it is a Fourier transform. In the former case a nonnegative time factor is nonzero at every real nonnegative energy at zero spatial momentum, and in the latter one may use the compact positive-Fourier smearing of the preceding note. In either case its value at zero is \(F_0=\int f\). Keep only time lags exceeding the fixed support margins. Let \(H(t)=C(t-\Delta)-2C(t)+C(t+\Delta)\) for fixed \(\Delta>0\).

Write \(\mu(ds)=(a+2b_2)(ds)/(3s^2)\) on \(s>0\) in the preceding stress conventions; boosted local finiteness pays \(\mu((0,1])<\infty\). The massive \(T_{00}\) coefficient is \(|k|^4\mu(ds)\) against \(d^3 k/(2E)\), \(E=\sqrt{|k|^2+s}\). It is positive at arbitrarily small nonzero momentum on every contributing shell. The spatial difference multiplier is nonzero off parallel planes; the fixed smear is nonzero in some open neighborhood of rest on each contributing shell. Thus a fixed density probe sees the smaller of the stress scalar and tensor positive-mass thresholds. On the exact null orbit the diagonal coefficient has form \(cE^4\), \(c\ge0\), [from the null classification](2026-12-01-conserved-stress-null-orbit-and-curl.md). The packet detects arbitrarily small null energies if \(c>0\). Vacuum weight is removed. Time curvature inserts a positive multiplier at every \(E>0\), so neither these shifts nor choosing a physical reflected packet introduces a positive threshold by itself.

## Exact null leading power

With the orbit normalization above, null radial volume is \(2\pi E\,dE\). Angular-average spatial weight is \(2[1-\sin(|B| E)/(|B| E)]=|B|^2 E^2/3+O(E^4)\). The curvature multiplier is \(2(\cosh(\Delta E)-1)=\Delta^2 E^2+O(E^4)\). The low-energy smear converges uniformly over angles to \(|F_0|^2\). The positive null part therefore gives
\[
 \lim_{t\to\infty}t^{10} H(t)
 = (2\pi/3)\,9!\,c\,|F_0|^2 |B|^2\Delta^2.
\]
For the massive part the raw low-energy cumulative weight is at most \(C u^6\mu((0,u^2])\); the spatial and central time differences add \(O(u^4)\). Consequently the massive part contributes little-o of \(t^{-10}\), regardless of whether positive masses accumulate at zero. Fixed separated baseline norm controls the exponentially suppressed high-energy tail. In particular the displayed limit tests an exact null orbit, not merely small-mass accumulation.

## After exact null subtraction: a logarithmic moment test

A zero leading coefficient does not imply that \(t^9H(t)\) is integrable. Let \(H_{\rm mass}\) be the positive massive part, obtained by subtracting the full null contribution with the coefficient above, not just its leading large-time term. For any fixed sufficiently separated \(t_*>0\),
\[
 \int_{t_*}^\infty t^9H_{\rm mass}(t)\,dt<\infty
 \quad\Longleftrightarrow\quad
 \int_{(0,\epsilon]}\log(1/s)\,\mu(ds)<\infty
\]
for any sufficiently small fixed \(\epsilon>0\). Indeed the time integral of \(t^9 e^{-tE}\) is comparable to \(E^{-10}\) near zero. At small energy the bounded nonvanishing smear and the angular average of the spatial difference give upper and lower constants times \(|k|^2\), and the curvature weight is comparable to \(E^2\). Hence Tonelli reduces the test, up to bounded terms and positive constants, to the radial integral
\[
 I(s)=\int_0^{k_0}\frac{r^8\,dr}{(r^2+s)^{9/2}}
     = y-\tanh y-\tfrac13\tanh^3y-\tfrac15\tanh^5y-\tfrac17\tanh^7y,\quad
 y=\operatorname{arsinh}(k_0/\sqrt{s}),
\]
which is \(\frac12\log(1/s)+O(1)\). The region outside a fixed small-energy neighborhood is integrable by the separated-baseline exponential factor. Positive spectra with regularly accumulating small mass can fail the new moment even when the exact null coefficient vanishes. Conversely it can hold in a gapless spectrum; it is a diagnostic between the leading power test and true support exclusion. Four independent logarithmic-grid checks agreed with the constant asymptotic for \(I(s)\).

The density probe is a reflection-even component with no temporal derivative of the field. A fixed spatial difference can be used on the lattice, but no identification of a moving-period \(T_{00}\) covariance or its rate follows just from these continuum statements. Even an exponential bound here would only rule out stress-visible low energies; stress-invisible states would require an independent argument.
