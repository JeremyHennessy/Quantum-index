# The genuine Wilson square has a non-removable quartic term inside its thermal chart

2026-12-06 UTC · Track A D1 · quantitative local normal form, not a spectral result.

The [compact-corner obstruction](2026-12-06-wilson-square-compact-coordinate-flow-obstruction.md) controls an extreme-field supremum. This note tests the coordinate mechanism in the ordinary weak-field angular scale itself. On every closed interval I of positive length strictly inside \((0,\infty)\), the first compact correction to the physical kinetic kernel, on \(I^2\) in scaled angles, cannot be expressed as infinitesimal coordinate transport plus arbitrary endpoint weights. More precisely, its log-kernel coefficient has strictly positive distance from that class in the supremum seminorm of the mixed second derivative. This is a local shape bound, **not** a thermal weighted-norm or a D1 bound.

## Actual one-step kernel and coefficient

On the open square the gauge-invariant Hilbert space consists of class functions of one holonomy. Write scaled angles \(u=\sqrt\beta\,\theta,\ v=\sqrt\beta\,\phi\). Remove endpoint factors \((\sin\theta\sin\phi)^{-1}\), any spatial half-weights, and common scalars. The character expansion uses \(\sin(n\theta)\sin(n\phi)\) with coefficients \((I_n(\beta)/I_1(\beta))^4\), \(n\ge1\). Replace \(I_1\) by \(I_0\) in the denominators at a scalar cost. The product-of-sines identity then gives, up to a positive constant, \(q_\beta(u-v)-q_\beta(u+v)\), where \(q_\beta\) is the fourfold **circle** convolution of \(p_\beta(z)\propto\exp(\beta\cos(z/\sqrt\beta))\) on the scaled circle of period \(2\pi\sqrt\beta\), normalized against Lebesgue measure. The constant Fourier mode cancels.

Let \(\varphi\) be the unit Gaussian density. Taylor expansion yields \(p_\beta=\varphi[1+(z^4-3)/(24\beta)]+O(\beta^{-2})\) in weighted \(L^1\), and also with up to two derivatives on the fundamental interval if the Gaussian approximant is periodized. For justification, take \(|z|\le\beta^{1/12}\), expand exponent and normalization with a polynomial-times-Gaussian remainder, and bound the complement and differentiated remainders using \(1-\cos(t)\ge2t^2/\pi^2\) for \(|t|\le\pi\). The same elementary estimates give a uniform \(C^2\) remainder. Convolution transports the remainder by the \(L^1\) and derivative sup norms. Gaussian periodization changes fixed compact windows by exponentially small amounts, including two derivatives. Since \((z^4-3)\varphi=\varphi^{(4)}+6\varphi''\), the four first corrections sum to \(g^{(4)}/6+g''\) with \(g\) the variance-four Gaussian. On \(I^2\), after division by the leading constant,
\[
G=e^{-(u-v)^2/8}-e^{-(u+v)^2/8},\qquad
H=e^{-(u-v)^2/8}P(u-v)-e^{-(u+v)^2/8}P(u+v),
\quad P(t)=t^4/1536+3t^2/64-7/32 .
\]
The log-kernel coefficient is \(H/G\), with \(O_I(\beta^{-2})\) remainder for the fixed family in \(C^2\) since \(G>0\) there. This is an expansion of the kernel, not a claim about differentiating an arbitrary error in β.

## Why the transport term cannot remove it

It suffices to consider common vector field \(V\) by symmetrizing in the two endpoints: the desired coefficient is symmetric, and averaging also eliminates any asymmetry in endpoint potentials. Let \(k=\partial_u\partial_v\log G\) and \(d(t)=k(t,t)\). The mixed derivative of the transport variation is
\[
{\mathcal D}V=V(u)k_u+V(v)k_v+(V'(u)+V'(v))k .
\]
Here \(k=(\coth z-z\,{\rm csch}^2 z)/4>0\) for \(z=uv/4>0\): \(\sinh z\cosh z>z\). If \({\mathcal D}V=J:=\partial_u\partial_v(H/G)\) on the open square from I, the diagonal gives \(2dV'+d'V=J(t,t)\). The positive analytic d and analytic right side make this an analytic solution on all \(t>0\) by the integrating factor \(\sqrt d\). Thus the mixed equality extends to all \(u,v>0\).

Along the large diagonal, \(d\to1/4\), \(d'\to0\) exponentially, and \(J(t,t)\to-P''(0)\) with exponentially small polynomial error from the reflected term. The diagonal identity forces \(V(t)=O(t)\) and \(V'(t)\to-2P''(0)\). Now take \(u=M+a,\ v=M,\ M\to\infty\), with a fixed and nonzero. The exponential decay of the image correction and its derivatives gives \({\mathcal D}V\to-P''(0)\). But \(J\to-P''(a)=-P''(0)-a^2/128\), contradiction. Taking M large is solely a test of the analytic **limiting coefficient**; it does not apply the finite coupling expansion on unbounded angular windows.

For the quantitative seminorm claim, solve the diagonal equation exactly on I with zero initial value to obtain \(V_0\). Any \(C^1\) V with \(\|{\mathcal D}V-J\|_{\infty,I^2}\le\epsilon\) has \(V=V_0+c/\sqrt d+e\) on I with \(\|e\|_{C^1(I)}\le C_I\epsilon\), by the same integrating factor. The span of \({\mathcal D}(1/\sqrt d)\) is finite-dimensional, hence closed in \(C(I^2)\). If the distance were zero, \(J-{\mathcal D}V_0\) would equal one element of that span, producing an exact solution already ruled out. Thus the first-order correction is separated in the stated seminorm even with unbounded coefficient norms. A family of near-identity changes with a controlled first-order expansion cannot cancel the entire order-\(\beta^{-1}\) kernel correction in this seminorm.

## Scope and verification

This is a fixed square, one step, and a local mixed-derivative shape obstruction. A Gaussian/free heat kernel has no quartic correction of this origin; neither this observation nor the obstruction gives physically normalized source overlap. No conclusion about estimates in the actual original-period weighted Hilbert–Schmidt norm, the ambient conditional covariance, hidden states, or the four-dimensional low-energy measure. Pivot from coordinate-equivalence tests: a useful next mechanism has to place normalized source remainders in the true low-frequency transfer bands rather than force all coefficients into a coordinate commutator.

An independent internal referee checked the exact coefficient, change-of-coordinate algebra and interval-to-global contradiction. The diagonal stability argument above also records the distinction between exact representability and positive distance. [Finite diagnostics](verify-wilson-square-typical-quartic-transport-obstruction.mjs) use 3,234 numerical checks, including six kernel probes at four couplings and quartic finite differences, not a proof of the asymptotic or of a spectral bound.
