# Open flat-boundary buffer preserves the local vacuum scale in the Wilson cube benchmark

December 7 UTC · Track A C/D1. The [periodic near-resonance](2026-12-07-cube-local-thermal-near-resonance.md) blocks paying the entire unregularized positive thermal Bohr budget. Test a different mechanism: change the boundary state, not the local source, and bound the resulting local vacuum error on its own scale. Retain the filled open spatial h-cube and midpoint signed three-face/three-temporal-step mark of the [cube benchmark](2026-12-07-wilson-open-cube-signed-action-soft-shell.md). Take the ordered Wilson weak-coupling limit first at fixed h and all times. This is not a fixed-period seam argument or a bound on the original Gibbs state's excited rows.

## Open geometry and normalized Gaussian formula

Use flat spatial fields at both ends of a temporal segment of L=2b+t+1 steps, with marked steps b→b+1 and b+t→b+t+1. Assume integer b≥h and f h≤t≤A h for fixed 0<f<A, t≥2. At fixed h,L the tree-gauge Laplace argument used for the periodic cube applies with the end log coordinates pinned at zero: plaquettes generate all loop constraints; interior tree coordinates of a minimum are flat, the confining quadratic form is injective there modulo gradients, and all temporal tree Gaussian integrations are finite. Root rotations can be transported along the open time chain, with no closing twist; the flat endpoint zero coordinates are rotation-invariant. The limiting transverse coordinate path is therefore the independent product of scalar oscillator bridges pinned to zero. The rooted gradient Gaussian remains on each open step, independent of the transverse path and of other steps. Weighted convergence for the two local marks uses the same fixed-geometry polynomial domination as the preceding benchmark. This supplies a fixed-h joint ratio limit, not any quantitative uniform bound on the compact pinned kernel. Connected covariance means subtraction of the actual means at the two (not necessarily stationary) open steps.

For one oscillator write r=e^(-ε), v=(2sinh ε)^(-1). In the ground-state transformed stationary Markov law the covariance is v r^|i−j|. The Gaussian bridge obtained by fixing X₀=X_L=0 has covariance G(i,j) of this stationary law minus the *normalized* endpoint response
```
D(i,j) = v [r^(i+j) + r^(2L−i−j) − r^(2L+i−j) − r^(2L+j−i)]/(1−r^(2L)).
```
Conditioning a joint Gaussian with endpoint matrix v[[1,r^L],[r^L,1]] gives the formula. An independent derivation solves the tridiagonal Dirichlet inverse with diagonal 1+r² and off-diagonal −r: the bridge has inverse-innovation prefactor v(1−r²), and vanishes at both pins. This normalization is why no estimate of closeness of partition functions or of probability mass at the pinned endpoints is needed here.

## Source-weighted local error

Curl factors in a bounded local spatial probe contribute O(ε) on one linear leg; a step difference on a temporal leg gives |1−r| or |1−r⁻¹|=O(ε), because the spectral band is bounded. Each derivative is applied to a separable exponential in D, so there is no equal-time singularity from differentiating the boundary correction. The smallest nonzero transverse ε is ≥c/h, so 1−r^(2L) is bounded below, uniformly since b≥h. All four exponentials have path lengths at least 2b for both marked endpoints. Shift differences may be bounded with 2b−2 instead without changing the estimates. Using local mode evaluation O(h^(-3/2)) per leg, the difference of the two cross-block matrices (open minus vacuum) is bounded by
```
 C Σ_(k,pol) (ε_k/h³) exp(−(2b−2)ε_k)
 ≤ C h⁻⁴ exp(−c′ b/h).
```
To see the last step, use ε_k≍|k|/h and finite polarization multiplicity, split the exponential in two, and sum |k|exp(−c|k|) on the nonzero three-dimensional lattice. The vacuum cross block is O_f(h⁻⁴) by the same calculation, with length t−1≥f h−1. At disjoint marks, gradient covariances vanish. Wick's connected squared-mark identity uses only the squared cross entries, even with time-dependent one-point means. Summing the bounded number of entries with their actual signs gives
```
 |Cov_open(K_b,K_{b+t}) − Cov_vacuum(K_0,K_t)|
 ≤ C_f h⁻⁸ exp(−c′ b/h).
```
No small absolute error is divided by an unknown source: for **this specific central mark** the [explicit local vacuum line](2026-12-07-wilson-cube-global-local-signed-cancellation.md) yields Cov_vacuum≥c_A h⁻⁸ on t≤Ah, by positivity of the vacuum transfer spectral weights. Thus the relative error is O_(f,A)(exp(−c′ b/h)), at the unchanged source normalization. The times must be disjoint. The lower comparison is not claimed for arbitrary opposing mixed marks.

## What this removes, and what it cannot remove

The proved bound gives a controlled route to the vacuum two-point function for this source without ever bounding the failed periodic thermal inverse-fifth Bohr moment. Positive exponential vacuum weights can be taken **after** the controlled buffer limit; a finite pin-conditioned correlator itself is not a stationary vacuum spectrum. The gap scale used here is the elementary discrete free transverse scale 1/h, going to zero, so the result also works for the Maxwell-type negative control and does not establish mass generation. Even the local error estimate uses Gaussian mode covariance and absence of a harmonic zero mode on a filled simply connected free box. It does not cover nonflat compact conditional fields, arbitrary exterior means, or the physical trace normalization. The interacting target would need a normalized, source-weighted boundary preparation estimate uniform in genuine physical refinement and volume, preferably by response/relative bounds not assuming the desired gap. No transfer to the invariant s measure is proved.

**Verification:** endpoint-conditioning formula, independent exact Dirichlet tridiagonal inverse (81510 rational checks), and 24 numerical checks of the two differentiated boundary factors. Draw no conclusion from the numerical thresholds alone. This is an open-boundary pivot, not another change of lag or a proposed replacement for the original physical limit.
