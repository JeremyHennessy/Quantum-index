# Actual compact Wilson adaptive endpoint Fisher bound without divergence/volume penalty
2026-12-30 14:15 UTC. Independent Track A worker and root analytic review. New actual diffusion/source derivative tool in arbitrary adaptive initial directions, with explicit relative Hessian cost; does not establish weighted physical integrated-source moment.

## 1. Pointwise genuine endpoint score
Original stationary compact Wilson Doob law, scaled metric g=κ round, l=logφ, μ=φ² Haar, D ground transform. For fixed product direction q at initial x, rotate each link along corresponding left/right invariant geodesic by ε f(r) q/√κ over native unit initial pad with f(0)=1,f(1)=0, so endpoints at all times ≥1 unchanged. Actual starting-x path law is normalized Feynman–Kac free Brownian with weight e^-∫(V−E0) φ(X_t)/φ(x). Exact change of path starting at x_ε: same-axis Brownian kinetic log RN second derivative deterministic −||q||²∫f′²; magnetic Hessian bounded C||q||² by scaled finite incidence (sum of four-link plaquette bounded Hessians). Actual log-normalizer logφ(x_ε)−logφ(x). Therefore conditional score S_q,
 E_x exp ℓ_ε=φ(x_ε)/φ(x),
 K_q(x)=Var_x S_q=Hess_g l(q,q)−E_xℓ'' ≤Hess_g l(q,q)+C||q||².
For any true endpoint mark A at t≥1 (or bounded later path functional), derivative **G_q P_t A=Cov_x(A(X_t),S_q)** by exact normalization; Cauchy pointwise. Thus no reliance on global Hess upper/curvature of Doob drift. At each x adaptive q(x) held fixed along geodesic for this pointwise formula, and then integrated with q as field.

## 2. Exact cancellation of divergence for smooth adaptive direction
For positive smooth h and arbitrary smooth q with ||q||≤1, let b_q=G_q l,d=div_Haar q,r=G_q log h,w=∇_q q. All integrals μ. First weighted IBP:
 E h Hess l(q,q)=−E h[2 b_q²+(d+r)b_q]−E h〈G l,w〉.
Second integration −E h〈G l,w〉=½E h div w+½E Gh·w. Exact Riemannian identity div∇_q q=q(d)+tr((∇q)^2)+Ric(q,q). Integrate q(d)=−d(2 b_q+d+r) under hμ. Completing square yields EXACT
 E h Hess l(q,q)=−2 E h(b_q+d/2+r/4)^2+(1/8)E h r²+½E h tr((∇q)^2)+½E h Ric(q,q)+½E Gh·∇_q q.
Thus divergence, potentially extensive, disappears inside negative square. Ric_g≤C/κ, tr≤HS², E h r²/8=½E|G_q√h|², last ≤½E|G√h|²+½E h||∇q||HS². Therefore
 **E h K_q ≤ C[E h + E|G√h|² + E h||∇q||HS²]**
 rank-free no dimension count; smooth positive h then regularize at zeros. This is a weighted adaptive averaged Fisher, not a pointwise Hess upper. Combined:
 E h |G_q P_t A| ≤ [E h Var_x A(X_t)]^(1/2) [C(m+Dir(h)+E h||∇q||²)]^(1/2).
Conditional on inactive initial link coordinates H, choose q supported on selected links with coefficients measurable in H only (even rough/adaptive). Selected flows keep q fixed, div q=0 and ∇_q q=0 (product bi-invariant group geodesics, derivative of q in inactive variables not traversed). Direct first IBP fiberwise gives E[hK_q|H]≤C m_H +½ E[|G_q√h|²|H], for q unit, no derivatives or count. Then
 |E[h G_q P_tA|H]|² ≤ E[h Var_x A|H] (C m_H+½ E[|G_q√h|²|H]).
Simplest measurable optimization over q accommodates large matchings' conditional averaged gradient, but not arbitrary own-link source-gradient alignment. 

## 3. Actual normalized magnetic-force direction
For any signed deterministic plaquette profile W=V_qp, S2=Σ qp²>0, true scaled Hess W HS²≤C S2 POINTWISE (each original plaquette smooth group trace derivatives incl connection bounded in metric κ round, V multiplier κ canceled by two gradient scales; finite overlapping link-pair incidence). Choose adaptive q(x)=G W/√(S2+|G W|²) smooth; norm≤1 and ||∇q||HS²≤C pointwise by chain rule. Therefore actual rare-weighted Fisher along entire normalized force, even dense signed q_p:
 **E h |〈GW,G P_tA〉|/√(S2+|GW|²) ≤ C sqrt[(m+E|G√h|²) E h Var_x A]**.
No dimension cost, not restricted to fixed exterior axes. For a physical heat-integrated source v=P_1 A at positive physical delay, choose q=Gv/√(η²+|Gv|²) instead; derivative cost ≤||Hess v||HS²/(η²+|Gv|²) weighted by h. That cost is not paid by known unweighted Bochner or bare pressure (ground Hess lower does not give heat gradient bound). Also weighted conditional variance of A not automatically small. This is an actual tool for adaptive derivatives, points to relative weighted Hess/Gram coupling, not the desired L² log moment or inverse fifth.

Worker derived exact RN and divergence cancellation, root independently completed square, checked Ricci signs, Hess locality and normalized-force construction. Native metric conventions and energy factors explicit. No mass-gap claim.
