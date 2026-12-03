# The true retained relative field keeps its nearest-slice interaction

2026-12-02 UTC. Integrating the shared coherent rotation gives a concrete interacting Wilson marginal. Its induced far-time mixed derivatives decay, but a specified nearer interaction remains of the original order β. This studies the retained field rather than deleting another color sector. It does not give covariance decay of that field.

## Local relative directions and actual effective action

Use the [exact periodic rotor law](2026-12-02-actual-coherent-magnetic-rotor-slab-contraction.md), W the inactive links, temporal links and relative records after the exact reference-Haar reparametrization. Its density J(W) is the actual Wilson action integrated in the shared x_t variables (including any rotor-independent terms). There is no extra Jacobian. Use original θ=1 and the [uniform good-exterior cap bound](2026-12-02-actual-coherent-rotor-conditional-mean-collar.md). Choose a non-representative live spatial link e at one transverse position. A right rotation of its relative record Z_(t,e) changes just the underlying U_(t,e) by a right rotation in the corresponding inactive tree frame, for every x_t. It does not change the retained tree or the representative. Choose right unit generators for times t,t+1 transported by the fixed temporal link at the head of e. Cyclicity then writes the shared temporal face with a factor exp((u−s)T), T²=−1, where s,u are the two variation parameters. Its mixed derivative of real trace at zero equals +w_p, the original real face trace. No other face sees both variations. This is a gauge-covariant choice of tangent direction and changes actual Wilson face values, not a simultaneous gauge transformation of the full star.

Let L be the full dimensionless Wilson exponent in the actual variables, including β. Differentiating the **untruncated** marginal at the unperturbed W gives exactly
```
∂s∂u log J(W) = E[L_su|W] + Cov(L_s,L_u|W).
```
Both score insertions touch at most six faces, with sup and joint Euclidean rotor-coordinate Lipschitz norms at most Cβ, independent of m. Their times lie at most one slice away from their varied relative record. The force normalization in this identity is the native Wilson action normalization.

## Quantitative lower for a true adjacent magnetic-relative interaction

On the good exterior and product caps, the **full** rotor log-density negative Hessian is bounded below by 2βm times identity: the diagonal site block has the previous ≥5βm bound, and the two neighboring mixed block norms are at most βm/(1−r²) each, with r=1/10. All remaining off-diagonal blocks vanish. The product of Euclidean balls is convex. Conditional Brascamp–Lieb/Poincaré therefore bounds the absolute covariance of the two scores by Cβ/m in the capped law. Restoring the full conditional law adds at most Cβ² N exp(−cβm) using the uniform cap tail. No sign of a truncated correlation inequality is presumed.

Impose in addition the exterior-measurable guard that this single shared temporal face evaluated at the q_t fields has w_p≥.95. By the true one-face price tail and the aggregate good event, the extra failure probability is at most C exp(−cβ)+C N exp(−c_η βm): the original face has small price outside its true exceptional set and replacing the two live x by q costs at most their chord errors, ≤sqrt(2η). On the caps both x's differ from q by at most 2r, so w_p≥.55; with the uniform escape bound E[w_p|W]≥.5 for large enough βm relative to log N. Consequently for large enough fixed m and sufficiently small N exp(−cβm)β,
```
∂s∂u log J(W) ≥ cβ
```
on the stated true typical retained exteriors. This is a lower bound on a specific real nearest-slice potential derivative, not on a covariance of the corresponding neutral fields.

## What the rotor integration actually removes

For perturbations of non-representative relative links at slices separated by d>2, no face sees both and L_su=0. The [actual conditional chain bound](2026-12-02-actual-coherent-magnetic-rotor-slab-contraction.md), with the uniform good-exterior cap error, gives
```
|∂s∂u log J(W)| ≤ Cβ²[ (2/3)^(d−2) + N exp(−cβm) ].
```
Thus the induced far-time Hessian from this integration is very small, but the true retained action still has strong adjacent interactions at original thermal normalization. A local effective action is not a weak or decorrelated effective law. The full normalized stress may live in its ordinary long chains of nearby interactions. No source-specific overlap, bound on the complete surviving trace, infrared moment, or gap is implied.

Independent internal review verified the actual gauge-oriented derivative, capped joint Hessian, and original conditional law restoration. [162 finite checks](2026-12-02-verify-retained-relative-field-hessian.mjs) cover the real mixed derivative and block Hessian constants, not covariance decay.
