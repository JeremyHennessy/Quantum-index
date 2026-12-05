# The normal-plaquette bound crosses from exponential to algebraic in a widening Maxwell slab

Base 7a652641db1670f87d1fc28f1164d8eda976aab9. Track A comparator. The [one-cell-thick Gaussian Wilson ladder](2026-12-05-wilson-open-ladder-local-gaussian-boundaries.md) has a genuine massive Green estimate for normal crossing marks. To test whether that estimate can be extrapolated just by widening the geometry, keep the same kind of normal plaquette mark in noncompact lattice Maxwell theory on a slab of \(H\) open cells. The exact result at growing thickness is **algebraic**, even though the normal mark kills the exactly constant transverse potential mode. This is a Gaussian control, not a lower bound for interacting compact Yang–Mills.

## Axial reduction retaining the normal source

Take the unit-mesh slab \(\mathbb Z_x\times\mathbb Z_t\times\{0,\ldots,H\}_y\), open along \(y\), and one real gauge color of the quadratic action \(\frac12\sum_p F_p^2\). The standard lattice Maxwell quadratic form and axial variables are discussed, for example, in [Chatterjee's lattice free-energy paper](https://doi.org/10.1016/j.jfa.2016.04.032). Fix \(A_y=0\) along the open transverse lines. This is an exact linear elimination; if starting on a finite tangential torus, residual zero modes can be fixed or quotiented and do not affect the marks below. Tangential link variables \(A_x,A_t\) have a Neumann transverse difference form. Write
\[
\lambda_j=4\sin^2(\pi j/[2(H+1)]),\qquad
b_j(y)=\sqrt{2/(H+1)}\sin(\pi j y/(H+1)),
\quad j=1,\ldots,H,\quad y=1,\ldots,H .
\]
These are the positive transverse eigenvalues and the normalized difference-mode profiles on the bonds (a harmless sign can be absorbed into each mode). The normal mark \(F_{xy}\) equals \(\pm D_y A_x\); it uses \(\sqrt{\lambda_j} b_j(y)\) in potential-mode coordinates and annihilates the constant \(j=0\) mode. Use the orientation consistently for both marks.

Let \(\omega(p)=2-2\cos p\) and \(d(p)=e^{ip}-1\). At positive transverse mode the tangential quadratic form is \(\lambda_j I+u^*u\), with \(u=(-d(p_t),d(p_x))\), because the tangential magnetic field is the discrete curl. By the two-dimensional rank-one inverse formula the normal \(x\)-component covariance multiplied by \(\lambda_j\) is \(1-\omega(p_t)/(\lambda_j+\omega(p_t)+\omega(p_x))\). Thus for two identically oriented marks on the same \(y\)-bond and \(t\)-row at \(x\)-separation \(r\ge1\), their one-color covariance is
\[
C_H(r,y)=-\sum_{j=1}^H b_j(y)^2\int_{-\pi}^{\pi}\frac{dp}{2\pi}\,
  \frac{\omega(p)e^{-r\mu_j(p)}}{2\sinh\mu_j(p)},\qquad
\mu_j(p)=\operatorname{arcosh}(1+(\lambda_j+\omega(p))/2).
\]
This follows from the 1D positive-resolvent Fourier coefficient \(e^{-r\mu}/(2\sinh\mu)\), obtained by solving the second-order difference equation with decay on each ray. The local identity term drops at \(r\ge1\). Every contribution has the same sign. For \(H=1\), \(\lambda_1=2\): the Green inverse above is exactly the infinite-row specialization of the previous \(6I-J_x-J_t\) normal-mark kernel, including the transverse source factor \(\omega(p_t)\). Taking three independent colors, the Wick covariance of \(Q=\frac12\sum_{a=1}^3 (F_{xy}^{(a)})^2\), centered by its own mean if desired, is \(\frac32 C_H^2\).

## Exact fixed-width rate and joint crossover

At fixed \(H,y\), \(b_1(y)>0\). The other mode minima exceed \(\mu_1(0)\). At the unique minimum \(p=0\), \(\omega(p)=p^2+O(p^4)\) and \(\mu_1(p)=\mu_1(0)+p^2/(2\sinh\mu_1(0))+O(p^4)\). The usual Laplace integral at this nondegenerate minimum yields
\[
-C_H(r,y)\sim b_1(y)^2\frac{\sqrt{2\sinh\mu_1(0)}}{4\sqrt\pi}\,r^{-3/2}e^{-r\mu_1(0)}.
\]
The squared source has rate \(2\mu_1(0)\). Since \(\mu_1(0)=2\operatorname{arsinh}(\sqrt{\lambda_1}/2)\sim \pi/(H+1)\), there is no strictly positive exponential rate independent of width, even for the normal mark that excludes the exactly constant mode.

In fact if \((H+1)/r\to\eta\in(0,\infty)\) and \(y/(H+1)\to s\in(0,1)\), then
\[
-r^3 C_H(r,y)\ \longrightarrow\
\frac2\eta\sum_{j\ge1}\sin^2(\pi j s)
  \int_{\mathbb R}\frac{du}{2\pi}\,
  \frac{u^2 e^{-\sqrt{u^2+(\pi j/\eta)^2}}}
       {2\sqrt{u^2+(\pi j/\eta)^2}} .
\]
To justify this, substitute \(p=u/r\) and extend each summand by zero when \(j>H\) or \(|u|>\pi r\). On the original range, \(\mu_j(p)\ge c(|p|+j/(H+1))\) since \(p\in[-\pi,\pi]\) and \(\lambda_j\) stays in a bounded interval with \(\lambda_j\ge c(j/(H+1))^2\). Also \(\omega(p)/\sinh\mu_j(p)\le C|p|\), and the dimension-prefactor \(r/(H+1)\) is bounded on a joint scaling sequence. After scaling this gives domination by \(C|u|\exp[-c'(|u|+j)]\), integrable and summable. Termwise convergence proves the formula. The limit is positive from \(j=1\) and finite from the same domination. Hence same-depth linear marks have order \(r^{-3}\), and the three-color squared marks order \(r^{-6}\), when thickness and separation grow proportionally at an interior relative depth. The coefficient is not claimed uniform near a transverse boundary at \(s=0\) or 1.

## Consequence and verification

The one-cell Gaussian bound is a confinement-by-geometry estimate: its lowest difference eigenvalue is bounded because the transverse dimension was physically shrinking. A new interacting mechanism would be needed to stabilize the lower transverse band on thicker slabs. Eliminating exactly harmonic potential modes or treating their exclusion as a uniform mass mechanism fails on this comparator. The calculation says nothing about how the **actual interacting** low modes behave, and it does not compute the physically normalized native stress or its inverse spectral moment.

Independent internal mathematical review checked the axial projection, positive-resolvent coefficient, fixed-thickness prefactor and joint-limit domination. [Fixture](verify-maxwell-normal-plaquette-thickness-crossover.mjs): 707264 exact slab-incidence checks; 707281 numerical mode/asymptotic probes. The quadrature compares the analytic asymptotics and is not a numerical Wilson experiment.
