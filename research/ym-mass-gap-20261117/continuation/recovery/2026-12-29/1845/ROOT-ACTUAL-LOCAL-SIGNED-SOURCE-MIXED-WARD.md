# Actual local signed source: vacuum gradient projection and mixed Ward cancellation

Dec29 18:45 UTC, base 57f451835d9b63b8a544f6e8edab5d6cb750c997. Track A D1. This supplements the established [December26 11:15 local conservation and thermal current f-sum](../../2026-12-26/1115/ROOT-EXACT-LOCAL-ENERGY-CONTINUITY-AND-ZERO-MEAN-SIGNED-SMEAR.md), not a reclassification of it. New exact mixed first-moment parity cancellation uses physical vacuum ground law and a symmetric spatial assignment; the local positive-band correction connects the new inhomogeneous magnetic-coupling source to the complete signed source. Second mixed moment identifies a genuine nonlocal Hessian obstruction. No physical inverse-fifth claim.

## 1. Actual local energy gradient projection

Use the full periodic nondegenerate compact SU2 Wilson native H=Σ_l T_l+Σ_p V_p, T_l=−Δ_g,l/2, V_p=κ(1−Re tr U_p/2), g=κ product round metric. Actual unique positive vacuum ψ, gauge invariant; μ=ψ² Haar, l=logψ, D=ψ^(-1)(H−E0)ψ. For real periodic site profile f define democratic coefficients f_l=(f at both endpoints)/2, f_p=(f at four corners)/4. H_f=Σ_l f_l T_l+Σ_p f_p V_p, V_f=Σ_p f_p V_p, S_f=V_f−Σ f_l T_l=2V_f−H_f; physical multiplier/clock carried separately. This is literal full energy/stress with one assignment; both parts at constant f give original homogeneous source. Define h_f=ψ^-1 H_fψ (smooth real ground-coordinate function). Even though H_f is differential rather than a general multiplication operator, h_f is its exact vacuum vector, not all Bohr matrix elements. Center functions when forming spectral measures.

The known actual local conservation identity also gives an exact vacuum differential form:
 [H,H_f]=Σ_(l∈p)(f_p−f_l)[T_l,V_p],
 D h_f=ψ^-1[H,H_f]ψ=−½ div_μ X_f,
 (X_f)_l=Σ_(p∋l)(f_p−f_l)∇_l V_p.
All pure kinetic pairs commute, magnetic multipliers commute, and [T_l,V_p]ψ/ψ=−½Δ_g,l V_p−∇_l l·∇_l V_p. No dropped energy term or approximate plaquette density. Smooth on compact finite regulator; compact elliptic ground-state identity makes the division valid everywhere.

For any smooth test u, 〈D h_f,u〉=½ Eμ X_f·∇u=½ Eμ ∇h_f·∇u. Consequently ∇h_f is exactly the orthogonal projection of X_f onto the L²(μ) closure of gradients (gauge-invariant gradients suffice to characterize physical form, or use all smooth u). Thus
 m1(H_f)=½Eμ |∇h_f|²=½||P_grad X_f||² ≤½ Eμ|X_f|² ≤ C Σ_(l∈p)|f_p−f_l|² ≤ C ||∇_lat f||²_2.
Final bound uses finite incident degree, |∇_l V_p|²≤C V_p in scaled metric, Eμ V_p≤C by translation/cubic symmetry and actual vacuum trial E0≤CN, and bounded local stencil paths for discrete nearest-neighbor gradient. Same constants uniform κ≥1 and ordinary periodic L; complex f by polarization. This recovers the known conservation first-moment bound by a direct exact source projection, including how solenoidal current is removed. It alone does not establish a new physical decay.

The ordinary current norm bound also follows directly from weighted divergence: Eμ(div_μ X)²=Eμ tr(∇X ∇X)+Eμ(Ric_g−2 Hess_g l)(X,X). First term ≤E||∇X||²_HS; local actual scaled plaquette Hess bounds yield ≤CΣ(f_p−f_l)². Second uses established actual semiconvex Hess_g l≥−C (Dec29 15:00) and Ric bounded. Thus m2(H_f)=||D h_f||²≤C||∇_lat f||². No new thermal/current identity claimed.

## 2. New cross-source first moment has TWO spatial differences

For actual arbitrary local magnetic V_g, weighted integration by parts gives the exact mixed vacuum energy form
 M(H_f,V_g)=〈h_f,D V_g〉=½ Eμ X_f·∇ V_g.
Let h_x and v_y be unit-cell weight δ_x, δ_y versions. B_xy=½Eμ X_{δ_x}·∇ V_{δ_y}=〈h_x,D v_y〉. These are real. B_xy=0 outside a fixed finite spatial stencil, because both vector fields have bounded local link supports and terms pair only on identical link. |B_xy|≤C by local force second moments above. Both row/column sums exactly zero: Σ_x X_δx=0 since H_constant=H, so all column sums vanish; for any x, Σ_y B_xy=〈h_x,D V_total〉 is independent x by actual translation-invariant vacuum, and sum_x equals zero. In addition the chosen democratic assignment is invariant under spatial inversion around a lattice site: actual inversion maps link endpoints and face corners, preserving orientation-independent trace deficits and Laplacians; vacuum invariant by positivity uniqueness. Thus B_xy=B_(-x,-y). Translation gives B_xy=B_(y,x), since difference reverses under inversion. This is a property of this symmetric assignment, not arbitrary anchoring. It is not an assumed pointwise sign; B need not positive.

For real f,g the exact zero-row/column symmetric identity yields
 M(H_f,V_g)=Σ f_x B_xy g_y
           =−½ Σ B_xy(f_x−f_y)(g_x−g_y).
Hence
 |M(H_f,V_g)| ≤ C ||∇_lat f||_2 ||∇_lat g||_2.
Complex extension sesquilinear follows by linearity or exact reflection symmetry. This pays one more spatial difference than generic Cauchy |M|≤sqrt(m1(H_f)m1(V_g))≤C||∇f|| ||g||, using actual local interaction and inversion. It gives exact complete signed local first-moment comparison:
 |m1(S_f)−4m1(V_f)|=|m1(H_f)−4 Re M(H_f,V_f)|≤C||∇_lat f||².
Also m1(V_f)=½E|∇V_f|²≤C||f||² by local incidence. For a normalized long-wave Fourier or smooth physical f the discrepancy is O(k_native²) or O(h_mesh²), not O(k_native). This is an ALL-positive-energy moment result, NOT pointwise spectral sign cancellation, not an inequality comparing bare local potential to actual kinetic on arbitrary thermal states.

## 3. Complete local signed source on resolved bands

At finite regulator with true vacuum projector and δ>0, for shell [δ,2δ] the spectral projection P_sh h_f^c obeys squared norm ≤δ^-1 m1(H_f) ≤C δ^-1||∇_lat f||². Consequently
 ||P_sh(S_f^c ψ)|| ≤2||P_sh(V_f^c ψ)|| + C δ^-1/2||∇_lat f||_2.
Here P_sh acts upstairs, h_f is exact downstairs state representation. For fixed native δ and normalized smooth growing spatial windows, energy-density discrepancy vanishes without a gap assumption or a global trace hypothesis. At a fixed physical resolution δ_native=h_mesh ε with normed smooth f, ||∇_lat f||∼h_mesh, this cost is O(sqrt(h_mesh/ε)) before actual physical normalization. Thus it cannot be declared negligible after source calibration h_mesh^-5/2 etc. Moreover δ→0 at fixed f needs separate control.

Companion actual inhomogeneous magnetic secant works for profiles q_p=f_p, because each orientation's sum equals Σ_x f_x and Σ_p f_p²≤3||f||² by Jensen. For norm-one f, |q_p|≤1, balance is exact. Let S2=Σq²≤3 and ε=ε_{κ}(L,q), the absolute compact tilted energy error in the companion. Its actual unnormalized coherent compression at band [0,2δ] gives a vacuum positive-shell amplitude ≤C[t S2+(2δ+ε)/t] for 0<t≤1/2 (q=0 trivial). Together with the local energy correction, the exact conservative bound is
 ||P_sh S_f^c ψ|| ≤ C[t S2+(2δ+ε)/t+||∇_lat f||/sqrt(δ)].
Choosing t=sqrt(2δ+ε) when 2δ+ε≤1/4, squaring and using S2≤3 gives for norm-one f
 ||P_sh S_f^c ψ||² ≤ C[δ+ε_{κ}(L,q)+||∇_lat f||²/δ].
No hypothetical energy-density deletion. For globally constant profile gradient=0 exactly; for local profile the last term survives. The actual nonlinear ground error must still survive growing physical volume and source multiplier; no inverse-fifth or gap.

## 4. Why the extra mixed Ward cancellation does not automatically iterate

For second spectral moment,
 B^{(2)}_{xy}=〈D h_x,D v_y〉=½ E X_{δ_x}·∇ D v_y.
Writing D v_y=−½Δ_g v_y−∇l·∇v_y, if x,y sufficiently separated, pure derivatives of v_y and its Hessian vanish on the links of X_x. The only term left is
 B^{(2)}_{xy}=−½ E Σ_(e,f) (X_{δ_x})_e·(Hess_g l)_{ef}∇_f v_y.
This is directly actual interacting ground Hess, not a local stencil. Row/column zero and inversion symmetry still true by same arguments, but the finite-range second-difference budget is NO LONGER automatic. The existing actual Hess row-square estimate (Dec29 15:00) controls a squared summability type quantity, not the spatial second moment needed for double gradient; if local fourth force bounds uniform, Cauchy gives Σ_y |B2_xy|²≤C by bounded local supports and E||Hess l||² row mass. Even without fourth bound use deterministic force O√κ and local mean force²≤C to get O(κ) row square; this distinction is retained.

Actual weighted Bochner gives m2(V_g)=¼ E[(Δ_g+2∇l·∇)V_g]^2 ≤C||g||² (Hess V_g local HS² bound and Ric−2Hess l≤C). Combined with ordinary m2(H_f) above yields one-gradient second mixed bound C||∇f||||g||, not two. As a precise abstract control on inference from row-square/zero/symmetry, on periodic sites take real translation-invariant matrix with multiplier sqrt(Σ_i4sin²(k_i/2)). Its row sums zero, inversion symmetric, per-row squared sum≤12 by Parseval, one-gradient operator bound exactly, yet at k=(2π/L,0,0) multiplier~1/L not O(1/L²). Thus all these generic facts do not imply the second-gradient bound; must control actual long-range Hess-weighted signed source response. This matrix is a comparator, NOT an assertion about actual Wilson B2.

Conclusion: a genuine new local complete-source mixed Ward estimate and the exact physical obstruction to iterating it. The prior thermal current f-sum is credited; weighted projection uses classical gradient orthogonality. Physical source multiplier, ordered E_rest, collective exterior covariance, inverse fifth and common threshold open. No external priority claim.
