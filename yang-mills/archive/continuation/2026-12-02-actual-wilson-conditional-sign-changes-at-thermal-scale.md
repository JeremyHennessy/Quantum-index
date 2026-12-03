# Actual Wilson face correlations have both conditional signs at the thermal scale

December 2, 2026 UTC. This tests a possible route to the separated neutral bound: a sign comparison applied recursively to the local conditional measures. Two adjacent faces have both strictly positive and strictly negative **conditional connected responses**, each on a set with probability bounded below in the true weak-coupling Wilson law. This occurs on ordinary local fluctuation scales after excluding very large local action, not just on arbitrarily chosen or unusually rigid fields. It does not establish the sign of the annealed covariance of the two faces or of any separated physical observable.

## Exact conditional covariance tensor

Use isotropic SU(2) Wilson at β≥1 on the compatible bare periodic pages of the [matched scaled-price estimate](2026-12-02-bare-neutral-star-center-fiber-adjoint-reduction.md). At a fixed central link U let q_j, j=1,…,6, be its staples in common quaternion endpoint coordinates; w_j=U·q_j is the real plaquette trace and h_j=1−w_j. Let S=Σ q_j, n=S/|S|, κ=β|S| on |S|>0. Conditional on all links except U, the vMF mean is r_κ n. The central covariance tensor is

    Cov(U | exterior) = (r_κ/κ)(I−n nᵀ) + r'_κ n nᵀ.

Indeed the axial variance is r'_κ, and axial integration by parts on S³ gives κ E(1−(U·n)²)=3r_κ; rotational symmetry divides the transverse variance equally among the other three real coordinates. Thus the distinct local action observables have conditional covariance

    Cov(βh_i,βh_j | exterior)
      = β²[(r_κ/κ) (q_i)_perp·(q_j)_perp
                + r'_κ (q_i·n)(q_j·n)].

The second term is positive for aligned low-action faces, but the signed transverse term can have either sign. Near κ≈6β both terms can contribute at exactly the same order. In particular they cannot be separated by a generic weak-coupling power.

To see the signs, take two designated faces 1,2. For any unit v and fixed imaginary unit I, consider first q_1=v exp(I/√β), q_2=v exp(−I/√β), and q_3=⋯=q_6=v. Then n=v, |S|=4+2cos(1/√β), the perpendicular inner product is −sin²(1/√β), and the axial product is cos²(1/√β). The scaled covariance tends to

    −1/6 + 1/24 = −1/8.

For the second choice all six q_j=v; the corresponding limit is +1/24. Here r_κ→1 and κ²r'_κ→3/2 from the actual radial Gamma(3/2,1) limit after the substitution κ(1−U·n), with the first two moments justified by exponential domination. A perturbation of every q_j by at most η/√β in chord, for small fixed η, preserves each strict sign with a uniform order-one margin at large β. For example, in v coordinates the opposite first-order perpendicular tangents are ±I+O(η) after scaling by √β and subtracting their average. The axis still has q_j·n=1−O(1/β), and |S|=6−O(1/β) uniformly. The aligned case has tangent size O(η).

## The two signs occur with actual nonvanishing Wilson weight

Each of the six central staples has one private far parallel link, at transverse displacement ±e_ν from the central e. On a nondegenerate lattice distinct such positions differ by at least two transverse lattice steps. Hence no ordinary plaquette contains two private pivots (these pivots are parallel), and each pivot affects only one of the six central staples. Given every link other than these pivots, **including U**, the six true Wilson conditional laws are independent. Transport each pivot to the associated central-staple quaternion coordinates through its fixed exterior factors.

Let P be the finite set of all plaquettes containing the central link or any of the six pivots. The matched scaled-price tail and a finite union bound show that, with probability at least 1/2, every price in P is at most K/β for a sufficiently large fixed K. This uses a finite footprint and the original homogeneous law, not a condition that extends to the whole lattice. This event implies the following **exterior-measurable** filling condition:
for each pivot its vMF parameter is at least 3β and, after transport into its staple coordinates, its mode lies within C√K/√β of U.

Indeed if every incident face of the pivot costs ≤K/β, each of its six heat-bath staples lies within √(2K/β) of the original pivot. The axial sum length is then at least 6(1−K/β) by projecting along that pivot, and its normalized mode is within C√K/√β of the pivot. The Haar isometry into the central-staple coordinates preserves the distance. The central-face bound transports the original value within √(2K/β) of U. Although this verifies the implication using the full field, the mode and length assertions themselves involve no pivot and thus are measurable in the exterior of all six. No resampling is conditioned on the full low-price event.

On this filling exterior take v=U and prescribe the indicated six caps for either sign, of radius η/√β. Each cap is at most C(K+1)^(1/2)/√β from its pivot's conditional mode. Since the concentration is between 3β and 6β, the normalized conditional density throughout that cap is at least c(K,η) β^(3/2) (use the radial upper on the partition e^κ times Cκ^(-3/2) and the chord bound). Its Haar mass is at least c η³ β^(-3/2). Thus all six caps occur with conditionally independent product probability bounded below by a positive number independent of volume and β. After averaging the exterior, each conditional sign event consequently has probability bounded below uniformly. The value of the central conditional covariance is a function of the realized q_j only, so the sign event descends to the exterior of the central link without any selection on U in the event being measured.

The same argument works in an actual open-ended Wilson **slab with nonnegative L² endpoint functions** and the same-state low-transfer-band denominator, if the full padded footprint P and pivot links are interior. There one may use the [multi-slice rare-event diagonal bound](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) separately for each of the finitely many faces: the failure probability is at most |P| exp(mu+Cδ−δK) when the identical nonzero endpoint lies in the band [e^(−u),1]. If mu is bounded (e.g. fixed physical extent and u=aE_0), choose K so this is at most 1/2. The endpoint weight is then positive and ignores the pivots, so the same actual vMF conditional laws and filling argument apply. No lower probability statement is claimed for signed path weights or unknown bridge denominators in this extension.

## Decision

A proof of a neutral ambient upper cannot use an entrywise nonnegative covariance assumption on recursively exposed **true local Wilson conditionals**, even after restricting attention to regular thermal-scale local action. Positivity of the entire conditional covariance matrix is not in doubt; using it requires a different argument than imposing a sign on every entry. This is an obstruction to the stated step, not a disproof of any unconditional correlation inequality that might hold after integrating the exterior and accounting for the latent means. In particular positive transfer for symmetric reflected observables remains valid. The signed transverse term can be present in a Gaussian comparator as well; neither conditional sign excludes neutral slow modes, rare relative failures or hidden states. The off-diagonal latent covariance, the physically normalized scalar trace and its missing inverse moment remain unbounded. No gap or literature-priority claim.

Independent internal check covered the tensor normalizations, two limiting coefficients, geometry and actual probability argument. The [radial and local-geometry fixture](2026-12-02-verify-wilson-thermal-conditional-signs.mjs) checks their arithmetic, not annealed covariance.
