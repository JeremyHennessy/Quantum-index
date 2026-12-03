# A fixed-physical Wilson source tilt can destroy full-law overlap

**December 1.** Exact actual four-dimensional isotropic SU(2) Wilson Gibbs bound. This checks whether a dense bare curvature-source tilt can be transferred back to the unperturbed law by an unqualified uniform likelihood comparison. It neither measures a physical covariance nor excludes local-observable or renormalized comparisons.

## Private marks and conditional affinity

Let P be the ordinary finite-volume Wilson law, β≥1, with each link on six distinct plaquettes. Choose m marked plaquettes p_i and one different selected link e_i for each; no original plaquette contains two selected links. Let Q be the law with density proportional to exp(Σ_i h_i w_(p_i)) relative to P, where w_p=Re U_p and h_i∈R are fixed. Given all exterior links, both conditional laws of the selected links factorize. For link i one factor is the spherical heat bath with vector s_i, |s_i|≤6β; the other has vector s_i+v_i with v_i=h_i B_i, B_i a unit exterior staple. In particular |v_i|=|h_i| even on rough exteriors. Negative tilts are allowed in this static law; transfer positivity of Q is not used.

For Z(s)=∫ exp(s·u)dHaar(u) on unit S³, the one-link Hellinger affinity is Z(s_i+v_i/2)/sqrt(Z(s_i)Z(s_i+v_i)). This is the exponential-family [midpoint log-normalizer identity](https://arxiv.org/pdf/1401.4788#page=6). The Hessian of log Z is the true quaternion covariance. For κ=|s|, its radial eigenvalue is Var_s(n·U) and the transverse one is (1−E_s[(n·U)²])/3. Both are strictly positive for finite s. As κ→∞, y=κ(1−n·U) tends in moments to the Gamma law of shape 3/2 and unit scale: the unnormalized density is proportional to y^1/2(2−y/κ)^1/2 e^(−y) on 0≤y≤2κ. Thus the eigenvalues are asymptotic respectively to 3/(2κ²) and 1/κ. Compactness in bounded κ and these limits give Hessian ≥c/(1+κ)² times I globally.

Along the segment s_i+q v_i, q∈[0,1], midpoint convexity with curvature floor c |h_i|²/(1+6β+|h_i|)² yields a log-affinity loss of at least one eighth of that floor. Multiplying the conditional affinities and integrating against the geometric mean of the exterior marginals gives, absorbing constants,

    Aff(P,Q) ≤ exp[−c Σ_i h_i²/(1+6β+|h_i|)²].

The exterior factor integrates to at most one by Cauchy–Schwarz. The estimate is typicality-free and holds at each regulator; it does not assume P and Q have the same exterior marginal.

## Equivalent curvature risk along the tilt

Set F=Σ_i h_i w_(p_i) and Ψ(t)=log E_P exp(tF). For t∈[0,1], total variance over the exterior also directly gives

    Ψ''(t)=Var_(P_t)(F) ≥ c Σ_i h_i²/(1+6β+|h_i|)².

The conditional Hessian is block diagonal for the selected links. Applying this floor to the midpoint log-normalizer difference independently recovers the affinity bound. The centered exponential moment at t=1 is at least exp[(c/2)Σ_i h_i²/(1+6β+|h_i|)²]. The two bounds are both about the full unsmoothed insertion, which includes coincident contact fluctuations.

## Physical scaling and what this blocks

Pick the 12-plaquette at each site of a fixed stride-four sublattice inside a positive four-dimensional physical volume, with lower 1-link selected. Keep margins to avoid collisions around periodic seams. Then m asymptotic to a fixed positive constant times a⁻⁴ is feasible. At |h_i|≤Cβ, the controlling sum is bounded below by c' Σ_i (h_i/β)², even at logarithmic bare tuning. A constant relative tilt h_i/β=t(a) has vanishing full-law overlap when m t(a)²→∞. A positive-volume absolute shift h_i=1 likewise overwhelms the logarithmic β denominator. To avoid this obstruction for a homogeneous dimensionless tilt of βD_p on the dense grid at fixed four-volume requires t(a)=O(a²); that is a **necessary non-collapse scale from this bound**, not sufficient overlap. On a single spatial slice the analogous counting scale is a^(3/2). Since 1−TV≤Aff, the stipulated strong tilts make total variation tend to one.

This rules out a simple uniform full-law perturbative comparison for this class of bare source tilts. It says nothing about a finite observation's marginal, a separated contact-subtracted curvature norm, or a non-circular bound in marked low-energy channels. It does not preclude local or renormalized comparison. The cause exposed by the proof is local conditional fluctuation; it cannot be used as evidence of an interacting rate different from transverse Maxwell.

[Fixture](2026-12-01-wilson-source-tilt-fixtures.mjs): 137,760 faces and 78 selected marks on periodic geometries, including odd seams. Independent internal review confirmed the conditioning, midpoint coefficient, and physical counting. **Next:** seek a comparison of separated, contact-projected insertions that does not require whole-history density overlap. Keep the physical anchor open.
