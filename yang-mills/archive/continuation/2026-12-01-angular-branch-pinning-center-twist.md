# Short attached cycles can preserve an otherwise attenuated angular holonomy

**2026-12-01. Frozen-input counterfixture in the exact Wilson auxiliary likelihood. It is not a claim about typical inputs or the stress spectrum.**

[Long degree-two corridors](2026-12-01-wilson-angular-corridor-retained-core.md) lose their angular information even with an arbitrary retained core at their endpoints. This need not survive attachments at their interiors. The obstruction can be realized with the exact SU(2) link likelihood and degree at most six, rather than postulating arbitrary one-site fields.

## An observed ring with two short loops at each site

Take a long spatial backbone ring in direction \(x\). At every backbone vertex keep two unit square loops in its transverse \(yz\) plane, in opposite quadrants, sharing just that vertex. All internal attachment vertices have degree two, and backbone vertices have degree six. This graph embeds in a periodic cubic slice. Condition on the true adjacent pair's common gauge orbit and all observed radii, as for the previous exact likelihood. Choose a representative with \(X=Y\), so \(s_e=|X_e+Y_e|=2\); set their backbone links to identity and their two pin loop holonomies to the noncommuting unit quaternions \(i,j\). Choose the observed direction holonomies on both pins equal to the corresponding input holonomies. These assignments can be realized by placing the desired holonomy on one link of each square. The exact frozen density is defined continuously at this assignment and on neighboring inputs; no positive macroscopic probability of this configuration is assumed.

Use backbone tilt \(\lambda=\kappa\beta\), and fixed pin tilt \(K\beta\) on each attachment edge, choosing the radii accordingly. All radii are bounded by a fixed multiple of \(\sqrt\beta\) even for the large fixed \(K\) used below. Integrating interiors of the two pin cycles while holding the backbone frame \(h\) fixed gives a one-site factor
\[
 w_\beta(h)=k_{K\beta}^{*4}(i^{-1}h i h^{-1})\
             k_{K\beta}^{*4}(j^{-1}h j h^{-1}),
\]
where \(k_\lambda(u)=e^{-\lambda(1-\operatorname{Re}u)}/b(\lambda)\) is exactly the normalized Wilson tilt. This is the closed-at-an-articulation case of the corridor convolution. The factor is even under \(h\mapsto-h\); its joint alignment maxima are at the common centralizer of \(i,j\), namely \(\{1,-1\}\).

For any fixed neighborhood size \(\epsilon>0\), the normalized law with weight \(w_\beta\) puts at most \(\beta^{C}e^{-c_\epsilon K\beta}\) outside the two angular balls of radius \(\epsilon\) around \(\pm1\). One way to see this is the elementary convolution bound: distance of the product is at most the sum of its four group distances, so \(k_\lambda^{*4}(u)\le C\lambda^6 e^{-c\lambda\,\theta(u)^2}\). On \(\theta(u)\le C_1/\sqrt\lambda\) a lower bound \(c_{C_1}\lambda^{3/2}\) follows by restricting the first three increments to balls of radius \(1/\sqrt\lambda\); the fourth is then within \(C_2/\sqrt\lambda\). Away from both center balls, at least one of the two commutators has a fixed positive angular distance by compactness. Near either center, on a ball of radius \(1/\sqrt\lambda\), both are \(O(1/\sqrt\lambda)\), paying a polynomial normalization lower bound. The sign stays unpinned.

## A gauge-invariant twist that the likelihood can still see

Take observed directions \(n_e=1\) along the backbone, except either no twist or one center sign flip \(-1\) on one backbone link. The two choices differ by a center holonomy, not by a vertex gauge. The exact remaining frame weight is the product of the two-cycle one-site factors times the ring kinetic factors
\[
 \exp\!\left[\kappa\beta\sum_e \varepsilon_e
             \operatorname{Re}(h_s h_t^{-1})\right],
\]
where \(\prod_e\varepsilon_e=+1\) or \(-1\). For either twist, after fixing all other frames the two backbone factors at a site have likelihood ratio bounded by \(e^{4\kappa\beta}\). Hence with \(K\) fixed sufficiently large the chance of any frame outside both center balls goes to zero, uniformly for either twist, even for ring length \(\ell\asymp a^{-1}\) under \(\beta\sim B\log(1/a)\), \(B=11/(3\pi^2)\). Indeed the conditional bad bound is at most \(e^{4\kappa\beta}\beta^C e^{-c_\epsilon K\beta}\) and a union over the \(\ell\) sites is paid by this choice of \(K\).

On the all-good event write \(h_v=s_v u_v\) with \(s_v=\pm1\), \(u_v\) within \(\epsilon\) of identity. Conditional on the \(u\)'s, the weights of the signs are exactly the inhomogeneous Ising ring with \(|J_e|=\kappa\beta\,\operatorname{Re}(u_su_t^{-1})\ge\kappa\beta\cos(2\epsilon)\) and twist \(\prod\varepsilon_e\). Expanding each bond into \(\cosh J[1+s_s s_t\tanh J]\) leaves just the empty graph and the entire ring. The ratio of twisted to untwisted sign weights is therefore
\[
 \frac{1-\prod_e\tanh |J_e|}{1+\prod_e\tanh |J_e|}
      \le C\ell e^{-2\kappa\beta\cos(2\epsilon)} .
\]
If \(2\kappa B\cos(2\epsilon)>1\), for example \(\kappa=2,\epsilon=0.1\), this tends to zero. Integration over the common good \(u\)'s preserves the bound on the ratio of good contributions. The full twisted-to-untwisted likelihood ratio is at most that bound divided by the good probability under the twisted law, which tends to one. Thus even at a physical backbone length, the two angular holonomies need not be close in normalized likelihood once locally pinned at the interior vertices.

This is a worst-input restriction on the use of the exact auxiliary convolution, not a slow mode of the stationary Wilson measure. The selected attachment holonomies are far from flat and thus are not representative of the true weak-coupling law; a proof exploiting the averaged Wilson defect restriction could exclude this particular mechanism. It must still handle the interactions of many small overlapping cycles. There is no actual mass-gap or physical spectral claim here.
