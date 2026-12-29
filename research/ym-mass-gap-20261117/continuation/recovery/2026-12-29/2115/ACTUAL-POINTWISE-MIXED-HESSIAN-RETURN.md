# Actual ground Hessian equals conditional force-integral covariance minus local contact
21:15 UTC; base 43e5b7e4b8d0d4639c62459cdf698d527f9f7df2. Use original full H, D, vacuum φ, μ and all-sites positive residual P_R from 21:00. γ'=1/(3κ), l=logφ, b_i=L_i l round components. This connects actual nonlocal log-vacuum Hessian and the neutral residual source process, with no independent conditional histories assumption.

Define A_i=∫_0∞e^(−γ't) B_i(Ũ_t)dt under residual future process starting at U. The integral exists in Lp by stationary force moments and exponential time kernel; B bounded at each finite regulator. Single adjoint ground-transform resolvent J_iφ=D_i^-1Y_iφ gives E_R[A_i|U_0=U]=−b_i(U) μ-a.e. (J=-iL,Y=iB).
For distinct link generators i,j with distinct anchors, not necessarily disjoint magnetic plaquettes:
  [D,J_iJ_j]=Y_iJ_j+Y_jJ_i+[J_i,Y_j],
  [J_i,Y_j]=L_i L_j V,
a real joint-adjoint multiplication mark. Apply joint charged resolvent then single charged resolvents as before. On joint sector original Doob semigroup equals e^(−2γ't) P_R; on single sector equals e^(−γ't) P_R. The two force-product terms ground-transform to the negative of
  ∫_{s,t≥0}e^(−γ'(2s+t)) P_R(s)[B_i P_R(t)B_j+B_j P_R(t)B_i]dsdt
  =E_R[A_i A_j|U_0=U],
by ordering the two future times and Markov property. The remaining contact term is +∫_0∞e^(−2γ's)P_R(s)(L_i L_j V)ds in ground transform. Left side J_iJ_jφ/φ=−(L_iL_j l+b_i b_j). Thus the exact original mixed round Hessian is
  L_iL_j logφ(U)=Cov_R(A_i,A_j|U_0=U)
    −∫_0∞e^(−2γ's)P_R(s)(L_iL_j V)(U)ds.
For noncofacial links the contact input vanishes exactly. Metric g=κ round rescales offdiag orthonormal Hess components by κ^-1. The formula is pointwise μ-a.e., not just integrated, for distinct anchors. Cross-link frames may be chosen separately with distinct anchor endpoints; no global simultaneous choice of one anchor for all links is inferred. At same anchor adjoint product can contain singlet, so no inverse charge gap; diagonal or same-anchor Hess formula unpaid. Contact forcing is locally supported initially, but P_R drift generally nonlocal; cannot discard the term or assume spatial locality.

Stationary residual is reversible. Given Ũ_0, independent identically distributed past and future conditional trajectories (finite-dimensional Markov property; stationary process). Consequently for weighted full-orthant return
  E_R[M̃_e|Ũ_0]= |b_e|²/(2κ),
  E_R[M̃_e M̃_f|Ũ_0]=(2κ)^−2 ||E_R[A_e⊗A_f|Ũ_0]||_HS²
for distinct anchors (actually formula for residual mark itself follows conditional past/future independence even same anchor; equality to ORIGINAL kinetic moments requires previous disjointness). In the noncofacial case this second expression exactly involves Hess_{ef}+b_e⊗b_f. It agrees directly with original ||J_eJ_fφ||² identity. Thus the same explicit residual process that carries exterior means produces the nonlocal Hessian directions required to compensate charged gradient cost in actual soft neutral states. The conditional covariance matrix of A is PSD, but the full Hessian need not be: offdiag noncontact entries only, contact subtractions and missing same-anchor diagonals. Neither its ordinary HS budget nor source marginal concentration bounds weighted Hess form on true inverse-cubed source gradient. This is a substantive exact dynamical representation, not new positive upper on physical covariance.

Independent internal referee confirmed contact sign, quantum/Doob phases, joint/single vertical multipliers, conditional future time order, stationary reversible conditioning. Root exact matrix comparator detects extra cross commutator (cannot falsely omit when shared interactions). No physical gap or inverse fifth claim.
