# Volume-uniform mixed gradient bound on the actual retained signed derivative

Track A C/D1 · December 15, 2026 UTC · Base 11408589b81bf39072cfb79c111b963b9ed986cc. Actual Gauss-reduced compact SU(2) Wilson hot Gibbs law on the same cubic tori and in the same ordered finite-graph hot limit as [axial screening](2026-12-15-wilson-hot-axial-derivative-screen.md). Not a claim at fixed physical quantum coupling or about the full stress spectral measure.

**Result.** For sufficiently small fixed \(|z|\), the **full** signed conditional angular derivative satisfies
\[
 \|Q_A D_S(f)\|_{L^2(\pi_z)}
 \le C |z|^3 \big(\|\nabla_{\rm lat} f\|_1\|\nabla_{\rm lat} f\|_2\big)^{1/2},
\]
uniformly in volume. No replacement of the interacting position law, independence of exterior orbits, uniform positive eigenvalue of a full local momentum block, or truncation of the coupling series at the cubic term is required. For a spatially smooth profile sampled with lattice \(\ell^2\) normalization on a fixed three-dimensional physical torus, the bound is \(O(|z|^3 a^{1/4})\), compared with a potentially growing \(O(|z|^3 a^{-1/2})\) previous absolute gradient bound. It is only a bound in these hot derivative units. It is not a connected-in-time estimate, and does not pay the distinct retained same-face resolvent torque.

## 1. One direction of genuine local Gaussian variance

Condition on the **whole actual link configuration** \(U\). In the [actual hot law](2026-12-14-wilson-hot-gauss-dynamics.md), \(p\mid U\) has covariance \(\mathsf P_U/2\), \(\mathsf P_U\) the orthogonal projector onto \(\ker D_U^*\), where \(D_Uv(e)=v_x-\mathrm{Ad}(U_e)v_y\). All conditional Gaussian statements may be proved in ambient coordinates before passing to the quotient; the estimates are uniform in every regular \(U\) and do not change its marginal. For any link \(l\), follow the oriented boundary of one elementary plaquette through \(l\). Its SO(3) adjoint holonomy has a fixed unit axis. Put that axis on the initial edge and transport it around the loop, storing signs and moving to the stored link endpoint when an edge is traversed backwards. Incoming and outgoing flux cancel at each of the four vertices, including the closing vertex. This gives a horizontal vector of squared norm 4 with a unit value \(a_l\) on link \(l\). Hence
\[
 \langle a_l,(\mathsf P_U)_{ll}a_l\rangle\ge 1/4.
\]
This is a one-direction assertion, not ellipticity of the three-dimensional block. For fixed \(U\), pick such \(a_l\), put \(T=a_l\cdot p_l\); then \(1/8\le\mathrm{Var}(T\mid U)\le1/2\) and \(|p_l|\ge|T|\). Standard scalar Gaussian conditioning with \(\|C_U\|\le1/2\) implies \(E[|p_e|^2\mid T=t,U]\le C(1+t^2)\) uniformly in the choice of edges and \(U\). Integration against the bounded Gaussian density gives, for \(0<\epsilon\le1\),
\[
 E[|p_e|^2{\bf1}_{|p_l|\le 2\epsilon}\mid U]\le C\epsilon,\qquad
 E[|p_e|^2 \min(\epsilon^{-2},|p_l|^{-2})\mid U]\le C/\epsilon.
\]
Indeed split the integral at \(|t|=\epsilon\) and at 1. No small-denominator moment of order two at \(\epsilon=0\) is used.

## 2. Rooted locality, with angular derivatives

At a fixed representative \(U\) and normalized axes \(n_l=p_l/|p_l|\), let \(g_{ep}^{[R]}\) be the expectation of the bounded angular mark \(\partial_{\theta_e}F_p\) under the tilted angle law retaining just faces within incidence-graph radius \(R\) of the marked face \(p\). Adjacency means shared links; the radius zero law includes \(p\). Put \(G_{ep,0}=g_{ep}^{[0]}\) and \(G_{ep,R}=g_{ep}^{[R]}-g_{ep}^{[R-1]}\) for \(R\ge1\); the sum is exact on the finite torus. A support of such an increment contains at most \(C(1+R)^3\) links, and at most \(C(1+R)^3\) anchors \((e,p)\) at fixed \(R\) can involve a specified link. An overcount by the corresponding unwrapped cubic ball suffices.

In the bounded [rooted polymer expansion used for the cubic coefficient](2026-12-15-wilson-hot-cubic-retained-pair-current.md), the difference across two such balls retains only clusters connecting the marker to a newly added face. Such a cluster contains at least \(R\) face occurrences, counted with multiplicity (up to a fixed additive constant). The exponential size weight in the Kotecký–Preiss criterion gives a uniform bound \(Ce^{-cR}\) on a fixed disk in \(z\). For a tangent \(v\perp n_l\) of unit norm on any particular axis, set \(n_l(\xi)=n_l\cos\xi+v\sin\xi\). Every affected SU(2) angle factor \(\cos\theta+\sin\theta\, n_l(\xi)\) in unit-quaternion conventions, and its angle derivative, is uniformly bounded for \(|\xi|\) in a fixed complex disk. Inverse angle factors are evaluated by the corresponding \(-\theta\) formula, which extends holomorphically. One axis perturbation does not increase the graph degree. Shrink the \(z,h\) polydisk in the marked expansion so the same criterion holds with these larger uniform factor bounds; \(h\) denotes the insertion variable. This proves the same \(Ce^{-cR}\) bound holomorphically in \(z,\xi\) for the angle mean difference. For **any** retained face subset containing \(p\), all-face sign reversal makes its answer odd in \(z\), the constant term is zero by angle periodicity, and the linear term can only come from \(F_p\partial_{\theta_e}F_p\), again a total derivative. These identities hold even for the complex axis family by the holomorphic angle formula and independent center flips. Cauchy, shrinking the disks once more, therefore gives
\[
 |G_{ep,R}|+\sup_{l,v}|\partial_{n_l,v}G_{ep,R}|\le C |z|^3 e^{-cR}.
\]
The local support of the increment is exact; artificial truncated angle laws are used only for a convergent expansion of the original orbit average, not as the physical law. Under simultaneous \(p\mapsto-p\) at fixed \(U\), the change \(\theta\mapsto-\theta\) reverses the sign of all these normalized marks. Thus \(Y_{ep,R}=2|p_e|G_{ep,R}\) is conditionally odd, including at \(R=0\).

## 3. Conditional Poincaré and small-ball cost

Let \(w_{ep}=b_p-a_e\), so that the exact kinetic centering identity on the full orbit gives \(Q_A D_S(f)=\sum_{ep} w_{ep}\sum_R Y_{ep,R}\). Bounded incidence implies \(\|w\|_j\le C\|\nabla_{\rm lat}f\|_j\), \(j=1,2\). For each term multiply by \(\prod_{l\in S_{ep,R}}\chi(|p_l|/\epsilon)\), with a smooth cutoff zero below 1, one above 2 and bounded derivative. The modification is made only in the proof; conditional parity and hence zero conditional mean hold for both terms. The second estimate of section 1 implies that each single-link derivative of the cutoff term costs at most \(C |z|^3 e^{-cR}/\sqrt\epsilon\) in conditional \(L^2\): the angular derivative contributes \(|p_e|/|p_l|\) above \(\epsilon\), the cutoff derivative contributes \(|p_e|/\epsilon\) on its transition band, and the derivative of \(|p_e|\) adds at most a constant. The first small-ball bound plus a union bound gives conditional \(L^2\) error at most \(C |z|^3 e^{-cR}(1+R)^{3/2}\sqrt\epsilon\) per term.

Apply the [Gaussian Poincaré inequality](https://annals.math.princeton.edu/wp-content/uploads/annals-v162-n2-p03.pdf#page=22) conditional on \(U\), on the precise horizontal Gaussian (equivalently pull back by its orthogonal projector). By Cauchy at each differentiated link, the squared conditional gradient of the sum over anchors is bounded by the product of the maximum number of anchors involving a given link and the maximum number of links per anchor, times \(C |z|^6 e^{-2cR}\|w\|_2^2/\epsilon\). There is no bound on a conditional mean to add, because conditional oddness is exact, including for the uncut terms. The discarded errors use the \(L^2\) triangle inequality and \(\|w\|_1\). Sum the exponential radius bounds and then use the true marginal of \(U\); uniformly in the torus this yields
\[
 \|Q_A D_S(f)\|_2
 \le C |z|^3(\epsilon^{-1/2}\|w\|_2+\epsilon^{1/2}\|w\|_1).
\]
For nonzero \(w\), choose \(\epsilon=\|w\|_2/\|w\|_1\in(0,1]\). The zero case is exact. This is an upper on a connected, spatially tested static component under the actual law, rather than a claim that all separated conditional means decorrelate. For \(f_x=a^{3/2}\phi(ax)\) on a fixed physical torus, first differences are \(O(a^{5/2})\), hence \(\|w\|_1=O(a^{-1/2})\) and \(\|w\|_2=O(a)\).

**Adversarial scope.** The small-ball cost needs one local loop direction, not three; a near-singular horizontal block is allowed. Exact conditional reversal is compatible with Maxwell, log-soft, hidden states and persistent low-frequency weight in a genuinely gapped extensive thermal system. We have not paid time propagation, continuum source normalization, rare amplification of an actual normalized Wilson insertion, raw-loop attenuation, or the separately surviving center-even magnetic resolvent torque, which need not be odd. The estimate does not justify discarding an orbit sector, commuting \(Q_A\) through the generator, replacing physical energies with classical generators, or integrating the missing inverse-\(5/2\) weight. Pivot to actual propagation of this controlled odd component and the even torque rather than more Taylor coefficients.

[Deterministic geometry/scaling fixture](verify-wilson-hot-retained-gaussian-gradient-2026-12-15.mjs) checks transported unit-axis flux and its projection certificate for 64 noncommuting loop connections (256 edge tests) and four normalized wavelength scalings. The proof of the Gaussian and analytic bounds is separate from the fixture; no external referee review.
