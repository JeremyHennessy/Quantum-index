# A common angular heat component and its true Wilson weighted-norm obstruction

December 3, 2026. This extends the [definite-spin angular estimate](2026-12-03-actual-angular-spin-network-transmission-price.md) to arbitrary bounded mixtures, using a positive angular heat factor inside the true Wilson conditional channel. The same channel also gives a gauge-invariant counterexample to transferring an angular Haar spectral attenuation rate to the endpoint-conditioned physical norm uniformly. Both results are about the auxiliary cut, not independence of the retained exterior.

## The common heat component across dense marks

Conditional on the actual unaveraged endpoints, crossing gauge included, each Gaussian midpoint z_e has the law mu_e+xi_e, |mu_e|<=2 sqrt(beta), with independent four-dimensional standard Gaussians. Realize this as the terminal point of independent Brownian paths X_s starting at mu_e. For mu_e nonzero, the classical [spherical skew product](https://www.stat.berkeley.edu/users/aldous/205B/pitman_yor_guide_bm.pdf#page=56), Pitman–Yor §9.1, Eq. (108), represents the angle as Brownian motion on S³, independent of the radial path R, run for clock A_e=int_0^1 R_s^(-2) ds and started at c_e=mu_e/|mu_e|. The angular generator is half the spherical Laplacian. One may also derive the representation by independently taking the four-dimensional Bessel radial diffusion and spherical Brownian motion, time changing the latter and checking their combined generator is half the Euclidean Laplacian away from zero. For mu_e=0, rotational invariance makes the terminal direction Haar even after conditioning on a radial event; use Haar averaging instead of a finite starting clock.

Fix C>0. On the event sup_(0<=s<=1) R_(e,s)<=(2+C)sqrt(beta) for each of m marked edges, every nonzero-start clock is at least tau=1/[(2+C)² beta]. The complement for any one edge requires sup_s ||X_s-mu_e||>C sqrt(beta). Bounding Euclidean norm by twice the maximum coordinate, the one-dimensional reflection inequality and a union bound give
```
p_bad <= min(1, 16m exp(-C² beta/8)).
```
These are auxiliary Brownian path events only. The marginal Gaussian midpoint, and hence the transfer, is exactly the one of the original Wilson law.

For any bounded f of the marked angles, conditional on all radial paths on the good event, the expectation applies the product of sphere-heat operators at the individual clocks, and Haar at zero starts. All factors commute as operators on their separate angles; peel off one deterministic H_tau in every marked coordinate (it also commutes with and is absorbed by Haar). The remaining heat operators are positive contractions in sup norm. This yields uniformly in endpoints and crossing gauge
```
|E[f(W) | U,V,g]| <= ||H_tau^⊗m f||_infty + p_bad ||f||_infty .
```
In particular there is no sum of angular types or intertwiner dimension factor. The same statement holds with bounded unmarked angle parameters using their joint supremum, by conditioning on them independently given endpoints. It is an inequality after conditioning on radial paths in the proof, not a physically independent heat-noise assertion for a Wilson slice unconditionally.

Decorate one actual blank step by f. The preceding inequality times the original positive kernel bounds its absolute value after the actual magnetic and Gauss integration. On the original even period, the alternating Schatten cycle therefore charges the stated coefficient against the original step's normalized norm. Exactly allocated untouched windows retain their original signed norms. For a fixed spatial volume and physical period, allowing m=O(a^(-3)) and O(a^(-1)) eligible steps, one may choose C independent of mesh sufficiently large to make the total bad contribution smaller than any fixed power of a at beta/log(1/a)>c>0. This does not make the good contribution small: it places the required estimate on the full smoothed f, and increasing C decreases tau. No division by an unverified source norm is made.

## Actual gauge-invariant obstruction to a normalized Haar-rate transfer

Fix the actual unaveraged endpoints of one elementary plaquette's four angular cut links to u_e=v_e=I in temporal gauge. Then W_e is the direction of 2b I+xi_e; orientations may invert W_e. Let f be the real normalized fundamental trace of their plaquette product. It is gauge invariant, nonconstant, and Haar-mean zero on the four-edge product; it lies entirely in one nontrivial fundamental Peter–Weyl type on each edge. The normalized direction inequality gives ||W_e-I||<=||xi_e||/b (quaternion Euclidean), and unit-quaternion product telescoping also holds for inverses. Since 1-Re U=||U-I||²/2,
```
E(1-f) <= C_0/beta,      E(1-f)² <= C_0/beta² .
```
Thus E f tends to one and Var(f)<=C_0/beta². At all sufficiently large beta this implies
```
|E f| / (E|f|²)^(1/2) >= 1-C_1/beta².
```
This contradicts an endpoint-uniform *relative* bound by 1-c/beta for every Haar-mean-zero f, for any fixed c>0. By continuity it is not merely a claim about the point of exact alignment, although no mesh-uniform probability of a shrinking neighborhood under the ambient tilted Wilson law is claimed. The underlying mechanism is gauge-invariant concentration near a maximum; fibre thermal variance is smaller than the absolute Fourier loss. No conflict with heat's contraction as an operator on Haar L² or with the preceding supnorm comparison. A loss for |E f| against ||f||_infty cannot be automatically reused against the actual conditional ||f||_2.

## Decision

Track A now has a positive angular mixed-test domination with the original period and a precise failure of a natural shortcut to the required weighted norm. The missing input is a **Wilson-specific**, source-weighted bound in the actual law of coherent angular centres, or a magnetic-dynamical alternative. Neither the centred stress-trace regression nor its physical inverse moment has been estimated; angular heat regularization, as in massless comparators, does not by itself give spatial mixing. The internal independent review checked the conditional law, zero-start convention, dense exception budget and signed norm allocation. [12,000 quaternion checks and 532 dense-budget checks](verify-angular-heat-obstruction.mjs); the argument is analytic.
