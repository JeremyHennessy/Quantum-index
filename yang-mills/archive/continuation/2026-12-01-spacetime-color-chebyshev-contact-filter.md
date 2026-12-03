# An exact separated-covariance filter from local spacetime heat baths

This returns directly to the original Wilson law at \(\theta=0\). It avoids compressing the physical time transition into a local Markov chain. The auxiliary operator below acts on the **whole spacetime configuration**, and its iteration count is not physical time.

On an even periodic four-dimensional lattice color positive links by orientation and parity of coordinates transverse to that orientation. There are eight colors. No plaquette contains two links of one color. Let \(\Pi_C\) be Wilson conditional expectation given all links outside color C, and \(R=\tfrac18\sum_C\Pi_C\). This is a positive contraction in the genuine Wilson spacetime \(L^2\). The same local cylinder statements apply to the stationary vacuum by taking the time period to infinity at each fixed spatial regulator before scaling it. The one-color conditional law is a product of one-link heat baths, and its conditional expectation on any finite cylinder uses only the selected active links in that cylinder and their incident plaquettes. This local rule, together with cylinder convergence, verifies its projection/self-adjoint identities on the stationary history as well. No mixing estimate for this update is assumed.

## Exact contact-removal horizon

Let d be the graph distance between the physical link supports S and T of two centered real marks f and g, in the graph that joins distinct links sharing a plaquette. For two functions with disjoint link supports, their conditional covariance given a color's exterior is zero: each depends on disjoint active variables of that product, while the overlapping exterior (if used in a conditional computation) is fixed. In particular \(\langle f,(1-R)g\rangle=0\). Acting by R enlarges link support by at most one graph step. Thus for every \(0\le k<d\),
\[
\langle R^k f,(1-R)g\rangle=0,
\qquad
\langle R^j f,g\rangle=\langle f,g\rangle\quad(0\le j\le d)
\]
by telescoping. Self-adjointness now gives
\[
\langle p(R)f,q(R)g\rangle=\langle f,g\rangle
\]
for real polynomials \(p(1)=q(1)=1\) and \(\deg p+\deg q\le d\). This is exact at any \(\beta\) and for arbitrary finite-regulator normalization of the source. Neither polynomial has to be a stochastic kernel. Gauge invariance is preserved by the conditional operations; the color average is invariant under translations or coordinate reflections that permute the colors. The statement can be used for reflected physical time-separated probes if their actual link supports have the required separation on both arcs of the torus.

A correlated eight-site periodic Ising diagnostic using parity heat baths verified all 23 pair/power identities up to the separation horizon, and found a change at the next power in all seven nonzero separations. The Wilson proof uses actual conditional link independence and finite spatial/temporal stencil propagation, not those test measures.

## Accelerated suppression of auxiliary modes away from one

For \(0<\delta<1\), use the degree-n polynomial
\[
p_{n,\delta}(\lambda)=
\frac{T_n(2\lambda/(1-\delta)-1)}
     {T_n((1+\delta)/(1-\delta))},
\]
where \(T_n\) is the Chebyshev polynomial. It is bounded by 1 in absolute value on \([0,1]\) and equals 1 at \(\lambda=1\). On \([0,1-\delta]\) its absolute value is at most \(2 e^{-2n\sqrt\delta}\): the numerator is bounded by 1 and the denominator is \(\cosh(2n\,\operatorname{arctanh}\sqrt\delta)\). On \([1-\delta,1]\) monotonicity of \(T_n\) beyond 1 gives the whole-spectrum bound. Consequently
\[
\|p_{n,\delta}(R)f\|
\le\|\mathbf1_{(1-\delta,1]}(R)f\|
      +2e^{-2n\sqrt\delta}\|f\|.
\]
Use \(n=\lfloor d/2\rfloor\) on each side to retain the **exact original separated covariance**; Cauchy–Schwarz then bounds it by the product of these filtered norms. For a fixed nonzero physical separation with \(d\ge c/a\), if the original norms grow at most as a fixed inverse power of a, choosing \(\delta=K a^2\log^2(1/a)\) with K sufficiently large makes the high-update-energy contribution tend to zero. The power filter \(R^n\) only suppresses through \(e^{-n\delta}\); this finite-horizon polynomial gives the stronger square-root scale without assuming auxiliary mixing.

**Remaining obstacle.** The quantity still needed is the projection of a genuine physically normalized neutral source onto the near-one spectrum of this *spacetime heat bath*. It is not a physical transfer spectral projection and can contain gauge, diffusive or collective components; the calculation does not bound it. This reduction removes a range of contact contributions without modifying the separated correlations, but cannot on its own show their exponential decay or a mass gap. Test a source-specific bound on this near-one projection rather than merely increasing filter degree.
