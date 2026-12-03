# Two fixed local stress probes recover both massive thresholds

**2026-12-01. Continuum stress spectral consequence, conditional on the same pinned Wightman hypotheses.**

The [stress curl](2026-12-01-conserved-stress-null-orbit-and-curl.md) removes possible null weight but retains both massive stress channels in a family of components. Here two single, fixed, compactly smeared observables separate the channels. This identifies a concrete target even if no estimate on them is yet available.

## Scalar and tensor without an inverse derivative

Write \(s=p^2\) with time-positive metric. For a symmetric tensor \(H\), the double-curl symbol \(R_{\alpha\mu\beta\nu}(H)\) is
\[
 p_\alpha p_\beta H_{\mu\nu}-p_\mu p_\beta H_{\alpha\nu}
 -p_\alpha p_\nu H_{\mu\beta}+p_\mu p_\nu H_{\alpha\beta}.
\]
Take its trace-free Weyl part \(W(H)\), using the four-dimensional algebraic curvature projector. This is a local second-order linear differential operation up to an irrelevant global sign, not the massive transverse projector containing division by \(s\). It annihilates \(H=p p\) by antisymmetry, and annihilates \(H=\eta\) because the resulting curvature is a pure Ricci term. Thus it annihilates the massive scalar stress polarization \(P=-\eta+p p/s\), the longitudinal massless null polarization classified previously, and \(p=0\).

In the rest frame of any massive shell conservation gives \(T_{0\mu}=0\). With the stated sign convention,
\[
 W_{0i0j}(T)=(s/2)\,[T_{ij}-\delta_{ij}\operatorname{tr}_{\rm sp}(T)/3].
\]
For example \(W_{0102}\) has strictly positive spin-two diagonal coefficient \(s^2/8\) at rest under the orthogonal rest-frame spin-two projector normalization. The ordinary trace \(\Theta=T^\mu_{\ \mu}\), with its vacuum term subtracted, is instead pure massive scalar, with rest weight \(3a(ds)\) for the same normalization. It vanishes on the null weight. For the setting and definitions of the two positive measures \(a(ds),b(ds)\) see the [earlier spectral note](2026-12-01-conserved-stress-null-orbit-and-curl.md) and [Karateev](https://arxiv.org/abs/2012.08538).

## A fixed local smear need not miss any massive shell

One can choose a single smooth real compactly supported test whose Fourier transform is everywhere strictly positive on real momenta. In one variable choose a real compactly supported smooth \(h\) with nonzero integral. The real zeros of its entire Fourier transform are discrete. Choose \(r>0\) outside the countable set of ratios of its nonzero real zeros. The real compactly supported autocorrelation sum \(f_1=h*\tilde h+h_r*\tilde h_r\), with \(h_r(t)=r^{-1}h(t/r)\), has Fourier transform \(|\widehat h(\omega)|^2+|\widehat h(r\omega)|^2>0\) on the whole real axis. Take the product on four coordinates to form \(f\). This is a physical spacetime test, not a nonlocal spectral projection.

Use the two fixed probes \(\Theta(f)\Omega\) after vacuum subtraction and \(W_{0102}(T)(f)\Omega\). The positive spin-two coefficient at massive rest remains positive on a shell neighborhood by continuity, and the same is true for the scalar probe on its shells. For any mass window of positive \(b\) or \(a\) measure, each respective probe therefore receives strictly positive norm from that mass window in arbitrarily small open neighborhoods of rest (the neighborhoods can depend on the shell). The coefficient functions and test are continuous, so this assertion follows by integrating a positive function over each shell and then over the mass window; no uniform positive lower bound is invoked. Kinematics \(E\ge\sqrt{s}\) gives the reverse support implication. Thus the infimum of the nonzero energy spectral support of each of the two probe vectors is respectively
\[
 \sqrt{\inf\operatorname{supp}a},\qquad \sqrt{\inf\operatorname{supp}b}.
\]
An empty channel is assigned threshold \(+\infty\). A nonzero fixed spatial difference preserves these equalities: its Fourier multiplier only vanishes on a set of zero shell volume near rest. A fixed centered time difference of a diagonal time-Laplace correlation likewise does not change its positive energy threshold, since its multiplier is positive at every \(E>0\). These two compactly smeared probes are therefore equivalent to a positive **massive stress-visible** threshold, not to a gap for all states. They deliberately do not test the allowed scalar null improvement.

## Upper estimates do not provide threshold exclusion

The double curl sends each transverse projector factor to a polynomial with no \(s^{-1}\): \(p_\alpha P_{\mu\rho}-p_\mu P_{\alpha\rho}=-p_\alpha\eta_{\mu\rho}+p_\mu\eta_{\alpha\rho}\). After the Weyl trace projection, the small-energy spin-two weight is therefore bounded by \(C E^4 b(ds)\) times orbit measure, with no hidden near-null singularity. On \(E\le u\), orbit integration yields \(C u^6 b((0,u^2])=o(u^{10})\) by the boosted integrability from the preceding note. Fixed spatial and central time differences give a continuum Laplace tail \(o(t^{-14})\) for this Weyl probe, but cannot distinguish a positive gap from an extremely weak nonzero density all the way to zero. A positive threshold is equivalent to an exponential long-time bound on each positive Laplace correlation (for at least some positive rate); the polynomial estimate is insufficient.

Derivatives here can be moved onto the fixed compact tests. This permits targeting the same pinned stress-component observables and their test functions without asserting an exact lattice conservation law for a finite-difference stencil. Constructing a uniform finite-period comparison and proving exponential decay even for these chosen probes both remain open. The full Hilbert-space gap would further require ruling out null sectors and states undetected by stress.

Validation: 2048 component checks of the Weyl projector on \(p p\) and conformal polarizations, and nine timelike-rest trace-free checks, match the exact algebra. No mass-gap proof, independent construction, or novelty claim.
