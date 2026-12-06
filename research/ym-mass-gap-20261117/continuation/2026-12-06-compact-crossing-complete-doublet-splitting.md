# Complete second-order splitting of the rooted compact Wilson neutral doublet

December 6, 2026 UTC · Track A/D1 benchmark · base `f02512789a0503ba0da0843ed1f1de9652d0d7b3`. The previously unpaid direct even rooted geometry has a positive off-diagonal limit. In the fixed pair-spin convention the **complete** off-diagonal coefficient, divided by the Gaussian cluster eigenvalue, converges to a number strictly between **1.559609 and 1.559610**. Consequently the actual first repeated neutral doublet splits at order β⁻¹ for all sufficiently small **fixed** weak-face weights λ>0, with the weak-face limit taken after extracting the β coefficient. No joint asymptotic at arbitrary λ(β), source-weighted infrared estimate or gap follows.

## 1. Midpoint degree and singlet selection

Use the [actual rooted word and BCH polynomials](2026-12-06-compact-crossing-rooted-bch-finite-doublet.md). Write d=y−x, m=(x+y)/2, and let g_i be the *linear* root-path sum at face i. Put A_i=−d_i+2g_i, B_i=2d_i/3−2g_i, and L_i the solved private linear increment. The part of q_i linear in m_i is m_i×A_i and that of r_i quadratic in m_i is m_i×(m_i×B_i). Indeed the two marked opposite midpoint increments occur separated by the reversed negative root word (sum −g_i); apply the rooted BCH recurrence, the sum preceding the final forward word having no midpoint dependence. Each word has at most two midpoint factors, one at each marked increment, apart from repeated factors in the cubic bracket; its cubic coefficient has no pure midpoint term since those marked arguments alone cancel. Thus the full even geometry P₂ has midpoint degree at most two, including the cross-terms between distinct faces in S². In particular its homogeneous midpoint-quadratic piece is the conditional mean of

    ½[Σ_i L_i·(m_i×A_i)]²
    − Σ_i [L_i·(m_i×(m_i×B_i)) + ½|m_i×A_i|²].

The normalized Gaussian endpoint sandwich has independent midpoint and difference modes: at each soft mode the standardized endpoints are X=αU−γV, Y=αU+γV, with independent standard color Gaussians, α²=(1+q)/2, γ²=(1−q)/2. The two hard midpoints can be integrated out, independently of all differences and link residuals. For a mode let H_ij(Z)=Z_i Z_j−δ_ij, r(Z)=tr H(Z). The two soft-mode ket factors are r(X₁)r(X₂)/6 and [3ΣH_ij(X₁)H_ij(X₂)−r(X₁)r(X₂)]/√180. The mixed pairing uses S(X) and T(Y).

A single mode's degree-zero cross contraction of r(X)H_ij(Y) is proportional to δ_ij and contracts to zero against T. Hence both soft modes must expose at least two Wick legs. In degree two of a single mode the single-contraction part of r(X)H_ij(Y) is exactly 4q[α²H_ij(U)−γ²H_ij(V)]; mixed U/V terms cancel after symmetrizing i,j. (The degree-four part is the joint Wick product.) Set s=√λ. A surviving U leg costs at most s⁻½, a V leg in the endpoint factors costs s^½; the physical difference amplitudes are bounded. At most two U legs in total can meet P₂. Total uncontracted degree six, which requires at least four V legs, is O(s). Degree four with fewer than two U legs is also O(s), or zero by parity. The only finite contribution is therefore two U legs **in one soft mode**, two V legs **in the other**, with weights α_k² γ_l². This is a statement about the off-diagonal, not a boundedness assertion for all scalar terms. In particular the potentially divergent midpoint-quadratic leading block with zero difference legs cannot mix the pair spins.

## 2. Tilt calculation and exact sums

Use the 4×13 incidence D, so C=DDᵗ. One-color link residuals conditional on d have covariance I−DᵗC⁻¹D and mean DᵗC⁻¹d. Write a=√11/2, b=√19/2, w₀=(0,1,1,0), w₁=(0,1,−1,0). The bare soft midpoint times √s tends to m^{(k)}=√a_k w_k/2, with a₀=a,a₁=b. The bare difference shift from tilting standardized V_l tends to d^{(l)}=a_l w_l/√2. The difference variance in mode i, in whitened coordinates, is z_i(1−v_i), since 2v_i(1−q_i)=z_i(1−v_i). Thus the total link covariance after the endpoint sandwich converges to

    Γ = I − √2 Σ_h (Dᵗ C⁻¹ h)(Dᵗ C⁻¹ h)ᵗ,
    h = (1,−¼,−¼,1), (1,−¼,¼,−1).

Now replace m_i by m_i^{(k)} u and exponentially tilt V_l by t e (mean shift only). Let ā_i, b̄_i, ℓ̄_i be the means of A_i,B_i,L_i per unit t e under this tilt. In the squared part the quadratic shift of A_i×L_i is zero because both means are collinear; the t² coefficient is the variance of its linear shift divided by two. The overall t² coefficient is G_kl |u×e|², with

    G_kl = ½ Var_Γ(Σ_i m_i^{(k)}(ā_i L_i−ℓ̄_i A_i))
           + Σ_i (m_i^{(k)})²(ℓ̄_i b̄_i−ā_i²/2).

Wick insertion in the difference mode is exactly differentiation of this Gaussian tilt. The double traceless contraction from S/T against |u×e|² is −60 G_kl: |u|²|e|² cancels and −(u·e)² gives −(3·24−12). Include the **minus sign** in the degree-two difference component and γ_l²/s→a_l/2. The limit of the direct geometric off-diagonal is then 80(a₁G₀₁+a₀G₁₀)/√180.

In integer incidence arithmetic,
 
    G_kl = (a_k a_l²/8)[N_kl/(6·209²) − √2 R_kl/(32·209⁴)],
    (N₀₁,R₀₁)=(−1936,338265664), (N₁₀,R₁₀)=(40432,1009205824).

This retains the cross-face part of the squared sum via the full Gaussian variance. Normal-mode covariance entries and scaled soft amplitudes converge by the exact two Jacobi blocks; the higher Wick components above vanish, so no interchange of an infinite Fock or Gaussian truncation is required in the limit.

## 3. Complete coefficient and rigorous sign check

The [spatial contribution](2026-12-06-compact-crossing-doublet-magnetic-quartic.md) tends to √5 ab/9. The [intrinsic contribution](2026-12-06-compact-crossing-doublet-intrinsic-temporal.md) tends to zero. The [odd virtual term](2026-12-06-compact-crossing-virtual-doublet-limit.md) is now enclosed using outward-rounded BigInt intervals and **unnormalized Hermites** (coordinate recurrence H_(n+1)+n H_(n−1), inner-product weights n!), independently of the earlier floating normalized ladder calculation. The limits, rounded here for readability, are:

| Part | Off-diagonal limit |
|---|---:|
| Spatial | +0.8979572153 |
| Intrinsic density and Haar | 0 |
| Direct rooted BCH geometry | +0.7749086760 |
| Odd virtual term | −0.1132559910 |

The combined enclosure uses the exact rational sums, not these displayed decimals. For sufficiently small fixed λ the off-diagonal of the normalized coefficient is greater than 1.5. A real symmetric 2×2 matrix with off-diagonal c has eigenvalue separation at least 2|c| irrespective of its diagonal terms. The actual compact expansion at each such λ has o(β⁻¹) remainder from the fixed-λ result, and vacuum scaling only shifts the normalized block by a scalar at this order. Equivalently the liminf of β times the separation of the dimensionless negative log transfer energies is greater than 3 at each sufficiently small fixed λ. No quantitative uniform β threshold is provided.

[Geometry fixture](verify-compact-crossing-direct-geometry.mjs): exact incidence moment numerators and tensor contraction, independent face-pair covariance expansion, and 256 integer BCH extraction checks. [Outward interval fixture](verify-compact-crossing-complete-doublet-sign.mjs): exact leading integer determinant cancellations, alternate Hermite recurrence, integer-arithmetic enclosure of radicals, all finite virtual terms and combined off-diagonal. Internal reproducible verification, not external review.

## Scope and next test

This closes the cancellation question only for the actual rooted anisotropic **four-face** benchmark. Replacing the nonlinear group geometry by free transverse Maxwell removes the displayed cross products and does not furnish this interacting splitting mechanism; even a split finite cluster would allow an independent low-energy spectator or logarithmically soft states. This result establishes neither that the complete source sees both eigenstates with a controlled weight nor that the split remains uniformly positive under changes of physical volume, source normalization or cutoff. The decisive follow-up is an actual signed source overlap and scaled weight estimate in the split sector (or a demonstrated bridge obstruction), followed by a change of mechanism if the fixed-geometry result cannot transfer. The normalized stress inverse moment and four-dimensional mass gap remain open.
