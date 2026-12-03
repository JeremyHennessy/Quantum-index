# A neutral auxiliary plaquette with exact contact-noise removal

Scope: actual stationary SU(2) Wilson history, fixed regulator first, uniform dyadic volume in the one-point estimates. This pivots from center-odd angular twists to a contractible, center-even observable. It is a neutral source calibration, not a neutral decay bound.

For each adjacent time pair in temporal gauge use the existing exact Gaussian channel, with independent noise across the full finite history conditional on that history:
\[
A_e=g_e/(2\sqrt\beta)=S_e+\zeta_e/(2\sqrt\beta),\qquad S_e=(X_e+Y_e)/2,\qquad \zeta_e\sim N(0,I_4).
\]
For a contractible spatial plaquette p take the oriented quaternion product; negative traversals of arbitrary quaternions mean **conjugation**, not inversion. Set
\[
Q_p=\beta\left[1-\Re A_p-\tfrac12\sum_{e\in p}(1-|A_e|^2+1/\beta)\right].
\]
Both terms are invariant under residual site gauges and simultaneous spatial center twist. The independent edge noises have mean zero and \(\mathbb E|A_e|^2=|S_e|^2+1/\beta\), so the conditional mean is the exact polynomial
\[
B_p=\beta\left[1-\Re S_p-\tfrac12\sum_{e\in p}\delta_e\right],
\qquad \delta_e=1-|S_e|^2=(1-X_e\cdot Y_e)/2.
\]
For probes supported on disjoint link-time noise coordinates, even if their physical histories are correlated, conditional independence gives the **exact** identity
\[
\operatorname{Cov}(Q_p,Q_{p'})=\operatorname{Cov}(B_p,B_{p'}).
\]
This applies to time separation of at least one time step and to disjoint edges at equal time. It does not subtract overlap at contact. It needs no independence of physical histories or angular posterior assumption.

## Uniform microscopic normalization

Write \(Z_e=S_e/|S_e|\) (choose \(X_e\) when \(S_e=0\)), \(r=\Re Z_p\), and \(m=\prod_{e\in p}\sqrt{1-\delta_e}\). The one-cube moment estimate established in the [stationary reduction](2026-12-01-vacuum-chessboard-latent-failures.md), based on [the lattice chessboard estimate](https://hexagonmath.org/pdf/2610.00341v6), yields \(\mathbb E\delta_e^j\le C_j\beta^{-j}\) and \(\mathbb E(1-\Re X_p)^j\le C_j\beta^{-j}\) by tail integration, uniformly in volume. Also \(|Z_e-X_e|^2\le2\delta_e\), so a product telescoping inequality gives \(1-r\le C(1-\Re X_p+\sum\delta_e)\) and the same moments for \(1-r\). The all-range elementary product bounds are
\[
0\le1-m\le\sum\delta_e,\qquad
\left|1-m-\tfrac12\sum\delta_e\right|\le C(\sum\delta_e)^2.
\]
The second follows by Taylor when all \(\delta_e\le1/2\); otherwise the squared sum is already at least \(1/4\). Hence, for \(H_p=\beta(1-r)\),
\[
B_p-H_p=\beta[(1-m)(r-1)+1-m-\tfrac12\sum\delta_e],
\quad \|B_p-H_p\|_2\le C/\beta,\quad \|H_p\|_2\le C.
\]
In addition \(\|Q_p\|_2\le C\): in expanding the polynomial in the independent noises, the linear coefficient before the \(\beta\) multiplier is \(S_e-D_e\), where \(D_e\) is the real gradient of the plaquette product at S in that link variable. At X, \(|X_e-D_e(X)|=|1-X_p|\) since products/conjugations of other unit links act orthogonally and \(D_e(X)\cdot X_e=\Re X_p\). Telescoping and \(|S_e-X_e|^2=\delta_e\) bound \(\mathbb E|S_e-D_e(S)|^2\le C/\beta\). The linear noise has variance \(1/(4\beta)\) per component. All degree-two and higher terms have bounded coefficients and at least two factors of \(1/\sqrt\beta\) in norm, and the explicit subtraction is constant. This is why the radial term matters for variance, not only for the mean.

Combining these statements gives a uniform \(O(\beta^{-1})\) difference between the separated covariance of the observed \(Q\)'s and that of \(H\)'s at **arbitrary** lag (not a bound on either separately).

## Exact checks and what is not transferred

For \(\beta=16\) the check used an exact finite cubature for the conditional mean: independently replace each standard Gaussian by the eight equiprobable points \(\pm2 e_i\). This integrates each edge's constant, linear and quadratic polynomial terms exactly. For 24 fixed quaternion histories (including the identity and cases where the sum of input links vanishes), each of the \(8^4\) combinations was evaluated as an integer after multiplication by 256 with two links reversed. Every average matched the separate exact \(256 B_p\). This does not evaluate Gaussian higher-moment behavior; the analytic estimate above uses actual Gaussian moments.

The midpoint plaquette is not a single-slice stress representative. Even fixed admissible weak-curvature histories can have zero X action and nonzero order-one midpoint scaled action: take X trivial and rotate a single Y link by \(2c/\sqrt\beta\); the affected midpoint link rotates by \(c/\sqrt\beta\) and \(H_p\to c^2/2\). In the actual law no single-slice or pinned stress identification has been established here. An \(O(\beta^{-1})\) error does not pay physical powers of \(a^{-1}\) when \(\beta\) grows logarithmically; the exact \(B_p\) identity avoids that error only for its own source. Next: test whether surplus radial and midpoint terms can be removed in separated, fixed-physical smeared comparisons before making any claim about stress decay.
