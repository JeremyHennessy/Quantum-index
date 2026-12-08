# The constant-mode compact Wilson sector has a logarithmic quartic scale and a coherent action plateau

December 8 UTC · Track A C/D1 · A falsification of dropping curl-invisible directions solely because the flat quadratic projector does not see them. This is a **restricted constant-link integral with its own measure**, not a statement about probabilities or correlations in the unrestricted periodic Wilson law.

## Exact reduction before any asymptotics

On a periodic N⁴ lattice put the same SU(2) link U_μ at every site in direction μ. This fixes a representative on an explicitly selected subspace; integrate the four U_μ with their four Haar measures (not a conditional distribution under the full Wilson ensemble). For a fixed 0<δ<1, restrict to a neighborhood of the central identity tuple by taking real parts positive and the twelve imaginary coordinates X=(u_1,…,u_4) in the Euclidean ball of radius δ. The density w on the chart is smooth with positive value w(0)=(2π²)^(-4), with w(rω)=w(0)+O(r²). Any sign of a central tuple gives the same local result.

Write a unit quaternion as (a,u). Quaternion multiplication gives
    1−Re(U_μ U_ν U_μ^* U_ν^*) = 2 |u_μ × u_ν|²
exactly. Thus the full compact Boltzmann exponent on this subspace is t S(X), with t=βN⁴, S=2Q and Q=∑_{μ<ν}|u_μ×u_ν|², not just an assumed quartic approximation. Constant link tangents have zero linear curl here. The quartic valleys are precisely rank ≤1 in the real 3×4 coordinate matrix. The known critical-dimension background for reduced bosonic integrals is [Austing and Wheater, The Convergence of Yang–Mills Integrals](https://arxiv.org/abs/hep-th/0101071); the restricted compact Haar normalization and moment calculation below do not use a claimed novelty of that critical phenomenon.

## Rank-one normal integration controls the critical logarithm

On S¹¹ the zero locus is the smooth compact embedded manifold M=(S²×S³)/{(u,v)∼(−u,−v)}, sent to uvᵀ. Its inherited metric is the product metric, because the tangential summands (du)vᵀ and u(dv)ᵀ are orthogonal and have their original norms. Its volume is (4π)(2π²)/2=4π³ and it has normal dimension 6. A normal displacement B obeys uᵀB=0, Bv=0. The quadratic coefficient of Q(uvᵀ+B) is exactly |B|²: the mixed cross terms are orthogonal to the B–B terms, and ∑_{i<j}|v_i b_j−v_j b_i|²=|B|². In sphere normal coordinates this gives Q=|B|²+O(|B|³), uniformly (the precise higher order is not needed). Away from a fixed tube Q has a positive lower bound.

For k=0,1,2 and s≥1 the angular integral of (2sQ)^k exp(−2sQ) with weight w(rω) has leading term
    s^(-3) (π/2)^3 Γ(k+3)/Γ(3) ∫_M w(rω) dvol_M(ω)
with error O(s^(-7/2)), uniform for 0≤r≤δ. To see uniformity, scale six normal coordinates by s^(-1/2), use the Gaussian upper bound from Q≥c|B|² and estimate the exponent/moment difference by the mean-value theorem with an extra polynomial times s^(-1/2); the smooth weight and the volume density have uniform derivatives. The remaining fixed angular region is exponentially small. The leading Gaussian moment follows by radial integration in six dimensions. The same proof with a Laplace multiplier exp(−λ·2sQ) for fixed λ≥0 gives the extra factor (1+λ)^(-3) at k=0.

Now set s=tr⁴. The radial integral with r≤t^(-1/4) is O(t^(-3)) by boundedness of (2sQ)^k on that ball after scaling. For the rest, r^11 (tr⁴)^(-3)=t^(-3)/r. Replacing w(rω) by w(0) costs O(t^(-3)) after r integration, as does the angular error since ∫_{t^(-1/4)}^δ r^11 (tr⁴)^(-7/2) dr=O(t^(-3)). Therefore the partition function is
    Z(t)= [w(0)π⁶/8] t^(-3) log t + O(t^(-3)).
The numerator for the kth moment of Y=tS has the same leading constant times Γ(k+3)/Γ(3). Consequently E[Y]→3 and Var(Y)→3; the limiting distribution is Gamma(shape 3, rate 1), also witnessed by the Laplace transforms above. In particular simply scaling all 12 coordinates as t^(-1/4) and integrating their reduced quartic over R¹² would miss the logarithmic rank-one valley.

## Long-distance interpretation and limit

The actual compact local action density of this restricted configuration is S at **every** lattice site. Thus for any two sites its β-normalized density covariance is exactly Var(Y)/N⁸, asymptotic to 3/N⁸ along βN⁴→∞, including distinct sites of separation comparable to N. At mesh a with aN fixed, multiplying the density by a^(-4) gives a coherent covariance 3/(aN)^8 in this restricted model. This is a finite-physical-volume plateau and would vanish when the physical volume is then sent to infinity. It is not the stress trace and carries no mass-gap implication.

This demonstrates explicitly the commutator curvature lost by the linear curl projector. It does **not** imply that the plateau has this size, or even survives, in the ambient Wilson measure: the constant mode is coupled to nonconstant link modes, and the four-Haar measure is not their integrated effective density. The calculation therefore rules out a purely kinematic omission, not any correctly weighted Gaussian approximation or the previous flat-twist result. Next decisive test is whether integrating nonconstant modes produces a coefficient in the rank-one valley that is controlled uniformly in the torus size and under the intended source weighting. Do not turn the restricted covariance into an ambient lower or upper estimate.

Verification: analytic normal-tube and radial bounds, Hessian checked on arbitrary integer tensor frames, 13,200 exact quaternion/normal-slice identities from the companion script. Arithmetic verifies the algebra, not the compact-to-ambient comparison.
