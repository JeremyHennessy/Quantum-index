# Relative cross-influence of the projected Wilson action under dense small rotations

Track A C/D1 · base `c000a20e1e6eaa92d54c6270ee3124cea9ad7545`. Integrating the center signs out of the **original isotropic finite-period** Wilson law generates a nonlocal effective log density on projected links. Its mixed relative action for two distant, prescribed link deformations has a genuine original-law weighted bound. The cost of moving to intermediate fields is quadratic in the sum of squared rotation angles, not proportional to the number of links moved. In particular this pays the induced center-sign action for certain dense physical sheets, but not the retained continuous projected transfer or the stress mass moment.

## 1. Exact action and deformation, without a sign convention at zero trace

Let μ be the original compact SU(2) Wilson law, β in the large-coupling range of [ambient center-sign screening](2026-12-19-wilson-ambient-sign-screening.md), with all four periodic sides multiples of eight. Let ν be its push-forward to all SO(3) link coordinates Q, relative to projected product Haar. Write `L_β(Q)=log(dν/dHaar)(Q)`. With any lift U of Q,

    exp L_β(Q) = (2^#links Z)^(-1) Σ_(ζ∈{±1}^#links)
                    exp(β Σ_p ζ_p t_p(U)),

where t_p=Tr(U_p)/2 and ζ_p is the product of link signs around p. Use this finite orbit formula rather than differentiating an absolute trace at its zeros. The density is strictly positive and smooth in local projected charts; different lifts only permute the finite summands. This is the exact lift average of the original measure, in the spirit of [Alexandru–Haymaker, §§2–3](https://arxiv.org/pdf/hep-lat/0009011#page=2), not an independent sign gas.

Let X,Y be prescribed left rotations of distinct sets of links with fixed generators X_e,Y_e in the unit-quaternion normalization. No plaquette may touch both supports. The full rotations are Haar-preserving and commute, including their projected maps. At any regular lift, put a_p=Σ_(e∈p)|X_e| and b_q=Σ_(e∈q)|Y_e|; these are deterministic envelopes for |D_X t_p|,|D_Y t_q|. Differentiating the **original normalized** finite sum gives the exact mixed identity

    D_X D_Y L_β = β² Σ_(p,q) (D_X t_p)(D_Y t_q)
                        Cov_μ(ζ_p,ζ_q | Q).                (1)

The direct Hessian of the bare local action is zero by the disjoint plaquette premise. Independence of the signs is not used. Away from trace zero, the absolute conditional covariance of the orbit characters is four times the absolute covariance of the actual negative-face bits. The zero traces have original projected Haar measure zero; the smooth finite-sum formula extends through them, and the statement below is integrated. Denote that absolute covariance by K_pq≤1. The switched-event bound in the ambient sign theorem before multiplying by t_p,t_q gives

    E_ν K_pq ≤ C u_β^(1/2) [ρ^(dist(p,q)+1)+ρ^(L_min²)]/(1−ρ),

with the same u_β→0, ρ→0 and shortest side L_min; no division by a plaquette trace or restriction to typical lift fields.

## 2. Moving through the original measure costs the squared angle

For a prescribed one-parameter link translation T_t, with generators Z_e on any finite set, let S(U)=βΣ_p t_p(U). Along each flow, |(d²/dt²)t_p(T_t U)| ≤ (Σ_(e∈p)|Z_e|)² by the quaternion product rule, also for reversed links. Summing, each of the at most six plaquettes per link and four links per face gives |S″|≤24β||Z||₂². Thus the central second difference, of lattice spacing one along T, obeys `2S(T_(-1)U)−S(U)≤S(T_(-2)U)+24β||Z||₂²`. Using Haar preservation and the actual normalization,

    ∫ [d(T_1*μ)/dμ]² dμ
        = Z^(-1) ∫ exp(2S(T_(-1)U)−S(U)) dHaar(U)
        ≤ exp(24β||Z||₂²).

The projected density ratio is the conditional expectation of the full ratio under Q, since T commutes with projection. Jensen gives the identical square-moment upper bound in ν. This is a deterministic left/right translation calculation, not an estimate on sample-dependent gauge registrations or source-conditioned changes of the measure. The quadratic cost uses the true compact path action without assuming flat fluctuations.

For T=translation by sX+tY, 0≤s,t≤1, disjoint supports give ||sX+tY||₂²≤||X||₂²+||Y||₂²=:M². Cauchy–Schwarz and K_pq≤1 now imply, uniformly throughout the deformation,

    ||K_pq∘T||_(L²(ν)) ≤ exp(6βM²) (E_ν K_pq)^(1/4).

The fourth root is deliberate: the first price changes measure, and the second takes an L² norm; no independence or unweighted probability replacement of a marked term has been asserted.

## 3. The relative rectangle and the unchanged signed source

Define the relative rectangle

    Ξ(Q)=L_β(T_X T_Y Q)−L_β(T_X Q)−L_β(T_Y Q)+L_β(Q).
    R(Q)=exp Ξ(Q).

R is the ratio of the two exact density products. By commuting flows, integrate (1) over the square in s,t, keeping the original ν. Let D be the smallest dual face-adjacency distance between the affected plaquette sets, and let V₄ be the original number of four-dimensional sites. For ρ≤1/2, the four-dimensional polynomial ball count and the preceding entrywise bound give a symmetric row and column cost `C u_β^(1/8) (ρ^((D+1)/8)+V₄ρ^(L_min²/4))` for the restricted separation kernel. For the first term absorb the polynomial shell count in half the exponential; the second is the genuine periodic winding term. Schur summation uses ||a||₂≤√24||X||₂ and similarly for Y. Consequently

    ||Ξ||_(L²(ν)) ≤ C β² exp(6βM²) ||X||₂||Y||₂ u_β^(1/8)
                       [ρ^((D+1)/8)+V₄ρ^(L_min²/4)].       (2)

This is a relative-density estimate as well: the conventional bounded defect `min(1,|R−1|)` is ≤(e−1) min(1,|Ξ|). For any unchanged signed Wilson mark F with finite original norm (including a physically normalized linear combination of time/spatial plaquette marks), `E_μ[F Ξ(Q)]` and its bounded-defect counterpart are bounded by ∥F∥_(L²(μ)) times the right-hand side of (2), up to the constant e−1. This follows by retaining the **actual** conditional amplitude E[F|Q] and Cauchy–Schwarz, not replacing F by its absolute component packet or declaring its conditional mean small. It bounds the signed mark against this particular cross-influence of the effective action. It does not claim to be the entire connected marked covariance.

At bounded nondegenerate physical aspect ratio with spacing h, well-separated fixed physical supports have D≥c₀/h and V₄ polynomial in h⁻¹. For sufficiently large β the cited estimate yields ρ≤exp(−c_*β) with a fixed c_*>0. Thus (2) permits **dense prescribed rotations on physical three-dimensional sheets**: if the number of links is ≤C₀ h⁻³ and each angle ≤ε h, then M²≤C₀ ε²/h. Choose ε small relative to the physical separation and c_* so that 6M²≤(c_*/16)(D+1). Both terms in (2) then decay faster than any polynomial on the explicit logarithmic β path, with a corresponding statement for bounded-polynomial source norm. This is not the hypothesis that every noise variable in an ancestral chain is small. The restriction to prescribed rotations matters; the argument gives no source-weighted change-of-measure bound for an adaptively gauge-aligned swap, nor does this angle budget automatically cover a full four-dimensional bulk slab.

## Decision

This controls a genuinely interacting contribution from integrating center signs in the exact weak-isotropic law, at finite deformation and without an absolute total-variation approximation of the full field. It shows where that nonlocal action contribution can be neglected **for this signed paired-deformation test**. It does not compare original and swapped full neutral backgrounds, suppress the continuous SO(3) dynamics, bound low physical Bohr frequencies or establish the inverse fifth. In Maxwell, which has no center-sign term, the entire response can survive while this type of error is identically zero; hidden low-energy, logarithmically soft and coherent continuous modes likewise are not excluded. Next use the reduced problem to test the continuous projected contribution itself, not a larger catalog of center symmetries. 

[Independent fixture](verify-wilson-relative-projected-action-cross-influence-2026-12-20.mjs) has 30,994 exact orbit covariance, normalized density-ratio, projection and geometric row checks. Finite fixture arithmetic does not model the Wilson spectrum; the compact Taylor, signed orbit and original-law switching estimates provide (2). No scientific-priority or physical threshold claim.
