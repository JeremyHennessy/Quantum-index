# The actual retained Wilson score reduces to a transported quadratic exterior statistic

December 4, 2026 UTC • Track A C/D1 • base `761610b7d07224db4002fe15360b22f8c44548e7`. The [retained-score localization](2026-12-04-wilson-retained-temporal-mean-localization.md) uses an auxiliary free segment and a worst-case endpoint likelihood cost. Here an actual-boundary two-copy comparison first reduces the local *conditional* problem to O(log β) time slots with no such cost. A nonflat quaternion chart then computes a specific leading quadratic exterior score, with no small adjoint connector-angle assumption. This does not estimate its ambient covariance.

## 1. Use two actual boundary draws, not a free-path likelihood ratio

On the same nonaliasing homogeneous periodic SU(2) Wilson pages with the [marked-action hypothesis](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), retain every link E except one spatial link trajectory X_i. For central site t form a circular segment J=[t−R,t+R] with 2R+3≤N, and let E⁺ retain E and all outside trajectory variables. The two actual endpoint values are the only extra variables entering its conditional window law. For one specified incident spatial face at t let H=β(1−Re Tr(U_p)/2).

Given E, draw two independent actual outside histories B,B′ from E⁺|E, and then actual conditional window copies given (E,B) and (E,B′), respectively. Unconditionally each replica is the original Wilson law. For fixed E,B,B′ the interior spatial fields and temporal connector maps agree; only the two endpoint factors can differ. Use the [same positive two-copy bond expansion](2026-12-04-full-strength-wilson-temporal-score-innovation.md) on the internal temporal bonds. The signed difference of marks cancels under swapping the active component of t unless it meets the first or last vertex. Thus, averaging the second boundary draw conditional on the first, the exact difference
```
E[H|E⁺] − E[H|E]
```
is the conditional expectation of the two-copy signed difference supported on that endpoint-connection event.

For each temporal bond its swap cost in the two copies is controlled by the four spatial face deficits against the **same** fixed reference side target at its two endpoints. Indeed bound the difference of the two copy link values by the two deviations from that target; connector orthogonality and Cauchy–Schwarz give the bound even on arbitrarily nonflat connectors. On a specified simple arc the spatial reference marks are distinct; their joint exponential budget comes from the original marked-action theorem and Cauchy–Schwarz across the two true marginals. With a fixed sufficiently large thermal threshold, a positive fraction of bonds have conditional vacancy bounded below except on an exponentially small actual event, just as in the original temporal score proof. The probability that either length-R arc connects is ≤C exp(−cR). Conditional Jensen and Hölder now give
```
 ||E[H|E⁺]−E[H|E]||_p ≤ C_p exp(−c R/(2p)).
```
No artificial-boundary density ratio is paid. Unlike the earlier free-segment result, this step still uses the original random boundary values in E⁺. They will be removed only from the leading quadratic calculation, at its lower accuracy.

## 2. Typical relative inputs and exact connectors

At every slot choose a reference spatial target A_i using one genuine side face and write X_i=A_i z_i. The other spatial plaquette targets become h_(ij)=A_i^* A_ij, j=1,…,4. The exact temporal isometry in this moving frame is P_i (coming from the true temporal connectors). Put g_i=P_i(1), factor P_i=L_(g_i) T_i where L is left multiplication and T_i fixes 1; on imaginary vectors T_i induces an orthogonal R_i. Do not replace R_i by identity or expand it in a small angle. At the two ends use the actual boundary targets obtained by transporting the fixed outside links into the respective end frames.

Each relative chord |h_(ij)−1|, |g_i−1| and each relative end-target chord is at most a sum of two or three ordinary observed plaquette chords: for example bound |P_i(1)−1| by the actual temporal defect chord |z_i−P_i z_(i+1)| and the two reference chords |z_i−1| and |z_(i+1)−1|. Hence the marked-action single-face moment and a union bound over L=2R+1=O(log β) slots give a good E⁺ event of probability ≥1−C_M β^(−M) for any fixed M: every relative chord is ≤C_M sqrt(log β/β). The good event concerns only E⁺; the use of the actual X in the triangle estimates is only to bound its probability. This does not prescribe or flatten the actual transported R_i.

## 3. Conditional Gaussian approximation on that event

Use real-positive local charts z_i=(sqrt(1−|x_i|²/β),x_i/√β). On max_i |x_i|≤β^(1/40) set a_(ij)=√β Im h_(ij), b_i=√β Im g_i and c_± analogously for the true end targets. The leading scaled action is exactly the quadratic
```
 E_G(x) = 1/2 Σ_(i,j) |x_i−a_(ij)|²
        + 1/2 Σ_(i internal edges) |x_i−R_i x_(i+1)−b_i|²
        + 1/2 |x_left−c_-|² + 1/2 |x_right−c_+|².
```
For spatial and temporal factors use β(1−z·w)=β|z−w|²/2 for unit quaternions. The linear imaginary term in g_i T_i(z) is (b_i+R_i x)/√β; multiplying the two imaginary displacements gives an error O(β^(−1+2/40)), and the real-coordinate squared chord contributes no larger error. Thus the total action differs uniformly by C L β^(−1/2+3/40). The chart Haar Jacobian divided by its constant is (1−|x_i|²/β)^(-1/2) per site, so its product logarithmic error is O(L β^(−1+2/40)). The mark itself is |x_t−a_mark|²/2 with uniform additive error O(β^(−1/2+3/40)), and both capped marks have size O(β^(2/40)).

For the genuine conditional law on good E⁺, the spatial factors alone give a lower bound c β Σ_i |z_i−1|²−C L log β on the scaled action. Integrating over fixed-radius x chart balls at every site lower-bounds its partition (up to constants) by β^(−3L/2) exp(−C L log β), using the genuine boundary factors and all side inputs in the good event. Consequently the complement of the chart cap has conditional probability ≤exp(−c β^(2/40)+C log² β); the bound pays outside factors even on the real-negative hemisphere. The true score there is bounded by 2β. For the Gaussian, K, the block precision, has four on-site mass units, plus the transported open-chain Laplacian and the two end diagonal terms. Block row diagonal dominance gives a uniform inverse sup row-sum bound and Gaussian mean O(sqrt(log β)); the Gaussian tail of the cap and its quadratic moments are likewise negligible. Comparing the two normalized cap densities (including the Haar Jacobian and **both** normalization integrals) now costs at most
```
 C L β^(−1/2+5/40) = O(β^(−1/3))
```
for the mean mark when L=O(log β). In particular the result does not substitute pointwise convergence of the conditional measure for a running-normalized observable estimate.

## 4. Remove the true boundary terms from the Gaussian, not from the Wilson path

Let K₀, μ₀ be the precision and mean obtained by dropping just the two end-target squares in E_G. The inverse of either open precision has entries bounded by C 3^(−|i−j|): split it as diagonal D minus transported off-diagonals, use the block sup row norm ≤1/3 for D⁻¹ times the off-diagonal part, and note that powers shorter than |i−j| do not connect. Adding the end terms changes the RHS and precision only at the two ends, each RHS change of size O(sqrt(log β)) on the good event. The inverse or resolvent identity therefore changes the middle mean by O(3^(−R) sqrt(log β)) and its covariance by O(3^(−R)); the change in the middle quadratic expectation is O(3^(−R) log β). Rotating the open Gaussian chain's local imaginary frames removes the edge rotations from the precision only, so the central covariance block is a scalar multiple of I₃. The result is an E-measurable statistic
```
  Q_t(E) = 1/2 Tr[(K₀⁻¹)_(tt)] + 1/2 |(μ₀)_t − a_mark|² .
```
It uses only the genuine local side data and connector transports. The conditional chart estimate and geometric inverse show that the actual E⁺ conditional mean differs from Q_t by O(β⁻¹/³)+O(3^(−R) log β) on good E⁺. On the exceptional event, the exact H is bounded by 2β, and the proxy by C(1+β), since relative imaginary vectors are always of size at most √β and the inverse sup row sum is uniformly bounded. For each fixed p, choosing M and R=C_p log(2+β) large enough, and combining with section 1, yields
```
 ||E[β(1−W_t)|E] − Q_t(E)||_p ≤ C_p β⁻¹/³ .
```
The result also applies to the sum over the four side faces by linearity. In particular the answer is not just a constant thermal term: it retains the actual transported inhomogeneous quadratic means as well as the variance term without knowing their ambient distribution. At logarithmic running the error is inverse logarithmic, not an arbitrary mesh power. It is **not** enough for a power-of-mesh renormalized stress trace and does not establish decay of two separated retained means. The next meaningful test is to bound the genuinely correlated transported quadratic forms in the original exterior law (with source normalization), not just improve the conditional integration.

Independent internal review verified the two actual replicas, the common-reference arc bound, the action and cap error, and the Gaussian endpoint removal. [Exact arithmetic fixture](verify-actual-wilson-retained-score-gaussian-closure.mjs) checks 58,037 quaternion chord and Gaussian Neumann-support/row-sum identities. Not a four-dimensional Monte Carlo evaluation or external peer review.
