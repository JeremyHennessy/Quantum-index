# Certified antipodal trace profile at shared-edge Wilson coupling \(t=1/4\)

The previous rational pilot certifies a two-point comparison at \(t=1/128\). Here the same interacting finite two-square model yields a certificate for the entire radial profile at the larger fixed, still perturbative value \(t=1/4\). This is not a continuum result or a statement for other couplings or raw spectator values.

At equal couplings, fix the coarse product \(-I\) and identity raw spectators as before. Take \(V=e^{\theta i}\), \(0\le\theta\le\pi\), and evaluate the actual mean-one ground on \((A,B)=(V,-V^{-1})\); write the resulting positive function \(F(\theta)\). This is sufficient for every prefix direction by simultaneous conjugacy. It obeys the exact symmetry \(F(\pi-\theta)=F(\theta)\) because \((A,B)\mapsto(B^{-1},A^{-1})\) preserves the true equal-coupling operator; the transformed prefix has real part \(-\cos\theta\). In addition its smooth invariant restriction is even locally in \(\theta\) about \(0\) (conjugation reverses \(i\)), so
\[
 F'(0)=F'(\pi/2)=0.
\]
The profile and its positivity are those of the actual joint ground, not a product approximation.

## Derivative residual certificate

As in the exact rational pilot, compute a Haar-mean-one Taylor polynomial trial \(\widetilde\phi\), here through degree 6, its candidate energy, and the **full** residual (including every degree past the trial space). The spectral isolation \(E_1\ge9-2t\) and mean-normalized error proof are unchanged; iterate the explicit Casimir Sobolev recursion now through \(S_3\), where \(S_j(f)=\|(1+\Lambda)^j f\|_2\) and \(\Lambda=-\Delta_A-\Delta_B\).

Along the slice, \(A=e^{\theta i}\) and \(B=-e^{-\theta i}\), so differentiation is the exact constant electric Killing flow with one unit generator in each factor (opposite signs). On a product representation \((n_A,n_B)\), two differentiations cost at most \((n_A+n_B)^2\le 2\lambda\), with \(\lambda=n_A(n_A+2)+n_B(n_B+2)\). Therefore the uniform second-derivative evaluation bound for the ground error \(d_0\) is
\[
 \left\|\frac{d^2}{d\theta^2}d_0(e^{\theta i},-e^{-\theta i})\right\|_\infty
 \le 2\sqrt{48}\,S_3(d_0)\le14 S_3(d_0).
 \tag{1}
\]
Indeed the squared pointwise sum of derivatives of orthonormal matrix elements in one pair representation is at most the unweighted dimension squared times \((2\lambda)^2\), using the Hilbert--Schmidt norm bound for differentiating its unitary representation matrix. Cauchy--Schwarz then bounds its spectral sum by four times the previous \(S_2\) evaluation sum, because \(\lambda^2/(1+\lambda)^6\le1/(1+\lambda)^4\). This method evaluates derivatives on the compact pair, not by assuming the quotient is a regular elliptic domain at the slice.

Denote the trace trial by \(T(\theta)=P(m),\ m=\cos^2\theta\), a polynomial verified to be even in \(x=\cos\theta\). A rational lower bound on \(-P'(m)\) over \([0,1]\) comes from retaining its constant coefficient, adding all negative higher coefficients, and dropping positive higher coefficients. This produces a lower bound \(M\); the derivative recursion and (1) produce an upper bound \(\varepsilon\) on \(\|(F-T)''\|_\infty\). The replay certifies
\[
 M\ge75100579\,10^{-12},\qquad
 \varepsilon\le10132\,10^{-12}.
 \tag{2}
\]
All moment integrations and bounds are rational, including the upward norm enclosures.

To transfer the sign throughout the half interval, put \(s(\theta)=\min(\theta,\pi/2-\theta)\). Both \(T'\) and \(F'\) vanish at either endpoint. Integrating the second-derivative error from the nearer endpoint gives \(|(F-T)'(\theta)|\le\varepsilon s(\theta)\). The exact trial derivative is \(-P'(m)\sin(2\theta)\), and the elementary sine chord bound gives \(\sin(2\theta)\ge4s(\theta)/\pi\ge s(\theta)\). Hence for \(0<\theta<\pi/2\),
\[
 F'(\theta)\ge(M-\varepsilon)s(\theta)>0.
\]
Reflection gives strict decrease on \((\pi/2,\pi)\). At the equator \(T''(\pi/2)=2P'(0)\le-2M\), and at the two poles \(T''(0)=T''(\pi)\ge2M\). Bound (1) proves the same strict signs for \(F''\). Consequently the actual raw vacuum profile relative to Haar, proportional to \(F^2\), has its unique **radial** maximum at \(x=0\), nondegenerate in the transverse radial angle, and pole minima in the same sense. In the ambient prefix space the equator is an entire conjugacy sphere of maxima, not a unique group element. This claim concerns the conditional density relative to Haar, and does not silently replace it by an arbitrary reference density or claim a gap.

Replay with \(\texttt{python3 verify\_rational\_trace\_monotonicity.py PATH\_TO\_PILOT}\), providing the original verify_rational_trace_pilot.py as the argument. The checker requires the precisely pinned prior pilot SHA-256, certificate arithmetic remains rational, and the case \(N=6,\ t=1/4\) is fixed rather than chosen from a rounded sweep. The resulting certificate makes no prediction of the strong-coupling conditioned geometry.
