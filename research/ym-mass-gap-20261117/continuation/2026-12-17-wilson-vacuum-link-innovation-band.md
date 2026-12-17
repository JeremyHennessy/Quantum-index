# The original Wilson vacuum pays the pointwise inverse-first debit of link innovations

2026-12-17 UTC · Track A C/D1 · genuinely interacting finite periodic SU(2) spatial Wilson Hamiltonian, continuous time, fixed spatial regulator. This is a bound on the **actual positive-frequency Hamiltonian** distribution of a specified part of the unchanged scalar source, not an identification of single-link update rates with Hamiltonian energies. It is pointwise in coupling and uniform in volume at fixed coupling. The exterior predictor, physical scaling, and target inverse fifth remain unpaid.

## 1. Exact conditional bound for the original vacuum, with arbitrary retained links

Use the [original rest-source convention](2026-12-17-wilson-rest-dynamic-lower.md):
`H=-a Delta + kappa W`, `a=1/(2 kappa)`, `W=sum_p w_p`, `w_p=1-Re(U_p)` in [0,2], and `M=2 kappa W/sqrt(V)`. Plaquettes have four distinct links and there are four incident spatial plaquettes per link. The strictly nonstationary rest-source matrix elements equal those of M up to an overall sign (the removed operator is a multiple of H). No Wilson action or source measure is changed.

Upstairs on the full product of SU(2) links, the bounded real potential and compact connected metric give a positivity-improving heat kernel. The normalized lowest eigenfunction psi is smooth, strictly positive, and unique; symmetry and positivity make it Gauss-invariant. Write nu=psi² times product Haar. For one link e and exterior z let nu_e^z be the exact conditional law under nu, and D_e the nonnegative self-adjoint generator of the unscaled conditional Dirichlet form `int |grad_e f|² d nu_e^z`. It is just a *fibre* form. Its eigenvalues are not physical excitation energies.

Remove from H only the four plaquettes incident to e, forming H0=−a Delta_e+H_rest. The removed potential is between 0 and 8 kappa everywhere, including coherent and exceptional exterior configurations. For any positive t, Feynman–Kac gives pointwise, acting on positive functions,
```
e^(−8 kappa t) e^(−t H0) <= e^(−t H) <= e^(−t H0).
```
This uses the original weights inside the sandwich; it is not an assertion of operator order. Apply to psi and use its scalar semigroup eigenvalue. Because H0 factorizes, the free e-heat kernel lies between its strictly positive min p_- and finite max p_+ at time at, so for **each** retained z and every u,v of the active link,
```
psi(u,z)/psi(v,z) <= R_kappa(t) := exp(8 kappa t) p_+(at)/p_-(at).
```
The common positive integral over the other links cancels. No ground projection, ratio or heat-trace bound involving the number of other links occurs here. Feynman–Kac is standard (see [Güneysu, covariant Feynman–Kac–Itô, §4](https://link.springer.com/content/pdf/10.1007/s00440-015-0633-9.pdf#page=3), scalar bounded specialization). The heat ratio is explicit for the unit quaternion sphere; [Nowak–Sjögren–Szarek, Theorem 1](https://arxiv.org/pdf/1802.09385) gives R_kappa(1) <= exp(C kappa) for kappa>=1, not a refinement-uniform constant.

The ratio of sup to inf of the density of nu_e^z relative to Haar is at most R². Haar SU(2) has unit-sphere Poincaré constant 1/3. Minimizing variance over the subtracted constant and comparing energies with the lower density floor gives `Var_(nu_e^z)(f) <= (R²/3) int |grad_e f|² d nu_e^z`. This bound is uniform in volume and inherited exterior. It is deliberately crude where the real conditional variance is much smaller.

## 2. Volume-normalized physical band of link innovations

Assign every plaquette p to one of its own four links e(p), using any fixed assignment. Put `F_e=2 kappa sum_(p:e(p)=e) w_p`, `b_e=F_e-E_nu[F_e|z_e]`, and
`G=V^(-1/2) sum_e b_e`, `R=M-G`. R is the actual normalized sum of exterior predictors. Each conditional mean is gauge invariant as a function on retained link configurations: the conditional density changes by the unitary left/right change of active Haar coordinate under a local gauge transform. This does not say R is a projection onto a common exterior sigma field.

For the exact global physical ground transform, `L=psi^(-1) (H-E0) psi`, the scalar product is that of nu and `<f,L f>=a sum_e ||grad_e f||²`. On each conditional fibre solve the mean-zero problem `D_e u_e=b_e`. Weak integration by parts gives the exact source pairing
```
<G,f> = V^(-1/2) sum_e E_nu[grad_e u_e · grad_e f].
```
The conditional solutions are unique, and may be selected measurably by the fibre resolvent regularization; boundedness and the uniform fibre Poincaré inequality give the limit in form norm. This pairing keeps the actual dependence of u_e on all other links. It needs neither common conditional independence nor summation of V absolute long-distance errors.

Apply Cauchy–Schwarz **once in the full orthogonal link-gradient direct sum**, allowing any physical form vector f. Define
```
J = (a V)^(-1) sum_e E_z <b_e, D_e^(-1) b_e>_(nu_e^z).
```
Then `|<G,f>|²<=J <f,L f>`. This is the tested bridge to *real* Hamiltonian excitation energies: duality (or finite spectral truncations with f=L^(-1)G on the truncation) gives
```
|| L^(-1/2) G ||² <= J,
|| 1_(0,eta](L) G ||² <= eta J.
```
Constants are controlled separately: `J <= R_kappa(t)²/(3aV) sum_e E_nu Var(F_e|z_e) <= 32 kappa² R_kappa(t)² E_nu W/(3 a V)`. For the last inequality use that no link has more than four assigned plaquettes, w_p²<=2w_p, and each p is counted exactly once. The known compact vacuum energy bound `kappa E W/V <= C` thus gives `J<=C kappa² R_kappa(t)²` on the weak vacuum in these units. The weighted conditional inverse form itself can be used directly if a better actual source-weighted estimate is proved. This is a pointwise inverse-first bound for G, distinct from the [coupling-averaged estimate for the complete source](2026-12-15-wilson-coupling-average-rest-response.md).

For the **unchanged** mark, an exact norm comparison on the same physical band is
```
| ||1_(0,eta](L) (M-E M)|| - ||1_(0,eta](L) (R-E R)|| | <= sqrt(eta J).
```
Likewise for truncated inverse-first norms the difference is at most sqrt(J), uniformly in the truncation. This prices a specific volume-normalized part of the source and moves the precise debt to the sum of retained predictors. It does **not** discard them or convert conditional covariance to ambient decay. It is not a comparison of finite-temperature Bohr differences.

## 3. Adversarial tests and next decisive question

A two-coordinate Gaussian ground-state control compares the actual original low spectral projections, not static variance only. Write z=(x+y)/sqrt(2), v=(x−y)/sqrt(2), with independent variances 1/eps and 1 and normalized ground generator with frequencies eps and 1 (unit diffusion coefficient). The conditional variance of x given y is 2/(1+eps); the conditional Hermite generator has a uniformly positive first rate (1+eps)/2. Let F=eps(x²+y²−E(x²+y²))/sqrt(2), with one coordinate-square term assigned to each coordinate. The true quadratic soft line at 2 eps has weight one in F. Setting q=(1−eps)/(1+eps), the conditional innovations sum exactly to G=(1−q²)F, so their weight on that line is 16 eps²/(1+eps)^4; the retained predictor carries the unspent order-one amplitude. This checks cross terms and shows why improving the uniform fibre gap alone cannot suppress the full slow sector. Independent copies preserve this contrast for volume-normalized homogeneous sources. This is not a realization of the actual four-dimensional theory. The [spatial Maxwell control](2026-12-17-maxwell-exterior-three-harmonic-log.md) already places all of its logarithmic divergence in genuine separated exterior means; improved gapless logarithmic decays and hidden channels remain compatible with the present estimate. Positivity domination retains the full bounded non-Abelian curvature and exceptional fields; it asserts no relative error for perimeter observables.

[Fixture](verify-wilson-vacuum-link-innovation-band-2026-12-17.mjs) gives 11,952 Gaussian and form checks independent of the conditional derivation. It does not compute the Wilson vacuum. At fixed regulator the bound controls only one inverse power; the physical normalization and refinement can worsen the constants. The next decisive step is to derive a connected, source-weighted estimate for the original R (or falsify a concrete interacting mechanism for it), not to optimize the crude compact single-link heat-kernel ratio. No finite inverse fifth, positive spectral threshold, or mass-gap proof follows.
