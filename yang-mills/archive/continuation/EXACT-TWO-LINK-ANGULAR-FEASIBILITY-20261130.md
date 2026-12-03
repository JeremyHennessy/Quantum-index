# An exact two-link angular and action feasibility test

November 30, 2026. Same one-shared-plaquette geometry as [the two-link action solve](EXACT-TWO-LINK-ACTION-UPDATE-20261130.md). This result adds a certificate for all affected plaquette angles, not just their sum. The finite-dimensional separation step is standard convex analysis; the note makes no general priority or continuum claim.

After rotating the coordinates of one moved quaternion to absorb the exterior factors in the shared term, let the five private staple targets for the first and second links be α_i and β_i, with a=Σα_i and d=Σβ_i. Let 0<r<π/2 and c=cos r. Given the original pair of links, set S_0 to its summed local normalized trace over these eleven plaquettes. An admissible pair should satisfy
```
<α_i,x>≥c,  <β_i,y>≥c,  <x,y>≥c,
<a,x>+<d,y>+<x,y>≥S_0.
```
Both x and y may first be allowed in closed unit balls without changing feasibility. Any feasible pair is nonzero since c>0. Scaling either vector outward to norm one improves each term involving that vector: private terms and shared pairing are already positive. The normalized pair therefore meets the same angular and no-action-increase constraints. The converse is immediate.

For fixed x in the compact convex set X={||x||≤1, <α_i,x>≥c for all i}, define seven linear constraints on y:
```
(v_i,h_i) = (β_i,c) for i=1,...,5;
(v_6,h_6) = (x,c);
(v_7,h_7) = (d+x,S_0−<a,x>).
```
Define the feasibility margin
```
g(x) = min_(λ∈Δ_7) [ ||Σ λ_i v_i|| − Σ λ_i h_i ].
```
Here Δ_7 is the compact probability simplex. Maximizing min_i(<v_i,y>−h_i) over ||y||≤1 gives exactly g(x): a minimum over the simplex represents the minimum of seven affine functionals, the compact convex bilinear minimax theorem exchanges min with max, and support of the unit ball is the Euclidean norm. Both optima are attained. Consequently repair is possible exactly when X is nonempty and max_X g≥0. In particular a strict negative g anywhere carries an explicit separating vector λ; it does not constitute rejection of the entire pair until the outer maximum is excluded. The usual minimax theorem is [Sion (1958)](https://doi.org/10.2140/pjm.1958.8.171).

The outer stage need not be convex. It does have a uniform certified search modulus: each simplex objective is Lipschitz in x with constant ≤1+||a||≤6, by the triangle inequality and λ_6+λ_7≤1. Taking the minimum leaves the same Lipschitz constant. For a certified ε-net of X, strict rejection follows if all certified net-point upper bounds on g are below −6ε; any x with certified nonnegative g supplies a feasible pair. Equality may remain unresolved numerically. This is an exact characterization plus a termination guarantee for separated margins, not a claim that arbitrary hard instances can be reliably classified by a handful of samples.

Two actual parallel-link stencils with transverse edges set to I verify the distinction:
1. All ten private targets I, with input x=y=−I. A one-link repair with its neighbor frozen at −I would require both <I,x>≥c and <−I,x>≥c, impossible. The joint pair I,I gives unit trace on all eleven and improves their total trace from −9 to 11.
2. Five first private targets I and five second private targets −I. Both private cap systems are feasible. Nevertheless for unit replacements the triangle inequality through I,x,y,−I requires π≤3r. Thus no joint angle repair exists for r<π/3, independent of the action rule. At r=π/3 equality is achieved for the angular constraints by equally spaced points I,x,y,−I on one great circle. The distinct opposing parallel links realize the specified private targets, as in the previous stencil.

This gives a precise next boundary: one- and two-link feasibility are now separate, checkable questions, but a probability estimate for the truly incompatible clusters and control at physical blocking scales remain open. No mass-gap proof follows.
