# Actual conditional angular cross: exact static locality, nonzero Wilson dynamic cross, and curvature-scale Gaussian falsifier
2026-12-30 00:00 UTC cycle; base 2c23dd421715ab455b1497f8d96dcafac0527bb6. H original compact SU(2) Wilson Hamiltonian, φ actual positive ground state, μ=φ² Haar; δ native low spectral cutoff. Last cycle paid trace-conditioned angular mixed score identity and finite-volume relative mobility. This cycle tests whether exact angular innovation equal-time orthogonality transfers to physical-frequency response.

## 1. Exact static mixed locality and dynamic derivative terms
For e's four private exterior links and four exact traces H'_e (23:30), F_e=κ T_ext, m_e=Eμ[F_e|H'_e], G_e=F_e−m_e. For all original plaquette V_p not touching any private link, V_p is H'_e-measurable, as are all four marked exact traces even when they touch the private links. Hence Eμ G_e(V_p−EV_p)=0 EXACTLY for those p. The remaining at most fixed many adjacent plaquettes are controlled by local thermal L²; finite row and column incidence gives |〈Σ q_e G_e, Σ r_p (V_p−EV_p)〉|≤C||q||₂||r||₂. No global m0 bound on ΣG_e or independent fields assumed. All separated static cross between actual six-edge source and original magnetic V is in retained m_e. For homogeneous complete signed scalar off-vacuum J=2(V−EV), same static mixed locality, up to factor2.

At a distant link f outside private support and all trace constraints, coordinate derivative of the conditional mean is exactly
 X_f m_e=2 Eμ[(F_e−m_e) X_f logφ | H'_e].
This uses H'_e conditional reference product angular law, fixed radii and frames unaffected by f, actual normalized conditional density. For remote plaquette p with supports disjoint from F_e and H' defining coordinates, weighted Dirichlet gives
 〈m_e,D V_p〉=½ Eμ Σ_(f∈p,a) (X_f m_e)(X_f V_p)
             =Eμ Σ_(f∈p,a) G_e (X_f logφ)(X_f V_p),
where X are g-unit Haar-skew frame coordinates. In contrast 〈F_e,D V_p〉=0 by disjoint gradient supports, so 〈G_e,D V_p〉=−〈m_e,D V_p〉. This exact dynamic cancellation retains exterior-dependent score. Equal-time conditional orthogonality does not remove the first derivative or spectral cross. Prior angular mixed Hessian/score identity controls a thermal-weighted conditional response, not its ambient infrared decay.

## 2. Actual compact Wilson strong-electric counterexample, not Gaussian
Use fixed periodic spatial lattice side L≥6, adjacent distinct p,q sharing one edge. Work rescaled h=κH=T0−εΣ_r a_r plus irrelevant constant, T0=−Δ_round/2, ε=κ², a_r=½Tr P_r. At ε=0 product Haar ground=1, T0 a_r=6 a_r. Analytic perturbation of isolated vacuum on fixed finite compact lattice yields φ_ε=1+εφ1+O(ε²), φ1=(1/6)Σ_r a_r, real normalized; bounded potential smooth, analytic expansion also on fixed Sobolev orders. Let t6=½Tr(PQ^-1), six-edge contour, g=a_p a_q−t6 (=negative relative imaginary-color dot), H' is four private exterior + exact trace radii. In Haar the angular mean of g=0, G_ε=g−E_{μ_ε}[g|H']=g+εg1+O(ε²) in L²; ratio conditional positive density near1 uniform on fixed lattice. f=a_p is H'-measurable, so static 〈G_ε φ_ε,f φ_ε〉=0 identically. Centering f at mean does not affect because G_ε conditional mean zero.

Exact shared-edge recoupling into singlet/adjoint:
 a_p a_q=B+(1/4)t6,
 T0 t6=9t6, T0 B=13 B,
 ||t6||²=1/4, ||a_p a_q||²=1/16, ||B||²=3/64.
Proof: Haar integration over shared link gives ¼ tr-normalized staple contour (unit quaternion second moment 1/4), remaining pair of fundamental shared carriers projects only to adjoint; six outside fundamental edges contribute9 and shared adjoint contributes4. Private links give independent Haar trace squares. Orthogonality of the two sectors. Thus g=B−3/4 t6. Link-center parity implies only r=q in φ1 contributes to matrix element with f and g_E: exterior parity of g is combined p,q; f adds p.

With D_ε=h−E0(ε), D_ε f φ_ε=[T0,f]φ_ε. Differentiate static cancellation to remove g1. The first relative moment derivative is
 ∂_ε〈G_ε φ_ε,D_ε f φ_ε〉|_0=〈g,(T0−12)(fφ1)〉
 =(1/6)[(13−12)(3/64)−(3/16)(9−12)(1/4)]=1/32.
Hence actual original conditional angular innovation has nonzero dynamic cross with its OWN fixed trace for all sufficiently small κ, although static cross exactly0. For sum of all six pairs of a four-staple star versus f, three containing p each contribute1/32; remaining center-parity matches would require four distinct elementary plaquettes forming closed mod2 surface (not possible on side≥6). First relative moment derivative3/32. No assertion for distant p in this perturbative example.

More strongly exact first-order Euclidean time dependence: define A_13=〈g_13,fφ1〉=1/128, A_9=−1/128, E'_0(0)=0. Duhamel derivative of e^-tD adds 6 A_E ∫_0^t e^-E(t−s)e^-6s ds. Static cancellation removes left-derivative contribution −e^-6t Σ A_E. Sum:
 C_ε(t)=ε/128[(e^-9t−e^-6t)+(e^-13t−e^-6t)/7]+O_t(ε²).
Strict negative leading for every fixed t>0, derivative −ε/32 at t=0. Finite-regulator original isolated gap and analytic reduced inverse imply for integer k≥1 cross inverse moment
 ε/128[(9^-k−6^-k)+(13^-k−6^-k)/7]+O(ε²).
In particular k=5 nonzero negative. Native H inverse power multiplies κ^k (as h=κH); change to original V and F adds known sign/κ factors but not zero. This IS actual compact Wilson H, only strong-electric κ→0 fixed volume, not weak-coupling continuum. It falsifies universal dynamic trace orthogonality independent of coupling, not asymptotic IR suppression. Root independently reconstructed recoupling energies, signs and Duhamel factors; Track A independently derived.

## 3. Fixed-volume actual strong-electric spatial order for complete dynamic mixed cross
At same rescaled h=T0−εΣa with small ε, log vacuum l_ε=Σ_{n≥1}ε^n l_n plus scalar normalization. Ground equation
 T0 l=E(ε)+εΣa+½|∇round l|².
Thus l1=Σ a/6; for n≥2 solve T0 l_n=E_n+½Σ_{j=1}^{n−1}∇l_j·∇l_(n−j). Inductively each nonconstant term l_n cylinder is supported on a connected cluster of ≤n elementary plaquettes: gradient dot only for shared link, and after subtracting each term's Haar mean, inverse T0 preserves its exact cylinder support by product heat-kernel invariance and fixed finite compact gap. Constants irrelevant. Ground generator D_g=T0−∇l·∇ (round metric for rescaled h). Taylor u_n(t) coefficients of e^-tD_g a_p satisfy
 ∂t u_n=−T0 u_n+Σ_{j=1}^n ∇l_j·∇u_(n−j), u0=e^-6t a_p, u_n(0)=0 for n≥1.
Heat Duhamel preserves cylinder support and gradients attach overlapping clusters. Thus u_n(t) supported as sum of cylinders on clusters connected to p with at most n+1 plaquettes. Let d be adjacency-graph distance from p to any plaquette touching four private links of the angular block (plaquette adjacency by shared link). For n<d, every cylinder u_n H'-measurable. Actual conditional G_ε annihilates it EXACTLY under actual μ_ε; no approximation to conditional density. For fixed finite volume t, analytic original parabolic semigroup (bounded potential perturbation conjugated by analytic positive smooth ground) implies
 〈G_ε,e^-tD_g a_p〉_{μ_ε}=O_{L,t}(ε^d).
This genuine strong-electric spatial Taylor-order estimate goes beyond local falsification, but constants and convergence radius not uniform in volume/time, and ε=κ² grows rather than shrinks on required weak-coupling path. Do not extrapolate to physical continuum. It supplies a rigorous interacting small-κ negative/positive benchmark for dynamic cross.

The same spatial order holds for inverse k at fixed finite volume, including k=5: solve D_g w=a_p−μa_p modulo constants with Haar-mean-zero representative. At order n, T0 w_n=Σ_{j≤n}∇l_j·∇w_(n−j)−constant; zero mean subtraction preserves cylinder support and inverse T0 stays cylinder. Iterate k times (constant representatives change no centered pairing with G). Analytic reduced resolvent by isolated finite-volume gap at ε=0, so mixed inverse moment O_{L,k}(ε^d), not uniform physical gap. Longer-loop pair source 2κ(1−t6) conditional innovation equals 2κ G_ε because a_pa_q fixed; original V_p=κ(1−a_p) centered=−κ f_c. Thus actual pair F−V cross is −2κ² times C_ε at rescaled clock (native inverse k adds κ^k), reversing sign but preserving exact static zero and nonzero dynamic leading term.
