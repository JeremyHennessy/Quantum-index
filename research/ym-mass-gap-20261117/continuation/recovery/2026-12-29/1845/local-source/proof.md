# Spatially supported original Wilson coupling secants: volume-uniform local zero-point curvature

December 29, 2026 Track A. Actual continuous-time compact Wilson Hamiltonian on a nondegenerate periodic L^3 graph, cold vacuum. This is an interacting ordered weak-coupling local source result with **volume-uniform leading curvature constant**, not a uniform compact nonlinear refinement estimate. It extends 18:30's *global* comparison to arbitrary spatial supports. No new mass-gap or novelty claim.

## Original spatial inhomogeneous coupling

Use H_{κ,t}= -(2κ)^-1 Δ_round + κ W_t,
 W_t = Σ_p (1+t q_p) h_p, h_p=1-Re tr U_p/2, q_p real deterministic.
Let Q=diag(q_p) repeated over the three adjoint components in the face Hilbert space. Normalize ||q||∞≤1 (otherwise rescale t). Work on |t|≤1/2 with positive weights, and extend to |t|≤3/4 only for an equicontinuity argument. H is the genuine original compact positive operator with the chosen Wilson coupling tilt, not a surrogate random transition. Source V_q=κΣ q_p h_p. The actual unique positive physical ground of untitled H_{κ,0} is φ, E_κ(0); all tilted bottoms E_κ(t) are also physical by positivity and gauge invariance.

At fixed finite graph, for each t the zero set is unchanged from W_0. At each flat connection A, the original Hessian is
 B_{A,t} = d_A^* (I+tQ) d_A
on link tangent fields, where d_A is the covariant face curl. This includes actual full Gauss geometry: positive eigenmodes are horizontal because gauge tangents are in the common kernel, and exact maximal-tree quotient carries these nonzero frequencies as in 18:30. Define e_A(t)=1/2 Tr sqrt(B_{A,t}) over positive eigenvalues (zero contributes zero). Actual weak-coupling limit at this fixed graph is
 E_κ(t) -> e(t):=min_{A flat} e_A(t).                                  (1)
Proof is the same actual compact local oscillator argument but now for W_t: coefficients positive so flat set and Hessian null directions unchanged; lower cover flat points by kinetic-linearized local patches, split positive normal Hess from kernel, solve normal minimizer by implicit function theorem, bound W_t by positive shifted quadratic in x on each y slice, harmonic lower, then fixed-scale IMS and outside-flat W_t>0. No smooth flat-manifold assumption. For upper at a minimizing flat point, normal Gaussian at width κ^-1/2 and null bump at width κ^-α (1/3<α<1/2), so remainder vanishes and null kinetic vanishes. For physical upper one can work in the full original kinematic space, since the kinematic ground is unique positive gauge invariant for every t. This avoids any quotient residual singularity in the trial. Minimize over compact flat zero set; continuity of e_A(t) including rank-changing A follows directly from finite-matrix square root continuity.

Uniform convergence in t at fixed L,q on [-1/2,1/2]: E_κ(t) is concave in t and lies between 0 and C N on [-3/4,3/4] by the actual product thermal-angle trial and bounded weights (same as 18:15). Hence E_κ(t) is Lipschitz there on the interior with constant C N independent of κ. e_A(t) uniformly continuous over compact flat set, and e(t) continuous. Finite t nets prove
  ε_κ(L,q)= sup_{|t|≤1/2}|E_κ(t)-e(t)| -> 0.                         (2)
This alone provides NO uniform rate in L or support; preserve this exact unpaid debit.

## Uniform profile-weighted curvature at every flat holonomy, including rank changes

Fix A for the moment, restrict link space to the orthogonal complement of ker d_A, which is independent of t throughout |t|≤1/2. B_t is strictly positive on that subspace at any fixed L,A. Write C=d_A^*Q d_A. B_t norm <=C_0 independent of L,κ,A by bounded incidence and unitary covariant transports. In B_t's eigenbasis with λ_i>0, differentiation of the matrix trace gives
 e_A'(t)=1/4 Tr B_t^-1/2 C,
 -e_A''(t)=1/4 Σ_{i,j} |C_ij|²/[sqrt λ_i sqrt λ_j (sqrt λ_i+sqrt λ_j)]. (3)
For completeness: the derivative of Tr sqrt B is Tr f'(B) C even for degenerate eigenvalues, by finite positive matrix calculus (diagonalize or use contour functional calculus). The derivative of B^-1/2 has divided difference (a^-1/2-b^-1/2)/(a-b)=-1/[sqrt a sqrt b(sqrt a+sqrt b)] with continuous diagonal limit. This proves (3), including multiplicities. Alternatively integrate the elementary resolvent formula x^-1/2=(1/π)∫_0^∞ s^-1/2/(x+s) ds and differentiate at each positive fixed matrix; the resulting integral gives the same divided difference. No lower bound on smallest positive λ is used.

Set U_t=(I+tQ)^1/2 d_A B_t^-1/2, an exact isometry on the restricted link range. Then
 K_t=B_t^-1/2 C B_t^-1/2
     =U_t^* (I+tQ)^-1/2 Q (I+tQ)^-1/2 U_t.
Schatten norm compression implies ||K_t||_HS²<=4||Q||_HS²=12Σ_p q_p². Substitute C_ij=sqrt(λ_i λ_j) (K_t)_ij into (3), so
 0 <= -e_A''(t)
     = 1/4 Σ_{ij} [sqrt(λ_i λ_j)/(sqrt λ_i+sqrt λ_j)] |(K_t)_ij|²
     <= C Σ_p q_p².                                                   (4)
The factor is <=√C_0/2. The bound is uniform for every flat A including approaching rank-changing central torons; at each fixed A work on its own common kernel complement. Consequently
 e_A(0)+t e_A'(0)-C t² Σ q² <= e_A(t) <= e_A(0)+t e_A'(0).              (5)
This is genuine local support L² cost in the zero-point curvature, not an extensive ||q||∞² N bound.

## Orientation-balanced local profiles: full positive magnetic support, no mean subtraction

Let Q_ij=Σ_{p orientation ij} q_p. Define qbar=(Σ_p q_p)/(3N). Assume Q_12=Q_13=Q_23, not necessarily zero. This includes an arbitrary collection of spatial sites with identical local weight on the three positively oriented plaquettes based at each chosen site, e.g. q_p=1 on a local cube's based faces and zero outside. Positive local V_q is the full support magnetic source, not a differenced marker.

At each flat A choose constant commuting Cartan representative. The coefficient of each q_p in e_A'(0) is translation-invariant separately for each orientation, by covariance/translation of d_A and trace. Thus if orientation sums are balanced,
 e_A'(0)=qbar times the derivative for all q_p=1
         =qbar e_A(0)/2                                               (6)
by e_A(t)=sqrt(1+t)e_A(0) for uniform q=1. Equation (6) holds for EVERY flat A, not only at the center. In particular the linear coefficient is proportional to e_A itself, so the possibly changing flat minimizing holonomy does not cost first order. Let e_*=min_A e_A(0)=3 S_L(0) as in 18:30. Since 1+t qbar/2>0, minimize (5) with (6), and upper test a center:
  (1+t qbar/2)e_* - C t² Σ q² <= e(t) <= (1+t qbar/2)e_*.              (7)
This bound is uniform in volume for the curvature coefficient and holds at both signs t. qbar e_*/2 is a truly local O(Σ|q|) linear term, not a volume error.

For arbitrary orientation imbalance there is an explicit small additional linear debit. At a constant flat representative, in each adjoint charge Fourier block let d_i=e^{i(2πk_i+sθ_i)/L}-1. The derivative density of orientation ij is
 c_ij(A)=(1/(4N)) Σ_{k,s} (|d_i|²+|d_j|²)/sqrt(Σ_l |d_l|²),
interpreting zero denominator term as zero. This follows from e_A'(0)=1/4 Tr Q d_A (d_A^*d_A)^-1/2 d_A^*: eigenvalues of curl-curl on transverse plane are |d|², and the squared norm of face row ij is |d_i|²+|d_j|². The function (|d_i|²+|d_j|²)/|d| is globally Lipschitz (norm gradient bounded <=3 away from 0; continuity at 0). Pick θ_i mod2π in [-π,π], then comparing d to center shifts by O/L at each k. Hence |c_ij(A)-c_ij(center)|<=C/L uniformly. At the center cubic symmetry gives all c_ij=e_*/(6N), and Σ c_ij(A)=e_A(0)/(2N) by uniform scaling. Therefore write
 e_A'(0)=qbar e_A(0)/2 + R_A,
 |R_A|<= (C/L) Σ_{ij}|Q_ij-N qbar|=:b_q,
 R_center=0.
Replace lower bound (7) by (1+t qbar/2)e_*−C t²Σq²−|t| b_q; same upper. Orientation-balanced case b_q=0 exact, not an approximation.

## Actual original local low-band source compression

Let P be the full original *physical* vacuum-relative band H_{κ,0}∈[E_κ(0),E_κ(0)+δ], including φ. For arbitrary unit ψ in P, actual variational comparison with ±tV_q gives
  [E_κ(t)-E_κ(0)-δ]/t <= <ψ,V_qψ>
     <= [E_κ(0)+δ-E_κ(-t)]/t,   0<t≤1/2.
Insert (2),(7) and arbitrary imbalance correction:
 ||P(V_q-qbar e_*/2)P||
     <= C [t Σ q² + (δ+ε_κ(L,q))/t] + b_q.                           (8)
This is an operator-norm compression on the whole physical band, not merely diagonal expectations or a bounded-rank subspace. Set S2=Σq²>0 (zero profile trivial). For δ+ε≤c S2 choose t proportional sqrt((δ+ε)/S2) (zero limit by t→0), yielding
 ||P(V_q-qbar e_*/2)P|| <= C sqrt(S2(δ+ε_κ(L,q)))+b_q.                (9)
Then actual centered root source F_q=(V_q-EV_q)/sqrt(S2) has positive vacuum spectral weight on (0,δ]:
 ν_{F_q}((0,δ]) <= C(δ+ε_κ(L,q)) + C b_q²/S2.                        (10)
Only one-side vacuum column is required; P-Π0 applied to the centered V_q φ is exactly same as P-Π0 applied to (V_q-qbar e*/2)φ, no vacuum shift error. In balanced case b_q=0. This is a spatially supported actual original magnetic source result, with coefficient independent of support size and total volume after root normalization, but ε_κ(L,q) is the **absolute** actual compact tilted energy difference error. It is not proved local relative to S2 and not uniform in physical refinement. In particular do not infer geometric decay, susceptibility summability, or any bound at a prescribed logarithmic κ trajectory. The actual quantum susceptibility E_κ''(0) is not shown to converge to the harmonic second derivative: finite secants and ordinary uniform value convergence do not justify interchanging derivatives.

When q=1 globally, F_q is the exact complete magnetic root and the original homogeneous signed vacuum stress follows from (S-ES)φ=2b(V-EV)φ, with full engineering squared multiplier (e.g. mesh^-5). When q is local, magnetic tilt is the original magnetic component, NOT automatically the complete signed local source: localized total H_f is not conserved. Its actual current/gradient debit is a separate route, see companion root note; no local substitution of T by E0-V assigned here.

## Why this advances but does not solve the physical problem

The new uniform weighted curvature (4) is insensitive to weak/zero harmonic modes and survives a spatially arbitrary support; balanced profiles also avoid a competing flat holonomy first-order source error. It replaces a global extensive curvature coefficient by the actual local source L² cost. Nevertheless the compact nonlinear remainder ε_κ(L,q) is still absolute and the normalized bound (10) native O(δ+ε) insufficient for inverse fifth or physical normalization. The result is ordered cold weak coupling at fixed graph, with an explicitly volume-uniform *leading* coefficient; no extrapolation of (2) to L~mesh^-1, κ~log(1/mesh). Maxwell and hidden-state controls remain valid: even this positive curvature structure is compatible with gapless neutral modes, and a shared small source coupling does not exclude those modes. The decisive missing comparison is a local **same-law connected energy pressure error** for the actual nonlinear tilted-vs-untilted compact grounds at physical scales, or independent genuine magnetic neutral propagation control. Do not optimize the fixed-box error exponent.

No remote writes, publication, spending, Phase 15 or main activation.
