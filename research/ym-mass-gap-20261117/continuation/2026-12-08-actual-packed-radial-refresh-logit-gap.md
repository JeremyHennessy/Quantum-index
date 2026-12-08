# Actual conditional radial refresh has a uniform logit-coordinate diffusion representation

December 8 UTC · Track A B/C/D1. The [preceding obstruction](2026-12-08-native-reversible-radial-cut-and-refresh-obstruction.md) rules out approximating full cut refresh by small radial moves in a vanishing action-displacement budget. Here isolate a true **full-size radial** subcomponent of the original cut refresh, conditionally on actual packed complete staples. We prove a beta-independent logit-coordinate Poincaré bound, and hence a uniform conditional auxiliary diffusion realizing that subcomponent. There is an actual positive microscopic action loss already in these radii, not only in angular variables. The decisive source-specific derivative/overlap and the rest of refresh are still unpaid.

## 1. Exact conditional law and comparison of the two losses

Work with the actual four-dimensional periodic SU(2) Wilson law, complete antipodal site cuts B, proper strict-left sigma-field L, and the actual cut-to-left-to-cut projection Q. For any real cut (hin L^2) (in particular (h=E[F|B]) for the entire normalized native packet) its loss is (D_Q(h)=E\operatorname{Var}(h(B)|L)), with no period or source change. Select a packing of tangential edges on one cut such that no ordinary four-dimensional Wilson face contains two selected edges. Let E denote all original links except those selected. This sigma-field contains L. Each marked link (U_e) conditional on E is an independent compact quaternion with density
```
const * exp(kappa_e U_e dot n_e) dHaar(U_e),
0≤kappa_e=beta |sum of its six oriented unit staples|≤6 beta .
```
The center (n_e) is an actual frozen quaternion (use a fixed incident staple if the sum vanishes), not the spatial-staple-only center. Write (x_e=U_e\cdot n_ein(-1,1)), (z_e=\mathrm{arctanh},x_e), and let (omega_ein S^2) be the transverse direction in the quaternion frame (U_e n_e^{-1}). Null pole events can be defined arbitrarily. In each frozen fiber the (omega_e)'s are uniform and independent of their radial positions. Set J to be E plus these angular directions. Then conditioned on J the z_e are independent with positive densities
```
rho_k(z) = c_k exp(k tanh z) sech(z)^3,     −infinity<z<infinity.
```
Here the sphere Haar marginal is proportional to ((1-x^2)^{1/2}dx) and (dx=\operatorname{sech}^2 z\,dz). Thus its **actual** radial resampling contribution is
```
D_rad(h)=E Var(h(B)|J) ≤ D_pack(h)=E Var(h(B)|E) ≤ D_Q(h).
```
The inequalities follow from nested conditioning; for example (D_Q-D_\mathrm{rad}=E\operatorname{Var}(E[h|J]|L)). The untouched exterior term is not silently identified with independent cut data. The random center may read both halves adjacent to the cut; no application of the preceding inactive-cut-only flow lemma to this center is made.

## 2. Uniform logit Poincaré and a true radial diffusion

For every k≥0 and smooth real g,
```
Var_(rho_k)(g) ≤ C integral |g'(z)|² rho_k(z) dz
```
with an absolute C. Here is a direct one-dimensional proof (compare the usual [one-dimensional isoperimetric criterion](https://www-users.cse.umn.edu/~bobko001/papers/1997_AOP_BH.pdf)). Put (z_0=\tfrac12\log(1+k)), (y=e^{2z}). Up to an overall constant the density is
```
y^(3/2)/(1+y)^3 * exp(−2k/(1+y)).
```
On (|z-z_0|≤2) it is uniformly comparable to its value at (z_0): y/(1+k) stays between e^−4 and e^4 and both exponent differences are bounded by universal constants. The exact log derivative is
```
4 k y/(1+y)² − 3(y−1)/(y+1).
```
On the right tail (y≥e^4(1+k)) this is less than −1. On the left tail (y≤e^{-4}(1+k)), it is at least +1 for y≤1/2 just from the second term; for y>1/2, (k/(1+y)≥(e^4/2−1)/(3/2)) and (4y/(1+y)>4/3), so the same lower bound holds. Thus the smaller outward tail mass beyond a point outside the core is at most the density there. The total normalizer is comparable to the core density by integrating these two rates; the normalized density is bounded below throughout the core. It follows that (ho_k(z)≥c\min(P(Z≤z),P(Z≥z))) for all z, with c independent of k.

For a median point r, apply ordinary one-sided integration of (g_0^2(z)=[g(z)-g(r)]^2) to each side. Fubini with the corresponding smaller tail gives (E g_0^2≤(2/c)E|g_0g'|) and Cauchy gives the stated variance estimate. This avoids any asymptotic expansion in k or uniformly positive curvature of (-\log \rho_k), which need not hold.

Tensorize on the true J fibers. With (X_e^\mathrm{rad}h=\partial_{z_e}h) (in x coordinates its derivative is ((1-x_e^2)\partial_{x_e}) at fixed angle), we obtain the actual quantitative bound
```
D_rad(h) ≤ C E sum_e |X_e^rad h|² .
```
Thus the full-radius moves have a conservative exact representation as the long auxiliary-time limit of independent conditional diffusions with generators
```
L_k = d²/dz² + [k sech² z − 3 tanh z] d/dz .
```
The drift is smooth and bounded at every finite k; the reversible Dirichlet form on the actual radial law supplies the same generators without selecting a stochastic convention. On the J fiber product, write S_t for their reversible semigroup and (Pi_J) for exact averaging in all chosen radii. The gap (c>0) from the conditional variance inequality is uniform in the number of selected edges and their k values. It gives, in the original integrated law,
```
||(S_t−Pi_J)h||₂ ≤ e^(−ct) ||h−Pi_J h||₂ ,
(1−e^(−ct)) D_rad(h) ≤ <h,(I−S_t)h> ≤ D_rad(h),
<h,(I−S_t)h> ≤ t E sum_e |X_e^rad h|² .
```
In particular no sequence of asymptotically small, uniformly truncated physical cut rotations is needed to **define** this full-size radial component. The auxiliary t is unrelated to the physical transfer clock. This semigroup holds both the other original links and the conditional angles fixed; it is **not** a representation of the full Q. A source-specific derivative sum, not a worst-case maximum over cut fields, would now upper-bound the indicated genuine radial loss.

## 3. A signed-source overlap test and a radial-only countercontrol

For the entire physically normalized h, orthogonal projection in each actual J fiber onto its single-coordinate centered radial tests gives an explicit necessary condition for small true loss:
```
D_Q(h) ≥ D_rad(h)
       ≥ E sum_e |Cov(h, x_e | J)|² / Var_(kappa_e)(x_e) .
```
There is no cancellation across signs, because the centered radial coordinates are mutually orthogonal on the J fiber. The [actual radial window estimate](2026-12-02-actual-wilson-cut-regression-retention-and-obstruction.md#lower-and-matching-upper-on-a-normalized-microscopic-face) (and its matching upper by the same density) gives (operatorname{Var}_{\kappa}(x)\asymp(1+\kappa)^{-2}). These are concrete **actual** source-specific overlaps to pay, not an assertion that an unqualified plaquette proxy has the same overlap as h.

We can decide which part of an earlier raw action obstruction survives this restriction. Use a packed family of marked cut plaquettes, one distinct selected edge per face, with no marked plaquette containing another selected edge. Let
```
G_cut = sum_p c_p beta (1−Re U_p)
```
with arbitrary deterministic real signs. In the conditional complete staple frame for its selected edge, the varying unit staple trace of p reads (A_e x_e + B_e(\omega_e)\sqrt{1-x_e^2}), where (A_e=n_e\cdot q_e) for the unit staple (q_e) of that face and the linear transverse coefficient (B_e) has conditional mean zero under the uniform angle. Conditional independence removes cross-edge variances, and averaging over the angles cancels the mixed term within each single-edge radial variance. Hence
```
D_rad(G_cut) ≥ sum_p c_p² E[ beta² A_e² Var_(kappa_e)(x_e) ] .
```
A fixed small-energy event on the six incident faces makes all the oriented unit staple targets have small chord to the same realized (U_e). Their normalized average then obeys (|n_e\cdot q_e|≥1/2). This implication is deterministic in the actual compact variables and proves an exterior property whenever the event occurs; it is not an asserted uniform conditional alignment. The [original scaled-face moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) and bounded incidence give that good event probability uniformly bounded below for large beta. With (kappa_e≤6\beta), the true radial variance lower bound proves
```
D_rad(G_cut) ≥ c sum_p c_p²
```
uniformly in the compatible weak-coupling pages. This locates a genuine microscopic refresh obstruction in **radii themselves**, even if every conditional angle is held exactly fixed. It strengthens the earlier raw full-(Q) counterexample without claiming that the stress carries its radial overlap.

## Decision and limits

This supplies a beta-independent representation and quantitative upper/lower tests for an exact subcomponent of actual refresh. No upper on the true normalized source's radial energy, no smallness of the remaining exterior term, and no simultaneous control of across-cut updated modes follows. The conditional product locality used here ceases for neighboring active edges or for a complete cut refresh, and no Markov-time gap should be inferred for the physical Wilson Hamiltonian. Maxwell and log-soft comparators, coherent fields and hidden physical states are not excluded. The inverse-five-halves stress moment and the common mass gap remain open. Next: establish an actual source-specific control of the summed logit derivatives or the surviving in-phase radial overlap at fixed physical clearance; the raw plaquette lower does not transfer to h.

[Checks](verify-actual-packed-radial-refresh-logit-gap.mjs) include 4,508 uniform-tail numerical checks across a wide concentration range, 1,134 centered-core and 2,254 density-derivative comparisons, 14 finite numerical scaled moment checks, and 483 exact angular-cross and 1,932 exact score projection comparisons. These are not empirical Wilson samples or a separate independent referee; the conditional and uniform-gap proofs are analytic.
