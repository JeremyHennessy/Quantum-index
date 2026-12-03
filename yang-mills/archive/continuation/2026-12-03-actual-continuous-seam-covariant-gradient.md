# Continuous relative Wilson-seam rotations: actual covariant energy and loop test

December 3, 2026. After the [full-coupling discrete sign-wall control](2026-12-03-actual-dynamic-seam-wall-localization.md), consider two independent **full** crossing-link configurations with the same normal endpoint fields, not two lifts with the same SO(3) orbit. Their continuous relative field has a source-weighted covariant Dirichlet-energy bound on the original one-step kernel. A loop certificate identifies exactly which transverse holonomy geometry could lock this field to the centre. Strong microscopic curvature or physical-length control is not supplied by the present bound.

## Actual conditional pair and covariant gradient

Orient the original compatible Wilson torus using the normal spatial direction as transfer time, and use a genuine seam step clear of both complete native signed source windows and their original pads. Denote its retained endpoint fields by U,V. At each fixed U,V draw independent normal crossing link fields g,g' under the actual conditional step density. Both marginals reproduce that original positive step, including the full Wilson kinetic action. No residual spatial rotation is imposed to align them, and no orbit equality is assumed.

For an oriented transverse edge e=(s,t) write
```
p_e(g)=U_e g_t V_e^* g_s^*,       η_s=g'_s g_s^* .
```
Then p_e(g')=(U_e η_t U_e^*) p_e(g) η_s^*, an exact compact identity. Since multiplication by a unit quaternion preserves Euclidean norm,
```
d_e:=||η_s−U_e η_t U_e^*||
 <= ||1−p_e(g)|| + ||1−p_e(g')||,
d_e² <= 4[h(p_e(g))+h(p_e(g'))].
```
Under endpoint gauges η is adjoint-covariant on the left endpoint, and the covariant energy is invariant. Taking x_s=Im η_s, the corresponding adjoint-vector difference is no larger than d_e.

For deterministic 0<=w_e<=1 put D_w=Σ_e w_e d_e² and W=Σ_e w_e. At fixed U,V the step kernel with exp(t beta D_w) is pointwise bounded by the step with a real tilt exp(8t beta Σ_e w_e h(p_e)): use independence **only conditional on U,V**, then (E e^Y)^2<=E e^(2Y). This uses the actual native marked temporal-normal faces, not positive kinetic auxiliary interpolation. Repeating that genuine tilted step through the original normal period and using the [real marked action moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md) for fixed sufficiently small t gives a normalized S_N cost <=exp(C W). Hence the one-step paired selector for D_w>=d has cost at most
```
exp(C W − t beta d).
```
These are same-period bounds before source contraction. With the two untouched complete native source windows of original normalized S_4 budgets q_F,q_G, Hölder pays the normalized absolute signed insertion by q_F q_G times the bound. Identity windows give an ordinary probability bound. One can also bound the insertion of D_w itself by C W/beta via the sum of one-edge real marked majorants; no moment of absolute or coincident normalized sources is used. The source operator factors require exact normal blank allocations; the statement does not claim a signed measure is a probability.

## Quantitative locking test on the continuous part

For a based loop γ in the actual left endpoint field let H_γ be the product holonomy at its root. Parallel transport and telescope the adjoint vectors along γ. If its length is l_γ (with multiplicity of repeated edges) then
```
||(I−Ad(H_γ)) x_root||² <= l_γ Σ_(e in γ) d_e² .
```
For unit quaternion H with v=Im H, the left side is exactly 4|v×x_root|², by comparing xH and Hx. For a finite set of loops at a common root define the positive 3×3 matrix
```
M_U = Σ_γ (|Im H_γ|² I − Im H_γ (Im H_γ)^T).
```
Therefore 4 x_root^T M_U x_root is bounded by Σ_γ l_γ Σ_(e in γ)d_e². For two loops with imaginary vectors v_1,v_2 not parallel, λ_min(M_U) >= |v_1×v_2|²/(|v_1|²+|v_2|²): the nonzero two-plane determinant of their Gram sum is the cross-product square and its largest eigenvalue is at most the trace. This gives a deterministic certificate for centre locking, without using “noncommutative” as an unquantified assumption.

The certificate combines with the signed bound at arbitrary prescribed roots and loop families. If c_e=Σ_γ l_γ times the occurrence count of e in γ, set c_max=max_e c_e>0. The event λ_min(M_U)>=b and |x_root|>=ε forces D_(c_e/c_max)>=4 b ε²/c_max. Hence its normalized absolute insertion against the source pair is at most
```
q_F q_G exp[ C (Σ_e c_e)/c_max − 4 t beta b ε²/c_max ],
```
or the unmarked cost q_F q_G if smaller. Both the endpoint holonomies and relative field are within the single normal-step insertion. On a microscopic uniformly noncommuting loop family this is a real source-weighted suppression for strongly noncentral relative rotations. Nothing here asserts that such endpoint loop geometry has high original probability, and the implied coefficient deteriorates with congestion and path length. Equivalently a uniform adjoint covariant Poincaré bound with spectral floor γ_U for the actual retained field would convert global D into control of Σ_s |x_s|²; no such floor is used or proved.

## Limits and decision

Unlike the adjacent-slice rough-distance obstruction, this controls a **relative two-replica continuous field** on the actual seam, not a deterministic alignment of two rough endpoint slices. It only controls local covariant gradients and explicit loop commutators. For short thermal plaquette holonomies a nonzero angle can still give M_U of order 1/beta, which does not produce a small right-hand side. For physical loops the path coefficient grows and the current absolute gradient control need not be enough. On flat or commuting endpoint fields, a nonzero parallel Cartan vector can have zero covariant gradient independent of β; the certificate does not rule out Maxwell-type neutral transmission. An interacting physical-scale lower bound on relevant twist/curvature, or a source-specific inequality that pays loop transport at that scale, remains necessary. The missing stress-trace moment and physical gap stay open. Independent internal checking covered the replica kernel, adjoint gradient identity and loop certificate. [30,000 finite checks](verify-continuous-wilson-seam-gradient.mjs) exercise compact quaternion and weighting identities only.
