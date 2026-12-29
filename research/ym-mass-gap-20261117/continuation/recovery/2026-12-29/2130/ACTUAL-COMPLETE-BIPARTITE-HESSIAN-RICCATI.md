# Complete actual ground Hessian from bipartite endpoint force returns
21:30 UTC cycle, base c85174bc489dd87a8c1afad00c689b099708929d. Original compact periodic SU(2) Wilson H, D, positive invariant φ, l=logφ, μ=φ² Haar, g=κ round metric, original ground Markov generator L_M=−φ^-1Dφ. Retain actual all-sites residual L_R, γ'=1/(3κ), and actual distinct-anchor force covariance-minus-contact identity of 21:15. This closes the missing same-link/diagonal/same-anchor Hessian REPRESENTATION by endpoint geometry; no new physical gap or decay.

## Complete mixed frame on even periodic tori
Orient every link from even to odd site of even-side cubic torus. L_e^a is round left multiplication at even endpoint, R_e^b round right multiplication at odd endpoint (gauge inverse sign may be chosen consistently; still adjoint). Then every L_i and R_j has distinct charge anchors, including two derivatives on SAME link. They commute as differential generators (same-link left/right or different links). Right frame R_b=Σ_a O_ab(U)L_a, O=Ad_U orthogonal, with choice of right sign absorbed into O. At any fixed U0 and any round tangent coefficients x choose y_e=Ad_(U0,e)^−1 x_e. For fixed coefficients during differentiation,
  exp(t x_e) U0,e exp(s y_e)=exp((t+s)x_e)U0,e
exactly. Hence L_x R_y l(U0)=Hess_round(l)(w_round,w_round) along product geodesic. Scaled metric Hess_g quadratic on w=κ^-1/2 Σ xL is κ^-1 L_x R_y l. Via polarization this reconstructs full pointwise Hess incl diagonal, without unknown same-anchor neutral channel or assuming common PSD. On odd tori pairwise choices work for each block but simultaneous bipartite orientation not asserted; use even refinement.

Define A_i^L/R=∫_0∞e^(−γ't)B_i^L/R(Ũ_t)dt for original residual process, B_i=L_i V or R_iV, b_i=L_i l or R_i l. Earlier exact identity now applies to EVERY mixed L,R entry:
  L_i R_j l(U) = Cov_R(A_i^L,A_j^R|Ũ_0=U)
       −∫_0∞e^(−2γ't)P_R(t)(L_i R_j V)(U)dt.
Same derivation uses commuting J_L,J_R (even same link), joint adjoint sector at two distinct endpoints, [J_L,Y_R]=L_iR_j V, correct sign. Full Hess quadratic in same tangent through x,y:
  H_g l(w,w)=κ^-1 [Cov_R(x·A_L,y·A_R|U0)−Σ_ij x_i y_j ∫e^(−2γ't)P_R(L_iR_j V)dt].
This is for arbitrary adaptive source gradient w (freeze weights at U0 then substitute), not merely deterministic direction. The left-right cross covariance is not PSD; current O(U0) cannot be moved into future P_R or replaced by O(U_t) without actual relative link transport estimates. All noncontact long-range matrix entries now exactly conditional force covariance. Contact input L_iR_jV vanishes identically unless the two links share a plaquette (including same link). P_R entrywise preserves those matrix-index zeros, so contact matrix has bounded degree and entry ≤Cκ/(2γ')=Cκ²; scaled contact operator norm ≤Cκ, uniform volume even under adaptive rotation. Individual remaining entries as functions of U may be nonlocal; sparse index support is not locality of the drift. This scale is much larger than γ=2/(3κ) demanded by soft neutral compensation.

## Exact pointwise same-link kinetic source contact
From L_aR_b l=R_b L_a l=Σ_i O_ib(U)L_i L_a l, contraction by O_ab gives Δ_round,e l. Also b_R=O^T b_L. Therefore
  Δ_round,e l+|b_L|²
   =E_R[A_L^T O(U0) A_R|U0]−Σ_ab O_ab(U0)∫e^(−2γ't)P_R(t)(L_aR_bV)(U0)dt.
T_eφ/φ is −1/(2κ) times this expression, full scalar kinetic insertion without dropping contact or a spectral cutoff. Unlike separated force-pair representation, this is a conditional future cross force with current endpoint rotation. It is not valid to move the rotation into residual expectation or replace the contact by Δ_eV propagated without rotation. On any deterministic E of links, path Jensen |A|²≤γ'^{-1}∫e^(−γ't)|B|²≤Cκ³ Pbar(V_adj), and contact bound gives |T_eφ/φ|≤Cκ² Pbar(V_adj)+Cκ. Stationary Jensen with prior joint actual curvature mgf yields E exp(cκ^-2 Σ_E |T_eφ/φ|)≤exp(C|E|), including neighboring/contact links. This is uncentered absolute tail, not small variance. For homogeneous root exceptional p≤a^K, K>8 pays physical a^-5 and fixed volume N~a^-3 (scale κ⁴N p log²). Earlier refined local L² kinetic variance is retained; no claim this coarse mgf improves it.

## Actual martingale covariance and pointwise mixed Riccati
The residual resolvent equation (γ'−L_R)b_i=−B_i is exact on each adjoint component. Itô:
  d(e^(−γ't)b_i(Ũ_t))=e^(−γ't)B_i dt+e^(−γ't)dM_i.
Fixed compact regulator smooth coefficients, bounded b and derivatives justify decay of endpoint and square-integrable martingale. Thus A_i+b_i(U0)=−∫_0∞e^(−γ't)dM_i. Conditional covariance is precisely
  C_ij(U0)=∫_0∞e^(−2γ't)P_R(t) Γ_R(b_i,b_j)(U0)dt,
Γ_R(f,g)=L_R(fg)−fL_Rg−gL_Rf (no factor 1/2). For different gauge anchors vertical cross Γ_G=0, so Γ_R=Γ_M=(1/κ)Σ_k L_k b_i L_k b_j, including opposite endpoints of the SAME link. Hence exact all mixed frame entries satisfy
  (2γ'−L_R)(L_iR_j l)=Γ_M(b_i^L,b_j^R)−L_iR_j V.
Since mixed block carries two distinct adjoints, left side =−L_M(L_iR_j l). In scaled e_i=L_i/√κ, r_j=R_j/√κ, s_i=e_i l,t_j=r_j l, same equation −L_M(e_i r_j l)=〈∇_g s_i,∇_g t_j〉−e_i r_j V. With x,y frozen at U0 to give same scaled tangent w, bi-invariant left/right connection contributions have opposite signs, ∇(directional score)=Hess_g l·w ± ½[w,∇_g l] in common frame (bracket scales κ^-1/2). Cross product equals ||H_g l·w||²−¼||[w,∇_g l]||². Contact contraction is Hess_g V(w,w) by geodesic identity. This is complete pointwise mixed-frame original ground Riccati, including scalar diagonal. L_M acts on FIXED matrix entries, not on variable x(U),y(U); moving it through adaptive gradient would add derivative terms. No sign inference from cross covariance or Riccati at maximum.

Separate internal referee verified full endpoint reconstruction and trace, contact sign, martingale bracket constants, no rotation transport assumption. Separate 13,696 bipartite/quaternion geometry checks; root exact invariant polynomial quaternion tests and finite reversible covariance-resolvent diagnostics. This is actual full representation, not yet a source-gradient-weighted upper. No external review or physical gap.
