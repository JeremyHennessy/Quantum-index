# Full auxiliary angular graph: a positive expansion isolates the winding imbalance

Scope: exact finite-regulator reduction for the actual Gaussian-augmented, isotropic SU(2) Wilson vacuum. No bound on the infinite-volume continuum spectrum is claimed. This addresses the seam restoration left open in [the preceding tiled-strip note](2026-12-01-tiled-angular-seam-bank-center-blindness.md).

## Full observation, not a strip

Fix the simultaneous gauge orbit of the paired spatial histories, the full radii, and let `n` range over all observed spatial directions. Write `Z_e=(X_e+Y_e)/|X_e+Y_e|` in a fixed representative and `lambda_e=sqrt(beta) R_e |X_e+Y_e|`. At zero strength the choice of Z is immaterial. Relative to independent Haar directions the conditional density is
```
F(n) = integral prod_e exp(lambda_e <n_e,h_u Z_e h_v^(-1)>)/c(lambda_e) dh.
```
Factor each Haar frame as `h_v=s_v b_v` with an independent uniform sign and a measurable representative b of the SO(3) quotient. For fixed b, the spin integral is exactly the partition function of a real signed Ising model with no external fields, on the **full** spatial graph:
`J_e=lambda_e <n_e,b_u Z_e b_v^(-1)>`. A center twist of n across one periodic seam multiplies these J by a fixed sign cocycle tau; its product detects odd winding in that direction. The tangential frame section can change bond signs by vertex products only, so the statements below do not depend on its choice.

Put `w_e=exp(2|J_e|)-1` and use the positive edge expansion
```
exp(J_e s_u s_v) = exp(-|J_e|) [1+w_e 1{s_u s_v=sign(J_e)}].
```
For an occupied set A, the sum over signs of the constraint is zero if any cycle of A has negative sign product, and otherwise equals `2^k(A)`, including isolated vertices. This is the signed form of the standard [Edwards–Sokal joint expansion](https://doi.org/10.1103/PhysRevD.38.2009). Use any sign for a zero J (the corresponding occupied term vanishes). All constant factors are shared by the twisted and untwisted expansion.

Let W(A) mean A contains a cycle with negative tau product. If W(A) is false, tau is a vertex sign coboundary on A, and the two expansions have identical coefficients on A. Define `F_W` by retaining only terms satisfying W and integrating over b, with the same normalization. Then, pointwise,
```
F(n)-F(tau*n) = F_W(n)-F_W(tau*n).
```
These F_W are nonnegative but both can be positive, from different occupied subsets or different frame quotients. It is the **imbalance**, not winding existence alone, that governs the measured twist.

## Actual-law consequence

The joint law M of paired orbit, radii and angles is `F(n)` times paired-orbit/radius marginal times product Haar. The positive expansion extends M by the auxiliary (b,A), with no change of its marginal and no change to the Wilson action. As the angular twist is an involution of the Haar reference, taking one half the integrated absolute difference gives
```
TV(M,tau_* M) = (1/2) integral |F_W(n)-F_W(tau*n)| d(reference)
              <= P_M(W).
```
This is an annealed bound under the genuine posterior joint law, not independently sampled bonds with guessed rates. If the right side tends to zero, then any bounded gauge-invariant center-odd real f(X) obeys `||E[f(X)|R,n]||_2^2 <= ||f||_infty^2 TV(M,tau_* M)`: simultaneous twist of both histories and the angles leaves M invariant; it changes f's sign. The odd signed marginal therefore has L1 norm at most `||f||_infty TV` (take half the difference), and its posterior mean is bounded by `||f||_infty`. No assertion about center-even stress follows.

## Why a direct winding-probability estimate may be too strong

Conditional on frames and a spin sample, occupied edges are independently retained only among satisfied edges with probabilities `1-exp(-2|J_e|)`. This domination alone is not useful for strong bonds. Already on a deterministic ferromagnetic ring of length L with common w, the exact probability of the occupied winding cycle is
```
2 w^L / [(w+2)^L+w^L].
```
It tends to one when L/w tends to zero (e.g. with B log(1/a) coupling, L~1/a, and fixed J=K beta with 2KB>1). This is a diagnostic for the comparison, not an estimate of actual Wilson quotient frames. Nor does high winding probability logically imply nonzero twist: the two positively weighted winding masses can cancel. The winding imbalance identity permits cancellation before any absolute bound replacing it by winding probability.

## Exact finite checks and next test

128 BigInt cases: the two graphs were a five-vertex theta with paths (0,2,1), (0,3,1), (0,4,1), and a six-vertex triangular prism (ordered edges 01,12,20,34,45,53,03,14,25). Flip mask 1 for the theta (first listed edge) and 36 for the prism. For seeds s=0..63 the baseline negative bond mask was s, and the satisfied-bond multiplier on edge index i (zero-based) was `1+(11*i+3*s+i*s)%8`. Enumerate spins directly with unsatisfied multiplier 1; independently enumerate edge subsets, count components and check constraint consistency by sign propagation. Both partition functions and the winding-difference identity matched in all 128 cases. Both winding masses were nonzero in 70 cases, including 12 of exact winding cancellation. These fixtures verify the discrete algebra, not a continuum limit.

The remaining full-network task is an actual-law bound on the signed winding imbalance after frame averaging (or an applicable cut decomposition). A mere count of wrapping subsets or a per-link comparison cannot close it. Since even success here controls only center-odd probes, run a separate test on a neutral separated observable before treating this route as progress toward the stress-visible rate.
