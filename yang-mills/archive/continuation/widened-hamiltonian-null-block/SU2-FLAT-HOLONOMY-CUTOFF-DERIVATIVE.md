# The SU(2) cutoff differential retains macroscopic flat holonomy

This is a derivative of the actual [cutoff map (35), Definition 328 and Theorem 353](https://hexagonmath.org/pdf/2610.00341v7#page=193), not a nonlinear probability estimate. The finite periodic lattice has side L; work with positively oriented links, kept in the root frames of the map. Let A_1,…,A_4 be commuting constant SU(2) links and perturb them as U_i(x,ε)=exp(ε a_i(x)) A_i with arbitrary periodic Lie algebra a. Write T_i=Ad(A_i)S_i for forward covariant translation, T^v=∏ T_i^{v_i}, and f_{μν}=(T_μ−I)a_ν−(T_ν−I)a_μ for the differential of the fine plaquette logarithm at ε=0. Take dyadic b≤L/4.

## Exact transported linearization

The differential of the b-block plaquette log at coarse root y is
$$
\dot F^{(b)}_{\mu\nu}(y)
=b^{-4}\sum_{o\in\{0,\ldots,b-1\}^4}\ \sum_{r,s=0}^{b-1}
\big(T^{o+r e_\mu+s e_\nu} f_{\mu\nu}\big)(by).
$$
In particular, the block kernel rotates each fine curvature to the root before summing. This is the Abelian arithmetic formula with parallel transport, not the same untwisted formula applied to the rooted fine curvature.

At scale two, let τ_o(x,ε) be the tree transport from root x to x+o. The oriented path used in (35) is τ_o(x)U_μ(x+o)U_μ(x+o+e_μ)τ_o(x+2e_μ)^{-1}. Its value at the flat background is A_μ², independent of o, since τ_o(x,0)=A^o and the background links commute. Thus all relative path distances are zero at ε=0, and χ is identically one on an ε-neighborhood for each fixed finite lattice and depth. This statement gives no lower bound on the neighborhood as L or depth grows.

If paths are exp(ε p_o)P+O(ε²) about common P, differentiating P_0 exp(mean log(P_0^{-1}P_o)) gives left tangent mean p_o: the derivative p_0 of the reference cancels the −p_0 in the relative logs, after adjoint transport by P. Writing k_o(x)=∂_ετ_o(x,0)τ_o(x,0)^{-1}, the product rule gives
$$
p_o=T^o(1+T_\mu)a_\mu(x)+k_o(x)-\operatorname{Ad}(A_\mu^2)k_o(x+2e_\mu)
$$
at x=2y. The mean of the last two terms is the negative gradient of the mean k on the coarse roots. Its coarse curvature is zero because the flat covariant translations commute. On samples at 2y the coarse T_i is the fine T_i². Using T_i²−I=(1+T_i)(T_i−I), the one-step plaquette tangent is the offset average of (1+T_μ)(1+T_ν)f at 2y. The new flat background has links A_i². Iteration uses factors with powers 2^j; the binary offset sums cover all o once, and the two direction factors expand to the r,s sums. This proves the formula and avoids having to choose the individual pure-gauge parts of the intermediate link tangents.

For any unit color component at the root, rotations preserve the norm of its coefficient at each fine site. Every multiplicity at that site uses the same T^v transport, and the support has no torus aliases for b≤L/4. Thus the squared ℓ² coefficient norm is exactly (2+b^{-2})²/9, as in the [untwisted calculation](LINEAR-EUCLIDEAN-BLOCKED-CURVATURE-TAIL.md). In the fixed-background quadratic model with curvature covariance β^{-1} times the projector onto im D_A, this gives variance at most β^{-1} uniformly in the flat twist. The covariance itself need not be uniform. This statement uses a normalized quadratic action β||D_A a||²/2 and removes ker D_A; it is not a moment bound for the interacting compact law.

## A macroscopic charged mode

Use unit imaginary quaternions T,B with B perpendicular to T, with A_1=exp(θT/L), A_j=I for j>1, a_2=B, and the other a_i zero. In the charged plane choose the complex orientation in which Ad(A_1)=z=e^{2iθ/L}. The fine 12 tangent is (z−1)B; the coarse 12 tangent is (z−1)(∑_{k=0}^{b-1}z^k)²B. For z≠1 the ratio of magnitudes, divided by b², is
$$
\frac{\|\dot F^{(b)}_{12}\|}{b^2\|\dot F^{(1)}_{12}\|}
=\left[\frac{\sin(b\theta/L)}{b\sin(\theta/L)}\right]^2 .
$$
The last expression has its usual removable continuation at z=1 although the original ratio there is undefined. At b=L/4, θ=π/2 its limit is sinc²(π/8)=0.94964120355…, instead of 1 from an untwisted area sum. The background curvature is identically zero, and the magnitude difference cannot be removed by rotating the coarse root frame. This rules out uniform replacement by the untwisted transfer over flat periodic backgrounds. It does not establish the frequency of such holonomies under the Wilson measure.

The accompanying [quaternion replay](replay_su2_flat_cutoff.mjs) evaluates all 16 rooted paths in the actual local chart, all six orientations at each test root, and compares centered finite differences at ε=±10⁻⁶ to the formula. Six cases include inhomogeneous perturbations with all four twist angles active, depths through b=8 and L through 32. The worst absolute residual observed was 6.43×10⁻¹⁰; the analytic product rule, not this replay, supplies the derivative.

## Fixed-background curvature covariance

Write A_i=exp(θ_i T/L). On neutral/charged colors s∈{0,±1}, the covariant lattice symbol is exterior multiplication by q_i=e^{i(2πn_i+s\,2θ_i)/L}−1. Its exact curvature projector is q∧(q∧)* / ||q||² at nonzero q, and zero at q=0. The anticommutator identity with contraction proves this after normalizing the quadratic action; relative orientation uses conjugate adjoints. At trivial holonomy every constant color two-form is excluded. For θ_1=π/2, θ_i=0 otherwise, a charged constant 12 two-form is in the curvature image. The constant-sector projector may jump as the twist tends to zero; a uniform variance *upper bound* does not remove this issue. For background on toroidal flat modes see [van Baal's small-volume analysis](https://www.lorentz.leidenuniv.nl/research/vanbaal/DECEASED/HOME/JOUR/NPB307_274.pdf).

## A separate obstruction to copying the Abelian sign argument

On an open pair of plaquettes choose the common-edge vertex as root with the first face loop ending along the shared edge and the second starting along its inverse. Tree gauge makes their rooted holonomies A,B independent Wilson SU(2) face variables, and their rooted outer loop is C=AB. This follows also by eliminating tree links: the two independent Haar cycle variables can be chosen as the two faces via Haar invariance. Let a,b,c be the imaginary quaternion parts of A,B,C. Quaternion multiplication gives (a×b)·c=|a×b|². This quantity changes sign under simultaneous reversal of a,b,c, but is strictly positive with probability one for any finite β. Thus joint inversion is not a valid symmetry for these rooted observables, even though each face individually has symmetric imaginary part. For Wilson density exp(β Re A) against Haar, isotropy gives (2/3)(E sin² φ)² for the expectation. Integration of the derivative of sin³ φ exp(β cos φ) over [0,π] gives β E sin² φ=3 E cos φ, so β² times that expectation tends to 6 as β→∞. This does not rule out other cancellation mechanisms.

The remaining transfer problem is nonlinear, gauge-covariant remainder control under the Wilson law, with holonomy/background dependence kept rather than discarded. No continuum SU(2) construction or mass gap follows.
