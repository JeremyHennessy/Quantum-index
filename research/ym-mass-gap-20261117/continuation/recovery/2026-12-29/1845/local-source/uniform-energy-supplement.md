# Additive actual nonlinear uniform ground-energy-density envelope

Independent complement to the local balanced profile estimate. Unlike the fixed-graph weak limit in the main proof, this is valid along arbitrary joint L,κ→∞. It pays an absolute energy density error, not the source-relative difference of tilted and untilted energies.

Let positive plaquette weights w_p∈[1/2,3/2] be arbitrary spatial profiles, not necessarily periodic beyond the finite torus. H_κ(w)=-(2κ)^-1 Δ_round + κΣw_p h_p on original compact SU(2) link product (metric as above). Its kinematic bottom is physical by unique positive ground. On the actual central flat identity configuration let B_w=d^* diag(w_p) d, with three colors, B=B_1. Define e_c(w)=1/2 Tr√B_w (zeros contribute zero).

## A. Actual uniform nonlinear upper via stereographic Gaussian trial (no union cutoff)

Use one-link stereographic diffeomorphism x∈R³ to SU(2) except antipode,
   U(x)=[1-|x|²/4+i x·σ]/[1+|x|²/4].
The round metric is g(x)=(1+|x|²/4)^-2 I and normalized Haar density j(x)=c(1+|x|²/4)^-3. Product all links with coordinates x. On common positive transverse range ker(d)^⊥ define Ω=√B_w; on ker(d) set Ω=κ^-1/3 I. This is positive definite for every finite graph. Take centered Gaussian density p(x) proportional exp(-κ x·Ω x), covariance (2κ Ω)^-1, and physical-space trial amplitude ψ(U(x))=sqrt(p(x)/prod_e j(x_e)). Its Haar norm is exactly 1. At each finite graph and κ, ψ extends smoothly by zero at any link antipode: x→∞ inverse distance, Gaussian decay with a strictly positive full quadratic lower dominates all polynomial factors from j and chart derivatives. No simultaneous good-field assumption or probability of union of tails is needed. Trial is kinematic; positivity of unique actual ground makes the variational upper applicable to physical bottom.

Uniform local Gaussian moment bounds:
 B/2<=B_w<=3B/2 on common positive range. Inverse square root is operator-monotone decreasing there by the positive integral of (B+s)^-1, hence (B_w)^-1/2<=√2 B^-1/2 on range. For B_1, Fourier modes have λ_k=4Σ sin²(π k_i/L), multiplicity transverse two per color, null otherwise. At each link a diagonal element of B^-1/2 on positive range is <= C/N Σ_{k≠0}1/√λ_k <= C uniformly: choose integer representatives |k_i|≤L/2, √λ_k>=c|k|/L and shells contain O(r²) points, so sum/N<=C L L²/L³. Null diagonal projection <=1. Thus
   E_p |x_e|² <= C κ^-2/3.
Since Ω norm uniformly bounded (bounded curl incidence), y=Ωx has covariance Ω/(2κ), E_p |y_e|²<=C/κ. Gaussian higher local moments and joint moment products satisfy uniform corresponding powers by Wick or Cauchy-Schwarz; no spatial independence assumed.

Exact kinetic form of ψ in stereographic chart:
 T_trial = (1/(2κ)) E_p Σ_e (1+|x_e|²/4)^2
   | -κ y_e + 3 x_e/[4(1+|x_e|²/4)] |².
Here derivative of log j is −3x/[2(1+|x|²/4)]. The leading term without metric distortion or j correction is κ/2 E||y||²=1/4 Tr Ω. Per link metric correction is bounded
 Cκ E[(|x|²+|x|^4)|y|²] <= Cκ^-2/3,
 mixed j term <=C E[(1+|x|²)|x||y|] <= Cκ^-5/6,
 and j-square correction <= Cκ^-1 E|x|² <= Cκ^-5/3.
All estimates follow directly from the local moment bounds, for κ>=1. Hence T_trial <=1/4 Tr Ω+C N κ^-2/3.
The null contribution to Tr Ω is <=C N κ^-1/3.

Actual Wilson plaquette deficit expansion in x near 0 is
 h_p(U(x))= (1/2)|(d x)_p|² + cubic homogeneous C_p(x) + R_p(x),
 |R_p(x)|<=C (Σ_{e around p}|x_e|)^4 GLOBALLY.
Reason: Taylor on fixed unit chart ball by bounded smooth derivatives, h_p bounded 0..2 everywhere; outside that ball the same quartic dominates the bounded value and degree-two/degree-three polynomial terms. Leading Hess follows from first-order group product and trace cosine; cubic polynomial may be nonzero but Gaussian p is exactly even under x→-x, so E C_p=0. The remainder cost κΣ_p w_p E|R_p|<=C N κ^-1/3. The quadratic term is κ/2 E x^T B_w x=1/4 Tr√B_w exactly, because null directions absent and Ω commutes with B_w. Thus
    E_κ(w) <= e_c(w)+C N κ^-1/3                                     (A)
uniformly in all L>=3 and arbitrary w∈[1/2,3/2]. This is an actual nonlinear compact variational upper, not a harmonic approximation imposed on the law.

## B. Uniform lower energy density by fixed open cubes and exact rank debit

Partition sites into disjoint R^3 open cubes (R>=3 fixed, floor(L/R)^3 full cubes), discard leftover thickness <R, and keep only links and plaquette rows entirely inside individual cubes. All removed kinetic terms and magnetic plaquette deficits are nonnegative, so as actual operators H_κ(w) >= sum of independent open-cube Hamiltonians; crossing/leftover link coordinates simply carry zero in this lower operator. Therefore E_κ(w) >= sum of actual cube bottoms, without assuming vacuum factorizes.

For a fixed R open cube the flat connection is unique up to gauge (contractible cubical cell complex, exact face relations). Every flat Hessian is isometric to the central one. The actual local oscillator/IMS argument of the main proof then gives open compact bottom E^{open}_{κ,R}(w)→e^{open}_{c,R}(w)=1/2 Tr√B^{open}_w. Uniform in all weights of this fixed cube: every finite-dimensional w profile in compact [1/2,3/2]^{#faces}; E^{open} is concave, uniformly bounded between 0 and C R³ on the larger weight box [1/4,2] by actual product trial, hence equi-Lipschitz on the interior by one-coordinate secants. Limit harmonic trace sqrt continuous in matrix entries. A finite net gives
    ε_R(κ)= R^-3 sup_{w in fixed cube}|E^{open}_{κ,R}(w)-e^{open}_{c,R}(w)| ->0
as κ→∞ at fixed R. No claim uniform in R.

Compare B_w on full original link tangent space to B_keep from retained plaquette rows, extended by zero on unused links. B_keep is exactly direct sum of the open-cube matrices plus zero. B_w-B_keep positive semidefinite, rank <=3 times number of removed plaquettes, at most C(N/R+R L²) (internal tiling boundaries, and leftover sites/plaquettes). Both matrices uniformly bounded in op norm. By the elementary interlacing/rank inequality for ordered eigenvalues of a PSD rank-r perturbation, increasing f(x)=√x yields
 0 <= Tr√B_w−Tr√B_keep <= r√||B_w|| <= C(N/R+R L²).
For instance write sorted descending eigenvalues, B_keep_i>=B_w_{i+r}, telescope monotone sum; missing top r contribute at most r√||B_w||. Hence
    E_κ(w) >= e_c(w)−C(N/R+R L²)−N ε_R(κ),                           (B)
uniformly for all w when 3<=R<=L.

Combining A,B and first choosing any large fixed R then L,κ→∞ proves
    sup_{w∈[1/2,3/2]^{3N}} |E_κ(w)−e_c(w)|/N ->0
along EVERY sequence L,κ→∞. For uniform w=1, e_c(w)=e_*(L)=3 S_L(0), and e_*(L)/N→3∫_[0,1]^3 sqrt(4Σ sin²(π k_i)) dk by Riemann sums. Thus actual nonlinear compact ground energy density has the same leading limit without a volume-dependent Gaussian-chart restriction.

## Source interpretation / exact remaining obstacle

Let η(L,κ)=sup_w |E_κ(w)-e_c(w)|/N, now proved o(1) jointly. For any deterministic |q_p|<=1, no orientation-balance condition is needed in this density route: at the *center*, orientation and translation symmetry give e_c'(1+tq)|_{t=0}=qbar e_*/2, and the main proof's curvature bound (4) applies. On the actual band E≤E_κ(1)+δ, the same ±t variational secants therefore yield
  ||P(V_q-qbar e_*/2)P|| <= C[t Σq²+(δ+Nη(L,κ))/t].
For Σq²<=3N and δ=o(N), optimize t~sqrt(δ/N+η), obtaining actual intensive source compression
  ||P(V_q-qbar e_*/2)P||/N <= C sqrt(δ/N+η(L,κ)) ->0.
This is intensive amplitude, not root amplitude (divide √N) and not arbitrary tiny-frequency weight. The density envelope uses e_c directly, so unlike the fixed-L min-over-holonomies estimate it has no orientation-imbalance debit.

This gives a volume-uniform nonlinear envelope for the actual energy density, including arbitrary localized and dense positive allowed coupling profiles. However both A and B are **absolute** extensive errors. For actual local source difference E_κ(1+tq)−E_κ(1), subtracting two estimates leaves N o(1), not support-size o(1), because there is no proved cancellation of nonlinear remainders. Even homogeneous root source has a physically huge absolute error under mesh^-5 calibration. Thus do not promote the joint density limit to physical local susceptibility, correct relative source error, gap or inverse fifth. The next decisive obligation is a connected/source-relative nonlinear pressure difference estimate (or a different physical neutral mechanism), not adjusting fixed-box harmonic rates. As always massless and hidden-state controls remain compatible with the density limit.

No remote writes; main 18:45 proof/fixture unchanged.
