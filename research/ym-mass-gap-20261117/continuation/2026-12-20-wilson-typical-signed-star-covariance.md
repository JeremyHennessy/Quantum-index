# Both signs of the natural-scale conditional Wilson plaquette covariance have positive weight

Track A C/D1 · exact base `46335bbcdcb1377ace549fd64782ba2612b16acd` · finite isotropic periodic SU(2) measure, even side N≥4, log β/N bounded along refinement. Not a physical transfer spectrum.

The [exact conditional staple covariance](2026-12-19-wilson-staple-mismatch-conditional-noise.md) did not decide whether a single sign could be used **on typical exteriors** for two actual plaquette marks. It cannot. For any two different faces p,q incident to a given link e, let H_e keep every other link, and let F_p=β(1−Tr(U_p)/2), F_q likewise, with no auxiliary angular projection. There are c,π>0 and a large-β threshold uniform in N (for a fixed bound on log β/N) such that both
```
P(Cov(F_p,F_q | H_e)>c) ≥ π,      P(Cov(F_p,F_q | H_e)<−c) ≥ π.
```
One may take c=1/4 by choosing the small cap radius below. This concerns the conditional covariance kernel in the **actual** compact law; it does not decide its integral, much less the large-separation ambient covariance. Although the plaquette angles used in the construction are order β^−1/2, the signed covariance is order one in the natural source units.

## 1. The conditional limit includes a positive radial term

Use the six unit staples s_i in two-ended quaternion coordinates with trace u·s_i. Put S=Σ s_i, r=|S|, n=S/r and t=βr. The actual conditional operator is a tilted Haar law. For τ_i=s_i−(n·s_i)n, its exact formula is
```
C_ij = β² [ A(t) τ_i·τ_j + B(t)(n·s_i)(n·s_j) ],
A(t)=m(t)/t,   B(t)=Var(u·n),   m(t)=E(u·n).
```
This is the known axial/transverse decomposition from the previous note; its sign does not come from monotonicity of traces. In a common frame z∈S³ use exponential tangent vectors x_i/√β about z, with bounded x_i∈ℝ³. Expansion of the sphere exponential gives r=6+O(β^−1), n·s_i=1+O(β^−1), and β τ_i·τ_j=(x_i−x̄)·(x_j−x̄)+o(1), uniformly for bounded x_i. Under the actual tilted Haar, y=t(1−u·n) has density proportional to e^−y sqrt(y) sqrt(2−y/t) on [0,2t]. Dominated convergence for each moment gives the gamma shape 3/2, so t²B(t)→3/2 and tA(t)→1. Thus for i≠j
```
C_ij → (x_i−x̄)·(x_j−x̄)/6 + 1/24.
```
A constant 1/24 must not be dropped. For the first two designated faces, choose real first tangent components (2,−2,0,0,0,0) or (2,2,−2,−2,0,0) and the other components zero. Their limits are −5/8 and 17/24 respectively. Small fixed neighborhoods of both patterns retain the claimed signs at large β.

## 2. The patterns have actual Wilson weight, not just support

Let f_i be the six edges parallel to e opposite it in the six incident square faces. Each sits on a distinct transverse neighbor of e's line. No two f_i share a plaquette: their transverse sites are at graph distance two. The two side edges of each original face are outside this set. Keep all links except these six, including u_e=z. Given that retained field B₀, the original Wilson law on f_i is a product of six single-link tilted Haar densities. The map f_i↦s_i is an orthogonal sphere isometry formed by the two fixed sides, with inversion if needed, and does not use another f_j. It transports the conditional axes without changing the tilt norms.

Use the [ambient natural-scale exponential bound](2026-12-17-wilson-staple-exception-chessboard.md) for the finite set of faces incident to any f_i. Its one-face specialization uniformly bounds E exp(c₀ β(1−t_face)) in the present compact finite-volume regime. Thus for sufficiently large fixed K the event that all these face deficits are ≤K²/(2β) has probability at least 1/2, by a union bound over at most 36 faces. On any such complete configuration, the six conditional staples used for f_i are within chord distance K/√β of its realized value. Their mean direction differs by at most C K/√β, and their sum has norm ≥6−3K²/β≥5 for large β. One of these plaquettes is the original face through e and f_i; its deficit says that the mapped realized s_i is itself within K/√β of z. The transported conditional axis is therefore within C'K/√β of z. The property `all transported axes are within C'K/√β of z and all strengths are in [5β,6β]` depends only on B₀, so it has probability at least 1/2. No independence of original curvature, nor a bound on a globally fixed gauge, was used.

On this set, each prescribed tangent cap for the two target patterns has conditional probability ≥p₀>0. Indeed the transported axis and every point in the cap lie at distance O_K(β^−1/2). On it, the tilted density is bounded below by c_K β^(3/2) via Z_κ≤C e^κ κ^−3/2 and the chord-defect identity. Its Haar volume is ≥c_ε β^−3/2. This estimate is uniform over a common tangent frame at z (one can use left multiplication to fix the frame) and over signs of the original link orientations. Product conditional independence pays at least p₀⁶ for either pattern and integrating B₀ proves the claim. The test event in the conclusion is H_e-measurable even though the proof conditioned on another link set: B₀ was only an auxiliary way to generate a lower bound on its actual probability.

## 3. Decision and checks

No genuine positive-term comparison may drop these order-one negative entries solely as incompatible with typical weak Wilson plaquettes; the same reasoning rules out assuming only negative off-diagonal terms. Positivity of the **matrix** of covariances of course remains; the result concerns its off-diagonal entries after conditioning on the true exterior. Averaged cancellation or a different source-weighted global construction could still work. This is a strict improvement over a support-only worst-case example but not a signed distant bound. No assertion is made about the distribution of clock energies, summed responses after eliminating the exterior, or source scaling after physical limits. The conditional mechanism at leading order has a massless Gaussian analogue; coherent curvature, logarithmically soft spectra, hidden states, perimeter attenuation, rare relative amplification and extensive high-common-energy Bohr terms remain controls.

[Independent finite checks](verify-wilson-typical-signed-star-covariance-2026-12-20.mjs) use spherical quadrature on 300 bounded chart probes, both signs, finite β and explicit four-dimensional opposite-edge incidence: **984 checks**. They support the sign arithmetic, not the probability estimate (which uses the analytic original-law argument), and are not an ambient Wilson simulation. The next step is to test averaging in a signed connected geometry instead of trying to repair entrywise positivity or raw-perimeter mixing.
