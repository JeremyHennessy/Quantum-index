# An exact neutral Gram projection removes ambient variance but has a sharp derivative cost

December 8 UTC · Track A C/D1 · actual compact isotropic SU(2), same qualified private-corridor geometry. [Opposite-signed paths](2026-12-08-wilson-signed-neutral-bundle-variance.md) canceled the common-endpoint mean but left a calculable variance. A different gauge-invariant observable removes **all** dependence on those endpoints in the reference law, up to the exact original Wilson relative error. It is bounded, yet its actual fourth-moment link derivative is infinite. An optimal quantitative approximation tradeoff explains why a bounded observable is not automatically a smooth representative of the native source.

## 1. A genuine invariant pivot with an exact conditional law

Use the private-pivot geometry and the exact retained exterior \(\mathcal H\) of the [neutral bundle law](2026-12-08-wilson-neutral-bundle-connected-zeros.md). Choose two endpoint words \(A=G_0,B=G_1\) and one or more private word variables \(X_j\), all based at the same site. Conditional on the full actual \(\mathcal H\), their joint law has density between \(1-\epsilon\) and \(1+\epsilon\) relative to independent normalized Haar words, for the admitted window with \(\epsilon<1/2\). This is not assumed for generic truncations or other geometries.

For one word \(X\), work in the real quaternion coordinates of \(S^3\) and set
\[
y=\langle A,B\rangle,\quad a=\langle A,X\rangle,\quad b=\langle B,X\rangle,\quad
D=1-y^2,\quad v=(B-yA)/\sqrt D.
\]
Each inner product is a relative normalized fundamental trace, hence gauge invariant under common-base conjugation. For \(D>0\) the proposed neutral mark is
\[
T=a^2+\frac{(b-ya)^2}{D}=\langle A,X\rangle^2+\langle v,X\rangle^2 .
\]
It is bounded by one, regardless of how small \(D\) becomes. The conditional Haar law of a uniform \(X\in S^3\) has independent rotation symmetry. Its squared projection onto any fixed two-plane is uniform on [0,1]: represent \(X\) as a normalized four-dimensional standard Gaussian, and use that the two squared-coordinate sums are independent equal-scale chi-squared variables with two degrees of freedom. Therefore the \(T_j\) are independent uniform variables conditioned on the two Haar endpoints, with a law **independent of both** endpoints, not just a matched variance. This property is a statement about the changed probe, not the original \(P_j\) or the physical stress.

The original conditional density bound survives pushforward to the endpoints and the \(T_j\). In particular the joint distribution is within the same multiplicative \(1\pm\epsilon\) band of Haar endpoints times independent uniforms. Equivalently, a reference-centered integrable function of these uniforms has at most \(O(\epsilon)\) conditional response against a bounded endpoint tester, with the original \(\mathcal H\) marginal untouched. If one conditions on the two exact endpoints as well, the density ratio to reference uniforms is between \((1-\epsilon)/(1+\epsilon)\) and its reciprocal, by dividing by the exact marginal. This pays the scalar channel for a specific representation, not an independence assertion about the native exterior fields.

## 2. The exceptional set is small, but the derivative obstruction is exact

The reference radial law has \(y\)-density \(2\sqrt{1-y^2}/\pi\), so \(D\) has density \(2\sqrt{D}/(\pi\sqrt{1-D})\). Thus \(P(D\le\delta)\asymp \delta^{3/2}\) under the reference and, by the prior ratio, uniformly under the actual conditional law. \(D=0\) itself has zero probability. Nevertheless there is no continuous extension of \(T\) to coincident endpoints. At \(A=e_0,X=e_1\) approach \(B=A\) through \(B=\sqrt{1-s^2}e_0+s e_1\) and through the analogous \(e_2\) path: the two limits are one and zero. Thus no fixed finite polynomial on these compact variables can agree with T everywhere off the exceptional set, or even almost everywhere (continuous agreement there would extend by full Haar support).

For the derivative at fixed \(A,X\), write \(B=yA+\sqrt D\,v\). The direction changing only the relative angle within the same plane does not change \(T\). A unit tangent \(\eta\) of \(B\) perpendicular to this plane changes \(v\) by \(\eta/\sqrt D\), so
\[
\|\nabla_BT\|=\frac{2|\langle X,v\rangle|\ \|\operatorname{Proj}_{\{A,v\}^{\perp}} X\|}{\sqrt D}.
\]
Under reference Haar the numerator has nonzero moments of all positive orders independent of \(D,A,v\). Integration of \(D^{-p/2}\) against the displayed radial measure is finite exactly for \(p<3\), including logarithmic divergence at 3. Equivalence of the original law to the reference transfers both finiteness and divergence, so the fourth moment really fails under the actual interacting law.

This is also the original derivative in any designated private pivot of the \(B\) word. Holding all other original links fixed, changing that pivot maps to \(B\) by left/right compact multiplications and possibly inversion, an isometry for the unit-quaternion metric. Neither \(A,X\) nor \(\mathcal H\) changes. Hence the equality is not with an artificially chosen logarithm or a covariance mode. It refers to functions of the indicated corridor words and fixed exterior.

## 3. Sharp fourth-norm cost of a regular approximation

A smooth softened mark at each \(\delta>0\) is
\[
T_\delta=a^2+\frac{(b-ya)^2}{D+\delta}
=a^2+\frac{D}{D+\delta}\langle X,v\rangle^2 .
\]
For small \(\delta\) its fourth-power value error is comparable to
\[
\int_0^1 \left(\frac{\delta}{D+\delta}\right)^4 \frac{\sqrt D}{\sqrt{1-D}}\,dD
\asymp \delta^{3/2}.
\]
For the angular derivative, the preceding formula acquires the factor \(D/(D+\delta)\); the fourth moment is comparable to \(\int_0^1 D^2(D+\delta)^{-4}\sqrt D(1-D)^{-1/2}\,dD\asymp\delta^{-1/2}\). The additional in-plane derivative of \(D/(D+\delta)\) is bounded by \(2\delta\sqrt D/(D+\delta)^2\le 2\sqrt D/(D+\delta)\), so it does not change the scale. The integral orders follow by \(D=\delta u\) up to \(D=1/2\) and bounding the integrable remainder. These comparisons hold with uniform constants in the original conditional Wilson law:
\[
\|T_\delta-T\|_4\asymp\delta^{3/8},\qquad
\|\nabla_B T_\delta\|_4\asymp\delta^{-1/8}.
\]

The exponent cannot be improved by another smooth map on these same variables. For any such \(S(A,B,X,\mathcal H)\) with \(\eta_0=\|S-T\|_4\) small, first work with the reference law retaining the actual \(\mathcal H\) marginal. Fix \(A,X,\mathcal H,y\) and let a bar denote average over the uniform direction \(v\in S^2\). On a shell \(s=\sqrt D\in[R,2R]\), the reference probability is comparable to \(R^3\) and the angular fluctuation of T has a strictly positive fourth moment independent of \(s\) after averaging \(X\). Indeed \(T-\bar T=\langle X,v\rangle^2-\|\operatorname{Proj}_{A^\perp}X\|^2/3\). Thus \(\|T-\bar T\|_{4,\mathrm{shell}}\ge cR^{3/4}\), where the integral uses the whole probability measure restricted to the shell, without re-normalizing it. Jensen gives \(\|S-\bar S\|_{4,\mathrm{shell}}\ge cR^{3/4}-2\eta_0\).

The sphere \(L^4\) Poincaré bound gives \(\|S-\bar S\|_{4,\mathrm{shell}}\le C R\|\nabla_B S\|_{4,\mathrm{shell}}\), since angular unit velocity on \(S^2\) has length \(s\) at \(B\). For this bound, average along shortest geodesics between independent uniform points of \(S^2\), use fourth-power Hölder along each arc and Jensen for the average; rotation invariance of the intermediate point gives the same spherical integral of the gradient, with geodesic length bounded by \(\pi\). Choose \(R\asymp\eta_0^{4/3}\), with a constant large enough that \(2\eta_0\le cR^{3/4}/2\). This yields
\[
\|\nabla_B S\|_4\ \ge c\,\eta_0^{-1/3}.
\]
The original and reference \(L^4\) norms differ only by bounded uniform factors, so the same lower bound applies under original Wilson with adjusted constants. For \(\eta_0=0\) almost-everywhere equality, the same shell estimate for all sufficiently small \(R\) forces infinite derivative norm. The explicit softening attains the power \(-1/3\); this does not claim an optimal constant. The proof allows dependence on \(\mathcal H\) and other independent reference words when frozen in the angular averaging, not arbitrary changes to the marked geometry.

## 4. Exactly what this pays in the physical assessment

The [native forward-window guard](2026-12-08-native-antipodal-guard-forward-bohr-bound.md) can pay a **bounded value** difference \(T_\delta-T\) multiplied by the complete signed native source, provided the existing geometric separation and original four-source norm apply. The cost in that precise guarded comparison scales as \(\delta^{3/8}\) times the unchanged prescribed norm. That argument gives no inexpensive derivative comparison. In particular, any native mechanism that needs a fourth-moment link derivative cannot use this replacement with arbitrarily small value error at bounded derivative cost. The angular result also holds in a reference probability law, so it provides no gap or native inverse moment. The obstruction is specific to this rank-two projection and its approximation. For comparison, \(u=(A+cB)/\|A+cB\|\) with fixed \(0<c<1\) is a smooth equivariant unit vector with a bounded link derivative, and \(\langle u,X\rangle^2\) has an endpoint-independent rank-one law in the reference. It is not an approximation of \(T\) and does not preserve its rank-two channel. Moreover a continuous conjugation-equivariant rank-two projector defined even at the all-central endpoint would contradict the real decomposition of quaternion space into a trivial line and the irreducible three-dimensional adjoint: at that endpoint invariant projector ranks are 0, 1, 3 or 4. This rules out a trivial globally smooth substitution of the projector, not every alternative observable. The new decisive requirement is an actual native representation with variance canceled **and** enough derivative regularity, or an argument that can use value replacement without those derivatives. Frozen manuscript and physical proof gates unchanged.

[Exact arithmetic fixture](verify-wilson-neutral-gram-derivative.mjs) checks 12,943 rational projection identities, 81 polar moments, 142 distinct limiting values, 710 angular deformation identities and 213 scale relations; this is not a substitute for the analytic proof or a separate referee.
