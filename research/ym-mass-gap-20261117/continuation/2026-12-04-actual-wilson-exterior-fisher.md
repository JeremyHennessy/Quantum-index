# A volume-uniform averaged Fisher bound for the actual Wilson exterior law

December 4, 2026 UTC. Track A C/D1. Unlike a bound on fluctuations conditional on a single exterior, this bounds the **actual exterior distribution's** response to a homogeneous bare coupling change. It shows that an exterior obtained by removing many disjoint box interiors captures a vanishing coupling-averaged fraction of the total bare-action susceptibility per unit volume. The estimate is not pointwise in coupling or a bound on the physically normalized stress source.

## Original periodic action and a fixed exterior

Use the compatible isotropic periodic compact SU(2) law in four dimensions, action S=Σ_p(1−Re U_p), V=n⁴. Fix reference β and H comparable to β^η, 0<η<1/120, with n≥H². Use the same tiling of disjoint vertex boxes (each coordinate has H or H+1 vertices) for every b between β/2 and 2β, as in the [equipartition proof](2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md). In each box use as free links those with a strictly interior endpoint. All others form the exterior sigma-field G. There is no original Wilson plaquette that touches free links from two boxes. Every crossing face is G-measurable. Conditional on G all box variables are independent, and one may use each full closed-box action in place of its variable part, with a corresponding adjustment of the G-measurable constant.

Let r_i be the one-color Dirichlet curl rank in box i. The same tree and boundary count gives Σ_i r_i=3V+O(V/H), with a constant uniform in n. Let Δ=C H⁴β^(-1/5). The [original conditional chart](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md) has log-cap relative density exp(±Δ) and exponentially small conditional tails on each box's good boundary. On the cap the compact scaled action X_i=b S_i differs by at most Δ from Y_i=||B_i+Z_i||²/2 in the Gaussian chart. Retain the actual harmonic mean B_i; Z_i is Gaussian with the orthogonal free-curvature projection as its covariance, independently in three colors. Orthogonality B_i⊥Z_i makes Y_i=(||B_i||²+||Z_i||²)/2 exactly. The conditional Gaussian variance is consequently 3r_i/2, independent of the exterior forcing.

For two conditionally independent replicas, Var(X_i|G)=E[(X_i−X_i')²|G]/2. Restrict both to the cap (positive lower bound). There the pair density ratio is bounded below by exp(−CΔ). The error in the squared difference is bounded below by −CΔ|Y_i−Y_i'|; the norm of the latter in L² is O(H²) since the common noncentral shift cancels. Off the two-chart cap the Gaussian difference has a negligible squared moment, by the chart Gaussian tail and centered chi-squared moments. This proves Var(X_i|G)≥3r_i/2−CΔ H⁴−negligible on that box's good exterior. On bad exteriors variance remains nonnegative. Their probability under the actual b-law is exponentially small **per box** uniformly on the comparison interval; no claim that every box is good simultaneously, and no volume union bound is needed. By conditional factorization, summing and averaging yields
```
V^(-1) E_b Var_b(bS | G) ≥ 9/2 − δ_β ,
δ_β = O(H^(-1) + H⁴β^(-1/5) + exponential tails).
```

## Exterior response: exact score and averaged estimate

Put t=log(b/β), y(t)=V^(-1)E_b[bS]. The finite regulated density depends smoothly on t. The score of its G-marginal is
```
∂_t log p_t = −E_b[bS | G] + E_b[bS].
```
This follows by differentiating the compact Haar integral defining the marginal. Its Fisher information I_G(t) is exactly Var_b(E_b[bS|G]). This term explicitly **retains** the exterior, including the shared mean; it is not an approximation by conditionally independent exterior fields. The total variance identity and y'(t)=y(t)−V^(-1)Var_b(bS) give
```
0 ≤ I_G(t)/V ≤ y(t) − y'(t) − (9/2−δ_β).
```
The earlier actual-law secant estimate (box-bracketing background: [Chatterjee](https://arxiv.org/abs/1602.01222)) bounds |y−9/2|≤e_β uniformly on the indicated interval, with e_β→0, taking the pressure comparison on a slightly larger fixed relative interval if needed for endpoints. Alternatively restrict throughout to |t|≤log(3/2). For each subinterval J=[u,v] in this domain,
```
∫_J I_G(t)/V dt ≤ |J|(e_β+δ_β) + y(u)−y(v)
                    ≤ |J|(e_β+δ_β) + 2e_β .
```
In particular the volume-normalized information tends to zero averaged over any fixed subinterval, or over shrinking log-coupling windows about the native point whose width is larger than e_β by a diverging factor. For a G-measurable signed probe W with ||W||_(L²(P_b))≤1, the response Cov_b(W,bS)/√V has square at most I_G(t)/V, even for a family of W chosen separately at each t.

There is also an averaged distribution-level consequence. Define the unhalved squared Hellinger distance as the squared L²(Haar marginal) distance between square-root densities. Differentiation gives ||∂_t√p_t||²=I_G(t)/4, so, with all traversed points in the domain,
```
dist²(p_(t+h),p_t) ≤ (|h|/4) ∫_[min(t,t+h),max(t,t+h)] I_G(s) ds.
```
For a fixed interior log interval and h=λ/√V with λ fixed, integrate over t and exchange the integrations. Each s is covered by at most |h| in t, so the average unhalved squared distance is O(λ²(e_β+δ_β)), uniformly over the qualifying volumes. This compares exact exterior marginal densities averaged over centers, not densities at an asserted coupling-specific center.

## Scope and countercontrol

The exterior conditional action is **one combined variable**, including harmonic contributions and known seam terms. Small variance of its sum does not bound individual harmonic-energy covariances (cancellations are possible), an absolute spatial row, or the native signed physically normalized trace. The argument uses averaging across homogeneous bare tilts and plain thermal normalization, not the prescribed physical limit at the unperturbed point.

An independent two-state exterior comparator confirms the pointwise obstruction even for a genuine exponential family. Add a common Bernoulli action jump D=eV/β to an independent Gaussian-type interior, with base weights adjusted so both exterior states have probability 1/2 at b=β. This changes the normalized mean action by at most 2e throughout the comparison interval, while the central exterior information per volume is e² V/4. Thus uniform equipartition alone does not control spikes at the native coupling. This is not an actual Wilson counterexample or a new equivalence for the missing spectral moment. It shows that the next gain would require a Wilson-specific estimate such as native-clock, non-homogeneous response regularity, or genuine separated estimates of harmonic source weights. Maxwell, logarithmically soft and coherent sector controls remain compatible with this bound.

Independent internal referee checked the geometry, positive paired lower bound, distinction between boxwise and joint good events, and the exact exterior Fisher and averaged Hellinger identities. [3,900 exact checks](verify-wilson-exterior-fisher.mjs) exercise conditional replica variance, marginal score, and the spike obstruction; they are not Wilson simulations.
