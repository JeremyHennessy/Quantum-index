# Actual uniform dense deterministic Hessian, score and force-return budgets; adaptive obstruction
21:30 UTC, base c85174bc489dd87a8c1afad00c689b099708929d. Original compact H and μ; g=κ round. Prior 15:00 actual semiconvex l=logφ bound Hess_g l≥−C I, global Bochner/HS budget O(N), and original curvature mgf retained. New results are volume-independent matrix/deterministic projection and low-band form estimates, not physical source-specific adaptive upper.

## Exact dense force-return second-moment matrix
Use A_q=∫e^(−γ't)B_q(Ũ_t)dt, deterministic real q across arbitrary endpoint components, B_q=L_q V, b_q=L_q l, L_q Haar-skew linear combination. Every component has same vertical rate γ'; linear sum satisfies (γ'−L_R)b_q=−B_q. By stationarity/reversibility,
  E|A_q|²=(1/γ')〈B_q,(γ'−L_R)^−1B_q〉
          =−γ'^−1 E B_q b_q=(2γ')^-1 E L_q²V.
Last exact Haar IBP uses μ=φ². Local four-link Wilson plaquette second derivatives bounded Cκ and incidence bounded, so |L_q²V|≤Cκ||q||² even dense / redundant left+right profiles. Thus E conditional force covariance matrix ≤Cκ² I, with conditional mean −b_q subtracted. For each physical link sum over one endpoint's three components, Δ_round,e V=3κ Σ_{p∋e}(1−h_p); summing all links gives E|A|²=(κ/(2γ')) E Δ_g V=(κ/(2γ'))12(P−EV/κ)=O(κ²N), exact (counting both endpoints doubles). Conditional variance trace subtract E|b|². This improves the prior coarse stationary κ³ moment per link; also original residual force autocorrelation c_q(t)=〈B_q,P_R(t)B_q〉≥0 decreasing, discounted ∫e^(−γ't)c_q(t)dt≤Cκ||q||², so c_q(t)≤Cκ||q||²/t for 0<t≤κ and ≤C||q||² after κ. Charged force autocorrelation only, not neutral return propagation. Gauge covariance of distinct anchors makes unweighted matrix offdiag zero, same-anchor isotropy plus Gauss sum; no independence asserted.

## Actual full Hessian mean Gram improves HS trace
Original L_M b_q=B_q. Stationarity EΓ_M(b_q,b_q)=−2E b_qB_q=E L_q²V≤Cκ||q||². In single left frame per physical link, M_ij=L_i b_j. Thus κ^-2 E||Mq||²≤C||q||², uniform volume. M^T−M is same-link block skew formed by round structure constants times b. Prior translation symmetry/local ET_e≤C gives E|b_e|²≤Cκ, so E||(M^T−M)q||²≤Cκ||q||². Since H_g=(M+M^T)/(2κ), actual EXPECTED H_g²≤C I. Previously only HS trace O(N) (and row sum by symmetry); this is a matrix deterministic direction bound, no N. The exact global raw Hess trace relation derived by summation agrees with prior identity (not new). No bound on adaptive q(U) follows.

## Joint score thermal exponential and true coherent-band kinetic budgets
For arbitrary fixed real round q, product geodesic left translations preserve Haar. Prior actual semiconvex H_g≥−C gives l(exp(tq)U)≥l(U)+t b_q(U)−Cκt²||q||²/2. Square φ, integrate shift, obtain E exp(2t b_q)≤exp(Cκ t²||q||²). Thus s=κ^-1/2 b is a jointly subGaussian vector at thermal scale; arbitrary deterministic matrix Q with ||Q||op≤1, Gaussian integration over independent auxiliary standard real normals (not field Gaussian assumption) yields
  E exp(c ||Qs||²)≤det(I−C'c QQ^T)^−1/2 ≤exp(C''c ||Q||HS²)
for sufficiently small universal c. Covers deterministic spatially dense rank projections and arbitrary link subsets, improving earlier κ³ score-square mgf in vacuum to κ. This does not give analogous result for field-selected direction.

For any normalized true original coherent physical ψ=φu in Pδ, weighted derivative energy Σ ||L_i u||_μ²=2κ〈u,D0u〉≤2κδ. Exact Haar integration by parts in deterministic q:
  ||L_q(φu)||²_Haar=E|L_q u|²−E|u|²(L_q²l+b_q²)
                   ≤E|L_q u|²+Cκ||q||².
Summing Q rows, ∑||L_(q_i)ψ||²/(2κ)≤δ||Q||op²+C||Q||HS², regardless spatial extent and rank (single left/frame). Similarly 2E|u|² b_q²=−E|u|² L_q² l−2 Re E b_q u* L_q u; Cauchy/square gives weighted deterministic score-square budget in scaled metric C(||Q||HS²+δ||Q||op²). In particular true coherent low-band kinetic cost for any selected deterministic link set ≤C|E|+δ, no translation hypothesis on u. No exponential low-band score moments or upper on adaptive sampled directions asserted.

Stronger SIGNED weighted Hessian Loewner bound at deterministic fixed scaled q, s_q=∇_q l:
  E|u|² H_g l(q,q)
  =−2E|u|² s_q²−2 Re E bar(u) s_q ∇_q u
  =E|∇_q u|²−E|u|² s_q²−E|u s_q+∇_q u|²
  ≤(1/2)E|∇_q u|².
Consequently E|u|² Tr(Q H_g Qᵀ)≤δ||Q||op², rank-free, and Loewner E|u|²(H_g+s sᵀ)≤E Re(w w*) for actual w=∇_g u. Mean Hess (u=1) negative semidefinite. These are signed not positive-part bounds; they do not contradict previous charged compensation, which weights Hess by adaptive w(U), not density |u|² times fixed Q.

## Actual obstruction to deterministic few-direction route
For actual homogeneous translation-invariant centered magnetic/signed root F, let u=D0^-3 1_[b,δ](D0)F at positive resolved band and w=∇_g u, in standard translation-invariant positive-edge left frame (not even/odd reorientation). True u gauge invariant and translation invariant, hence w_e transforms adjoint at its source independently of other vertices. E w w* block diagonal across N source sites (cross-site vanishes exactly by Haar gauge covariance), each site trace =||w||_μ²/N by translation. Thus any deterministic rank-r orthoprojector Q satisfies
  E||Qw||² ≤ r||w||_μ²/N.
An actual nonzero homogeneous soft source gradient cannot be approximated in L² by deterministic o(N)-rank directions despite zero total scalar spatial momentum. Gauge-covariant random directions or actual dynamics necessary. Synthetic rank-one conditional covariance C=N vvᵀ with v uniform coordinate has E C=I but weight v captures N; actual score-adaptive Q=s sᵀ/||s||² captures entire vacuum ||s||² although fixed rank-one moments bounded. Neither average H² nor deterministic form Loewner implies gradient-weighted upper.

Integrated Hess identity from actual ground equation also explicit: A=div_μ s=Δ_g l+2|s|²=2(V−E0)+|s|². For real smooth u, w=∇_g u, by weighted divergence
  E H_g(w,w)=2E (D0u)(s·w)+(1/2)E A|w|².
For eigen Du=ωu this becomes (1/2)E A(|w|²−2ωu²). Actual low neutral compensation forces correlation ≥2(γ−ω)||w||² with gradient-vs-density imbalance. Previous ordinary Var(A)=O(N) does not pay adaptive cross covariance. For general inverse-cubed u keep exact Du term. As earlier, physical inverse fifth requires upper on THIS true weighted form, not score/HS/mgf strength. No claim of stationary atom, full continuum covariance, mass gap or common threshold.

Internal separate review checked exact moment and dense Gram, adaptive geometry and signed weighted IBP; root numerical circle integration diagnostic and exact finite Markov matrix checks. New actual estimates at specified deterministic and coherent-band scopes. No external refereeing.
