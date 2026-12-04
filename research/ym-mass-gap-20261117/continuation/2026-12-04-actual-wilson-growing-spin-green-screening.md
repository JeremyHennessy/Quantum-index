# Actual Wilson auxiliary transport screens every admitted nonzero spin, not spin zero

December 4, 2026 UTC · Track A / C · base `f9ff8cbe38060cfad418f2a70495ed649b70bd5c` · separate internal mathematical review. We test whether the [adjoint auxiliary Green estimate](2026-12-04-actual-wilson-adjoint-covariant-green-screening.md) is specific to spin one or can reach the tensor sectors appearing when multiple non-Abelian lines are combined. Small holonomy and joint original-law marked-face control extend it to all nonzero spins up to a growing cutoff. **Spin zero remains exactly unscreened in this auxiliary comparison.** This is not a theorem about the Wilson Hamiltonian or a claim of novelty.

## Setting and result

Use the same compatible nonaliasing original compact SU(2) pages, Wilson Gibbs law, fixed physical box and clock, β→∞ and β≤C log(1/a). At each site take the irreducible spin-j carrier with its unitary representation ρ_j, allowing half-integer j. On a full spatial slice or on the full four-dimensional page define the dimensionless auxiliary connection form
    
    Q_j(v) = Σ_(x,μ) ||v_x−ρ_j(U_(x,μ))v_(x+μ)||² = ⟨v,L_j v⟩.
    
For some fixed small ε>0 take all 1/2≤j≤J, J the largest half-integer ≤ε√β. Then for every p≥1, q>0 and fixed physical separation δ>0, there is C_(p,q,δ) such that, for sufficiently small a and dist(x,y)≥δ/a,

    || sup_(1/2≤j≤J, μ≥0) ||(L_j+μI)^(-1)(x,y)||op ||_(L^p(W)) ≤ C_(p,q,δ) a^q.

Inverses at μ=0 exist almost surely for this finite family. All constants can depend on the marked-action and frame theorems and physical-page bounds, not on a or the particular admitted j. The result uses the original measure unchanged.

## 1. Local defect from curvature; resonances and the growing-spin restriction

Write each of the three actual based spatial plaquettes as A_l=cos θ_l+n_l sin θ_l, θ_l∈[0,π]. In spin j the eigenvalues of ρ_j(A_l) are exp(2 i m θ_l) for m=−j,…,j (the sign of the Lie generator does not affect the norm). If θ_l≤π/[4(1+J)], then |m θ_l|≤π/4 and |sin(mθ_l)|≥(2/π)|m|sin θ_l. Thus for the Hermitian angular momenta J(n),
    
    Σ_l ||(I−ρ_j(A_l)) v||² ≥ c Σ_l sin² θ_l ⟨v,J(n_l)² v⟩.

The spatial 3×3 matrix S=Σ_l sin² θ_l n_l n_lᵀ has eigenvalues λ₁≥λ₂≥λ₃. The frame minimum in the adjoint result is m_x=λ₂+λ₃, so λ₂≥m_x/2. In orthogonal eigenaxes, J₁²+J₂²=j(j+1)I−J₃²≥j I. The local defect is at least c j m_x ||v||², valid in arbitrary respective axes, without choosing a common approximate diagonalization. Require the angle cap for this step: for spin two, a holonomy rotation with θ=π/2 can have nonzero magnetic weights with eigenvalue one, so a bound based only on distance from the identity or the adjoint frame minimum cannot be assumed across angles.

Choose a good root by requiring βm_x>t and the cap for all three plaquettes. A bad root then either fails the frame test or contains an angle violating the cap. On any prescribed k edge-disjoint packets, the probability of all frame failures is ≤(C_B t²)^k. For a prescribed face violating the angle cap at each root, βh(A_l)≥cβ/(1+J)²≥c'/ε², for sufficiently large β. The original marked-face exponential estimate bounds the probability of the simultaneous marked violations by exp[−k c''/ε²+Ck] (on admissible pages); choosing which of the three faces multiplies this by at most 3^k. Pick t and ε so that each of the two bounds has base at most 1/64. In a path run with k edge-disjoint sampled roots, one of the two kinds of failure must occur on at least ceil(k/2) roots if all k are bad. Union bound over the kinds and the subsets gives ≤2·2^k·(1/64)^(k/2). This step does not assume independence of the two kinds, nor product Wilson links.

Sample every third root on each forward R-run as in the adjoint proof, then union bound over all original vertices. Except on O(V₄ exp(−cR)), every vertex can reach a good root along its forward direction in fewer than R steps. A based plaquette loop telescoping with unitary transports bounds each ||(I−ρ_j(A_l))v_x||² by four times the edge-increment squares on its boundary. Summing at good sites costs bounded incidence. The same directed-path multiplicity (≤R per good root and per directed edge, each of length <R) then gives
    
    ||v||² ≤ C [βR+R²] Q_j(v)

for all admitted j at once, since j≥1/2. On R of order log(1/a) the good-event spectral floor is γ≥c/log²(1/a). The event complements can be made smaller than any prescribed mesh power by increasing the constant in R.

## 2. Polynomial inverse moment on the exceptional event without an artificial mass

Fix an integer k>8p and k deterministic disjoint root footprints (available for small a). Choose two out of the three plaquettes at each root, each with a distinct outer edge not used by any other designated plaquette word (within each common-root packet choose the edge opposite the root along the first positively oriented axis). Conditionally on other links, the 2k private links have joint Wilson density ≤exp(24βk) relative to independent Haar: at most six original factors per selected link, each plaquette energy between zero and two; the conditional normalization is at least the exponential of minus the sum of these possible costs. We do not assert their true Wilson conditional independence. Under comparison Haar each designated A_l is independent Haar, by fixed left/right multiplication and possible inversion on its private link.

For fixed j the angle resonance set consists of θ with sin(mθ)=0 for some nonzero admissible weight m. It has at most C(1+j)² points in [0,π]. Haar has bounded angle density and independent uniform axes. Excluding distance <u from these resonances for both plaquettes and sin(angle between axes)<u (including antiparallel directions) costs at most C(1+j)²u at a root. On the remainder, the sine of every nonzero-weight phase is ≥c u (nearest resonance in [0,π], allowing ties at endpoints), so the defect dominates c u²/(1+j)² times the sum of the two corresponding J(n)² forms. The two-axis frame has second eigenvalue 1−|n₁·n₂|≥u²/2. The same Casimir estimate yields a deterministic local defect bound c u⁴/(1+j). Thus if B_j denotes the maximum smallest eigenvalue of the summed local defects over the k reference roots, then, for s>0,
    
    Pr_W(B_j≤s) ≤ min(1, exp(24βk) [C(1+j)^(9/4) s^(1/4)]^k).
    
Enlarge C to cover the trivially large-s regime. Integrating the negative 2p moment proves finiteness and a polynomial bound in 1/a, uniformly j≤J, because k/4>2p, β≤C log(1/a), and J≤ε√β. Telescoping from the maximizing root over paths of length at most the diameter D gives ||L_j⁻¹||≤C V(B_j⁻¹+D) by the same single-site argument (V sites in the chosen domain). This yields a polynomial L^(2p) bound, also for the maximum over all admitted j by summation; only O(√β) spins occur. Hölder against the common bad-run probability now buys any required O(a^q) exceptional-event error uniformly in μ, including μ=0. No such argument is available for the trivial representation: its local defect is identically zero.

## 3. Off-diagonal decay and the exact scalar boundary

On the good event the spectrum of L_j is in [γ,M], M=4d. For μ≥0 approximate (L_j+μI)⁻¹ by its Chebyshev expansion on [γ+μ,M+μ]. With a₀=γ+μ, b₀=M+μ and r=(√b₀−√a₀)/(√b₀+√a₀), the scalar expansion in the rescaled affine coordinate y∈[−1,1] is (1+2Σ_(n≥1) r^n T_n(y))/√(a₀ b₀). This is the usual geometric cosine series. For endpoints ℓ edges apart powers of degree <ℓ have zero corresponding block. The uniform tail norm is at most 2r^ℓ/[√(a₀b₀)(1−r)]≤2γ⁻¹ exp(−2ℓ√(γ/M)). This also sharpens the elementary Neumann rate of the adjoint proof. Multiplying by any polynomially bounded local source norm preserves the stated arbitrary mesh-power bound. An opposite-half signed reflection budget can be used only for a gauge-invariant norm of a single-slice Green block, as in the adjoint proof, not for a full-spacetime inverse crossing the reflection plane.

Any direct-sum decomposition of tensor powers into spins is respected by this auxiliary covariant gradient and resolvent. The theorem screens the nontrivial spin blocks of an adjoint tensor power as long as its maximum spin is ≤J. The invariant block is **exactly the ordinary scalar Laplacian, for every actual field**, independent of β. In particular the constant scalar is in the kernel; even projecting out constants leaves low spatial Fourier eigenvalues of order a² in these dimensionless units on fixed physical pages, not an order 1/log² floor. This is an explicit obstruction to inferring neutral covariance decay from screening increasingly many color components. A commuting prescribed field also violates the frame hypothesis in integer spin, as expected. None of these auxiliary statements models the physical neutral propagation of the actual Wilson transfer: what remains is the interacting scalar weight of the full physically normalized source, with no demonstrated identification with this inverse or the gapped nontrivial blocks.

## Verification

[Fixture](verify-actual-wilson-growing-spin-green-screening.mjs): 9,600 exact Casimir and resonance-count checks, 51,345 numerical small-angle and Chebyshev-consistency checks. Numerical checks are not original-field samples or eigenvalue certificates. A separate internal referee confirmed the local inequality, the resonance order and parity, use of conditional Haar domination rather than conditional independence, the joint bad-root bound and the absence of a spin-zero conclusion. No external review, production, main or frozen-paper changes. Next: pivot away from color-only coercivity and test a genuinely interacting scalar-sector estimate, rather than further increase the nontrivial irreducible cutoff.
