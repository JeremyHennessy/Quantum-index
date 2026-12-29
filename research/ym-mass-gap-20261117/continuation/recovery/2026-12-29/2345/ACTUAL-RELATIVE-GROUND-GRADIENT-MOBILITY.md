# Actual relative ground-gradient exclusion and stronger angular mobility coercivity
2026-12-29 23:45 UTC cycle, base c2bbde2e1368a8d115c69bb98d664e7fa2ade749. Original compact SU(2) periodic spatial lattice, H=−Δ_g/2+V, g=κ g_round product, φ positive vacuum, μ=φ² Haar, l=logφ, native D=H−E0. In ground coordinates D=−(Δ_g+2∇l·∇)/2. Pδ actual physical spectral band, not a link-update band. N counts sites (fixed number links per site), κ≥1. Use established deterministic uniform semiconvex Hess_g l≥−C I and actual finite-volume Wilson potential bounded 0≤V≤CκN.

## Relative gradient anti-concentration, not previous absolute wavefunction estimate
For arbitrary (possibly complex) ground-transformed u with φu∈Pδ, let w_e=∇_{g,e}u and S=Σ_e Eμ|w_e|²=2〈u,Du〉. The weighted Bochner formula is
 4||Du||²=Eμ||Hess_g u||²+Eμ(Ric_g−2 Hess_g l)(∇u,∇bar u).
Important sign: semiconvex lower alone cannot bound Hess u above. Ground equation Δ_g l+|∇l|²=2(V−E0) implies tr Hess_g l≤2V≤CκN, since E0≥0. With dimension O(N) and all negative Hess eigenvalues ≥−C, λ_max Hess_g l≤CκN. Thus actual
 Eμ||Hess_g u||²≤C(δ+κN) S.
No state concentration assumption on gradient states; cost N is explicit. Ricci≥0, and ||Du||²≤δ S/2. Finite compact smooth spectral vectors justify IBP; complex split is valid.

For each e, four exterior private links f_i of its distinct staples; product geometry and local orthonormal e-frame independent of f. Weighted divergence on a private factor gives
 2 Eμ |w_e|²|∇_{g,f}l|²=−Eμ |w_e|² Δ_{g,f}l−2 Re Eμ〈∇_{g,f}w_e,w_e〉·∇_{g,f}l.
Use local semiconvex Δ_{g,f}l≥−C, Cauchy, absorb half left. Therefore
 Eμ |w_e|²|∇_{g,f}l|²≤C Eμ (|w_e|²+|∇_{g,f}w_e|²).
For the actual unweighted gradient wavefunction W_e=φw_e, this implies
 Σ_e Σ_(f private to e) ∫|∇_{g,f} W_e|² Haar≤C(1+κN+δ) S,
because finite overlaps and full Hess sum. This is a RELATIVE budget even for vectors arbitrarily close to vacuum, unlike the earlier absolute δ error whose size could equal S.

D_e^ext=κ^(3/2)|det(A_1,...,A_4)| in full exterior Haar. Conditional reference outside four private links gives independent unit-quaternion staples. Gram-Schmidt inverse determinant integrability α<1 (successive codim 3,2,1) gives Haar volume of bad_e={D_e^ext≤ε} at most Cα (ε κ^−3/2)^α independently of all retained coordinates. Reference compact 12D H1→L^(12/5) Sobolev, applied componentwise W_e with no thermal cap:
 ∫_bad |W_e|²≤Cα(ε κ^−3/2)^(α/6)(||W_e||²+Σ_f||∇round,f W_e||²).
Since ∇round=√κ∇g in norm, sum and use above:
 Σ_e Eμ[1_bad |∇_{g,e}u|²] ≤ Cα ε^(α/6) κ^(1−α/4)(1+κN+δ) S.
This pays **relative ground-gradient** concentration in all coherent low states simultaneously, without assuming gradients are typical under the vacuum. Vacuum S=0 trivial. For fixed side N≈a^-3, κ logarithmic and δ bounded, choose ε=a^K with K>18/α; ratio→0. No claim that K is optimal or useful physical exponent. Inverse determinant fractional moments against gradient measure also follow integrating min(1,Aε^(α/6)): if p<α/6, summed relative inverse moment bounded C_{p,α} A^(6p/α), A=Cα κ^(1−α/4)(1+κN+δ).

## Sharper exact mobility tensor lower, global (no cold cap)
Let S_A=Σ A_i A_iᵀ, U central unit, s0=UᵀS_A U. In orthonormal U⊕T_U basis blocks [[s0,vᵀ],[v,S_t]], the all-pair tangent Gram G=Σ(K_ij⊗K_ij)=s0 S_t−vvᵀ by direct pair expansion. If det A nonzero, s0>0, Schur determinant
 det G=s0² det S_A=s0² det(A)^2.
All three eigenvalues nonnegative; λ_max(G)≤s0 ||S_A||≤4s0. Hence
 λ_min(G)≥det(A)^2/16
(in rank-deficient case trivial by continuity). This improves prior det(A)^4 bound and works globally, regardless of central angle. Exact scaled mobility M_e=κG≥c ε² κ^-2 I on good_e, and M_e≤Cκ I pointwise. Therefore for D_K=−½ div_μ M∇g as in 23:30,
 〈u,D_K u〉≥c ε²κ^-2(1−Cα ε^(α/6)κ^(1−α/4)(1+κN+δ))〈u,D u〉,
on every actual Pδ, with upper ≤Cκ〈u,Du〉. At fixed side with ε=a^K as above, gives nonzero but extremely weak actual low-band comparison. This is precisely a relative weighted gradient estimate previously unpaid. It does not pay physical gap; factor tends to zero rapidly, volume scaling matters, and D_K not the physical generator. The original physical stress is not replaced by this mobility surrogate. On thermal cap G≤O(R²/κ) also holds, but no relative tail needed for displayed global lower.

## Even uniform comparability cannot recover original source automatically
Finite positive comparator on excited two-dimensional space D=diag(ε,1), M=D^1/2 [[1,r],[r,1]] D^1/2, fixed 0<r<1, so (1−r)D≤M≤(1+r)D uniformly. Take F=(1,−√ε/r). Then (MF)_low=ε−ε=0, while F has unit weight at ε. Even strengthening to uniform comparison cannot establish a bound on original low spectral projection from controlled derivative MF; high-low mixing cancels it. Moreover ||D^-1/2 MF||²=ε(1/r−r)², bounded, and twice D derivative inverse fifth paid, while original F inverse fifth≥ε^-5. Add an independent fixed positive-energy component with F amplitude1 and M=D=1, yielding uniformly NONZERO derivative inverse-first and ordinary first moment, still arbitrary low original weight. This is only a finite positive form/moment negative control, not actual Wilson or continuum. It isolates exact missing cross-band suppression. Maxwell massless and log-soft controls likewise remain. The next step must address off-band source cancellation or actual physical covariance, not optimize frame exponents alone.
Independent referee checked weighted IBP/Bochner sign and trace-based upper Hess. Root derived sharper tangent determinant and validated exact quaternion matrix identity.

## Near-commuting color gradient exclusion
At each e select two incident plaquettes with distinct private outward links. In fixed U frame let a,b be their imaginary quaternion vectors, G_color=κ²|a×b|². Under two private reference Haar factors radii r,s have finite negative second moments (density ∝r²/√(1−r²)); independent directions S² have P(sin²θ≤t)≤Ct on 0≤t≤1. Thus reference event volume ≤C ε/κ² uniformly in other links. Apply 6D H1→L³ with exponent1/3 to actual W_e gradient wavefunction and same weighted IBP:
 Σ_e Eμ[1_{G_color≤ε}|w_e|²]≤C ε^(1/3)κ^(1/3)(1+κN+δ) S.
At fixed side ε=a^K, K>9, relative→0. This pays gradient-weighted near-commuting degeneration, not the actual neutral physical energy; the face-Hodge obstruction persists. Neither this bound nor determinant version licenses discarding hot curvature gradients. Fixed thermal caps were not used, and no uniform/polylog-only exponent is asserted because the explicit N cost cannot be discarded.

## Falsifier of thermal probability→relative thermal gradient estimate
On circle μκ∝exp(κ cos2θ), h=1−cos2θ, Dκ=−(2κ)^−1 μ^-1∂(μ∂), choose first positive Neumann-Dirichlet eigenmode on [0,π/2] extended evenly and anti-periodic by π. Rayleigh trial changing sign only in width κ^-1/2 near saddle gives λ≤poly(κ)e^-2κ. On quarter u>0 decreasing, exact
 u'(θ)=−2κλ μ(θ)^−1∫_0^θ μ(s)u(s)ds.
Normalization gives uniformly bounded max u: on [0,κ^-1/2] monotonicity and ODE yield u≥u(0)(1−Cλ), and well cap has mass≥c. Thus span{1,u} retains ordinary thermal tails Eμ|v|²e^{cκh}≤C||v||², with uniformly bounded scaled log-Hessian. But for h≤h0<2, ODE+Cauchy and μ^-1 integral estimate ∫_{h≤h0} μ^-1 ≤Cκ^-1/2 e^{κ h0} imply ratio
 Eμ 1_{h≤h0}|u'|² / Eμ|u'|² ≤ C κ λ ∫_{h≤h0} μ^-1 ≤polyκ e^{−κ(2−h0)}→0.
Thus almost all normalized ground-gradient energy can occur in exponentially rare hot saddle despite all ordinary low-state probability tails. This is a genuine local diffusion comparator (not a Yang–Mills assertion), so no generic conversion of thermal probability into relative hot gradient control. The global Haar determinant argument above deliberately avoids that false step. Actual cold-relative gradient improvement would require Wilson-specific dynamics excluding such bottleneck behavior.

## Stronger finite-regulator comparison by sequential private-link Sobolev
No need to multiply joint 12D sublevel costs. For d2=dist(A2,span A1), d3=dist(A3,span A1,A2), d4=dist(A4,span A1,A2,A3), exact |det A|=d2 d3 d4. Conditional on all except private link of A_i, Haar tube volume of d_i<r is ≤C r^(5−i) (codim 3,2,1; when previous vectors are degenerate the codim only increases; formula away from null dependent sets suffices). 3D H1→L6 gives exponent2/3 on each factor. Sum gradient-state H1 bounds for chosen private f_i:
 Σ_e Eμ[1_{d_i<r_i}|w_e|²]≤C A_0 r_i^(2(5−i)/3) S,
 A_0=κ(1+κN+δ).
Choose r2=(C'A_0)^−1/2, r3=(C'A_0)^−3/4, r4=(C'A_0)^−3/2, constant C' large so union absorbs at most half total gradient S. On complement determinant≥c A_0^−11/4. Sharper global tangent lower gives finite-regulator coherent form
 〈u,D_Ku〉≥c κ A_0^−11/2 〈u,Du〉,
uniform all u∈Pδ. Thus at fixed physical side κ log, N≈a^-3, lower factor ~a^(33/2)κ^-10 (up to side constants), still tends to zero and cannot establish physical threshold. This is a direct low-band relative coercivity result, not just rare-state suppression. A hypothetical volume-independent upper Hess would allow polylog-only losses, but is NOT established; semiconvex lower has opposite Bochner sign. We explicitly retain N rather than promoting unsupported volume-independent/polylog claim.

## Adaptive max-wedge improvement using relative codimension-one/two tubes
A stronger genuine comparison avoids small d2 itself. Choose first pair among four staples to maximize wedge length d2=|A1∧A2| (finite union of ordered permutations). For sorted eigenvalues λ1≤λ2≤λ3≤λ4 of S_A, e2(S_A)=Σ_{i<j}|A_i∧A_j|²≤6d2², so λ3λ4≤6d2² and λ1λ2≥(d3d4)²/6 by determinant Gram-Schmidt. For any central U and unit tangent v, G(v,v)=|AᵀU∧Aᵀv|²≥λ1λ2. Use this estimate on nonzero determinant; limiting degenerate case is harmless. No central cap, radial probability or tiny d2 stiffness loss.

For d4<r (tube around codim-one equatorial S² in S³), normal coordinate fixed-radius charts and one-dimensional inequality sup|f|²≤C||f||₂(||f||₂+||f'||₂) give integrated tube mass ≤Cr(||f||₂²+||f||₂||∇f||₂), by Fubini and Cauchy over tangential coordinates. For d3<r (codim-two great circle), normal two-dimensional disk charts, L4 Gagliardo–Nirenberg ||f||₄²≤C||f||₂(||f||₂+||∇f||₂) and disk area Hölder give same estimate after tangential integral. Fixed tubular charts/cutoffs have uniform constants by rotational invariance. Apply conditionally on each private link with other staples frozen, componentwise W_e, sum over e and finitely many permutations (max-pair choice need not be measurable under one private integration: simply overbound by union). Cauchy over e and private reference gives relative cost
 Σ_e Eμ[1_{d3<r or d4<r for selected pair}|w_e|²]≤Cr (1+sqrt(A_0)) S,
 A_0=κ(1+κN+δ).
Choose r=c0 A_0^-1/2 with c0 fixed sufficiently small; remove at most S/2. On complement M≥κ(d3 d4)²/6≥c κ A_0^-2. Thus the improved actual finite-regulator comparison is
 **c κ/[κ²(1+κN+δ)²] 〈u,Du〉 ≤ 〈u,D_Ku〉 ≤ Cκ〈u,Du〉, φu∈Pδ.**
At fixed side scaling this is of order a^6 κ^-3, still vanishes (do not claim Cκ-only loss). Genuine relative-gradient comparison on the entire low band, not a useful physical positive threshold. Even uniform comparability alone is specifically falsified by cross-band source counterexample above. Therefore next priority is actual source overlap/cross-band dynamics, not further reducing determinant exponents.
