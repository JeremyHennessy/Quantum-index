# An invertible local loop-equation stencil for a true Wilson curvature source

**December 1.** Actual isotropic four-dimensional SU(2) Wilson law on an ordinary nondegenerate periodic lattice, or its stationary limits preserving local conditional laws. This is a finite-regulator operator replacement in separated correlations. It is not a physical-time decay bound.

## Exact local identity and its contact term

Use unit-quaternion SU(2), w_p=Re U_p, D_p=1−w_p, and Wilson density proportional to exp(βΣ_p w_p). For each fine link e reorient any incident face so w_p=U_e·B_ep with B_ep its unit three-link staple. Both real traces and derivatives of the real traces are unchanged by reversing the entire face word. Define R_epq=1−B_ep·B_eq, a gauge-invariant defect of the closed two-staple word, with at most six link factors. With the round unit S³ metric, define the link generator L_e=Δ_e+β∇_e(Σ w_q)·∇_e. Then Δ_e w_p=−3w_p and

    ∇_e w_p·∇_e w_q = B_ep·B_eq−w_pw_q
                       = D_p+D_q−R_epq−D_pD_q.

This gives, for each of the four links on p,

    β⁻¹ L_e w_p = −3/β+(6+3/β)D_p+Σ_(q∋e)D_q
                  −Σ_(q∋e)(R_epq+D_pD_q).

The self term q=p is included. Centering removes the constant. The local Gibbs integration by parts makes L_e w_p a mean-zero contact insertion against every test independent of e; it is not assumed small. See [Shen–Smith–Zhu, finite-N lattice loop equation](https://arxiv.org/abs/2202.00880) for the broader framework; the calculation here is the direct quaternion single-face identity.

Let A be the unsigned link–face incidence matrix. Averaging the identity over the four edges of each face gives (BD)_p=3/β+J_p+H_p, where

    B=(6+3/β)I+AᵀA/4,
    J_p=(1/4)Σ_(e∈∂p)Σ_(q∋e)(R_epq+D_pD_q),
    H_p=(1/(4β))Σ_(e∈∂p)L_e w_p.

The diagonal of B is d=7+3/β. Its remaining symmetric part N=B−dI has nonnegative entries and row and column sums 5, counting multiplicity if faces share more than one edge. Thus on ℓ¹, ℓ² and ℓ∞ the Neumann ratio ρ=5/d≤5/7 controls inversion without small β or a small-field chart. B maps between scalar face tests, not between quantum states; N is not the normalized physical transfer.

## Separated source replacement with physical clearance

For finitely supported real f, set v_K=d⁻¹Σ_(j=0)^K(−N/d)^j f and r_K=(−N/d)^(K+1)f. Symmetry gives Bv_K=f−r_K. Let F be the centered Σ f_p D_p and F'_K the centered Σ (v_K)_p J_p. If partner G avoids all links of faces within K edge-sharing steps of supp f, then exact insertion-wise contact orthogonality yields

    Cov(F,G)−Cov(F'_K,G)=Cov(Σ_p (r_K)_p D_p,G),
    |Cov(F,G)−Cov(F'_K,G)| ≤ 2 (5/7)^(K+1) ||f||₁ ||G−E G||₂.

No independence between loops is required. The J observable lives on the one-extra-star enlargement, including temporal faces. The support condition is on H, whose differentiated links lie in the K neighborhood. For a spatial source on one time slice and a translated time-slice partner on an unwound or sufficiently long periodic cylinder, K+2 lattice steps of separation suffice. Use actual geometric support if the partner is time-smeared. Do not use the infinite inverse to discard contacts at fixed lag: its temporal support spreads without bound. Applying the same replacement to both sides needs clearance after each enlargement.

In particular one can take K comparable to a positive physical clearance divided by a, or just choose K proportional to log(1/a) to beat any fixed polynomial source and partner norm costs. The latter thickens the operator by a vanishing physical width. Neither the separation already present in the hypothesis nor the short-range Neumann error proves decay of the new correlation. The R terms are local relative-staple curvature, not bare long holonomies and not purely contact. The products D_pD_q are also retained. A power of β⁻¹ in local moment size is not by itself enough to discard their contribution to a normalized sum over a fixed physical region. The linearized Maxwell theory still has the relative-staple quadratic term, so this identity alone is not a non-Abelian distinction.

[Geometry and algebra fixture](2026-12-01-inverted-plaquette-loop-fixtures.mjs): 1,080 faces, 720 links, 21 inverse terms and 256 quaternion-gradient identities. Separate internal review checked exact algebra, contact support, row sums and tail. **Next:** bind either a source-specific separated lower anchor or a genuinely interacting cancellation for J in matched units; retain the local Maxwell negative control and do not interpret the stencil inverse as a mass estimate.
