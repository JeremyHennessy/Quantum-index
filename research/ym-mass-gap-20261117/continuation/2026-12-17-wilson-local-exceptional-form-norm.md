# Local exceptional-field screening in the true Wilson energy and derivative forms

December 17 UTC · Track A C/D1 · actual spatial compact SU(2) Wilson Hamiltonian, continuous time. The existing local rare-field result bounded **amplitudes**. Here a concrete smooth local mask is also small as an operator into the physical vacuum-relative **graph norm**, and on the **ground-transformed derivative** of the entire low band. The estimate requires no pointwise curvature or replacement of the exterior with an independent law. It does not bound the sign of the integrated curvature tensor separately, or the full slow stress signal.

## 1. The original band and a genuinely local cutoff

Write H=−a Delta+kappa W, a=1/(2 kappa), ground energy E0 and positive normalized invariant vacuum psi. Set A=H−E0 and P_L=1_[0,L](A) on the true physical subspace. Let S be any nonempty link set of cardinal n, and T its union of nearest plaquette stencils of size O(n). For e in S use the actual staple excess D_e from the [joint collective screen](2026-12-17-wilson-collective-exceptional-screen.md). It is a gauge-invariant nonnegative difference of the optimal staple value and its value at the original link.

Choose fixed tau in (0,4], nu=tau/16, and smoothly truncate t to d_nu(t)=t p(t/nu), where p is a fixed smooth [0,1]-valued cutoff, zero through 1 and one from 2 on. Then 0<=d_nu(D_e)<=D_e and d_nu(D_e)>=D_e−2nu; the dependence on the staple norm is smooth on the product manifold. In fact near staple zero D_e<=2|s_e|<=nu and the expression vanishes identically. In the differentiated region |s_e|>=nu/2, so all first and second link derivatives are bounded by constants depending only on tau and the fixed local stencil. Put d_S=n^(-1)sum_e d_nu(D_e). Use two smooth cutoffs in d_S:
- chi_0 supported in d_S>=tau/2 and equal to one from 3tau/4;
- chi supported in d_S>=3tau/4 and equal to one from tau.
Support means closure. Values lie in [0,1], and chi_0 is one throughout the support of chi and both its derivatives. Gradient support is in T. Bounded stencil overlap and Cauchy–Schwarz give `||grad chi_i||_infty<=C_tau/sqrt(n)`; the Laplacian of the average is the average of the Laplacians, so the chain rule gives `||Delta chi_i||_infty<=C_tau`. These are bounds on the literal local gauge-invariant functions, not at a chosen exterior field.

Assume the hypotheses of the [original local band screening theorem](2026-12-17-wilson-collective-exceptional-screen.md) for S, cutoff tau/2 and relative energy L. Write
```
epsilon = || 1_{d_S>=tau/2} P_L || <= sqrt(K_S) exp(−c_tau kappa n/K_S).
```
Use D-average >=d_S, not independence. K_S<=13. The proof below also works with **any** established mask support bound epsilon, including a different coherent-field mask with its own smooth derivative bounds. It does not improve epsilon's rate or infer that every adverse curvature shape lies in this event.

## 2. A cut energy identity that keeps the actual low band

For u in Ran P_L and real chi_0, symmetry and integration by parts give the single-cut version of the standard [IMS formula](https://www.waves.kit.edu/downloads/CRC1173_Preprint_2022-39.pdf#page=51):
```
<chi_0 u,A chi_0 u>
 = Re <chi_0² u,A u> + a ||(grad chi_0)u||²
 <= (L + a C_tau / n) epsilon² ||u||² .
```
The gain of **two** factors epsilon is essential: chi_0 u and chi_0 A u both have suppressed mass because A preserves the original whole spectral band. No individual eigenvector or thermal multiplicity bound is used. Smooth compactness ensures form domains are preserved; one can directly apply the identity to the finite-volume band, which has finite eigenspace rank.

The exact ground transform identifies the left side with `a ||psi grad(chi_0 u / psi)||²`. As chi_0 is identically one on the inner support, the integral of the **true physical form gradient** there satisfies
```
a || 1_supp(chi) psi grad(u/psi) ||²
 <= (L + a C_tau / n) epsilon² ||u||².
```
The same estimate holds on the support of the first and second cutoff derivatives. This pays the gradient relevant to all low physical states in these neighborhoods without assuming the product-space or quotient log-density curvature positive. Comparing bare derivatives requires the next step: they are not the transformed gradient.

## 3. Uniform local bare derivative and commutator bounds

Color the plaquette-conflict graph in T with K_T<=13 classes. The selected-link exterior-floor form, stated for the same interaction in the [local Casimir estimate](2026-12-17-wilson-low-band-cut-label-tail.md), gives
```
H >= E_bar + (a/K_T) sum_{j in T} (−Delta_j),
E0−E_bar <= C |T| kappa^(1/3)/K_T.
```
Here E_bar is the average of the omitted-link quantum exterior floors; the actual outside law is not frozen. Apply it to chi_0 u and the preceding single-cut identity to obtain
```
a || 1_supp(chi) grad_T u ||²
 <= C_tau (L + n kappa^(1/3) + a/n) epsilon² ||u||².
```
The same statement holds on the differentiated cutoff supports. A global E0 term here would cost order V, and would fail the purpose of a fixed local cutoff in an increasing volume.

The literal Wilson action commutes with chi; only its kinetic part differentiates the cutoff. Therefore
```
|| [H,chi] P_L ||
 <= C_tau epsilon [ a + sqrt( a (L/n + kappa^(1/3) + a/n²) ) ],
|| A chi P_L || <= L epsilon + ||[H,chi]P_L|| .
```
Expand [H,chi]u=−a(Delta chi)u−2a grad chi·grad_T u and use the two cutoff scales. In particular for L/n=O(1) the commutator costs at most C_tau epsilon kappa^(-1/3), with **no ambient volume multiplier**. This is an upper bound in fixed lattice units under the original screen hypotheses, not a claim of uniform continuum calibration.

For a literal local part of the magnetic representative of the homogeneous rest mark `M_B=2kappa sum_{p in B} w_p/sqrt(n)` with O(n) faces and stencil O(n), the same argument for chi M_B yields
```
||chi M_B P_L|| <= C kappa sqrt(n) epsilon,
||[H,chi M_B] P_L||
 <= C_tau epsilon [ a kappa sqrt(n) + kappa sqrt(a (L+n kappa^(1/3)+a/n)) ] .
```
Use bounded face derivatives and stencil overlap to give `||grad(chi M_B)||<=C_tau kappa` and `||Delta(chi M_B)||<=C_tau kappa sqrt(n)`, enlarge T just to include that stencil, and use the same exterior-floor argument. This bounds the genuine removed **local** normalized mark in a first Hamiltonian graph norm, including its outgoing derivative energy. It does not substitute M_B for the complete homogeneous mark or silently cancel the global normalization.

## 4. Limits and use

The regular-quotient curvature counterexample remains: this argument does not establish an everywhere curvature lower bound, an independent signed Hessian estimate, a covariance of retained means, or a spatial damping bound for ordinary fields. In particular coherent configurations can have zero staple excess; those are not removed. Even an exponentially small graph-norm perturbation can retain an order-one weighted inverse fifth if a line is soft enough. For a mass a at energy w the graph norm squared is (1+w²)a, but the inverse fifth is a/w^5; for example a=w^4 gives arbitrarily small graph error with divergent inverse fifth. The earlier Maxwell, log-soft, hidden state and relative-perimeter controls remain applicable. No phase selection, source division, or true physical gap is inferred.

The payoff is that future **connected form estimates** can now test the remaining state using a smooth local rare-field subtraction with explicit derivative and graph-norm costs; they need not assume that a small amplitude cutoff has small derivatives. Keep the cutoff terms together in the whole-source response. Do not spend another cycle optimizing this rare tail in place of the ordinary low neutral sector.

[Independent fixture](verify-wilson-local-exceptional-form-norm-2026-12-17.mjs): 2,176 checks using a direct compact-circle kinetic/ground-state calculation and separate logarithmic-score controls. The proof of the volume and stencil scales uses the exact Wilson exterior-floor and original band bounds, not a simulated circle spectrum.
